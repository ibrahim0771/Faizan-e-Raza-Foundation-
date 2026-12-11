import * as tus from 'tus-js-client';
import { BookItem, LanguageCode, ReadingProgressRecord } from '../types/app';
import { isSupabaseConfigured, supabase, supabaseAdmin } from './supabase';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://faizaneraza-foundation.supabase.co';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummy_anon_key';

const BOOKS_IDB_NAME = 'faizan_books_blob_db';
const BOOKS_IDB_STORE = 'files';
const LS_PROGRESS_PREFIX = 'faizan_v2_reading_progress_';
const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isUuid(value: string): boolean {
  return UUID_REGEX.test(value);
}

function openBooksIDB(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') {
      resolve(null);
      return;
    }
    try {
      const req = indexedDB.open(BOOKS_IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(BOOKS_IDB_STORE)) {
          db.createObjectStore(BOOKS_IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveBlobToIndexedDB(key: string, blob: Blob): Promise<void> {
  const db = await openBooksIDB();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(BOOKS_IDB_STORE, 'readwrite');
      tx.objectStore(BOOKS_IDB_STORE).put(blob, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function getBlobFromIndexedDB(key: string): Promise<Blob | null> {
  const db = await openBooksIDB();
  if (!db) return null;
  return new Promise<Blob | null>((resolve) => {
    try {
      const tx = db.transaction(BOOKS_IDB_STORE, 'readonly');
      const req = tx.objectStore(BOOKS_IDB_STORE).get(key);
      req.onsuccess = () => resolve((req.result as Blob) || null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function deleteBlobFromIndexedDB(key: string): Promise<void> {
  const db = await openBooksIDB();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(BOOKS_IDB_STORE, 'readwrite');
      tx.objectStore(BOOKS_IDB_STORE).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export function sanitizeStorageFileName(fileName: string): string {
  return fileName
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Resumable file upload supporting Supabase TUS Storage for large PDFs and covers,
 * with local IndexedDB chunked fallback when running offline/without Supabase env.
 */
export async function uploadBookAssetResumable(
  bucket: 'books' | 'book-covers',
  file: File,
  onProgress?: (percent: number, uploadedBytes: number, totalBytes: number) => void
): Promise<{ storagePath: string; publicUrl?: string }> {
  const safeName = sanitizeStorageFileName(file.name || (bucket === 'books' ? 'book.pdf' : 'cover.png'));
  const objectPath = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}`;

  if (isSupabaseConfigured) {
    const { data: sessionData } = await supabaseAdmin.auth.getSession();
    const accessToken = sessionData?.session?.access_token;
    if (!accessToken) {
      throw new Error('Administrator session expired. Please sign in again.');
    }

    try {
      await new Promise<void>((resolve, reject) => {
        const upload = new tus.Upload(file, {
          endpoint: `${supabaseUrl}/storage/v1/upload/resumable`,
          retryDelays: [0, 1500, 3000, 5000],
          headers: {
            authorization: `Bearer ${accessToken}`,
            apikey: supabaseAnonKey,
            'x-upsert': 'true',
          },
          uploadDataDuringCreation: true,
          removeFingerprintOnSuccess: true,
          metadata: {
            bucketName: bucket,
            objectName: objectPath,
            contentType: file.type || (bucket === 'books' ? 'application/pdf' : 'image/png'),
            cacheControl: '3600',
          },
          chunkSize: 6 * 1024 * 1024,
          onError: (err) => reject(err),
          onProgress: (bytesUploaded, bytesTotal) => {
            const pct = bytesTotal > 0 ? Math.min(100, Math.round((bytesUploaded / bytesTotal) * 100)) : 0;
            onProgress?.(pct, bytesUploaded, bytesTotal);
          },
          onSuccess: () => {
            onProgress?.(100, file.size, file.size);
            resolve();
          },
        });

        upload.findPreviousUploads().then((prev) => {
          if (prev.length > 0) {
            upload.resumeFromPreviousUpload(prev[0]);
          }
          upload.start();
        });
      });
    } catch {
      // Fallback to standard Supabase SDK upload if TUS fails (e.g. strict proxy/CORS)
      onProgress?.(35, Math.round(file.size * 0.35), file.size);
      const { error } = await supabaseAdmin.storage.from(bucket).upload(objectPath, file, {
        cacheControl: '3600',
        upsert: true,
        contentType: file.type || (bucket === 'books' ? 'application/pdf' : 'image/png'),
      });
      if (error) throw error;
      onProgress?.(100, file.size, file.size);
    }

    if (bucket === 'book-covers') {
      const { data } = supabase.storage.from('book-covers').getPublicUrl(objectPath);
      return { storagePath: objectPath, publicUrl: data.publicUrl };
    }
    return { storagePath: objectPath };
  }

  // Offline / Local PWA fallback: save file bytes in IndexedDB with smooth progress reporting
  const total = Math.max(1, file.size);
  const chunkSteps = [20, 45, 70, 90];
  for (const pct of chunkSteps) {
    onProgress?.(pct, Math.round((total * pct) / 100), total);
    await new Promise((r) => setTimeout(r, 60));
  }
  const idbKey = `idb://${bucket}/${objectPath}`;
  await saveBlobToIndexedDB(idbKey, file);
  onProgress?.(100, total, total);
  return { storagePath: idbKey };
}

/**
 * Resolves a playable/renderable PDF URL or ArrayBuffer source without forcing downloads.
 * Uses Supabase Storage Signed URLs for uploaded PDFs, or IndexedDB Blob URLs offline.
 */
export async function resolveBookPdfUrl(
  book: BookItem,
  options?: { asAdmin?: boolean }
): Promise<{ url: string; revokeOnCleanup: boolean }> {
  const path = book.pdfStoragePath || '';

  if (path.startsWith('idb://')) {
    const blob = await getBlobFromIndexedDB(path);
    if (blob) {
      return { url: URL.createObjectURL(blob), revokeOnCleanup: true };
    }
  }

  if (book.pdfUrl && book.pdfUrl.startsWith('idb://')) {
    const blob = await getBlobFromIndexedDB(book.pdfUrl);
    if (blob) {
      return { url: URL.createObjectURL(blob), revokeOnCleanup: true };
    }
  }

  if (isSupabaseConfigured && path && !path.startsWith('idb://')) {
    const client = options?.asAdmin ? supabaseAdmin : supabase;
    const { data, error } = await client.storage.from('books').createSignedUrl(path, 3600);
    if (!error && data?.signedUrl) {
      return { url: data.signedUrl, revokeOnCleanup: false };
    }
  }

  if (book.pdfUrl && book.pdfUrl.trim()) {
    return { url: book.pdfUrl, revokeOnCleanup: false };
  }

  return { url: '/sample-book.pdf', revokeOnCleanup: false };
}

export async function resolveBookCoverUrl(book: BookItem): Promise<string> {
  if (book.coverStoragePath?.startsWith('idb://')) {
    const blob = await getBlobFromIndexedDB(book.coverStoragePath);
    if (blob) return URL.createObjectURL(blob);
  }
  if (book.coverUrl?.startsWith('idb://')) {
    const blob = await getBlobFromIndexedDB(book.coverUrl);
    if (blob) return URL.createObjectURL(blob);
  }
  if (isSupabaseConfigured && book.coverStoragePath && !book.coverStoragePath.startsWith('idb://')) {
    const { data } = supabase.storage.from('book-covers').getPublicUrl(book.coverStoragePath);
    if (data?.publicUrl) return data.publicUrl;
  }
  return book.coverUrl || '';
}

interface DbBookRow {
  id: string;
  title: string;
  author: string;
  description: string;
  category: string;
  language: string;
  pages_count: string;
  total_pages: number;
  current_study_pages?: string | null;
  pdf_storage_path?: string | null;
  cover_storage_path?: string | null;
  cover_url?: string | null;
  external_pdf_url?: string | null;
  file_size_bytes?: number | null;
  is_published: boolean;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

function mapDbRowToBook(row: DbBookRow): BookItem {
  const coverPublic =
    isSupabaseConfigured && row.cover_storage_path && !row.cover_storage_path.startsWith('idb://')
      ? supabase.storage.from('book-covers').getPublicUrl(row.cover_storage_path).data.publicUrl
      : '';
  return {
    id: row.id,
    title: row.title,
    author: row.author || '',
    description: row.description || '',
    category: row.category || 'Curriculum',
    language: (['en', 'ur', 'ar', 'hi'].includes(row.language) ? row.language : 'ur') as LanguageCode,
    pagesCount: row.pages_count || (row.total_pages ? `${row.total_pages} pp` : ''),
    totalPages: row.total_pages || 0,
    currentStudyPages: row.current_study_pages || undefined,
    pdfStoragePath: row.pdf_storage_path || undefined,
    coverStoragePath: row.cover_storage_path || undefined,
    coverUrl: row.cover_url || coverPublic || '',
    pdfUrl: row.external_pdf_url || '/sample-book.pdf',
    fileSizeBytes: row.file_size_bytes || undefined,
    isPublished: row.is_published,
    isFeatured: row.is_featured,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function fetchBooksFromBackend(asAdmin = false): Promise<BookItem[] | null> {
  if (!isSupabaseConfigured) return null;
  const client = asAdmin ? supabaseAdmin : supabase;
  const { data, error } = await client
    .from('books')
    .select('*')
    .order('created_at', { ascending: false });

  if (error || !data) return null;
  return (data as DbBookRow[]).map(mapDbRowToBook);
}

export async function saveBookRecordToBackend(
  book: BookItem,
  isNew: boolean
): Promise<BookItem | null> {
  if (!isSupabaseConfigured) return null;

  const payload = {
    title: book.title,
    author: book.author,
    description: book.description,
    category: book.category,
    language: book.language || 'ur',
    pages_count: book.pagesCount || (book.totalPages ? `${book.totalPages} pp` : ''),
    total_pages: book.totalPages || 0,
    current_study_pages: book.currentStudyPages || null,
    pdf_storage_path: book.pdfStoragePath || null,
    cover_storage_path: book.coverStoragePath || null,
    cover_url: book.coverUrl || null,
    external_pdf_url: book.pdfUrl || null,
    file_size_bytes: book.fileSizeBytes || 0,
    is_published: book.isPublished !== false,
    is_featured: Boolean(book.isFeatured),
    updated_at: new Date().toISOString(),
  };

  if (isNew || !isUuid(book.id)) {
    const { data, error } = await supabaseAdmin.from('books').insert(payload).select('*').single();
    if (error) throw error;
    return mapDbRowToBook(data as DbBookRow);
  }

  const { data, error } = await supabaseAdmin
    .from('books')
    .update(payload)
    .eq('id', book.id)
    .select('*')
    .single();
  if (error) throw error;
  return mapDbRowToBook(data as DbBookRow);
}

export async function deleteBookFromBackend(book: BookItem): Promise<void> {
  if (book.pdfStoragePath?.startsWith('idb://')) {
    await deleteBlobFromIndexedDB(book.pdfStoragePath);
  }
  if (book.coverStoragePath?.startsWith('idb://')) {
    await deleteBlobFromIndexedDB(book.coverStoragePath);
  }

  if (!isSupabaseConfigured) return;

  if (book.pdfStoragePath && !book.pdfStoragePath.startsWith('idb://')) {
    await supabaseAdmin.storage.from('books').remove([book.pdfStoragePath]);
  }
  if (book.coverStoragePath && !book.coverStoragePath.startsWith('idb://')) {
    await supabaseAdmin.storage.from('book-covers').remove([book.coverStoragePath]);
  }
  if (isUuid(book.id)) {
    const { error } = await supabaseAdmin.from('books').delete().eq('id', book.id);
    if (error) throw error;
  }
}

// ============================================================================
// Reading Progress & Bookmarks Persistence (Participant UUID-linked)
// ============================================================================
export function getLocalReadingProgressMap(
  participantId: string
): Record<string, ReadingProgressRecord> {
  try {
    const raw = localStorage.getItem(`${LS_PROGRESS_PREFIX}${participantId}`);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, ReadingProgressRecord>;
  } catch {
    return {};
  }
}

export function saveLocalReadingProgressMap(
  participantId: string,
  map: Record<string, ReadingProgressRecord>
): void {
  try {
    localStorage.setItem(`${LS_PROGRESS_PREFIX}${participantId}`, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

export async function fetchReadingProgressForParticipant(
  participantId: string
): Promise<Record<string, ReadingProgressRecord>> {
  const localMap = getLocalReadingProgressMap(participantId);
  if (!isSupabaseConfigured || !isUuid(participantId)) {
    return localMap;
  }

  try {
    const { data, error } = await supabase
      .from('reading_progress')
      .select('book_id, participant_id, last_page, total_pages, bookmarks, updated_at')
      .eq('participant_id', participantId);

    if (error || !data) return localMap;

    const merged: Record<string, ReadingProgressRecord> = { ...localMap };
    for (const row of data as Array<{
      book_id: string;
      participant_id: string;
      last_page: number;
      total_pages: number;
      bookmarks: number[];
      updated_at: string;
    }>) {
      merged[row.book_id] = {
        bookId: row.book_id,
        participantId: row.participant_id,
        lastPage: row.last_page,
        totalPages: row.total_pages,
        bookmarks: Array.isArray(row.bookmarks) ? row.bookmarks : [],
        updatedAt: row.updated_at,
      };
    }
    saveLocalReadingProgressMap(participantId, merged);
    return merged;
  } catch {
    return localMap;
  }
}

export async function persistReadingProgress(
  record: ReadingProgressRecord
): Promise<ReadingProgressRecord> {
  const existing = getLocalReadingProgressMap(record.participantId);
  const nextMap = { ...existing, [record.bookId]: record };
  saveLocalReadingProgressMap(record.participantId, nextMap);

  if (isSupabaseConfigured && isUuid(record.participantId) && isUuid(record.bookId)) {
    try {
      await supabase.rpc('upsert_reading_progress', {
        p_book_id: record.bookId,
        p_last_page: record.lastPage,
        p_total_pages: record.totalPages,
        p_bookmarks: record.bookmarks,
      });
    } catch {
      // Keep local mirror intact even if network temporarily unavailable
    }
  }
  return record;
}

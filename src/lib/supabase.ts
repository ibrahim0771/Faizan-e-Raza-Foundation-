import { createClient } from '@supabase/supabase-js';
import {
  ParticipantAwardRecord,
  ParticipantIdentity,
  ParticipantStatus,
} from '../types/app';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://faizaneraza-foundation.supabase.co';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummy_anon_key';

export const isSupabaseConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL &&
    import.meta.env.VITE_SUPABASE_ANON_KEY &&
    !import.meta.env.VITE_SUPABASE_URL.includes('dummy')
);

// Single authorized administrator email initially
export const AUTHORIZED_ADMIN_EMAIL = (
  import.meta.env.VITE_AUTHORIZED_ADMIN_EMAIL || 'admin@faizaneraza.org'
).toLowerCase();

// Public participant client (uses Supabase Anonymous Auth, isolated storage key)
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storageKey: 'sb-faizan-participant-auth',
    persistSession: true,
    autoRefreshToken: true,
  },
});

// Separate administrator client (isolated storage key so admin login never overwrites participant session)
export const supabaseAdmin = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storageKey: 'sb-faizan-admin-auth',
    persistSession: true,
    autoRefreshToken: true,
  },
});

export interface QuizSubmissionRecord {
  id: string;
  participant_id: string;
  session_id: string;
  session_number?: number;
  session_title?: string;
  participant_name: string;
  total_questions: number;
  correct_answers: number;
  incorrect_answers: number;
  points: number;
  accuracy: number;
  selected_option?: string;
  is_correct?: boolean;
  submitted_at: string;
  created_at?: string;
}

export interface AdminAuditLog {
  id: string;
  admin_user_id?: string;
  admin_email: string;
  action: string;
  target_table: string;
  target_id?: string;
  details?: Record<string, unknown>;
  created_at: string;
}

// ============================================================================
// IndexedDB Identity Mirror (Survives routine PWA updates; complements Supabase Session)
// ============================================================================
const IDB_NAME = 'faizan_e_raza_identity_db';
const IDB_STORE = 'identity_store';
const IDB_KEY = 'active_participant_session';

function openIdentityDB(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') {
      resolve(null);
      return;
    }
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveIdentityToIndexedDB(identity: ParticipantIdentity | null): Promise<void> {
  const db = await openIdentityDB();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      if (identity) {
        store.put(identity, IDB_KEY);
      } else {
        store.delete(IDB_KEY);
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function readIdentityFromIndexedDB(): Promise<ParticipantIdentity | null> {
  const db = await openIdentityDB();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(IDB_KEY);
      req.onsuccess = () => resolve((req.result as ParticipantIdentity) || null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

// ============================================================================
// UUID & Recovery Code Helpers
// ============================================================================
export function generateUUID(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function generateRecoveryCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const block = () =>
    Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return `FR-${block()}-${block()}`;
}

// ============================================================================
// Local Offline/Fallback Store (Keyed Strictly by Participant UUID)
// ============================================================================
const LOCAL_PARTICIPANTS_KEY = 'faizan_participants_registry_v2';
const LOCAL_SUBMISSIONS_KEY = 'faizan_quiz_submissions_db_v2';
const LOCAL_AWARDS_KEY = 'faizan_participant_awards_v2';
const LOCAL_AUDIT_KEY = 'faizan_admin_audit_logs_v2';
const LOCAL_AUTH_UID_KEY = 'faizan_anon_auth_uid_v2';

const SEED_PARTICIPANTS: ParticipantIdentity[] = [
  {
    id: '11111111-1111-4111-8111-111111111101',
    auth_user_id: 'aaaa1111-1111-4111-8111-111111111101',
    display_name: 'محمد فاروق قادری',
    city: 'Bareilly',
    recovery_code: 'FR-742A-91BC',
    status: 'active',
    total_points: 150,
    total_quizzes: 15,
    total_correct: 15,
    registration_date: new Date(Date.now() - 86400000 * 35).toISOString(),
    created_at: new Date(Date.now() - 86400000 * 35).toISOString(),
  },
  {
    id: '11111111-1111-4111-8111-111111111102',
    auth_user_id: 'aaaa1111-1111-4111-8111-111111111102',
    display_name: 'زبیر رضا خان',
    city: 'Lucknow',
    recovery_code: 'FR-883K-20MP',
    status: 'active',
    total_points: 140,
    total_quizzes: 15,
    total_correct: 14,
    registration_date: new Date(Date.now() - 86400000 * 28).toISOString(),
    created_at: new Date(Date.now() - 86400000 * 28).toISOString(),
  },
  {
    id: '11111111-1111-4111-8111-111111111103',
    auth_user_id: 'aaaa1111-1111-4111-8111-111111111103',
    display_name: 'غلام مصطفیٰ نوری',
    city: 'Patna',
    recovery_code: 'FR-319N-54QW',
    status: 'active',
    total_points: 130,
    total_quizzes: 14,
    total_correct: 13,
    registration_date: new Date(Date.now() - 86400000 * 20).toISOString(),
    created_at: new Date(Date.now() - 86400000 * 20).toISOString(),
  },
  {
    id: '11111111-1111-4111-8111-111111111104',
    auth_user_id: 'aaaa1111-1111-4111-8111-111111111104',
    display_name: 'سید علی اصغر رضوی',
    city: 'Delhi',
    recovery_code: 'FR-562R-89ZX',
    status: 'active',
    total_points: 110,
    total_quizzes: 12,
    total_correct: 11,
    registration_date: new Date(Date.now() - 86400000 * 14).toISOString(),
    created_at: new Date(Date.now() - 86400000 * 14).toISOString(),
  },
  {
    id: '11111111-1111-4111-8111-111111111105',
    auth_user_id: 'aaaa1111-1111-4111-8111-111111111105',
    display_name: 'عبد الحمید برکاتی',
    city: 'Jaipur',
    recovery_code: 'FR-904B-17VT',
    status: 'active',
    total_points: 100,
    total_quizzes: 12,
    total_correct: 10,
    registration_date: new Date(Date.now() - 86400000 * 9).toISOString(),
    created_at: new Date(Date.now() - 86400000 * 9).toISOString(),
  },
];

const SEED_SUBMISSIONS: QuizSubmissionRecord[] = [
  {
    id: 'sub-seed-1',
    participant_id: '11111111-1111-4111-8111-111111111101',
    session_id: 'session-41',
    session_number: 41,
    session_title: 'مسائلِ طہارت (قانونِ شریعت)',
    participant_name: 'محمد فاروق قادری',
    total_questions: 15,
    correct_answers: 15,
    incorrect_answers: 0,
    points: 150,
    accuracy: 100,
    selected_option: 'B',
    is_correct: true,
    submitted_at: new Date(Date.now() - 3600000 * 4).toISOString(),
  },
  {
    id: 'sub-seed-2',
    participant_id: '11111111-1111-4111-8111-111111111102',
    session_id: 'session-41',
    session_number: 41,
    session_title: 'مسائلِ طہارت (قانونِ شریعت)',
    participant_name: 'زبیر رضا خان',
    total_questions: 15,
    correct_answers: 14,
    incorrect_answers: 1,
    points: 140,
    accuracy: 93.3,
    selected_option: 'B',
    is_correct: true,
    submitted_at: new Date(Date.now() - 3600000 * 8).toISOString(),
  },
  {
    id: 'sub-seed-3',
    participant_id: '11111111-1111-4111-8111-111111111103',
    session_id: 'session-41',
    session_number: 41,
    session_title: 'مسائلِ طہارت (قانونِ شریعت)',
    participant_name: 'غلام مصطفیٰ نوری',
    total_questions: 14,
    correct_answers: 13,
    incorrect_answers: 1,
    points: 130,
    accuracy: 92.9,
    selected_option: 'B',
    is_correct: true,
    submitted_at: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
  {
    id: 'sub-seed-4',
    participant_id: '11111111-1111-4111-8111-111111111104',
    session_id: 'session-40',
    session_number: 40,
    session_title: 'آدابِ تلاوت (دررِ سخن)',
    participant_name: 'سید علی اصغر رضوی',
    total_questions: 12,
    correct_answers: 11,
    incorrect_answers: 1,
    points: 110,
    accuracy: 91.7,
    selected_option: 'A',
    is_correct: true,
    submitted_at: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'sub-seed-5',
    participant_id: '11111111-1111-4111-8111-111111111105',
    session_id: 'session-39',
    session_number: 39,
    session_title: 'فضائلِ درود شریف',
    participant_name: 'عبد الحمید برکاتی',
    total_questions: 12,
    correct_answers: 10,
    incorrect_answers: 2,
    points: 100,
    accuracy: 83.3,
    selected_option: 'C',
    is_correct: true,
    submitted_at: new Date(Date.now() - 86400000 * 9).toISOString(),
  },
];

const SEED_AWARDS: ParticipantAwardRecord[] = [
  {
    id: 'awd-seed-1',
    participant_id: '11111111-1111-4111-8111-111111111101',
    title: 'First Position — Monthly Study Circle',
    description: 'Secured 100% accuracy across 15 study sessions.',
    award_type: 'award',
    session_details: 'Silsila 14 Monthly Honor',
    awarded_by: 'Faizan-e-Raza Foundation',
    awarded_at: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: 'awd-seed-2',
    participant_id: '11111111-1111-4111-8111-111111111102',
    title: 'Certificate of Excellence',
    description: 'Consistent accuracy in Fiqh & Seerah studies.',
    award_type: 'certificate',
    session_details: 'Silsila 14 Distinction',
    awarded_by: 'Faizan-e-Raza Foundation',
    awarded_at: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
];

export function getLocalParticipants(): ParticipantIdentity[] {
  try {
    const raw = localStorage.getItem(LOCAL_PARTICIPANTS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  localStorage.setItem(LOCAL_PARTICIPANTS_KEY, JSON.stringify(SEED_PARTICIPANTS));
  return SEED_PARTICIPANTS;
}

export function saveLocalParticipants(list: ParticipantIdentity[]): void {
  localStorage.setItem(LOCAL_PARTICIPANTS_KEY, JSON.stringify(list));
}

export function getLocalSubmissions(): QuizSubmissionRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_SUBMISSIONS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  localStorage.setItem(LOCAL_SUBMISSIONS_KEY, JSON.stringify(SEED_SUBMISSIONS));
  return SEED_SUBMISSIONS;
}

export function saveLocalSubmissions(list: QuizSubmissionRecord[]): void {
  localStorage.setItem(LOCAL_SUBMISSIONS_KEY, JSON.stringify(list));
}

export function getLocalAwards(): ParticipantAwardRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_AWARDS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  localStorage.setItem(LOCAL_AWARDS_KEY, JSON.stringify(SEED_AWARDS));
  return SEED_AWARDS;
}

export function saveLocalAwards(list: ParticipantAwardRecord[]): void {
  localStorage.setItem(LOCAL_AWARDS_KEY, JSON.stringify(list));
}

export function getLocalAuditLogs(): AdminAuditLog[] {
  try {
    const raw = localStorage.getItem(LOCAL_AUDIT_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function recordAuditLog(
  log: Omit<AdminAuditLog, 'id' | 'created_at'>,
  useAdminClient = true
): Promise<void> {
  const newLog: AdminAuditLog = {
    ...log,
    id: 'audit-' + Date.now(),
    created_at: new Date().toISOString(),
  };

  const logs = getLocalAuditLogs();
  logs.unshift(newLog);
  localStorage.setItem(LOCAL_AUDIT_KEY, JSON.stringify(logs.slice(0, 300)));

  if (isSupabaseConfigured && useAdminClient) {
    try {
      await supabaseAdmin.from('admin_audit_logs').insert([newLog]);
    } catch {
      // handled server-side in RPCs as well
    }
  }
}

// ============================================================================
// Silent Supabase Anonymous Auth + Permanent Participant Identity Operations
// ============================================================================

export async function restoreParticipantIdentity(): Promise<ParticipantIdentity | null> {
  if (isSupabaseConfigured) {
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const session = sessionData?.session;
      if (session?.user) {
        const { data: profile, error } = await supabase
          .from('participants')
          .select('*')
          .eq('auth_user_id', session.user.id)
          .maybeSingle();

        if (!error && profile) {
          const typed = profile as ParticipantIdentity;
          await saveIdentityToIndexedDB(typed);
          return typed;
        }
      }
    } catch (err) {
      console.warn('Supabase session restore failed, checking IndexedDB backup:', err);
    }
  }

  // Fallback / offline restoration strictly by auth_user_id or IndexedDB UUID (NEVER by name)
  const idbIdentity = await readIdentityFromIndexedDB();
  if (idbIdentity) {
    const registry = getLocalParticipants();
    const matched = registry.find((p) => p.id === idbIdentity.id);
    if (matched) return matched;
    saveLocalParticipants([idbIdentity, ...registry]);
    return idbIdentity;
  }

  const savedUid = localStorage.getItem(LOCAL_AUTH_UID_KEY);
  if (savedUid) {
    const registry = getLocalParticipants();
    const matched = registry.find((p) => p.auth_user_id === savedUid);
    if (matched) {
      await saveIdentityToIndexedDB(matched);
      return matched;
    }
  }

  return null;
}

export async function registerSilentAnonymousParticipant(
  displayName: string,
  city = 'India'
): Promise<ParticipantIdentity> {
  const cleanName = displayName.trim();
  if (!cleanName) {
    throw new Error('Display name is required.');
  }

  if (isSupabaseConfigured) {
    // 1. Check existing Supabase Auth session or silently sign in anonymously
    let { data: sessionData } = await supabase.auth.getSession();
    if (!sessionData?.session) {
      const { data: anonData, error: anonErr } = await supabase.auth.signInAnonymously({
        options: { data: { display_name: cleanName } },
      });
      if (anonErr || !anonData.user) {
        throw new Error(anonErr?.message || 'Failed to establish anonymous session');
      }
    }

    // 2. Call idempotent server-side RPC to create or restore existing profile (prevents duplicates)
    const { data: rpcData, error: rpcErr } = await supabase.rpc('register_or_restore_participant', {
      p_display_name: cleanName,
      p_city: city,
    });

    if (rpcErr || !rpcData) {
      throw new Error(rpcErr?.message || 'Could not register participant profile');
    }

    const identity = rpcData as ParticipantIdentity;
    await saveIdentityToIndexedDB(identity);
    return identity;
  }

  // Local / Offline mode with strict UUID identity & duplicate prevention
  let authUid = localStorage.getItem(LOCAL_AUTH_UID_KEY);
  const registry = getLocalParticipants();

  if (authUid) {
    const existing = registry.find((p) => p.auth_user_id === authUid);
    if (existing) {
      await saveIdentityToIndexedDB(existing);
      return existing;
    }
  } else {
    authUid = generateUUID();
    localStorage.setItem(LOCAL_AUTH_UID_KEY, authUid);
  }

  const now = new Date().toISOString();
  const newParticipant: ParticipantIdentity = {
    id: generateUUID(),
    auth_user_id: authUid,
    display_name: cleanName,
    city: city.trim() || 'India',
    recovery_code: generateRecoveryCode(),
    status: 'active',
    total_points: 0,
    total_quizzes: 0,
    total_correct: 0,
    registration_date: now,
    created_at: now,
    updated_at: now,
  };

  saveLocalParticipants([newParticipant, ...registry]);
  await saveIdentityToIndexedDB(newParticipant);

  // Welcome achievement linked to UUID
  const awards = getLocalAwards();
  saveLocalAwards([
    {
      id: generateUUID(),
      participant_id: newParticipant.id,
      title: 'Community Member',
      description: 'Joined the Faizan-e-Raza Foundation daily study circle.',
      award_type: 'achievement',
      session_details: 'Onboarding Milestone',
      awarded_by: 'Faizan-e-Raza Foundation',
      awarded_at: now,
    },
    ...awards,
  ]);

  return newParticipant;
}

export async function recoverIdentityByCode(code: string): Promise<ParticipantIdentity> {
  const normalized = code.trim().toUpperCase();
  if (!normalized) throw new Error('Please enter a recovery code.');

  if (isSupabaseConfigured) {
    let { data: sessionData } = await supabase.auth.getSession();
    if (!sessionData?.session) {
      const { error: anonErr } = await supabase.auth.signInAnonymously();
      if (anonErr) throw new Error(anonErr.message);
    }

    const { data, error } = await supabase.rpc('recover_participant_by_code', {
      p_recovery_code: normalized,
    });
    if (error || !data) {
      throw new Error(error?.message || 'Invalid recovery code.');
    }
    const recovered = data as ParticipantIdentity;
    await saveIdentityToIndexedDB(recovered);
    return recovered;
  }

  const registry = getLocalParticipants();
  const found = registry.find(
    (p) => p.recovery_code.toUpperCase() === normalized && p.status !== 'archived'
  );
  if (!found) {
    throw new Error('No participant profile found with that recovery code.');
  }
  localStorage.setItem(LOCAL_AUTH_UID_KEY, found.auth_user_id);
  await saveIdentityToIndexedDB(found);
  return found;
}

export async function updateMyDisplayNameOnly(
  participantId: string,
  displayName: string,
  city?: string
): Promise<ParticipantIdentity | null> {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.rpc('update_my_participant_profile', {
      p_display_name: displayName.trim(),
      p_city: city?.trim() || null,
    });
    if (!error && data) {
      const updated = data as ParticipantIdentity;
      await saveIdentityToIndexedDB(updated);
      return updated;
    }
  }

  const registry = getLocalParticipants();
  let updatedItem: ParticipantIdentity | null = null;
  const next = registry.map((p) => {
    if (p.id !== participantId) return p;
    updatedItem = {
      ...p,
      display_name: displayName.trim() || p.display_name,
      city: city?.trim() || p.city,
      updated_at: new Date().toISOString(),
    };
    return updatedItem;
  });
  saveLocalParticipants(next);
  if (updatedItem) await saveIdentityToIndexedDB(updatedItem);
  return updatedItem;
}

export function recalculateLocalParticipantStats(participantId: string): ParticipantIdentity | null {
  const subs = getLocalSubmissions().filter((s) => s.participant_id === participantId);
  const totalPoints = subs.reduce((acc, s) => acc + s.points, 0);
  const totalQuizzes = subs.reduce((acc, s) => acc + (s.total_questions || 1), 0);
  const totalCorrect = subs.reduce((acc, s) => acc + s.correct_answers, 0);

  let updatedItem: ParticipantIdentity | null = null;
  const registry = getLocalParticipants().map((p) => {
    if (p.id !== participantId) return p;
    updatedItem = {
      ...p,
      total_points: totalPoints,
      total_quizzes: totalQuizzes,
      total_correct: totalCorrect,
      updated_at: new Date().toISOString(),
    };
    return updatedItem;
  });
  saveLocalParticipants(registry);
  return updatedItem;
}

export function updateLocalParticipantStatus(
  participantId: string,
  status: ParticipantStatus
): ParticipantIdentity | null {
  let updatedItem: ParticipantIdentity | null = null;
  const registry = getLocalParticipants().map((p) => {
    if (p.id !== participantId) return p;
    updatedItem = { ...p, status, updated_at: new Date().toISOString() };
    return updatedItem;
  });
  saveLocalParticipants(registry);
  return updatedItem;
}

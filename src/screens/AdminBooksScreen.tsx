import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  Image as ImageIcon,
  Plus,
  Search,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { AdminShell, ConfirmDialog } from '../components/AdminShell';
import { useApp } from '../context/AppContext';
import { resolveBookCoverUrl } from '../lib/bookService';
import { BookItem, LanguageCode } from '../types/app';

const LANGUAGE_BADGE_MAP: Record<LanguageCode, string> = {
  ur: 'اردو / Urdu',
  ar: 'العربية / Arabic',
  en: 'English',
  hi: 'हिन्दी / Hindi',
};

const CATEGORIES = [
  'Daily Quiz Curriculum',
  'Seerah & Fiqh',
  'Aqeedah & Beliefs',
  'Tafseer & Hadith',
  'Reformative & Ethics',
  'Literature & History',
];

const BookCoverThumb: React.FC<{ book: BookItem }> = ({ book }) => {
  const [resolvedUrl, setResolvedUrl] = useState(book.coverUrl);

  useEffect(() => {
    let active = true;
    resolveBookCoverUrl(book).then((url) => {
      if (active && url) setResolvedUrl(url);
    });
    return () => {
      active = false;
    };
  }, [book]);

  if (!resolvedUrl) {
    return (
      <div className="w-12 h-16 rounded-md bg-soft-green border border-border-subtle flex items-center justify-center shrink-0 text-deep-emerald">
        <BookOpen className="w-5 h-5" />
      </div>
    );
  }
  return (
    <img
      src={resolvedUrl}
      alt={book.title}
      className="w-12 h-16 rounded-md object-cover border border-border-subtle bg-warm-ivory shrink-0"
    />
  );
};

export const AdminBooksScreen: React.FC = () => {
  const {
    books,
    saveBookWithAssets,
    toggleBookPublished,
    toggleBookFeatured,
    deleteBookWithAssets,
    openBookReader,
    adminT,
    adminIsRtl,
  } = useApp();

  const [editingBook, setEditingBook] = useState<BookItem | null>(null);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('Daily Quiz Curriculum');
  const [language, setLanguage] = useState<LanguageCode>('ur');
  const [pagesCount, setPagesCount] = useState('');
  const [totalPages, setTotalPages] = useState<number>(0);
  const [currentStudyPages, setCurrentStudyPages] = useState('');
  const [description, setDescription] = useState('');
  const [isPublished, setIsPublished] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);

  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreviewUrl, setCoverPreviewUrl] = useState('');
  const [externalPdfUrl, setExternalPdfUrl] = useState('');

  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStage, setUploadStage] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [langFilter, setLangFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  useEffect(() => {
    if (!coverFile) return;
    const objUrl = URL.createObjectURL(coverFile);
    setCoverPreviewUrl(objUrl);
    return () => URL.revokeObjectURL(objUrl);
  }, [coverFile]);

  const resetForm = () => {
    setEditingBook(null);
    setTitle('');
    setAuthor('');
    setCategory('Daily Quiz Curriculum');
    setLanguage('ur');
    setPagesCount('');
    setTotalPages(0);
    setCurrentStudyPages('');
    setDescription('');
    setIsPublished(true);
    setIsFeatured(false);
    setPdfFile(null);
    setCoverFile(null);
    setCoverPreviewUrl('');
    setExternalPdfUrl('');
    setUploadProgress(0);
    setUploadStage('');
  };

  const loadForEdit = (book: BookItem) => {
    setEditingBook(book);
    setTitle(book.title);
    setAuthor(book.author);
    setCategory(book.category || 'Daily Quiz Curriculum');
    setLanguage(book.language || 'ur');
    setPagesCount(book.pagesCount || '');
    setTotalPages(book.totalPages || 0);
    setCurrentStudyPages(book.currentStudyPages || '');
    setDescription(book.description || '');
    setIsPublished(book.isPublished !== false);
    setIsFeatured(Boolean(book.isFeatured));
    setPdfFile(null);
    setCoverFile(null);
    setCoverPreviewUrl(book.coverUrl || '');
    setExternalPdfUrl(book.pdfUrl && !book.pdfUrl.startsWith('idb://') ? book.pdfUrl : '');
    setFeedback(null);
    resolveBookCoverUrl(book).then((url) => {
      if (url) setCoverPreviewUrl(url);
    });
  };

  const handleSaveBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setFeedback(null);
    setIsUploading(true);
    setUploadProgress(5);
    setUploadStage(pdfFile ? 'PDF' : 'Metadata');

    try {
      const saved = await saveBookWithAssets({
        existing: editingBook || undefined,
        title,
        author,
        description,
        category,
        language,
        pagesCount,
        totalPages: totalPages || parseInt(pagesCount, 10) || 0,
        currentStudyPages,
        isPublished,
        isFeatured,
        pdfFile,
        coverFile,
        externalPdfUrl: externalPdfUrl.trim() || undefined,
        onProgress: (pct, stage) => {
          setUploadProgress(pct);
          setUploadStage(stage);
        },
      });
      setUploadProgress(100);
      setFeedback({ type: 'success', msg: adminT.uploadSuccessMsg });
      loadForEdit(saved);
    } catch (err) {
      setFeedback({
        type: 'error',
        msg: err instanceof Error ? err.message : adminT.uploadErrorMsg,
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handlePreviewDraftPdf = () => {
    let previewUrl = externalPdfUrl.trim() || editingBook?.pdfUrl || '/sample-book.pdf';
    if (pdfFile) {
      previewUrl = URL.createObjectURL(pdfFile);
    }
    const previewDraft: BookItem = {
      id: editingBook?.id || 'preview-draft',
      title: title.trim() || 'Draft Book Preview',
      author: author.trim() || 'Faizan-e-Raza Foundation',
      category,
      language,
      pagesCount: pagesCount || 'Preview',
      totalPages,
      description,
      coverUrl: coverPreviewUrl,
      pdfUrl: previewUrl,
      pdfStoragePath: pdfFile ? undefined : editingBook?.pdfStoragePath,
      isPublished: false,
    };
    openBookReader(previewDraft.id, previewDraft);
  };

  const filteredBooks = books.filter((b) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
    const matchesLang = langFilter === 'all' || (b.language || 'ur') === langFilter;
    const isPub = b.isPublished !== false;
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'published' && isPub) ||
      (statusFilter === 'draft' && !isPub);
    return matchesSearch && matchesLang && matchesStatus;
  });

  const headingCls = adminIsRtl ? 'font-urdu-heading leading-[1.85] py-0.5' : '';

  return (
    <AdminShell title={adminT.booksMgmtTitle} subtitle={adminT.booksMgmtSub}>
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Upload / Edit Form */}
        <form
          onSubmit={handleSaveBook}
          className="xl:col-span-5 bg-white border border-border-subtle rounded-card p-5 shadow-card space-y-4 h-fit"
        >
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-border-subtle">
            <h2 className={`text-base font-bold text-primary-text flex items-center gap-2 ${headingCls}`}>
              {editingBook ? (
                <Edit3 className="w-4 h-4 text-deep-emerald shrink-0" />
              ) : (
                <Plus className="w-4 h-4 text-deep-emerald shrink-0" />
              )}
              <span>{editingBook ? adminT.editBookDetails : adminT.uploadNewBook}</span>
            </h2>
            {editingBook && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-semibold text-deep-emerald underline hover:opacity-80"
              >
                {adminT.cancelEdit}
              </button>
            )}
          </div>

          {feedback && (
            <div
              className={`rounded-control p-3 text-xs font-medium flex items-start gap-2 border ${
                feedback.type === 'success'
                  ? 'bg-soft-green border-sage-green/40 text-deep-emerald'
                  : 'bg-red-50 border-red-200 text-red-700'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>{feedback.msg}</span>
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-secondary-text block mb-1">
              {adminT.titleLabel} *
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Bahar-e-Shariat Vol. 2"
              className="w-full rounded-control border border-border-subtle px-3 py-2 text-sm bg-warm-ivory/60 focus:outline-none focus:border-sage-green"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-secondary-text block mb-1">
                {adminT.bookAuthorLabel}
              </label>
              <input
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Author name"
                className="w-full rounded-control border border-border-subtle px-3 py-2 text-sm bg-warm-ivory/60 focus:outline-none focus:border-sage-green"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-secondary-text block mb-1">
                {adminT.bookLanguageLabel}
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="w-full rounded-control border border-border-subtle px-3 py-2 text-sm bg-warm-ivory/60 focus:outline-none focus:border-sage-green"
              >
                <option value="ur">Urdu (اردو)</option>
                <option value="ar">Arabic (العربية)</option>
                <option value="en">English</option>
                <option value="hi">Hindi (हिन्दी)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-secondary-text block mb-1">
                {adminT.bookCategoryLabel}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-control border border-border-subtle px-3 py-2 text-sm bg-warm-ivory/60 focus:outline-none focus:border-sage-green"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-secondary-text block mb-1">
                {adminT.bookPagesLabel}
              </label>
              <input
                value={pagesCount}
                onChange={(e) => setPagesCount(e.target.value)}
                placeholder="e.g., 320 pp"
                className="w-full rounded-control border border-border-subtle px-3 py-2 text-sm bg-warm-ivory/60 focus:outline-none focus:border-sage-green"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-secondary-text block mb-1">
              {adminT.bookStudyPagesLabel}
            </label>
            <input
              value={currentStudyPages}
              onChange={(e) => setCurrentStudyPages(e.target.value)}
              placeholder="e.g., pp. 42–58"
              className="w-full rounded-control border border-border-subtle px-3 py-2 text-sm bg-warm-ivory/60 focus:outline-none focus:border-sage-green"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-secondary-text block mb-1">
              {adminT.descriptionContentLabel}
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={adminT.contentPlaceholder}
              className="w-full rounded-control border border-border-subtle px-3 py-2 text-sm bg-warm-ivory/60 focus:outline-none focus:border-sage-green"
            />
          </div>

          {/* PDF File Upload (Resumable) */}
          <div className="rounded-control border border-dashed border-sage-green/60 bg-soft-green/40 p-3.5 space-y-2">
            <label className="text-xs font-semibold text-deep-emerald flex items-center gap-1.5">
              <FileText className="w-4 h-4 shrink-0" />
              <span>{editingBook ? adminT.replacePdfFile : adminT.uploadPdfFile}</span>
            </label>
            <label className="inline-flex items-center gap-2 px-3 py-2 rounded-control bg-white border border-border-subtle text-xs font-semibold text-deep-emerald cursor-pointer hover:bg-soft-green transition-colors">
              <Upload className="w-3.5 h-3.5" />
              <span>{pdfFile ? pdfFile.name : editingBook ? adminT.replacePdfFile : 'Choose PDF File'}</span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
              />
            </label>
            {pdfFile && (
              <p className="text-[11px] text-secondary-text">
                {adminT.pdfSelectedLabel} <strong>{pdfFile.name}</strong> (
                {(pdfFile.size / (1024 * 1024)).toFixed(2)} MB)
              </p>
            )}
            <div className="pt-1">
              <label className="text-[11px] font-medium text-secondary-text block mb-1">
                {adminT.pdfLink} ({adminT.externalUrlLabel})
              </label>
              <input
                value={externalPdfUrl}
                onChange={(e) => setExternalPdfUrl(e.target.value)}
                placeholder="/sample-book.pdf or https://..."
                className="w-full rounded-control border border-border-subtle px-2.5 py-1.5 text-xs bg-white focus:outline-none focus:border-sage-green"
              />
            </div>
          </div>

          {/* Cover Image Upload */}
          <div className="rounded-control border border-border-subtle bg-warm-ivory/60 p-3.5 flex items-center gap-3">
            {coverPreviewUrl ? (
              <img
                src={coverPreviewUrl}
                alt="Cover preview"
                className="w-14 h-20 rounded-md object-cover border border-border-subtle bg-white shrink-0"
              />
            ) : (
              <div className="w-14 h-20 rounded-md bg-white border border-border-subtle flex items-center justify-center text-secondary-text shrink-0">
                <ImageIcon className="w-5 h-5" />
              </div>
            )}
            <div className="min-w-0 flex-1 space-y-1.5">
              <p className="text-xs font-semibold text-primary-text">
                {editingBook ? adminT.replaceCoverImage : adminT.uploadCoverImage}
              </p>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-control bg-white border border-border-subtle text-xs font-semibold text-deep-emerald cursor-pointer hover:bg-soft-green">
                <Upload className="w-3.5 h-3.5" />
                <span>{adminT.uploadPhoto}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setCoverFile(e.target.files?.[0] || null)}
                />
              </label>
              {!coverPreviewUrl && (
                <p className="text-[11px] text-secondary-text">{adminT.noCoverUploaded}</p>
              )}
            </div>
          </div>

          {/* Publish & Featured Switches */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <label className="flex items-center justify-between gap-2 rounded-control border border-border-subtle px-3 py-2.5 cursor-pointer bg-warm-ivory/40">
              <span className="text-xs font-semibold text-primary-text">{adminT.publishedBadge}</span>
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="accent-deep-emerald w-4 h-4"
              />
            </label>
            <label className="flex items-center justify-between gap-2 rounded-control border border-border-subtle px-3 py-2.5 cursor-pointer bg-warm-ivory/40">
              <span className="text-xs font-semibold text-primary-text">{adminT.featuredBadge}</span>
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="accent-antique-gold w-4 h-4"
              />
            </label>
          </div>

          {isUploading && (
            <div className="space-y-1.5 bg-soft-green/60 rounded-control p-3 border border-sage-green/40">
              <div className="flex items-center justify-between text-xs font-semibold text-deep-emerald">
                <span>
                  {adminT.uploadingProgressLabel} ({uploadStage})
                </span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="h-2 rounded-full bg-white overflow-hidden">
                <div
                  className="h-full bg-deep-emerald transition-all duration-200"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={handlePreviewDraftPdf}
              className="flex-1 min-w-[160px] py-2.5 px-3 rounded-control border border-deep-emerald text-deep-emerald font-semibold text-xs hover:bg-soft-green flex items-center justify-center gap-1.5 transition-colors"
            >
              <Eye className="w-4 h-4 shrink-0" />
              <span>{adminT.previewBeforePublishBtn}</span>
            </button>
            <button
              type="submit"
              disabled={isUploading}
              className="flex-1 min-w-[160px] py-2.5 px-4 rounded-control bg-deep-emerald text-white font-semibold text-sm hover:bg-deep-emerald/90 disabled:opacity-60 transition-colors"
            >
              {editingBook ? adminT.saveChanges : adminT.publishWord}
            </button>
          </div>
        </form>

        {/* Books Catalog Table / Cards */}
        <div className="xl:col-span-7 bg-white border border-border-subtle rounded-card p-5 shadow-card space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className={`text-base font-bold text-primary-text ${headingCls}`}>
                {adminT.publishedCatalog}
              </h2>
              <p className="text-xs text-secondary-text">
                {filteredBooks.length} {adminT.booksCatalogCount}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="relative sm:col-span-1">
              <Search className="w-4 h-4 text-secondary-text absolute top-1/2 -translate-y-1/2 start-3" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={adminT.searchBooksAdminPlaceholder}
                className="w-full rounded-control border border-border-subtle ps-9 pe-3 py-2 text-xs bg-warm-ivory/60 focus:outline-none focus:border-sage-green"
              />
            </div>
            <select
              value={langFilter}
              onChange={(e) => setLangFilter(e.target.value)}
              className="rounded-control border border-border-subtle px-3 py-2 text-xs bg-warm-ivory/60 focus:outline-none focus:border-sage-green"
            >
              <option value="all">{adminT.filterAllLanguages}</option>
              <option value="ur">Urdu (اردو)</option>
              <option value="ar">Arabic (العربية)</option>
              <option value="en">English</option>
              <option value="hi">Hindi (हिन्दी)</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | 'published' | 'draft')}
              className="rounded-control border border-border-subtle px-3 py-2 text-xs bg-warm-ivory/60 focus:outline-none focus:border-sage-green"
            >
              <option value="all">{adminT.filterAllStatus}</option>
              <option value="published">{adminT.filterPublishedOnly}</option>
              <option value="draft">{adminT.filterDraftsOnly}</option>
            </select>
          </div>

          <div className="space-y-2.5">
            {filteredBooks.length === 0 ? (
              <div className="rounded-control bg-warm-ivory border border-border-subtle p-8 text-center text-sm text-secondary-text">
                {adminT.noBooksAdminMsg}
              </div>
            ) : (
              filteredBooks.map((book) => {
                const isPub = book.isPublished !== false;
                return (
                  <div
                    key={book.id}
                    className="rounded-control border border-border-subtle p-3.5 bg-warm-ivory/30 hover:bg-soft-green/25 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <BookCoverThumb book={book} />
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                              isPub
                                ? 'bg-soft-green text-deep-emerald'
                                : 'bg-amber-50 text-amber-800 border border-amber-200'
                            }`}
                          >
                            {isPub ? adminT.publishedBadge : adminT.draftUnpublishedBadge}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-white border border-border-subtle text-[11px] font-medium text-secondary-text">
                            {LANGUAGE_BADGE_MAP[book.language || 'ur']}
                          </span>
                          {book.isFeatured && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-antique-gold/15 text-antique-gold border border-antique-gold/40 text-[11px] font-semibold">
                              <Star className="w-3 h-3 fill-current" />
                              {adminT.featuredBadge}
                            </span>
                          )}
                        </div>
                        <p className="font-bold text-sm text-primary-text truncate">{book.title}</p>
                        <p className="text-xs text-secondary-text truncate">
                          {book.author} • {book.category}
                          {book.pagesCount ? ` • ${book.pagesCount}` : ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => openBookReader(book.id, book)}
                        className="px-2.5 py-1.5 rounded-control bg-deep-emerald text-white text-xs font-semibold inline-flex items-center gap-1 hover:bg-deep-emerald/90"
                        title="Preview PDF"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void toggleBookFeatured(book.id)}
                        className={`p-1.5 rounded-control border text-xs ${
                          book.isFeatured
                            ? 'bg-antique-gold/15 border-antique-gold/50 text-antique-gold'
                            : 'bg-white border-border-subtle text-secondary-text hover:text-antique-gold'
                        }`}
                        title={adminT.featuredBookLabel}
                      >
                        <Star className={`w-4 h-4 ${book.isFeatured ? 'fill-current' : ''}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => void toggleBookPublished(book.id)}
                        className="px-2.5 py-1.5 rounded-control bg-white border border-border-subtle text-xs font-semibold text-primary-text hover:bg-soft-green inline-flex items-center gap-1"
                        title={isPub ? adminT.unpublishBookBtn : adminT.publishBookBtn}
                      >
                        {isPub ? (
                          <EyeOff className="w-3.5 h-3.5 text-secondary-text" />
                        ) : (
                          <Eye className="w-3.5 h-3.5 text-deep-emerald" />
                        )}
                        <span>{isPub ? adminT.unpublishBookBtn : adminT.publishBookBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => loadForEdit(book)}
                        className="p-1.5 rounded-control bg-soft-green text-deep-emerald hover:bg-sage-green/30"
                        title={adminT.editBtn}
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTargetId(book.id)}
                        className="p-1.5 rounded-control bg-red-50 text-red-700 hover:bg-red-100"
                        title={adminT.deleteBtn}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(deleteTargetId)}
        title={adminT.deleteBookTitle}
        message={adminT.deleteBookMsg}
        confirmLabel={adminT.confirmDelete}
        onCancel={() => setDeleteTargetId(null)}
        onConfirm={() => {
          if (deleteTargetId) {
            void deleteBookWithAssets(deleteTargetId);
          }
          setDeleteTargetId(null);
        }}
      />
    </AdminShell>
  );
};

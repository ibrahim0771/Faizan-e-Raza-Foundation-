import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { GlobalWorkerOptions, getDocument, PDFDocumentProxy } from 'pdfjs-dist';
import pdfjsWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { useApp } from '../context/AppContext';
import { resolveBookPdfUrl } from '../lib/bookService';
import { BookItem } from '../types/app';

GlobalWorkerOptions.workerSrc = pdfjsWorkerUrl;

interface InAppPdfReaderProps {
  book: BookItem;
  onClose: () => void;
}

export const InAppPdfReader: React.FC<InAppPdfReaderProps> = ({ book, onClose }) => {
  const {
    t,
    language,
    isRtl,
    isAdminAuthenticated,
    readingProgressMap,
    updateBookReadingProgress,
    toggleBookPageBookmark,
  } = useApp();

  const savedProgress = readingProgressMap[book.id];
  const initialRtlBook = book.language === 'ur' || book.language === 'ar';

  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const renderTaskRef = useRef<{ cancel: () => void } | null>(null);

  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [totalPages, setTotalPages] = useState<number>(
    savedProgress?.totalPages || book.totalPages || 1
  );
  const [currentPage, setCurrentPage] = useState<number>(savedProgress?.lastPage || 1);
  const [pageInput, setPageInput] = useState<string>(String(savedProgress?.lastPage || 1));
  const [scaleMode, setScaleMode] = useState<'fit' | 'manual'>('fit');
  const [zoomScale, setZoomScale] = useState<number>(1.0);
  const [containerWidth, setContainerWidth] = useState<number>(720);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [rtlBookMode, setRtlBookMode] = useState<boolean>(initialRtlBook);
  const [showBookmarksBar, setShowBookmarksBar] = useState<boolean>(false);
  const [isLoadingDoc, setIsLoadingDoc] = useState<boolean>(true);
  const [isRenderingPage, setIsRenderingPage] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const bookmarks = savedProgress?.bookmarks || [];
  const isCurrentBookmarked = bookmarks.includes(currentPage);
  const isUrduUi = language === 'ur';

  // Observe stage width for responsive portrait/landscape resizing
  useEffect(() => {
    const updateWidth = () => {
      if (stageRef.current) {
        const w = stageRef.current.clientWidth;
        if (w > 120) setContainerWidth(w);
      }
    };
    updateWidth();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateWidth) : null;
    if (ro && stageRef.current) ro.observe(stageRef.current);
    window.addEventListener('resize', updateWidth);
    window.addEventListener('orientationchange', updateWidth);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateWidth);
      window.removeEventListener('orientationchange', updateWidth);
    };
  }, []);

  // Load PDF document via PDF.js without prompting browser download
  useEffect(() => {
    let active = true;
    let objectUrlToRevoke: string | null = null;
    let loadingTask: ReturnType<typeof getDocument> | null = null;

    const load = async () => {
      setIsLoadingDoc(true);
      setLoadError(null);
      try {
        const source = await resolveBookPdfUrl(book, { asAdmin: isAdminAuthenticated });
        if (!active) return;
        if (source.revokeOnCleanup) {
          objectUrlToRevoke = source.url;
        }
        loadingTask = getDocument({
          url: source.url,
          withCredentials: false,
        });
        const doc = await loadingTask.promise;
        if (!active) {
          await loadingTask.destroy();
          return;
        }
        setPdfDoc(doc);
        setTotalPages(doc.numPages);
        const startPage = Math.min(Math.max(1, savedProgress?.lastPage || 1), doc.numPages);
        setCurrentPage(startPage);
        setPageInput(String(startPage));
        updateBookReadingProgress(book.id, startPage, doc.numPages);
      } catch {
        if (active) {
          setLoadError(t.pdfErrorMessage);
        }
      } finally {
        if (active) setIsLoadingDoc(false);
      }
    };

    void load();

    return () => {
      active = false;
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // ignore
        }
      }
      if (loadingTask) {
        void loadingTask.destroy();
      }
      if (objectUrlToRevoke) {
        URL.revokeObjectURL(objectUrlToRevoke);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [book.id, book.pdfUrl, book.pdfStoragePath]);

  // Render active page onto high-DPI canvas
  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;
    let cancelled = false;

    const renderPage = async () => {
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // ignore
        }
      }
      setIsRenderingPage(true);
      try {
        const page = await pdfDoc.getPage(currentPage);
        if (cancelled || !canvasRef.current) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const availableWidth = Math.max(260, containerWidth - 28);
        const fitScale = Math.min(2.2, Math.max(0.5, availableWidth / baseViewport.width));
        const effectiveScale = scaleMode === 'fit' ? fitScale : zoomScale;

        const viewport = page.getViewport({ scale: effectiveScale });
        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const task = page.render({ canvasContext: ctx, canvas, viewport });
        renderTaskRef.current = task;
        await task.promise;
      } catch {
        // Ignore expected render cancellation when quickly flipping pages
      } finally {
        if (!cancelled) setIsRenderingPage(false);
      }
    };

    void renderPage();
    return () => {
      cancelled = true;
    };
  }, [pdfDoc, currentPage, containerWidth, scaleMode, zoomScale]);

  const goToPage = useCallback(
    (nextPage: number) => {
      const clamped = Math.min(Math.max(1, nextPage), totalPages);
      setCurrentPage(clamped);
      setPageInput(String(clamped));
      updateBookReadingProgress(book.id, clamped, totalPages);
    },
    [book.id, totalPages, updateBookReadingProgress]
  );

  const handleZoomIn = () => {
    setScaleMode('manual');
    setZoomScale((z) => Math.min(2.6, Number((z + 0.18).toFixed(2))));
  };

  const handleZoomOut = () => {
    setScaleMode('manual');
    setZoomScale((z) => Math.max(0.55, Number((z - 0.18).toFixed(2))));
  };

  const handleFitWidth = () => {
    setScaleMode('fit');
    setZoomScale(1.0);
  };

  const toggleFullscreen = async () => {
    const nextState = !isFullscreen;
    try {
      if (nextState && containerRef.current?.requestFullscreen) {
        await containerRef.current.requestFullscreen();
      } else if (!nextState && document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // CSS fixed inset-0 overlay handles mobile Safari/PWA seamlessly
    }
    setIsFullscreen(nextState);
  };

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === 'ArrowRight') {
        if (rtlBookMode) goToPage(currentPage - 1);
        else goToPage(currentPage + 1);
      } else if (e.key === 'ArrowLeft') {
        if (rtlBookMode) goToPage(currentPage + 1);
        else goToPage(currentPage - 1);
      } else if (e.key === 'Escape' && !isFullscreen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentPage, goToPage, isFullscreen, onClose, rtlBookMode]);

  const progressPct = totalPages > 0 ? Math.round((currentPage / totalPages) * 100) : 0;

  return (
    <div
      ref={containerRef}
      dir={isRtl ? 'rtl' : 'ltr'}
      lang={language}
      className={`fixed inset-0 z-50 flex flex-col bg-[#EDF2ED] text-primary-text ${
        isFullscreen ? 'h-screen w-screen' : ''
      }`}
    >
      {/* Top Reader Toolbar */}
      <header className="bg-white/95 backdrop-blur border-b border-border-subtle px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 shrink-0 shadow-sm">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-control bg-soft-green text-deep-emerald flex items-center justify-center shrink-0 hover:bg-sage-green/25 transition-colors"
            aria-label={t.closeReaderBtn}
          >
            <X className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h1
              className={`text-sm sm:text-base font-bold text-primary-text truncate ${
                isUrduUi ? 'font-urdu-heading py-0.5' : ''
              }`}
            >
              {book.title}
            </h1>
            <p className="text-[11px] text-secondary-text truncate">
              {t.pageLabel} {currentPage} {t.ofLabel} {totalPages} • {progressPct}%
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* RTL / LTR Book Direction Toggle */}
          <button
            type="button"
            onClick={() => setRtlBookMode((v) => !v)}
            className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-control border text-xs font-semibold transition-colors ${
              rtlBookMode
                ? 'bg-soft-green border-sage-green text-deep-emerald'
                : 'bg-white border-border-subtle text-secondary-text'
            }`}
            title={rtlBookMode ? t.rtlReadingToggle : t.ltrReadingToggle}
          >
            {rtlBookMode ? 'RTL' : 'LTR'}
          </button>

          {/* Zoom Controls */}
          <div className="flex items-center rounded-control border border-border-subtle bg-warm-ivory overflow-hidden">
            <button
              type="button"
              onClick={handleZoomOut}
              className="p-1.5 sm:px-2 text-primary-text hover:bg-soft-green transition-colors"
              title={t.zoomOutLabel}
              aria-label={t.zoomOutLabel}
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleFitWidth}
              className="px-2 py-1 text-[11px] font-semibold text-deep-emerald border-x border-border-subtle hover:bg-soft-green"
              title={t.fitWidthLabel}
            >
              {scaleMode === 'fit' ? 'Fit' : `${Math.round(zoomScale * 100)}%`}
            </button>
            <button
              type="button"
              onClick={handleZoomIn}
              className="p-1.5 sm:px-2 text-primary-text hover:bg-soft-green transition-colors"
              title={t.zoomInLabel}
              aria-label={t.zoomInLabel}
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          {/* Bookmark Page Button */}
          <button
            type="button"
            onClick={() => toggleBookPageBookmark(book.id, currentPage, totalPages)}
            className={`px-2.5 py-1.5 rounded-control border text-xs font-semibold inline-flex items-center gap-1 transition-colors ${
              isCurrentBookmarked
                ? 'bg-antique-gold/15 border-antique-gold text-antique-gold'
                : 'bg-white border-border-subtle text-primary-text hover:bg-soft-green'
            }`}
            title={isCurrentBookmarked ? t.bookmarkedPageBtn : t.bookmarkPageBtn}
          >
            {isCurrentBookmarked ? (
              <BookmarkCheck className="w-4 h-4 fill-current shrink-0" />
            ) : (
              <Bookmark className="w-4 h-4 shrink-0" />
            )}
            <span className="hidden md:inline">
              {isCurrentBookmarked ? t.bookmarkedPageBtn : t.bookmarkPageBtn}
            </span>
          </button>

          {/* Saved Bookmarks Toggle */}
          {bookmarks.length > 0 && (
            <button
              type="button"
              onClick={() => setShowBookmarksBar((v) => !v)}
              className="px-2 py-1.5 rounded-control bg-soft-green text-deep-emerald text-xs font-bold border border-sage-green/40"
            >
              {bookmarks.length}
            </button>
          )}

          {/* Fullscreen Toggle */}
          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            className="w-9 h-9 rounded-control border border-border-subtle bg-white text-primary-text flex items-center justify-center hover:bg-soft-green transition-colors"
            title={isFullscreen ? t.exitFullscreenLabel : t.fullscreenLabel}
            aria-label={isFullscreen ? t.exitFullscreenLabel : t.fullscreenLabel}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Progress Strip */}
      <div className="h-1 w-full bg-border-subtle shrink-0">
        <div
          className="h-full bg-deep-emerald transition-all duration-200"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Saved Bookmarks Strip */}
      {showBookmarksBar && bookmarks.length > 0 && (
        <div className="bg-warm-ivory border-b border-border-subtle px-4 py-2 flex items-center gap-2 overflow-x-auto shrink-0">
          <span className="text-xs font-semibold text-deep-emerald shrink-0">
            {t.savedBookmarksLabel}:
          </span>
          {bookmarks.map((pg) => (
            <button
              key={pg}
              type="button"
              onClick={() => goToPage(pg)}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold shrink-0 border transition-colors ${
                pg === currentPage
                  ? 'bg-deep-emerald text-white border-deep-emerald'
                  : 'bg-white text-primary-text border-border-subtle hover:bg-soft-green'
              }`}
            >
              {t.pageLabel} {pg}
            </button>
          ))}
        </div>
      )}

      {/* Main Scrollable PDF Canvas Stage */}
      <main
        ref={stageRef}
        className="flex-1 overflow-auto flex flex-col items-center justify-start py-4 px-2 sm:px-6"
      >
        {isLoadingDoc ? (
          <div className="my-auto bg-white border border-border-subtle rounded-card p-8 shadow-card flex flex-col items-center gap-3 text-center max-w-sm">
            <Loader2 className="w-8 h-8 text-deep-emerald animate-spin" />
            <p className="text-sm font-semibold text-primary-text">{t.loadingPdfMessage}</p>
          </div>
        ) : loadError ? (
          <div className="my-auto bg-white border border-red-200 rounded-card p-6 shadow-card flex flex-col items-center gap-3 text-center max-w-md">
            <AlertCircle className="w-8 h-8 text-red-600" />
            <p className="text-sm font-medium text-red-700">{loadError}</p>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-control bg-deep-emerald text-white text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.back}</span>
            </button>
          </div>
        ) : (
          <div className="relative bg-white rounded-lg shadow-card border border-border-subtle overflow-hidden">
            <canvas ref={canvasRef} className="block" />
            {isRenderingPage && (
              <div className="absolute inset-0 bg-white/40 flex items-center justify-center">
                <Loader2 className="w-6 h-6 text-deep-emerald animate-spin" />
              </div>
            )}
          </div>
        )}
      </main>

      {/* Bottom Page Navigation Bar */}
      <footer className="bg-white/95 backdrop-blur border-t border-border-subtle px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          disabled={currentPage <= 1 || isLoadingDoc}
          onClick={() => goToPage(currentPage - 1)}
          className="px-3 py-2 rounded-control bg-soft-green text-deep-emerald font-semibold text-xs inline-flex items-center gap-1.5 disabled:opacity-40 hover:bg-sage-green/25 transition-colors"
        >
          {rtlBookMode ? (
            <ChevronRight className="w-4 h-4 shrink-0" />
          ) : (
            <ChevronLeft className="w-4 h-4 shrink-0" />
          )}
          <span>{t.previousPageBtn}</span>
        </button>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const parsed = parseInt(pageInput, 10);
            if (!Number.isNaN(parsed)) goToPage(parsed);
          }}
          className="flex items-center gap-2"
        >
          <span className="text-xs text-secondary-text hidden sm:inline">{t.goToPageLabel}:</span>
          <input
            type="number"
            min={1}
            max={totalPages}
            value={pageInput}
            onChange={(e) => setPageInput(e.target.value)}
            onBlur={() => {
              const parsed = parseInt(pageInput, 10);
              if (!Number.isNaN(parsed)) goToPage(parsed);
              else setPageInput(String(currentPage));
            }}
            className="w-14 text-center rounded-control border border-border-subtle py-1 text-xs font-bold bg-warm-ivory focus:outline-none focus:border-sage-green"
            aria-label={t.goToPageLabel}
          />
          <span className="text-xs font-semibold text-secondary-text">
            / {totalPages}
          </span>
        </form>

        <button
          type="button"
          disabled={currentPage >= totalPages || isLoadingDoc}
          onClick={() => goToPage(currentPage + 1)}
          className="px-3 py-2 rounded-control bg-deep-emerald text-white font-semibold text-xs inline-flex items-center gap-1.5 disabled:opacity-40 hover:bg-deep-emerald/90 transition-colors"
        >
          <span>{t.nextPageBtn}</span>
          {rtlBookMode ? (
            <ArrowLeft className="w-4 h-4 shrink-0" />
          ) : (
            <ArrowRight className="w-4 h-4 shrink-0" />
          )}
        </button>
      </footer>
    </div>
  );
};

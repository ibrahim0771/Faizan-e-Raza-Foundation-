import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Feather,
  FileText,
  Share2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PublicShell } from '../components/Shell';
import { PoetryCategory } from '../types/app';

export const ArticlesListScreen: React.FC = () => {
  const { articles, setSelectedArticleId, navigate, t, isRtl } = useApp();
  const featured = articles.find((a) => a.featured) || articles[0];
  const others = articles.filter((a) => a.id !== featured?.id);
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <PublicShell activeTab="more" title={t.articlesEssays} subtitle="Editorial Library" showBack>
      <div className="flex flex-col gap-6">
        {featured && (
          <button
            type="button"
            onClick={() => {
              setSelectedArticleId(featured.id);
              navigate('article-detail');
            }}
            className="bg-soft-green border border-border-subtle rounded-banner p-6 flex flex-col gap-2.5 text-start hover:border-sage-green transition-colors shadow-card"
          >
            <span className="text-xs font-semibold text-deep-emerald">
              Featured Essay • {featured.readTime}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-primary-text leading-snug">
              {featured.title}
            </h2>
            <p className="text-sm sm:text-base text-secondary-text leading-relaxed max-w-3xl">
              {featured.summary}
            </p>
            <span className="text-sm font-semibold text-deep-emerald pt-1 inline-flex items-center gap-1.5">
              <span>{t.readEssay}</span>
              <ForwardArrow className="w-4 h-4" />
            </span>
          </button>
        )}

        <section className="flex flex-col gap-3">
          <h3 className="text-base font-bold text-primary-text">{t.recentPublications}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {others.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => {
                  setSelectedArticleId(art.id);
                  navigate('article-detail');
                }}
                className="bg-white-surface border border-border-subtle rounded-card p-5 flex flex-col gap-2 text-start shadow-card hover:bg-soft-green/40 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span className="text-xs font-semibold text-sage-text">{art.category}</span>
                  <span className="text-xs text-muted-text">{art.readTime}</span>
                </div>
                <h4 className="text-base font-bold text-primary-text">{art.title}</h4>
                <p className="text-sm text-secondary-text leading-relaxed">{art.summary}</p>
                <span className="text-xs text-muted-text pt-1">{art.author}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </PublicShell>
  );
};

export const ArticleDetailScreen: React.FC = () => {
  const { articles, selectedArticleId, navigate, t, shareContent } = useApp();
  const article = articles.find((a) => a.id === selectedArticleId) || articles[0];
  if (!article) return null;

  const handleShare = () => {
    shareContent(article.title, `${article.summary}\n\n— ${article.author}`);
  };

  return (
    <PublicShell
      activeTab="more"
      title={article.category}
      subtitle={article.readTime}
      showBack
      onBack={() => navigate('articles')}
      rightAction={
        <button
          type="button"
          onClick={handleShare}
          aria-label={t.shareArticle}
          className="w-9 h-9 rounded-control bg-soft-green border border-border-subtle text-deep-emerald flex items-center justify-center"
        >
          <Share2 className="w-4 h-4" />
        </button>
      }
    >
      <article className="max-w-prose mx-auto bg-white-surface border border-border-subtle rounded-banner p-6 sm:p-8 flex flex-col gap-6 shadow-card">
        <header className="flex flex-col gap-2 pb-5 border-b border-border-subtle">
          <span className="text-xs font-semibold text-deep-emerald uppercase tracking-wider">
            {article.category} • {article.readTime}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-primary-text leading-tight">
            {article.title}
          </h1>
          <p className="text-sm text-muted-text">
            By {article.author} • Published {article.publishedDate}
          </p>
        </header>

        {article.arabicQuote && (
          <blockquote className="bg-soft-green border border-border-subtle rounded-card p-5 text-center">
            <p className="font-arabic text-2xl text-deep-emerald" dir="rtl" lang="ar">
              {article.arabicQuote}
            </p>
            {article.quoteTranslation && (
              <p className="text-sm text-secondary-text mt-2 italic">{article.quoteTranslation}</p>
            )}
          </blockquote>
        )}

        <div className="flex flex-col gap-4 text-base text-primary-text leading-[1.75]">
          {article.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <footer className="pt-5 border-t border-border-subtle">
          <button
            type="button"
            onClick={handleShare}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90 transition-colors"
          >
            <Share2 className="w-4 h-4" />
            <span>{t.shareArticle}</span>
          </button>
        </footer>
      </article>
    </PublicShell>
  );
};

export const PoetryCategoriesScreen: React.FC = () => {
  const { poetry, setSelectedPoetryId, navigate, t, isRtl } = useApp();
  const [activeCat, setActiveCat] = useState<'All' | PoetryCategory>('All');
  const ForwardChevron = isRtl ? ChevronLeft : ChevronRight;

  const categories: { key: PoetryCategory; label: string; ur: string; count: number; highlight?: boolean }[] = [
    {
      key: 'Hamd',
      label: t.hamd,
      ur: 'حمدِ الٰہی عزوجل',
      count: poetry.filter((p) => p.category === 'Hamd').length,
    },
    {
      key: 'Naat-e-Rasool ﷺ',
      label: t.naat,
      ur: 'نعتِ رسولِ مقبول ﷺ',
      count: poetry.filter((p) => p.category === 'Naat-e-Rasool ﷺ').length,
      highlight: true,
    },
    {
      key: 'Reformative Urdu Poetry',
      label: t.reformativePoetry,
      ur: 'اصلاحی و اخلاقی نظمیں',
      count: poetry.filter((p) => p.category === 'Reformative Urdu Poetry').length,
    },
  ];

  const list = activeCat === 'All' ? poetry : poetry.filter((p) => p.category === activeCat);

  return (
    <PublicShell activeTab="more" title={t.durarESukhan} subtitle="دررِ سخن" showBack>
      <div className="flex flex-col gap-6">
        {/* Paper-like Ornamental Literary Banner */}
        <section className="bg-white-surface border border-antique-gold/60 rounded-banner p-6 text-center shadow-paper flex flex-col gap-2">
          <h2 className="font-urdu-heading text-2xl text-deep-emerald" dir="rtl" lang="ur">
            حمدِ باری، نعتِ رسول ﷺ اور اصلاحی کلام
          </h2>
          <p className="text-sm text-secondary-text">
            A curated treasury of classical Urdu devotional &amp; reformative poetry.
          </p>
        </section>

        {/* Three Categories */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {categories.map((cat, idx) => {
            const isSelected = activeCat === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCat(isSelected ? 'All' : cat.key)}
                className={`rounded-card p-4 flex items-center justify-between gap-3 text-start border transition-colors ${
                  isSelected
                    ? 'bg-deep-emerald text-white border-deep-emerald'
                    : cat.highlight
                    ? 'bg-soft-green border-deep-emerald/30 text-primary-text hover:border-deep-emerald'
                    : 'bg-white-surface border-border-subtle text-primary-text hover:bg-soft-green/50'
                }`}
              >
                <div className="flex flex-col gap-1">
                  <span
                    className={`text-xs font-semibold ${
                      isSelected ? 'text-antique-gold-soft' : 'text-deep-emerald'
                    }`}
                  >
                    Category 0{idx + 1} • {cat.count} Kalam
                  </span>
                  <h2 className="text-base font-bold">{cat.label}</h2>
                  <p
                    className={`font-urdu text-sm ${
                      isSelected ? 'text-soft-green' : 'text-secondary-text'
                    }`}
                    dir="rtl"
                    lang="ur"
                  >
                    {cat.ur}
                  </p>
                </div>
                <ForwardChevron className="w-5 h-5 shrink-0" />
              </button>
            );
          })}
        </section>

        {/* Poems List */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-primary-text">
              {activeCat === 'All' ? 'Selected Kalam' : activeCat}
            </h3>
            {activeCat !== 'All' && (
              <button
                type="button"
                onClick={() => setActiveCat('All')}
                className="text-xs font-semibold text-deep-emerald hover:underline"
              >
                Show all categories
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {list.map((poem) => (
              <button
                key={poem.id}
                type="button"
                onClick={() => {
                  setSelectedPoetryId(poem.id);
                  navigate('poetry-reading');
                }}
                className="bg-white-surface border border-antique-gold/40 rounded-card p-5 flex items-center justify-between gap-4 text-start shadow-paper hover:border-antique-gold transition-colors"
              >
                <div className="flex flex-col gap-1 min-w-0 flex-1">
                  <span className="text-xs font-semibold text-sage-text">{poem.category}</span>
                  <h4 className="font-urdu-heading text-lg text-deep-emerald truncate" dir="rtl" lang="ur">
                    {poem.titleUr}
                  </h4>
                  <p className="text-xs text-muted-text truncate">{poem.poetEn}</p>
                </div>
                <span className="w-10 h-10 rounded-control bg-warm-ivory border border-antique-gold/40 text-deep-emerald flex items-center justify-center shrink-0">
                  <Feather className="w-4 h-4" />
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </PublicShell>
  );
};

export const PoetryReadingScreen: React.FC = () => {
  const { poetry, selectedPoetryId, navigate, t, shareContent } = useApp();
  const poem = poetry.find((p) => p.id === selectedPoetryId) || poetry[0];
  if (!poem) return null;

  const handleShare = () => {
    const text = poem.couplets.map(([a, b]) => `${a}\n${b}`).join('\n\n');
    shareContent(poem.titleUr, `${poem.poetUr}\n\n${text}`);
  };

  return (
    <PublicShell
      activeTab="more"
      title={poem.category}
      subtitle="Durar-e-Sukhan"
      showBack
      onBack={() => navigate('poetry')}
      rightAction={
        <button
          type="button"
          onClick={handleShare}
          aria-label={t.shareKalam}
          className="w-9 h-9 rounded-control bg-soft-green border border-border-subtle text-deep-emerald flex items-center justify-center"
        >
          <Share2 className="w-4 h-4" />
        </button>
      }
    >
      <div className="max-w-2xl mx-auto flex flex-col gap-6">
        {/* Paper-like Ornamental Verse Card */}
        <article
          dir="rtl"
          lang="ur"
          className="bg-white-surface border border-antique-gold/70 rounded-banner p-6 sm:p-10 text-center shadow-paper flex flex-col gap-7 relative overflow-hidden"
        >
          <div className="absolute inset-3 rounded-card border border-antique-gold/25 pointer-events-none" />

          <header className="relative z-10 flex flex-col gap-2 pb-5 border-b border-border-subtle">
            <span dir="ltr" className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-text">
              DURAR-E-SUKHAN • {poem.category}
            </span>
            <h2 className="font-urdu-heading text-2xl sm:text-3xl text-deep-emerald mt-1">
              {poem.titleUr}
            </h2>
            <p className="font-urdu text-base text-muted-text">{poem.poetUr}</p>
          </header>

          <div className="relative z-10 flex flex-col gap-7 font-urdu text-xl sm:text-2xl text-primary-text">
            {poem.couplets.map(([line1, line2], idx) => (
              <React.Fragment key={idx}>
                <div className="flex flex-col gap-2">
                  <p>{line1}</p>
                  <p>{line2}</p>
                </div>
                {idx < poem.couplets.length - 1 && (
                  <div className="w-20 h-px bg-antique-gold/50 mx-auto" />
                )}
              </React.Fragment>
            ))}
          </div>
        </article>

        <button
          type="button"
          onClick={handleShare}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90 transition-colors"
        >
          <Share2 className="w-4 h-4" />
          <span>{t.shareKalam}</span>
        </button>
      </div>
    </PublicShell>
  );
};

export const BooksLibraryScreen: React.FC = () => {
  const { books, setSelectedBookId, navigate, t } = useApp();
  const [catFilter, setCatFilter] = useState('All Books');

  const categories = ['All Books', ...Array.from(new Set(books.map((b) => b.category)))];
  const filtered =
    catFilter === 'All Books' ? books : books.filter((b) => b.category === catFilter);

  return (
    <PublicShell
      activeTab="library"
      title={t.booksReferences}
      subtitle="Digital Islamic Library"
      showBack
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => {
            const active = catFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`px-3.5 py-1.5 rounded-control text-xs sm:text-sm font-semibold shrink-0 transition-colors ${
                  active
                    ? 'bg-deep-emerald text-white'
                    : 'bg-white-surface border border-border-subtle text-secondary-text hover:bg-soft-green'
                }`}
              >
                {cat === 'All Books' ? t.allBooks : cat}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white-surface border border-border-subtle rounded-card p-10 text-center text-sm text-muted-text">
            No books found in this category.
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((book) => (
              <article
                key={book.id}
                className="bg-white-surface border border-border-subtle rounded-card p-4 flex gap-4 shadow-card hover:border-sage-green transition-colors"
              >
                <img
                  src={book.coverUrl}
                  alt={book.title}
                  className="w-20 h-28 rounded-lg object-cover border border-border-subtle shrink-0"
                />
                <div className="flex flex-col justify-between flex-1 min-w-0">
                  <div>
                    <span className="text-xs font-semibold text-deep-emerald">{book.category}</span>
                    <h2 className="text-base font-bold text-primary-text mt-0.5 line-clamp-2">
                      {book.title}
                    </h2>
                    <p className="text-xs text-muted-text mt-0.5 truncate">{book.author}</p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3">
                    <span className="text-xs text-secondary-text">PDF • {book.pagesCount}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedBookId(book.id);
                        navigate('book-detail');
                      }}
                      className="px-3 py-1.5 rounded-control bg-soft-green text-deep-emerald text-xs font-semibold hover:bg-deep-emerald hover:text-white transition-colors"
                    >
                      {t.openBook}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}
      </div>
    </PublicShell>
  );
};

export const BookDetailScreen: React.FC = () => {
  const { books, selectedBookId, navigate, t, shareContent } = useApp();
  const [readerOpen, setReaderOpen] = useState(false);

  const book = books.find((b) => b.id === selectedBookId) || books[0];
  if (!book) return null;

  return (
    <PublicShell
      activeTab="library"
      title={book.title}
      subtitle="Book Reference"
      showBack
      onBack={() => navigate('books')}
      rightAction={
        <button
          type="button"
          onClick={() => shareContent(book.title, `${book.author}\n\n${book.description}`)}
          aria-label="Share Book"
          className="w-9 h-9 rounded-control bg-soft-green border border-border-subtle text-deep-emerald flex items-center justify-center"
        >
          <Share2 className="w-4 h-4" />
        </button>
      }
    >
      <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <section className="md:col-span-5 bg-white-surface border border-border-subtle rounded-card p-6 flex flex-col items-center text-center gap-4 shadow-card">
          <img
            src={book.coverUrl}
            alt={book.title}
            className="w-44 h-60 rounded-control object-cover border border-border-subtle shadow-sm"
          />
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-deep-emerald">{book.category}</span>
            <h2 className="text-xl font-bold text-primary-text">{book.title}</h2>
            <p className="text-sm text-secondary-text">{book.author}</p>
          </div>
        </section>

        <div className="md:col-span-7 flex flex-col gap-4">
          <section className="bg-white-surface border border-border-subtle rounded-card p-6 flex flex-col gap-4 shadow-card">
            <h3 className="text-base font-bold text-primary-text">About This Book</h3>
            <p className="text-sm text-secondary-text leading-relaxed">{book.description}</p>

            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-border-subtle">
              <div>
                <span className="text-xs text-muted-text block">Format</span>
                <span className="text-sm font-bold text-primary-text">
                  Digital PDF ({book.pagesCount})
                </span>
              </div>
              <div>
                <span className="text-xs text-muted-text block">Current Study</span>
                <span className="text-sm font-bold text-deep-emerald tabular-nums">
                  {book.currentStudyPages || 'Full Volume'}
                </span>
              </div>
            </div>
          </section>

          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => setReaderOpen(true)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90 transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              <span>{t.openReadPdf}</span>
            </button>

            <a
              href={book.pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-control bg-white-surface border border-border-subtle text-deep-emerald text-sm font-semibold hover:bg-soft-green transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>External Study Link</span>
            </a>

            <button
              type="button"
              onClick={() => navigate('daily-quiz')}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-control bg-soft-green text-deep-emerald text-sm font-semibold hover:bg-secondary-green/25 transition-colors"
            >
              <span>{t.goToQuiz}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Inline Reading Preview Modal */}
      {readerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-primary-text/80 flex items-center justify-center p-4"
        >
          <div className="bg-white-surface border border-border-subtle rounded-banner max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-featured">
            <div className="px-5 py-4 border-b border-border-subtle flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-deep-emerald" />
                <div>
                  <h3 className="text-sm font-bold text-primary-text">{book.title}</h3>
                  <p className="text-xs text-muted-text">
                    {book.currentStudyPages || book.pagesCount}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setReaderOpen(false)}
                className="w-9 h-9 rounded-control bg-soft-green text-deep-emerald flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto bg-warm-ivory flex flex-col gap-4 text-sm text-primary-text leading-relaxed">
              <p className="font-arabic text-xl text-center text-deep-emerald" dir="rtl" lang="ar">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <p>
                <strong>Study Excerpt ({book.currentStudyPages || 'Chapter 1'}):</strong>{' '}
                {book.description}
              </p>
              <p>
                Scholars emphasize that sacred knowledge begins with sincere intention (Ikhlas),
                respect for teachers, and consistent daily revision. In the Faizan-e-Raza daily
                study circle, participants review the assigned pages prior to the 8:00 PM quiz
                session.
              </p>
              <div className="pt-2 flex justify-end">
                <a
                  href={book.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-control bg-deep-emerald text-white text-xs font-semibold"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Full External PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </PublicShell>
  );
};

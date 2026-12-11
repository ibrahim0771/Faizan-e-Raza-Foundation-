import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Feather,
  Headphones,
  HeartHandshake,
  Landmark,
  Mail,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PublicShell } from '../components/Shell';
import { QuizLeaderboardSection } from '../components/QuizLeaderboard';

export const HomeScreen: React.FC = () => {
  const {
    navigate,
    t,
    isRtl,
    participant,
    userProfile,
    quiz,
    participants,
    userSubmission,
    articles,
    setSelectedArticleId,
    welfare,
    audios,
    books,
  } = useApp();

  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;
  const ForwardChevron = isRtl ? ChevronLeft : ChevronRight;
  const sessionParticipantCount = Math.max(148, participants.filter((p) => p.sessionNumber === quiz.sessionNumber).length + 142);
  const featuredArticle = articles.find((a) => a.featured) || articles[0];
  const activeDisplayName = participant?.display_name || userProfile.name;

  return (
    <PublicShell activeTab="home">
      <div className="flex flex-col gap-6">
        {/* Welcome Greeting Row */}
        <section className="flex flex-wrap items-center justify-between gap-3 py-1">
          <div className="flex flex-col gap-1 min-w-0">
            <p className="text-xs font-semibold text-sage-text leading-normal">{t.hijriDate}</p>
            <h2 className="text-xl sm:text-2xl font-bold text-primary-text font-urdu-heading leading-relaxed">
              {t.assalamuAlaikum}, {activeDisplayName}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-arabic text-xl sm:text-2xl text-deep-emerald leading-loose" dir="rtl" lang="ar">
              السَّلَامُ عَلَيْكُمْ
            </span>
          </div>
        </section>

        {/* Top Hero: Featured Daily Study & Quiz */}
        <section className="bg-deep-emerald text-white rounded-banner p-5 sm:p-7 relative overflow-hidden shadow-featured flex flex-col justify-between gap-4">
          <svg
            className="absolute end-0 top-0 h-full w-44 opacity-15 pointer-events-none"
            viewBox="0 0 160 180"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="120" cy="40" r="70" stroke="#C6A568" strokeWidth="1.5" />
            <circle cx="120" cy="40" r="48" stroke="#EFF5EF" strokeWidth="1" />
            <rect
              x="88"
              y="8"
              width="64"
              height="64"
              transform="rotate(45 120 40)"
              stroke="#C6A568"
              strokeWidth="0.9"
            />
          </svg>

          <div className="relative z-10 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sage-green/40 text-white text-xs font-semibold tabular-nums">
                {t.sessionLabel} #{quiz.sessionNumber} • {t.silsilaLabel} {quiz.silsilaNumber}
              </span>
              <span className="text-xs font-medium text-antique-gold-soft">{quiz.schedule}</span>
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-urdu-heading leading-snug">
                {t.dailyStudyQuiz}
              </h3>
              <p className="text-sm text-soft-green mt-1 leading-relaxed">
                {quiz.bookName} ({quiz.pages}) • {quiz.topic}
              </p>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-sage-green/35">
            <span className="text-xs font-medium text-soft-green tabular-nums">
              {sessionParticipantCount} {t.participantsToday}
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => navigate(userSubmission ? 'quiz-submitted' : 'daily-quiz')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-control bg-white-surface text-deep-emerald text-sm font-semibold hover:bg-soft-green transition-colors"
              >
                <span>{userSubmission ? t.viewSubmitted : t.startQuiz}</span>
                <ForwardArrow className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('daily-wazifa')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-control bg-sage-green/35 border border-white/25 text-white text-sm font-semibold hover:bg-sage-green/55 transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t.dailyWazifa}</span>
              </button>
            </div>
          </div>
        </section>

        {/* 4 Key Community Pillars (Big Cards: About Us, Awards, Welfare, Contact) */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base sm:text-lg font-bold text-primary-text font-urdu-heading">
              {t.quickAccess}
            </h3>
            <button
              type="button"
              onClick={() => navigate('profile')}
              className="text-xs font-semibold text-deep-emerald hover:underline"
            >
              {t.allServices}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => navigate('introduction')}
              className="bg-white-surface border border-border-subtle rounded-card p-5 sm:p-6 flex items-start justify-between gap-4 text-start shadow-card hover:border-sage-green hover:bg-soft-green/40 transition-colors"
            >
              <div className="flex items-start gap-4 min-w-0">
                <span className="w-12 h-12 rounded-control bg-soft-green text-deep-emerald flex items-center justify-center shrink-0">
                  <Landmark className="w-6 h-6" strokeWidth={1.8} />
                </span>
                <div className="flex flex-col gap-1 min-w-0">
                  <h4 className="text-base sm:text-lg font-bold text-primary-text font-urdu-heading">
                    {t.aboutUs}
                  </h4>
                  <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                    {t.aboutUsDesc}
                  </p>
                </div>
              </div>
              <ForwardChevron className="w-5 h-5 text-muted-text shrink-0 mt-1" />
            </button>

            <button
              type="button"
              onClick={() => navigate('awards')}
              className="bg-white-surface border border-border-subtle rounded-card p-5 sm:p-6 flex items-start justify-between gap-4 text-start shadow-card hover:border-antique-gold hover:bg-antique-gold-soft/25 transition-colors"
            >
              <div className="flex items-start gap-4 min-w-0">
                <span className="w-12 h-12 rounded-control bg-antique-gold-soft text-primary-text border border-antique-gold/40 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6 text-[#90733B]" strokeWidth={1.8} />
                </span>
                <div className="flex flex-col gap-1 min-w-0">
                  <h4 className="text-base sm:text-lg font-bold text-primary-text font-urdu-heading">
                    {t.awards}
                  </h4>
                  <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                    {t.awardsDesc}
                  </p>
                </div>
              </div>
              <ForwardChevron className="w-5 h-5 text-muted-text shrink-0 mt-1" />
            </button>

            <button
              type="button"
              onClick={() => navigate('welfare')}
              className="bg-white-surface border border-border-subtle rounded-card p-5 sm:p-6 flex items-start justify-between gap-4 text-start shadow-card hover:border-sage-green hover:bg-soft-green/40 transition-colors"
            >
              <div className="flex items-start gap-4 min-w-0">
                <span className="w-12 h-12 rounded-control bg-soft-green text-deep-emerald flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-6 h-6" strokeWidth={1.8} />
                </span>
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-base sm:text-lg font-bold text-primary-text font-urdu-heading">
                      {t.welfare}
                    </h4>
                    {welfare.status === 'paused' && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-300 text-amber-800 text-[11px] font-semibold">
                        ⏸ {t.servicePausedBadge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                    {t.welfareDesc}
                  </p>
                </div>
              </div>
              <ForwardChevron className="w-5 h-5 text-muted-text shrink-0 mt-1" />
            </button>

            <button
              type="button"
              onClick={() => navigate('contact')}
              className="bg-white-surface border border-border-subtle rounded-card p-5 sm:p-6 flex items-start justify-between gap-4 text-start shadow-card hover:border-sage-green hover:bg-soft-green/40 transition-colors"
            >
              <div className="flex items-start gap-4 min-w-0">
                <span className="w-12 h-12 rounded-control bg-soft-green text-deep-emerald flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" strokeWidth={1.8} />
                </span>
                <div className="flex flex-col gap-1 min-w-0">
                  <h4 className="text-base sm:text-lg font-bold text-primary-text font-urdu-heading">
                    {t.contact}
                  </h4>
                  <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                    {t.contactDesc}
                  </p>
                </div>
              </div>
              <ForwardChevron className="w-5 h-5 text-muted-text shrink-0 mt-1" />
            </button>
          </div>
        </section>

        {/* Dedicated Quiz Leaderboard Section */}
        <QuizLeaderboardSection />

        {/* Middle Editorial & Media Modules (Differentiated Presentations) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Durar-e-Sukhan Literary Treasury Banner */}
          <button
            type="button"
            onClick={() => navigate('poetry')}
            className="lg:col-span-6 bg-soft-green border border-border-subtle rounded-card p-5 flex items-center justify-between gap-4 text-start hover:border-sage-green transition-colors shadow-card"
          >
            <div className="flex flex-col gap-1 min-w-0">
              <span className="text-xs font-semibold text-deep-emerald">{t.literaryTreasury}</span>
              <h3 className="text-base sm:text-lg font-bold text-primary-text">{t.durarESukhan}</h3>
              <p className="font-urdu text-sm sm:text-base text-secondary-text" dir="rtl" lang="ur">
                حمد، نعتِ رسول ﷺ اور اصلاحی کلام
              </p>
            </div>
            <span className="w-12 h-12 rounded-control bg-white-surface border border-antique-gold/50 text-deep-emerald flex items-center justify-center shrink-0">
              <Feather className="w-5 h-5" strokeWidth={1.8} />
            </span>
          </button>

          {/* Audio & Books Compact Modules */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => navigate('audio')}
              className="bg-white-surface border border-border-subtle rounded-card p-4 flex flex-col justify-between gap-3 text-start shadow-card hover:bg-soft-green/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 rounded-control bg-soft-green text-deep-emerald flex items-center justify-center">
                  <Headphones className="w-5 h-5" strokeWidth={1.8} />
                </span>
                <span className="text-xs font-semibold text-sage-text tabular-nums">
                  {audios.length}
                </span>
              </div>
              <div>
                <h3 className="text-base font-bold text-primary-text">{t.audioBayanat}</h3>
                <p className="text-xs sm:text-sm text-muted-text mt-0.5">{t.audioSubtitle}</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('books')}
              className="bg-white-surface border border-border-subtle rounded-card p-4 flex flex-col justify-between gap-3 text-start shadow-card hover:bg-soft-green/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 rounded-control bg-soft-green text-deep-emerald flex items-center justify-center">
                  <BookOpen className="w-5 h-5" strokeWidth={1.8} />
                </span>
                <span className="text-xs font-semibold text-sage-text tabular-nums">
                  {books.filter((b) => b.isPublished !== false).length}
                </span>
              </div>
              <div>
                <h3 className="text-base font-bold text-primary-text">{t.booksPdfs}</h3>
                <p className="text-xs sm:text-sm text-muted-text mt-0.5">{t.booksSubtitle}</p>
              </div>
            </button>
          </div>
        </section>

        {/* Bottom Editorial Previews & Announcements */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-primary-text">{t.latestArticlesUpdates}</h3>
            <button
              type="button"
              onClick={() => navigate('articles')}
              className="text-xs font-semibold text-deep-emerald hover:underline"
            >
              {t.viewAll}
            </button>
          </div>

          <div className="bg-white-surface border border-border-subtle rounded-card divide-y divide-border-subtle shadow-card overflow-hidden">
            {featuredArticle && (
              <button
                type="button"
                onClick={() => {
                  setSelectedArticleId(featuredArticle.id);
                  navigate('article-detail');
                }}
                className="w-full p-4 sm:p-5 flex items-start justify-between gap-3 text-start hover:bg-soft-green/40 transition-colors"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-sage-text">
                    {featuredArticle.category}
                  </span>
                  <h4 className="text-base font-bold text-primary-text">{featuredArticle.title}</h4>
                  <p className="text-xs sm:text-sm text-muted-text">
                    {featuredArticle.readTime} • {featuredArticle.author}
                  </p>
                </div>
                <ForwardChevron className="w-5 h-5 text-muted-text mt-1 shrink-0" />
              </button>
            )}

            <button
              type="button"
              onClick={() => navigate('welfare')}
              className="w-full p-4 sm:p-5 flex items-start gap-3 text-start hover:bg-soft-green/40 transition-colors"
            >
              <span
                className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${
                  welfare.status === 'active' ? 'bg-deep-emerald' : 'bg-antique-gold'
                }`}
              />
              <div className="flex flex-col gap-0.5 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm sm:text-base font-bold text-primary-text">
                    {welfare.status === 'active' ? t.winterCampaignTitle : t.pausedHeading}
                  </h4>
                  <span className="text-xs font-semibold text-deep-emerald">
                    {welfare.status === 'active' ? t.serviceActive : t.servicePaused}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-secondary-text">
                  {welfare.status === 'active'
                    ? welfare.activeSummary
                    : `${welfare.pausedSummary} (${t.expectedResumption}: ${welfare.expectedResumption})`}
                </p>
              </div>
            </button>
          </div>
        </section>

      </div>
    </PublicShell>
  );
};

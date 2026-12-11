import React from 'react';
import {
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Feather,
  FileText,
  Globe,
  Headphones,
  HeartHandshake,
  HelpCircle,
  Home,
  Landmark,
  LayoutGrid,
  Mail,
  Pause,
  Play,
  Sparkles,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScreenId } from '../types/app';

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const ToastBanner: React.FC = () => {
  const { toast } = useApp();
  if (!toast) return null;
  const toneCls =
    toast.tone === 'error'
      ? 'bg-error-red text-white border-error-red'
      : 'bg-deep-emerald text-white border-deep-emerald';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-control border shadow-featured text-sm font-medium flex items-center gap-2 transition-all duration-150 ${toneCls}`}
    >
      <span>{toast.text}</span>
    </div>
  );
};

interface PublicShellProps {
  children: React.ReactNode;
  activeTab: 'home' | 'quiz' | 'library' | 'audio' | 'more';
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

export const PublicShell: React.FC<PublicShellProps> = ({
  children,
  activeTab,
  title,
  subtitle,
  showBack = false,
  onBack,
  rightAction,
}) => {
  const {
    screen,
    navigate,
    goBack,
    t,
    language,
    isRtl,
    branding,
    audios,
    currentAudioId,
    isPlaying,
    togglePlayPause,
    currentTimeSec,
  } = useApp();

  const currentTrack = audios.find((a) => a.id === currentAudioId);

  const navTabs: { id: 'home' | 'quiz' | 'library' | 'audio' | 'more'; screen: ScreenId; label: string; icon: React.ReactNode }[] = [
    { id: 'home', screen: 'home', label: t.navHome, icon: <Home className="w-5 h-5" strokeWidth={1.9} /> },
    { id: 'quiz', screen: 'daily-quiz', label: t.navQuiz, icon: <HelpCircle className="w-5 h-5" strokeWidth={1.9} /> },
    { id: 'library', screen: 'books', label: t.navLibrary, icon: <BookOpen className="w-5 h-5" strokeWidth={1.9} /> },
    { id: 'audio', screen: 'audio', label: t.navAudio, icon: <Headphones className="w-5 h-5" strokeWidth={1.9} /> },
    { id: 'more', screen: 'profile', label: t.navMore, icon: <LayoutGrid className="w-5 h-5" strokeWidth={1.9} /> },
  ];

  const desktopModules: { screen: ScreenId; label: string; icon: React.ReactNode }[] = [
    { screen: 'daily-wazifa', label: t.dailyWazifa, icon: <Sparkles className="w-4 h-4" /> },
    { screen: 'introduction', label: t.foundationIntro, icon: <Landmark className="w-4 h-4" /> },
    { screen: 'awards', label: t.awards, icon: <Award className="w-4 h-4" /> },
    { screen: 'welfare', label: t.welfare, icon: <HeartHandshake className="w-4 h-4" /> },
    { screen: 'articles', label: t.articlesEssays, icon: <FileText className="w-4 h-4" /> },
    { screen: 'poetry', label: t.durarESukhan, icon: <Feather className="w-4 h-4" /> },
    { screen: 'contact', label: t.contact, icon: <Mail className="w-4 h-4" /> },
  ];

  const langBadge =
    language === 'ur' ? 'اردو' : language === 'ar' ? 'عربي' : language === 'hi' ? 'हिं' : 'EN';
  const BackIcon = isRtl ? ChevronRight : ChevronLeft;

  return (
    <div className="min-h-screen islamic-bg-canvas text-primary-text flex flex-col lg:flex-row">
      {/* Desktop / Tablet Left Navigation Rail */}
      <aside className="relative z-10 hidden lg:flex lg:w-72 lg:flex-col lg:justify-between bg-white-surface/95 border-e border-border-subtle p-5 sticky top-0 h-screen shrink-0">
        <div className="flex flex-col gap-6 overflow-y-auto">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-3 text-start group"
          >
            <img
              src={branding.logoUrl}
              alt={branding.foundationName}
              className="w-11 h-11 rounded-control object-cover border border-border-subtle bg-warm-ivory shrink-0"
            />
            <div className="min-w-0">
              <p className="font-bold text-base text-primary-text urdu-heading truncate group-hover:text-deep-emerald transition-colors">
                {t.appShortName}
              </p>
              <p className="text-xs text-muted-text truncate">{t.subtitle}</p>
            </div>
          </button>

          <nav aria-label="Primary Desktop" className="flex flex-col gap-1">
            {navTabs.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.screen)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-control text-sm font-semibold transition-colors duration-150 ${
                    isActive
                      ? 'bg-soft-green text-deep-emerald'
                      : 'text-secondary-text hover:bg-soft-green/60 hover:text-primary-text'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-border-subtle flex flex-col gap-1">
            <span className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-muted-text">
              {t.exploreFoundation}
            </span>
            {desktopModules.map((mod) => {
              const isCurrent = screen === mod.screen;
              return (
                <button
                  key={mod.screen}
                  type="button"
                  onClick={() => navigate(mod.screen)}
                  className={`flex items-center gap-3 px-3.5 py-2 rounded-control text-sm transition-colors duration-150 ${
                    isCurrent
                      ? 'bg-soft-green text-deep-emerald font-semibold'
                      : 'text-secondary-text hover:bg-soft-green/60 hover:text-primary-text'
                  }`}
                >
                  {mod.icon}
                  <span className="truncate">{mod.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-border-subtle flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('language')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-control bg-soft-green border border-border-subtle text-deep-emerald text-xs font-semibold hover:bg-secondary-green/25 transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>{langBadge}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('profile')}
              aria-label={t.profileMore}
              className="w-9 h-9 rounded-control bg-soft-green border border-border-subtle text-deep-emerald flex items-center justify-center hover:bg-secondary-green/25 transition-colors"
            >
              <User className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="relative z-10 flex-1 flex flex-col min-w-0 pb-24 lg:pb-10">
        {/* Top App Header */}
        <header className="bg-white-surface/95 border-b border-border-subtle px-4 sm:px-6 py-3 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            {showBack ? (
              <button
                type="button"
                onClick={onBack || goBack}
                aria-label={t.back}
                className="w-9 h-9 rounded-control bg-soft-green text-deep-emerald flex items-center justify-center shrink-0 hover:bg-secondary-green/25 transition-colors"
              >
                <BackIcon className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('home')}
                className="lg:hidden shrink-0"
                aria-label={t.appName}
              >
                <img
                  src={branding.logoUrl}
                  alt={branding.foundationName}
                  className="w-10 h-10 rounded-control object-cover border border-border-subtle bg-warm-ivory"
                />
              </button>
            )}
            <div className="min-w-0">
              <h1 className="font-bold text-base sm:text-lg text-primary-text leading-snug font-urdu-heading truncate py-0.5">
                {title || t.appShortName}
              </h1>
              <p className="text-xs text-muted-text truncate">
                {subtitle || t.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {rightAction}
            <button
              type="button"
              onClick={() => navigate('language')}
              aria-label={t.languageDirection}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-control bg-soft-green border border-border-subtle text-deep-emerald text-xs font-semibold hover:bg-secondary-green/25 transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{langBadge}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('profile')}
              aria-label={t.profileMore}
              className="lg:hidden w-9 h-9 rounded-control bg-soft-green border border-border-subtle text-deep-emerald flex items-center justify-center"
            >
              <User className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-5 flex-1">
          {children}
        </main>

        {/* Mini Audio Bar when playing outside player screen */}
        {currentTrack && isPlaying && screen !== 'audio-player' && (
          <div className="fixed bottom-[70px] lg:bottom-4 inset-x-3 lg:inset-x-auto lg:end-6 lg:w-96 z-30">
            <div className="bg-deep-emerald text-white rounded-card px-3.5 py-2.5 shadow-featured border border-sage-green/40 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => navigate('audio-player')}
                className="flex items-center gap-2.5 min-w-0 text-start flex-1"
              >
                <span className="w-8 h-8 rounded-lg bg-sage-green/40 flex items-center justify-center shrink-0">
                  <Headphones className="w-4 h-4 text-antique-gold-soft" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold truncate">{currentTrack.title}</p>
                  <p className="text-[11px] text-soft-green tabular-nums truncate">
                    {formatTime(currentTimeSec)} / {currentTrack.duration}
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={togglePlayPause}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="w-8 h-8 rounded-lg bg-white-surface text-deep-emerald flex items-center justify-center shrink-0"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Primary Mobile"
        className="lg:hidden fixed bottom-0 inset-x-0 bg-white-surface border-t border-border-subtle px-2 py-1.5 z-30"
      >
        <div className="grid grid-cols-5 items-center gap-1 max-w-lg mx-auto">
          {navTabs.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.screen)}
                className={`flex flex-col items-center gap-0.5 py-1.5 rounded-control transition-colors duration-150 ${
                  isActive
                    ? 'bg-soft-green text-deep-emerald font-semibold'
                    : 'text-muted-text hover:text-primary-text'
                }`}
              >
                {item.icon}
                <span className="text-[11px] leading-tight truncate max-w-full px-1">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

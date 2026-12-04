import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, KeyRound, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const WelcomeScreen: React.FC = () => {
  const {
    branding,
    t,
    isRtl,
    language,
    setLanguage,
    completeWelcomeRegistration,
    recoverParticipant,
  } = useApp();

  const [displayName, setDisplayName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Optional future recovery-code panel
  const [showRecovery, setShowRecovery] = useState(false);
  const [recoveryCode, setRecoveryCode] = useState('');

  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  const handleContinue = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmed = displayName.trim();
    if (!trimmed) {
      setError('Please enter your name to continue.');
      return;
    }

    setSubmitting(true);
    try {
      await completeWelcomeRegistration(trimmed);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to register participant identity.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRecover = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!recoveryCode.trim()) return;
    setSubmitting(true);
    try {
      await recoverParticipant(recoveryCode);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Invalid recovery code.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen w-full islamic-bg-canvas text-primary-text flex flex-col justify-between px-4 py-8 selection:bg-soft-green selection:text-deep-emerald">
      {/* Top Language Selector Bar */}
      <div className="relative z-10 max-w-md w-full mx-auto flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-sage-text inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-antique-gold" />
          <span>{t.appShortName}</span>
        </span>
        <div className="flex items-center gap-1 bg-white-surface border border-border-subtle rounded-control p-1">
          {([
            { code: 'ur', label: 'اردو' },
            { code: 'ar', label: 'عربي' },
            { code: 'en', label: 'EN' },
            { code: 'hi', label: 'हिं' },
          ] as const).map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => setLanguage(lang.code)}
              className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                language === lang.code
                  ? 'bg-deep-emerald text-white'
                  : 'text-secondary-text hover:bg-soft-green'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Welcome Card */}
      <div className="relative z-10 max-w-md w-full mx-auto my-auto py-6 flex flex-col gap-6">
        <header className="flex flex-col items-center text-center gap-3">
          <div className="w-20 h-20 rounded-banner bg-white-surface p-2 border border-antique-gold shadow-card flex items-center justify-center">
            <img
              src={branding.logoUrl}
              alt={branding.foundationName}
              className="w-full h-full object-contain rounded-control"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <p className="font-arabic text-xl text-deep-emerald" dir="rtl" lang="ar">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            <h1 className="text-2xl font-bold text-primary-text font-urdu-heading leading-snug">
              {t.welcomeTitle}
            </h1>
            <p className="text-xs sm:text-sm text-secondary-text leading-relaxed px-2">
              {t.welcomePrompt}
            </p>
          </div>
        </header>

        {error && (
          <div className="p-3 rounded-control bg-error-red/10 border border-error-red/30 text-error-red text-xs sm:text-sm text-center font-medium">
            {error}
          </div>
        )}

        {!showRecovery ? (
          <section className="bg-white-surface border border-border-subtle rounded-card p-6 shadow-featured flex flex-col gap-5">
            <form onSubmit={handleContinue} className="flex flex-col gap-4">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-bold text-primary-text">{t.enterYourName}</span>
                <input
                  type="text"
                  required
                  autoFocus
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder={t.enterFullName}
                  className="w-full rounded-control border border-border-subtle bg-warm-ivory px-4 py-3.5 text-base text-primary-text placeholder:text-muted-text focus:border-deep-emerald focus:ring-1 focus:ring-deep-emerald focus:outline-none"
                />
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-5 rounded-control bg-deep-emerald text-white text-sm sm:text-base font-semibold hover:bg-deep-emerald/90 transition-colors shadow-sm disabled:opacity-60 flex items-center justify-center gap-2"
              >
                <span>{submitting ? t.preparingPortal : t.continueToPortal}</span>
                <ForwardArrow className="w-4 h-4" />
              </button>
            </form>

            <div className="pt-3 border-t border-border-subtle flex items-start gap-2.5 text-xs text-muted-text">
              <ShieldCheck className="w-4 h-4 text-deep-emerald shrink-0 mt-0.5" />
              <span className="leading-relaxed">{t.noPasswordNeeded}</span>
            </div>
          </section>
        ) : (
          <section className="bg-white-surface border border-border-subtle rounded-card p-6 shadow-featured flex flex-col gap-4">
            <div className="flex items-center gap-2 text-deep-emerald font-bold text-sm">
              <KeyRound className="w-4 h-4" />
              <span>{t.recoveryCodeLabel}</span>
            </div>
            <p className="text-xs text-secondary-text leading-relaxed">
              If you saved your recovery code (e.g. FR-742A-91BC) from another browser or device, enter it below to restore your participant ID and history.
            </p>
            <form onSubmit={handleRecover} className="flex flex-col gap-3">
              <input
                type="text"
                required
                value={recoveryCode}
                onChange={(e) => setRecoveryCode(e.target.value.toUpperCase())}
                placeholder="FR-XXXX-XXXX"
                className="w-full rounded-control border border-border-subtle bg-warm-ivory px-4 py-3 text-sm font-mono uppercase tracking-wider text-primary-text focus:border-deep-emerald focus:outline-none"
                dir="ltr"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90 transition-colors"
              >
                {submitting ? 'Restoring...' : 'Restore My Profile'}
              </button>
            </form>
            <button
              type="button"
              onClick={() => {
                setShowRecovery(false);
                setError(null);
              }}
              className="text-xs font-semibold text-deep-emerald hover:underline text-center pt-1"
            >
              New visitor? Enter your name instead
            </button>
          </section>
        )}

        {!showRecovery && (
          <div className="text-center">
            <button
              type="button"
              onClick={() => {
                setShowRecovery(true);
                setError(null);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary-text hover:text-deep-emerald transition-colors"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>{t.restoreWithCode}</span>
            </button>
          </div>
        )}
      </div>

      <footer className="relative z-10 max-w-md w-full mx-auto text-center text-[11px] text-muted-text">
        {branding.foundationName} • {t.subtitle}
      </footer>
    </main>
  );
};

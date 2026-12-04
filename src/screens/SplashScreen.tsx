import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SplashScreen: React.FC = () => {
  const { navigate, branding, t, isRtl, identityReady, participant } = useApp();
  const [progress, setProgress] = useState(24);
  const [splashMinDone, setSplashMinDone] = useState(false);

  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;
  const targetScreen = participant ? 'home' : 'welcome';

  useEffect(() => {
    const t1 = window.setTimeout(() => setProgress(68), 350);
    const t2 = window.setTimeout(() => setProgress(100), 900);
    const t3 = window.setTimeout(() => setSplashMinDone(true), 1400);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  useEffect(() => {
    if (splashMinDone && identityReady) {
      navigate(targetScreen);
    }
  }, [splashMinDone, identityReady, targetScreen]);

  return (
    <main className="min-h-screen w-full bg-deep-emerald text-white flex flex-col items-center justify-between p-8 relative overflow-hidden">
      {/* Subtle Islamic geometric backdrop */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
        viewBox="0 0 400 800"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="200" cy="360" r="240" stroke="#C6A568" strokeWidth="1.2" />
        <circle cx="200" cy="360" r="185" stroke="#EFF5EF" strokeWidth="1" />
        <rect
          x="85"
          y="245"
          width="230"
          height="230"
          transform="rotate(45 200 360)"
          stroke="#C6A568"
          strokeWidth="1"
        />
        <rect
          x="85"
          y="245"
          width="230"
          height="230"
          stroke="#EFF5EF"
          strokeWidth="0.8"
        />
      </svg>

      <div className="relative z-10 pt-4 text-xs uppercase tracking-[0.2em] text-soft-green/80 flex items-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-antique-gold" />
        <span>Bismillah-ir-Rahman-ir-Rahim</span>
      </div>

      <section className="relative z-10 flex flex-col items-center text-center gap-6 my-auto max-w-md">
        <div className="w-28 h-28 rounded-banner bg-warm-ivory p-2.5 shadow-featured border border-antique-gold/60 flex items-center justify-center">
          <img
            src={branding.logoUrl}
            alt={branding.foundationName}
            className="w-full h-full object-contain rounded-control"
          />
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {branding.foundationName}
          </h1>
          <h2 className="font-urdu-heading text-xl text-antique-gold-soft" dir="rtl" lang="ur">
            فیضانِ رضا فاؤنڈیشن
          </h2>
          <p className="text-sm sm:text-base text-soft-green max-w-xs mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => identityReady && navigate(targetScreen)}
          className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-control bg-white-surface text-deep-emerald text-sm font-semibold shadow-sm hover:bg-soft-green transition-colors"
        >
          <span>{t.enterPortal}</span>
          <ForwardArrow className="w-4 h-4" />
        </button>
      </section>

      <footer className="relative z-10 w-full flex flex-col items-center gap-3 pb-4">
        <div
          className="w-44 h-1.5 bg-sage-green/40 rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Loading application"
        >
          <div
            className="h-full bg-antique-gold rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs font-medium text-soft-green">
          {participant ? `${t.assalamuAlaikum}, ${participant.display_name}` : t.preparingPortal}
        </span>
      </footer>
    </main>
  );
};

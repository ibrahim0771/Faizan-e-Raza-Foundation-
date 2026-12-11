import React, { useState } from 'react';
import { CheckCircle2, Moon, Share2, Sparkles } from 'lucide-react';
import { PublicShell } from '../components/Shell';
import { useApp } from '../context/AppContext';
import { WAZIFA_PARTS_META } from '../lib/referenceFeaturesService';

export const DailyWazifaScreen: React.FC = () => {
  const {
    dailyWazifas,
    wazifaIntro,
    wazifaDoneKeys,
    markWazifaPartDone,
    monthlyDua,
    ameenSaid,
    sayAmeenOnDua,
    shareOnWhatsApp,
    t,
    language,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'wazifa' | 'dua'>(() =>
    typeof window !== 'undefined' && window.location.hash.includes('dua:') ? 'dua' : 'wazifa'
  );

  const activeWazifa =
    dailyWazifas.find((w) => w.status === 'published') || dailyWazifas[0] || null;

  const isUrdu = language === 'ur';
  const headingCls = isUrdu ? 'font-urdu-heading leading-[1.85] py-0.5' : '';

  const formattedMonth = (() => {
    try {
      return new Date(`${monthlyDua.monthDate}T00:00:00`).toLocaleDateString('en-IN', {
        month: 'long',
        year: 'numeric',
      });
    } catch {
      return monthlyDua.monthDate;
    }
  })();

  return (
    <PublicShell
      activeTab="home"
      title={t.dailyWazifa}
      subtitle={t.dailyWazifaDesc}
      showBack
      rightAction={
        <button
          type="button"
          onClick={() => {
            if (activeTab === 'dua') {
              shareOnWhatsApp(
                monthlyDua.title,
                `${formattedMonth}\n${monthlyDua.duaText}`,
                'dua',
                monthlyDua.id
              );
            } else if (activeWazifa) {
              shareOnWhatsApp(
                activeWazifa.title,
                `${activeWazifa.wazifaDate}\n${activeWazifa.duroodText}\n${activeWazifa.astaghfirullahText}`,
                'wazifa',
                activeWazifa.id
              );
            }
          }}
          className="w-9 h-9 rounded-control bg-soft-green border border-border-subtle text-deep-emerald flex items-center justify-center hover:bg-sage-green/25"
          aria-label={t.shareWhatsappBtn}
        >
          <Share2 className="w-4 h-4" />
        </button>
      }
    >
      <div className="max-w-3xl mx-auto flex flex-col gap-5">
        {/* Tabs: Daily Wazifa | Mahana Isale Sawab */}
        <div
          role="tablist"
          className="grid grid-cols-2 gap-2 p-1.5 rounded-card bg-white-surface border border-border-subtle shadow-card"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'wazifa'}
            onClick={() => setActiveTab('wazifa')}
            className={`py-2.5 px-3 rounded-control text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'wazifa'
                ? 'bg-deep-emerald text-white'
                : 'text-secondary-text hover:bg-soft-green'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{t.dailyWazifa}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'dua'}
            onClick={() => setActiveTab('dua')}
            className={`py-2.5 px-3 rounded-control text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'dua'
                ? 'bg-deep-emerald text-white'
                : 'text-secondary-text hover:bg-soft-green'
            }`}
          >
            <Moon className="w-4 h-4 shrink-0" />
            <span>{t.mahanaIsaleSawab}</span>
          </button>
        </div>

        {activeTab === 'wazifa' ? (
          <>
            {/* Wazifa Introduction (Mukhtasar Taaruf) */}
            <section className="bg-soft-green border border-border-subtle rounded-card p-5 space-y-2">
              <h2 className={`text-base font-bold text-deep-emerald ${headingCls}`}>
                {t.wazifaIntroHeading}
              </h2>
              <p className="text-sm text-primary-text leading-relaxed whitespace-pre-wrap">
                {wazifaIntro}
              </p>
            </section>

            {!activeWazifa ? (
              <div className="bg-white-surface border border-border-subtle rounded-card p-10 text-center text-sm text-muted-text">
                No Daily Wazifa published yet.
              </div>
            ) : (
              <section className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <div>
                    <h3 className={`text-lg font-bold text-primary-text ${headingCls}`}>
                      {activeWazifa.title}
                    </h3>
                    <p className="text-xs text-muted-text tabular-nums">{activeWazifa.wazifaDate}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      shareOnWhatsApp(
                        activeWazifa.title,
                        `${activeWazifa.wazifaDate}\n${activeWazifa.duroodText}\n${activeWazifa.astaghfirullahText}\n${activeWazifa.ayatulKursiText}\n${activeWazifa.subhanAllahiText}`,
                        'wazifa',
                        activeWazifa.id
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-control bg-soft-green border border-border-subtle text-deep-emerald text-xs font-semibold hover:bg-sage-green/25"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{t.shareWhatsappBtn}</span>
                  </button>
                </div>

                {WAZIFA_PARTS_META.map((part) => {
                  const isDone = wazifaDoneKeys.includes(`${activeWazifa.id}:${part.key}`);
                  const arabicText = activeWazifa[part.field];

                  return (
                    <article
                      key={part.key}
                      className={`bg-white-surface border rounded-card p-5 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                        isDone ? 'border-deep-emerald bg-soft-green/25' : 'border-border-subtle'
                      }`}
                    >
                      <div className="space-y-2 min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-deep-emerald bg-soft-green px-2.5 py-0.5 rounded-md">
                            {part.label}
                          </span>
                          <span className="text-xs text-muted-text">×{part.repeatCount}</span>
                        </div>
                        <p
                          dir="rtl"
                          lang="ar"
                          className="font-arabic text-xl sm:text-2xl text-primary-text leading-[2.1] text-right"
                        >
                          {arabicText}
                        </p>
                      </div>

                      <button
                        type="button"
                        disabled={isDone}
                        onClick={() =>
                          void markWazifaPartDone(activeWazifa.id, part.key, part.repeatCount)
                        }
                        className={`px-4 py-2.5 rounded-control text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors ${
                          isDone
                            ? 'bg-soft-green text-deep-emerald border border-deep-emerald/40 cursor-default'
                            : 'bg-deep-emerald text-white hover:bg-deep-emerald/90'
                        }`}
                      >
                        {isDone && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                        <span>{isDone ? t.completedBtn : t.completeBtn}</span>
                      </button>
                    </article>
                  );
                })}
              </section>
            )}
          </>
        ) : monthlyDua.status !== 'published' ? (
          <div className="bg-white-surface border border-border-subtle rounded-card p-10 text-center text-sm text-muted-text">
            Mahana Isal-e-Sawab Dua will be published shortly.
          </div>
        ) : (
          <section className="bg-white-surface border border-antique-gold/60 rounded-banner p-6 sm:p-8 shadow-card text-center flex flex-col items-center gap-4">
            <span className="font-arabic text-2xl text-deep-emerald" dir="rtl" lang="ar">
              بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
            </span>
            <div>
              <h2 className={`text-xl font-bold text-primary-text ${headingCls}`}>
                {monthlyDua.title}
              </h2>
              <p className="text-xs text-muted-text mt-1">{formattedMonth}</p>
            </div>

            <div className="w-full rounded-card bg-warm-ivory border border-border-subtle p-5">
              <p
                dir="rtl"
                lang="ar"
                className="font-arabic text-xl sm:text-2xl text-primary-text leading-[2.2]"
              >
                {monthlyDua.duaText}
              </p>
            </div>

            <div className="flex flex-col items-center gap-2 pt-2">
              <button
                type="button"
                disabled={ameenSaid}
                onClick={() => void sayAmeenOnDua()}
                className={`px-6 py-3 rounded-control text-sm font-bold inline-flex items-center gap-2 transition-colors ${
                  ameenSaid
                    ? 'bg-soft-green text-deep-emerald border border-deep-emerald'
                    : 'bg-deep-emerald text-white hover:bg-deep-emerald/90'
                }`}
              >
                {ameenSaid && <CheckCircle2 className="w-4 h-4" />}
                <span>آمین • {ameenSaid ? t.ameenSaidBtn : t.ameenBtn}</span>
              </button>
              <p className="text-xs font-semibold text-secondary-text tabular-nums">
                {monthlyDua.ameenCount.toLocaleString('en-IN')} {t.ameenCountLabel}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                shareOnWhatsApp(
                  monthlyDua.title,
                  `${formattedMonth}\n${monthlyDua.duaText}`,
                  'dua',
                  monthlyDua.id
                )
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-control bg-soft-green border border-border-subtle text-deep-emerald text-xs font-semibold hover:bg-sage-green/25"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{t.shareWhatsappBtn}</span>
            </button>
          </section>
        )}
      </div>
    </PublicShell>
  );
};

import React, { useState } from 'react';
import { Award, X, ZoomIn } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PublicShell } from '../components/Shell';
import { AwardItem } from '../types/app';

export const FoundationIntroScreen: React.FC = () => {
  const { branding, intro, leadership, t } = useApp();

  return (
    <PublicShell activeTab="more" title={t.foundationIntro} subtitle={t.appName} showBack>
      <div className="flex flex-col gap-6">
        {/* Identity Hero */}
        <section className="bg-soft-green border border-border-subtle rounded-banner p-6 flex flex-col items-center text-center gap-3">
          <img
            src={branding.logoUrl}
            alt={branding.foundationName}
            className="w-20 h-20 rounded-card object-cover border border-antique-gold bg-white-surface shadow-card"
          />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-primary-text">
              {branding.foundationName}
            </h2>
            <h3 className="font-urdu-heading text-lg text-deep-emerald mt-1" dir="rtl" lang="ur">
              فیضانِ رضا فاؤنڈیشن
            </h3>
          </div>
          <p className="text-sm sm:text-base text-secondary-text max-w-2xl leading-relaxed">
            {intro.about}
          </p>
        </section>

        {/* Missions & Objectives */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <article className="bg-white-surface border border-border-subtle rounded-card p-5 flex flex-col gap-2 shadow-card">
            <h3 className="text-base font-bold text-deep-emerald">{t.educationalMission}</h3>
            <p className="text-sm text-secondary-text leading-relaxed">
              {intro.educationalMission}
            </p>
          </article>

          <article className="bg-white-surface border border-border-subtle rounded-card p-5 flex flex-col gap-2 shadow-card">
            <h3 className="text-base font-bold text-deep-emerald">{t.literaryMission}</h3>
            <p className="text-sm text-secondary-text leading-relaxed">{intro.literaryMission}</p>
          </article>

          <article className="bg-white-surface border border-border-subtle rounded-card p-5 flex flex-col gap-2 shadow-card">
            <h3 className="text-base font-bold text-deep-emerald">{t.reformativeObjectives}</h3>
            <p className="text-sm text-secondary-text leading-relaxed">
              {intro.reformativeObjectives}
            </p>
          </article>
        </section>

        {/* Leadership Profiles */}
        <section className="flex flex-col gap-3">
          <h3 className="text-lg font-bold text-primary-text">{t.foundationLeadership}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {leadership.map((member) => (
              <article
                key={member.id}
                className="bg-white-surface border border-border-subtle rounded-card p-5 flex flex-col sm:flex-row md:flex-col items-start gap-4 shadow-card"
              >
                <img
                  src={member.portraitUrl}
                  alt={member.name}
                  className="w-16 h-16 rounded-card object-cover border border-border-subtle shrink-0"
                />
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-deep-emerald bg-soft-green px-2.5 py-0.5 rounded-md w-fit">
                    {member.role}
                  </span>
                  <h4 className="text-base font-bold text-primary-text mt-1">{member.name}</h4>
                  <p className="text-sm text-muted-text leading-relaxed">{member.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </PublicShell>
  );
};

export const AwardsGalleryScreen: React.FC = () => {
  const { awards, t } = useApp();
  const [viewerAward, setViewerAward] = useState<AwardItem | null>(null);

  return (
    <PublicShell activeTab="more" title={t.awardsCertificates} subtitle={t.appShortName} showBack>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {awards.length === 0 ? (
          <div className="col-span-full bg-white-surface border border-border-subtle rounded-card p-10 text-center text-sm text-muted-text">
            No awards published yet.
          </div>
        ) : (
          awards.map((award) => (
            <article
              key={award.id}
              className="bg-white-surface border border-antique-gold/80 rounded-banner overflow-hidden shadow-card flex flex-col"
            >
              <button
                type="button"
                onClick={() => setViewerAward(award)}
                className="w-full text-start relative group bg-warm-ivory"
              >
                <img
                  src={award.imageUrl}
                  alt={award.title}
                  className="w-full h-56 object-cover group-hover:scale-[1.01] transition-transform duration-200"
                />
                <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-control bg-white-surface/95 text-primary-text text-xs font-semibold border border-border-subtle shadow-sm">
                  <ZoomIn className="w-3.5 h-3.5 text-deep-emerald" />
                  <span>{t.tapToView}</span>
                </span>
              </button>

              <div className="p-5 flex flex-col gap-3 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-antique-gold-soft text-primary-text border border-antique-gold/60 text-xs font-semibold">
                    <Award className="w-3.5 h-3.5 text-[#90733B]" />
                    <span>{award.sessionDetails}</span>
                  </span>
                  <span className="text-xs font-semibold text-muted-text tabular-nums">
                    {award.year}
                  </span>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-primary-text">{award.title}</h2>
                  <p className="text-sm text-secondary-text mt-1 leading-relaxed">
                    {award.description}
                  </p>
                </div>

                {award.positionHolders.length > 0 && (
                  <div className="pt-3 mt-auto border-t border-border-subtle flex flex-col gap-2">
                    <span className="text-xs font-bold text-deep-emerald uppercase tracking-wider">
                      {t.positionHolders}
                    </span>
                    <div className="flex flex-col gap-1.5">
                      {award.positionHolders.map((holder, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm gap-2">
                          <span className="font-semibold text-primary-text">
                            {holder.position} — {holder.name}
                          </span>
                          <span className="text-xs font-medium text-[#90733B] bg-antique-gold-soft px-2 py-0.5 rounded-md shrink-0">
                            {holder.prize}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))
        )}
      </div>

      {/* Full-screen Image Viewer Modal */}
      {viewerAward && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={viewerAward.title}
          className="fixed inset-0 z-50 bg-primary-text/95 flex flex-col items-center justify-between p-4 sm:p-6"
          onClick={() => setViewerAward(null)}
        >
          <div
            className="w-full max-w-4xl flex items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-sm sm:text-base font-bold text-white">{viewerAward.title}</p>
              <p className="text-xs text-soft-green">{viewerAward.sessionDetails}</p>
            </div>
            <button
              type="button"
              onClick={() => setViewerAward(null)}
              aria-label="Close viewer"
              className="w-10 h-10 rounded-control bg-white-surface text-primary-text flex items-center justify-center hover:bg-soft-green transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="my-auto max-w-4xl w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={viewerAward.imageUrl}
              alt={viewerAward.title}
              className="max-h-[75vh] w-auto rounded-card border-2 border-antique-gold object-contain shadow-featured bg-white-surface"
            />
          </div>

          <p className="text-xs text-soft-green/80">{viewerAward.description}</p>
        </div>
      )}
    </PublicShell>
  );
};

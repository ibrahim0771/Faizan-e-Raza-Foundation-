import React, { useState } from 'react';
import { Award, FileCheck2, Printer, Share2, X, ZoomIn } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PublicShell } from '../components/Shell';
import { openPrintableCertificate } from '../lib/referenceFeaturesService';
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
  const {
    awards,
    quizCertificates,
    bookQuizSessions,
    branding,
    shareOnWhatsApp,
    t,
  } = useApp();
  const [viewerAward, setViewerAward] = useState<AwardItem | null>(null);
  const [activeTab, setActiveTab] = useState<'achievements' | 'certificates'>('achievements');

  const publishedCerts = quizCertificates.filter((c) => c.status === 'published');
  const visibleSessions = bookQuizSessions.filter(
    (s) => s.certificatesPublished && publishedCerts.some((c) => c.sessionId === s.id)
  );
  const manualCerts = publishedCerts.filter((c) => !c.sessionId);
  const [selectedSessionId, setSelectedSessionId] = useState<string>(
    () => visibleSessions[0]?.id || (manualCerts.length > 0 ? '__manual__' : 'all')
  );

  const displayedCerts =
    selectedSessionId === 'all'
      ? publishedCerts
      : selectedSessionId === '__manual__'
      ? manualCerts
      : publishedCerts.filter((c) => c.sessionId === selectedSessionId);

  return (
    <PublicShell activeTab="more" title={t.awardsCertificates} subtitle={t.appShortName} showBack>
      <div className="flex flex-col gap-5">
        {/* Tabs: Achievements | Printable Quiz Certificates */}
        <div
          role="tablist"
          className="grid grid-cols-2 gap-2 max-w-md p-1.5 rounded-card bg-white-surface border border-border-subtle shadow-card"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'achievements'}
            onClick={() => setActiveTab('achievements')}
            className={`py-2 px-3 rounded-control text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'achievements'
                ? 'bg-deep-emerald text-white'
                : 'text-secondary-text hover:bg-soft-green'
            }`}
          >
            <Award className="w-4 h-4 shrink-0" />
            <span>{t.achievementsTab}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'certificates'}
            onClick={() => setActiveTab('certificates')}
            className={`py-2 px-3 rounded-control text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'certificates'
                ? 'bg-deep-emerald text-white'
                : 'text-secondary-text hover:bg-soft-green'
            }`}
          >
            <FileCheck2 className="w-4 h-4 shrink-0" />
            <span>{t.certificatesTab}</span>
          </button>
        </div>

        {activeTab === 'certificates' ? (
          <div className="space-y-4">
            <div className="bg-white-surface border border-border-subtle rounded-card p-4 shadow-card flex flex-wrap items-center justify-between gap-3">
              <label className="text-xs font-semibold text-deep-emerald">
                {t.chooseSessionLabel}:
              </label>
              <select
                value={selectedSessionId}
                onChange={(e) => setSelectedSessionId(e.target.value)}
                className="rounded-control border border-border-subtle bg-warm-ivory px-3 py-2 text-xs sm:text-sm font-semibold text-primary-text"
              >
                <option value="all">{t.certificatesTab}</option>
                {visibleSessions.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.bookTitle}
                    {s.sessionTitle ? ` · ${s.sessionTitle}` : ''}
                  </option>
                ))}
                {manualCerts.length > 0 && (
                  <option value="__manual__">{t.otherCertificatesLabel}</option>
                )}
              </select>
            </div>

            {displayedCerts.length === 0 ? (
              <div className="bg-white-surface border border-border-subtle rounded-card p-10 text-center text-sm text-muted-text">
                No published quiz certificates available yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {displayedCerts.map((cert) => (
                  <article
                    key={cert.id}
                    className="bg-white-surface border border-antique-gold/70 rounded-card p-5 shadow-card flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-antique-gold-soft border border-antique-gold/50 text-[#90733B] text-[11px] font-bold">
                        RANK {cert.rank}
                      </span>
                      <h3 className="text-base font-bold text-primary-text">
                        {cert.participantName}
                      </h3>
                      {cert.participantNameUr && (
                        <p className="font-urdu text-sm text-deep-emerald" dir="rtl" lang="ur">
                          {cert.participantNameUr}
                        </p>
                      )}
                      <p className="text-xs font-semibold text-secondary-text">{cert.bookName}</p>
                      <p className="text-xs text-muted-text tabular-nums">
                        {t.quizScore}: {cert.score} / {cert.totalQuestions} • {cert.certificateDate}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2 border-t border-border-subtle">
                      <button
                        type="button"
                        onClick={() => openPrintableCertificate(cert, branding.foundationName)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-control bg-deep-emerald text-white text-xs font-semibold hover:bg-deep-emerald/90"
                      >
                        <Printer className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.viewDownloadCertBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          shareOnWhatsApp(
                            `Quiz Certificate • ${cert.participantName}`,
                            `${cert.bookName} • Rank ${cert.rank} • Score ${cert.score}/${cert.totalQuestions} (${cert.certificateDate})`,
                            'certificate',
                            cert.id
                          )
                        }
                        className="p-2 rounded-control bg-soft-green text-deep-emerald border border-border-subtle hover:bg-sage-green/25"
                        title={t.shareWhatsappBtn}
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        ) : (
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

import React, { useState } from 'react';
import {
  CheckCircle2,
  HandHeart,
  HeartHandshake,
  LifeBuoy,
  PauseCircle,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PublicShell } from '../components/Shell';

export const WelfareOverviewScreen: React.FC = () => {
  const { welfare, updateWelfareStatus, navigate, t } = useApp();

  return (
    <PublicShell
      activeTab="more"
      title={t.welfareRelief}
      subtitle={welfare.status === 'active' ? t.serviceActive : t.servicePaused}
      showBack
      rightAction={
        <div className="flex items-center gap-1 bg-soft-green p-1 rounded-control border border-border-subtle">
          <button
            type="button"
            onClick={() => updateWelfareStatus('active')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
              welfare.status === 'active'
                ? 'bg-deep-emerald text-white'
                : 'text-deep-emerald hover:bg-secondary-green/20'
            }`}
          >
            Active
          </button>
          <button
            type="button"
            onClick={() => updateWelfareStatus('paused')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
              welfare.status === 'paused'
                ? 'bg-deep-emerald text-white'
                : 'text-deep-emerald hover:bg-secondary-green/20'
            }`}
          >
            Paused
          </button>
        </div>
      }
    >
      {welfare.status === 'active' ? (
        <div className="flex flex-col gap-5">
          {/* Active Banner */}
          <section className="bg-soft-green border border-deep-emerald/30 rounded-banner p-5 flex items-start gap-3.5">
            <ShieldCheck className="w-6 h-6 text-deep-emerald shrink-0 mt-0.5" />
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-deep-emerald uppercase tracking-wider">
                {t.serviceActive}
              </span>
              <h2 className="text-lg font-bold text-primary-text">{t.activeHeading}</h2>
              <p className="text-sm text-secondary-text leading-relaxed">
                {welfare.activeSummary}
              </p>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Campaigns */}
            <section className="lg:col-span-8 flex flex-col gap-3">
              <h3 className="text-base font-bold text-primary-text">{t.currentCampaigns}</h3>
              {welfare.campaigns.length === 0 ? (
                <div className="bg-white-surface border border-border-subtle rounded-card p-8 text-center text-sm text-muted-text">
                  No active campaigns listed at the moment.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  {welfare.campaigns.map((camp) => (
                    <article
                      key={camp.id}
                      className="bg-white-surface border border-border-subtle rounded-card p-5 flex flex-col gap-2 shadow-card"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-deep-emerald bg-soft-green px-2.5 py-0.5 rounded-lg">
                          {camp.tag}
                        </span>
                        <span className="text-xs font-medium text-muted-text">{camp.reach}</span>
                      </div>
                      <h4 className="text-base font-bold text-primary-text">{camp.title}</h4>
                      <p className="text-sm text-secondary-text leading-relaxed">
                        {camp.description}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </section>

            {/* Actions */}
            <section className="lg:col-span-4 bg-white-surface border border-border-subtle rounded-card p-5 flex flex-col gap-3 shadow-card">
              <h3 className="text-base font-bold text-primary-text">Participate or Seek Support</h3>
              <p className="text-xs sm:text-sm text-muted-text leading-relaxed">
                Serve alongside our community volunteers or submit a confidential assistance inquiry.
              </p>
              <button
                type="button"
                onClick={() => navigate('volunteer')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90 transition-colors"
              >
                <HandHeart className="w-4 h-4" />
                <span>{t.registerVolunteer}</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('assistance')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-control bg-white-surface border border-border-subtle text-deep-emerald text-sm font-semibold hover:bg-soft-green transition-colors"
              >
                <LifeBuoy className="w-4 h-4" />
                <span>{t.submitAssistance}</span>
              </button>
            </section>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-5 max-w-2xl mx-auto">
          {/* Temporarily Paused Banner */}
          <section className="bg-antique-gold-soft border border-antique-gold rounded-banner p-6 flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <PauseCircle className="w-6 h-6 text-[#90733B] shrink-0" />
              <span className="text-xs font-bold text-primary-text uppercase tracking-wider">
                {t.servicePaused}
              </span>
            </div>
            <h2 className="text-xl font-bold text-primary-text">{t.pausedHeading}</h2>
            <p className="text-sm text-secondary-text leading-relaxed">
              {welfare.pausedSummary} {t.expectedResumption}:{' '}
              <strong className="text-primary-text">{welfare.expectedResumption}</strong>.
            </p>
          </section>

          <section className="bg-white-surface border border-border-subtle rounded-card p-6 flex flex-col gap-3 shadow-card">
            <div className="flex items-center gap-2.5 text-deep-emerald">
              <HeartHandshake className="w-5 h-5" />
              <h3 className="text-base font-bold text-primary-text">Join Future Initiatives</h3>
            </div>
            <p className="text-sm text-secondary-text leading-relaxed">
              You can still register your interest to volunteer or receive updates as soon as
              distributions resume.
            </p>
            <button
              type="button"
              onClick={() => navigate('volunteer')}
              className="mt-1 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90 transition-colors"
            >
              <HandHeart className="w-4 h-4" />
              <span>{t.registerUpdates}</span>
            </button>
          </section>
        </div>
      )}
    </PublicShell>
  );
};

export const VolunteerRegisterScreen: React.FC = () => {
  const { submitInquiry, userProfile, t, navigate } = useApp();
  const [name, setName] = useState(userProfile.name);
  const [phone, setPhone] = useState('');
  const [notifyFuture, setNotifyFuture] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitInquiry({
      type: 'Volunteer',
      senderName: name.trim(),
      contact: phone.trim(),
      notifyFuture,
      message: notifyFuture
        ? 'Requested to join future welfare & relief initiatives.'
        : 'Volunteer registration submitted.',
    });
    setSubmitted(true);
    setPhone('');
  };

  return (
    <PublicShell
      activeTab="more"
      title={t.volunteerReg}
      subtitle={t.welfareRelief}
      showBack
      onBack={() => navigate('welfare')}
    >
      <div className="max-w-xl mx-auto flex flex-col gap-5">
        <section className="bg-soft-green border border-border-subtle rounded-card p-5">
          <h2 className="text-base font-bold text-deep-emerald">Serve the Community</h2>
          <p className="text-sm text-secondary-text mt-1 leading-relaxed">
            Join Faizan-e-Raza Foundation&apos;s relief distribution, educational outreach, and
            seasonal welfare initiatives.
          </p>
        </section>

        <form
          onSubmit={handleSubmit}
          className="bg-white-surface border border-border-subtle rounded-card p-5 sm:p-6 flex flex-col gap-4 shadow-card"
        >
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-primary-text">{t.fullName}</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.enterFullName}
              className="w-full rounded-control border border-border-subtle bg-warm-ivory px-4 py-3 text-sm text-primary-text focus:border-deep-emerald focus:ring-1 focus:ring-deep-emerald focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-primary-text">{t.phoneNumber}</span>
            <input
              type="tel"
              required
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full rounded-control border border-border-subtle bg-warm-ivory px-4 py-3 text-sm text-primary-text focus:border-deep-emerald focus:ring-1 focus:ring-deep-emerald focus:outline-none"
            />
          </label>

          <label className="flex items-start gap-3 p-3.5 rounded-control bg-warm-ivory border border-border-subtle cursor-pointer">
            <input
              type="checkbox"
              checked={notifyFuture}
              onChange={(e) => setNotifyFuture(e.target.checked)}
              className="mt-0.5 rounded text-deep-emerald focus:ring-deep-emerald"
            />
            <span className="text-sm text-primary-text">
              Notify me and include my request to join future welfare &amp; relief initiatives.
            </span>
          </label>

          <button
            type="submit"
            className="w-full py-3 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90 transition-colors"
          >
            Submit Volunteer Request
          </button>
        </form>

        {submitted && (
          <div
            role="status"
            className="bg-soft-green border border-deep-emerald rounded-card p-4 flex items-start gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-deep-emerald shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-deep-emerald">Registration Received</h3>
              <p className="text-sm text-primary-text mt-0.5">
                JazakAllah Khair. Our welfare coordinator will reach out before the next distribution
                drive.
              </p>
            </div>
          </div>
        )}
      </div>
    </PublicShell>
  );
};

export const AssistanceRequestScreen: React.FC = () => {
  const { submitInquiry, t, navigate } = useApp();
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitInquiry({
      type: 'Assistance',
      senderName: name.trim(),
      contact: contact.trim(),
      message: description.trim(),
    });
    setSubmitted(true);
    setName('');
    setContact('');
    setDescription('');
  };

  return (
    <PublicShell
      activeTab="more"
      title={t.assistanceReq}
      subtitle={t.welfareRelief}
      showBack
      onBack={() => navigate('welfare')}
    >
      <div className="max-w-xl mx-auto flex flex-col gap-5">
        <section className="bg-soft-green border border-border-subtle rounded-card p-5">
          <h2 className="text-base font-bold text-deep-emerald">Confidential Support</h2>
          <p className="text-sm text-secondary-text mt-1 leading-relaxed">
            All assistance requests are reviewed respectfully and kept strictly confidential by our
            welfare committee.
          </p>
        </section>

        <form
          onSubmit={handleSubmit}
          className="bg-white-surface border border-border-subtle rounded-card p-5 sm:p-6 flex flex-col gap-4 shadow-card"
        >
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-primary-text">{t.fullName}</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter applicant name"
              className="w-full rounded-control border border-border-subtle bg-warm-ivory px-4 py-3 text-sm text-primary-text focus:border-deep-emerald focus:ring-1 focus:ring-deep-emerald focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-primary-text">{t.contactInfo}</span>
            <input
              type="tel"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full rounded-control border border-border-subtle bg-warm-ivory px-4 py-3 text-sm text-primary-text focus:border-deep-emerald focus:ring-1 focus:ring-deep-emerald focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-primary-text">
              Description of Assistance Required
            </span>
            <textarea
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Briefly describe the support needed (ration, medical, educational, etc.)"
              className="w-full rounded-control border border-border-subtle bg-warm-ivory px-4 py-3 text-sm text-primary-text focus:border-deep-emerald focus:ring-1 focus:ring-deep-emerald focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="w-full py-3 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90 transition-colors"
          >
            Submit Confidential Request
          </button>
        </form>

        {submitted && (
          <div
            role="status"
            className="bg-soft-green border border-deep-emerald rounded-card p-4 flex items-start gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-deep-emerald shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-deep-emerald">Request Submitted</h3>
              <p className="text-sm text-primary-text mt-0.5">
                Your request has been logged. A committee member will contact you shortly.
              </p>
            </div>
          </div>
        )}
      </div>
    </PublicShell>
  );
};

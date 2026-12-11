import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Copy,
  Feather,
  FileText,
  Globe,
  HeartHandshake,
  KeyRound,
  Landmark,
  Mail,
  Medal,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PublicShell } from '../components/Shell';
import { InquiryType, LanguageCode } from '../types/app';

export const ContactInquiryScreen: React.FC = () => {
  const { submitInquiry, userProfile, t } = useApp();
  const [name, setName] = useState(userProfile.name);
  const [contact, setContact] = useState('');
  const [category, setCategory] = useState('Religious or Educational Question');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mappedType: InquiryType =
      category === 'Religious or Educational Question' ? 'Ask a Question' : 'General Inquiry';
    submitInquiry({
      type: mappedType,
      senderName: name.trim(),
      contact: contact.trim(),
      categoryDetail: category,
      message: message.trim(),
    });
    setSubmitted(true);
    setMessage('');
  };

  return (
    <PublicShell activeTab="more" title={t.contactInquiry} subtitle={t.appShortName} showBack>
      <div className="max-w-xl mx-auto flex flex-col gap-5">
        <section className="bg-soft-green border border-border-subtle rounded-card p-5">
          <h2 className="text-base font-bold text-deep-emerald">
            Reach Faizan-e-Raza Foundation
          </h2>
          <p className="text-sm text-secondary-text mt-1 leading-relaxed">
            Send a religious or educational question, study feedback, or general community inquiry.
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
            <span className="text-sm font-semibold text-primary-text">{t.contactInfo}</span>
            <input
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Phone number or email"
              className="w-full rounded-control border border-border-subtle bg-warm-ivory px-4 py-3 text-sm text-primary-text focus:border-deep-emerald focus:ring-1 focus:ring-deep-emerald focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-primary-text">{t.inquiryCategory}</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-control border border-border-subtle bg-warm-ivory px-4 py-3 text-sm text-primary-text focus:border-deep-emerald focus:ring-1 focus:ring-deep-emerald focus:outline-none"
            >
              <option>Religious or Educational Question</option>
              <option>Feedback &amp; Suggestions</option>
              <option>General Community Inquiry</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-primary-text">{t.messageOrQuestion}</span>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message or question..."
              className="w-full rounded-control border border-border-subtle bg-warm-ivory px-4 py-3 text-sm text-primary-text focus:border-deep-emerald focus:ring-1 focus:ring-deep-emerald focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="w-full py-3 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90 transition-colors"
          >
            {t.sendMessage}
          </button>
        </form>

        {submitted && (
          <div
            role="status"
            className="bg-soft-green border border-deep-emerald rounded-card p-4 flex items-start gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-deep-emerald shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-deep-emerald">Message Sent</h3>
              <p className="text-sm text-primary-text mt-0.5">
                Thank you for reaching out. Our team will respond soon, InshaAllah.
              </p>
            </div>
          </div>
        )}
      </div>
    </PublicShell>
  );
};

export const UserProfileScreen: React.FC = () => {
  const {
    userProfile,
    updateUserProfile,
    participant,
    mySubmissions,
    myAwards,
    dbSubmissions,
    updateParticipantDisplayName,
    language,
    isRtl,
    quiz,
    userSubmission,
    navigate,
    t,
    showToast,
  } = useApp();

  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(participant?.display_name || userProfile.name);
  const [draftCity, setDraftCity] = useState(participant?.city || userProfile.city);
  const [saving, setSaving] = useState(false);

  const displayName = participant?.display_name || userProfile.name;
  const displayCity = participant?.city || userProfile.city;

  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  // Compute authoritative stats from participant UUID submissions
  const totalAttempted = mySubmissions.length > 0
    ? mySubmissions.reduce((acc, s) => acc + (s.total_questions || 1), 0)
    : participant?.total_quizzes || 0;
  const totalCorrect = mySubmissions.length > 0
    ? mySubmissions.reduce((acc, s) => acc + s.correct_answers, 0)
    : participant?.total_correct || 0;
  const totalPoints = mySubmissions.length > 0
    ? mySubmissions.reduce((acc, s) => acc + s.points, 0)
    : participant?.total_points || 0;
  const accuracyPct =
    totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 1000) / 10 : 0;

  // Compute current leaderboard rank strictly by participant_id UUID
  const currentRank = React.useMemo(() => {
    if (!participant) return null;
    const byUuid = new Map<
      string,
      { pid: string; pts: number; acc: number; correct: number; last: string }
    >();
    dbSubmissions.forEach((sub) => {
      const prev = byUuid.get(sub.participant_id);
      if (!prev) {
        byUuid.set(sub.participant_id, {
          pid: sub.participant_id,
          pts: sub.points,
          acc: sub.accuracy,
          correct: sub.correct_answers,
          last: sub.submitted_at,
        });
      } else {
        prev.pts += sub.points;
        prev.correct += sub.correct_answers;
      }
    });
    const sorted = Array.from(byUuid.values()).sort(
      (a, b) =>
        b.pts - a.pts ||
        b.acc - a.acc ||
        b.correct - a.correct ||
        new Date(a.last).getTime() - new Date(b.last).getTime()
    );
    const idx = sorted.findIndex((x) => x.pid === participant.id);
    return idx >= 0 ? idx + 1 : null;
  }, [dbSubmissions, participant]);

  const ForwardChevron = isRtl ? ChevronLeft : ChevronRight;
  const langLabel =
    language === 'ur'
      ? 'اردو (RTL)'
      : language === 'ar'
      ? 'العربية (RTL)'
      : language === 'hi'
      ? 'हिन्दी (LTR)'
      : 'English (LTR)';

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await updateParticipantDisplayName(draftName.trim() || displayName, draftCity.trim() || displayCity);
    setSaving(false);
    setEditing(false);
  };

  const copyText = (val: string, label: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    showToast(`${label} copied`);
  };

  const modules = [
    {
      screen: 'daily-wazifa' as const,
      label: t.dailyWazifa,
      icon: <Sparkles className="w-5 h-5 text-deep-emerald" />,
    },
    {
      screen: 'introduction' as const,
      label: t.foundationIntro,
      icon: <Landmark className="w-5 h-5 text-deep-emerald" />,
    },
    {
      screen: 'awards' as const,
      label: t.awardsCertificates,
      icon: <Award className="w-5 h-5 text-[#90733B]" />,
    },
    {
      screen: 'welfare' as const,
      label: t.welfareRelief,
      icon: <HeartHandshake className="w-5 h-5 text-deep-emerald" />,
    },
    {
      screen: 'articles' as const,
      label: t.articlesEssays,
      icon: <FileText className="w-5 h-5 text-deep-emerald" />,
    },
    {
      screen: 'poetry' as const,
      label: t.durarESukhan,
      icon: <Feather className="w-5 h-5 text-deep-emerald" />,
    },
    {
      screen: 'contact' as const,
      label: t.contactInquiry,
      icon: <Mail className="w-5 h-5 text-deep-emerald" />,
    },
  ];

  const awardsList = myAwards.filter((a) => a.award_type === 'award');
  const certificatesList = myAwards.filter((a) => a.award_type === 'certificate');
  const achievementsList = myAwards.filter((a) => a.award_type === 'achievement');

  return (
    <PublicShell activeTab="more" title={t.profileMore} subtitle={t.appName}>
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        {/* Personal Participant Identity Card */}
        <section className="bg-white-surface border border-border-subtle rounded-banner p-5 shadow-card flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-14 h-14 rounded-card bg-deep-emerald text-white flex items-center justify-center font-bold text-lg shrink-0">
                {initials || 'FR'}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-sage-text">{t.assalamuAlaikum}</p>
                <h2 className="text-lg sm:text-xl font-bold text-primary-text font-urdu-heading truncate">
                  {displayName}
                </h2>
                <p className="text-xs sm:text-sm text-muted-text">
                  {displayCity} • {langLabel}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-end">
                <span className="text-lg font-bold text-deep-emerald tabular-nums block">
                  {totalPoints} pts
                </span>
                <span className="text-xs text-muted-text">
                  {currentRank ? `${t.rank} #${currentRank}` : t.quizScore}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDraftName(displayName);
                  setDraftCity(displayCity);
                  setEditing(!editing);
                }}
                className="px-3 py-1.5 rounded-control bg-soft-green text-deep-emerald text-xs font-semibold hover:bg-secondary-green/25 transition-colors"
              >
                {editing ? 'Cancel' : 'Edit'}
              </button>
            </div>
          </div>

          {/* Permanent UUID & Registration Metadata */}
          {participant && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-border-subtle text-xs">
              <div className="bg-warm-ivory border border-border-subtle rounded-control p-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-[11px] text-muted-text block">{t.participantIdLabel}</span>
                  <span className="font-mono font-semibold text-primary-text truncate block" dir="ltr">
                    {participant.id}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(participant.id, t.participantIdLabel)}
                  className="p-1.5 rounded-md hover:bg-soft-green text-deep-emerald shrink-0"
                  aria-label="Copy Participant ID"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="bg-warm-ivory border border-border-subtle rounded-control p-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-[11px] text-muted-text block">
                    {t.registrationDateLabel}
                  </span>
                  <span className="font-semibold text-primary-text">
                    {new Date(participant.registration_date).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-soft-green text-deep-emerald font-semibold capitalize">
                  {participant.status}
                </span>
              </div>
            </div>
          )}

          {/* Quiz Statistics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-2">
            <div className="bg-soft-green/60 border border-border-subtle rounded-control p-3 text-center">
              <span className="text-[11px] text-secondary-text block">{t.attempted}</span>
              <span className="text-lg font-bold text-primary-text tabular-nums">{totalAttempted}</span>
            </div>
            <div className="bg-soft-green/60 border border-border-subtle rounded-control p-3 text-center">
              <span className="text-[11px] text-secondary-text block">{t.correctAnswers}</span>
              <span className="text-lg font-bold text-deep-emerald tabular-nums">{totalCorrect}</span>
            </div>
            <div className="bg-soft-green/60 border border-border-subtle rounded-control p-3 text-center">
              <span className="text-[11px] text-secondary-text block">{t.points}</span>
              <span className="text-lg font-bold text-deep-emerald tabular-nums">{totalPoints}</span>
            </div>
            <div className="bg-soft-green/60 border border-border-subtle rounded-control p-3 text-center">
              <span className="text-[11px] text-secondary-text block">{t.accuracy}</span>
              <span className="text-lg font-bold text-primary-text tabular-nums">{accuracyPct}%</span>
            </div>
            <div className="col-span-2 sm:col-span-1 bg-antique-gold-soft/50 border border-antique-gold/50 rounded-control p-3 text-center">
              <span className="text-[11px] text-[#90733B] block">{t.rank}</span>
              <span className="text-lg font-bold text-primary-text tabular-nums">
                {currentRank ? `#${currentRank}` : '—'}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2 text-xs text-secondary-text">
            <span>
              Current Quiz: <strong>#{quiz.sessionNumber}</strong> (
              {userSubmission ? 'Submitted & Locked' : 'Pending Participation'})
            </span>
            <button
              type="button"
              onClick={() => navigate(userSubmission ? 'quiz-submitted' : 'daily-quiz')}
              className="font-semibold text-deep-emerald hover:underline"
            >
              {userSubmission ? t.viewSubmitted : t.startQuiz}
            </button>
          </div>

          {editing && (
            <form
              onSubmit={handleSaveProfile}
              className="pt-3 border-t border-border-subtle grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
            >
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-muted-text">{t.fullName}</span>
                <input
                  type="text"
                  required
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  className="rounded-control border border-border-subtle bg-warm-ivory px-3 py-2 text-sm"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-muted-text">City</span>
                <input
                  type="text"
                  required
                  value={draftCity}
                  onChange={(e) => setDraftCity(e.target.value)}
                  className="rounded-control border border-border-subtle bg-warm-ivory px-3 py-2 text-sm"
                />
              </label>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded-control bg-deep-emerald text-white text-sm font-semibold disabled:opacity-60"
              >
                {saving ? 'Saving...' : 'Save Name'}
              </button>
            </form>
          )}
        </section>

        {/* Optional Future Recovery Code Backup */}
        {participant?.recovery_code && (
          <section className="bg-soft-green border border-border-subtle rounded-card p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <KeyRound className="w-5 h-5 text-deep-emerald shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-deep-emerald">{t.recoveryCodeLabel}</p>
                <p className="text-[11px] text-secondary-text leading-relaxed mt-0.5">
                  Saved automatically on this device/browser. Keep this code safe if you ever switch devices (browser data reset or app uninstall clears local device sessions).
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => copyText(participant.recovery_code, t.recoveryCodeLabel)}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-control bg-white-surface border border-border-subtle font-mono text-xs font-bold text-primary-text hover:bg-warm-ivory"
              dir="ltr"
            >
              <span>{participant.recovery_code}</span>
              <Copy className="w-3.5 h-3.5 text-deep-emerald" />
            </button>
          </section>
        )}

        {/* Awards, Certificates & Achievements Received */}
        <section className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-primary-text flex items-center gap-2">
              <Trophy className="w-4 h-4 text-antique-gold" />
              <span>
                {t.awards} • {t.certificatesLabel} • {t.achievementsLabel}
              </span>
            </h3>
            <span className="text-xs text-muted-text tabular-nums">{myAwards.length}</span>
          </div>

          <div className="bg-white-surface border border-border-subtle rounded-card p-4 shadow-card flex flex-col gap-3">
            {myAwards.length === 0 ? (
              <p className="text-xs text-muted-text text-center py-4">
                Participate in Daily Study Quizzes to earn achievements, certificates, and foundation awards.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[...awardsList, ...certificatesList, ...achievementsList].map((aw) => (
                  <div
                    key={aw.id}
                    className={`p-3.5 rounded-control border flex items-start gap-3 ${
                      aw.award_type === 'award'
                        ? 'bg-antique-gold-soft/40 border-antique-gold'
                        : aw.award_type === 'certificate'
                        ? 'bg-soft-green/60 border-deep-emerald/30'
                        : 'bg-warm-ivory border-border-subtle'
                    }`}
                  >
                    <span className="w-8 h-8 rounded-lg bg-white-surface border border-border-subtle flex items-center justify-center shrink-0">
                      {aw.award_type === 'award' ? (
                        <Trophy className="w-4 h-4 text-antique-gold" />
                      ) : aw.award_type === 'certificate' ? (
                        <Medal className="w-4 h-4 text-deep-emerald" />
                      ) : (
                        <Sparkles className="w-4 h-4 text-sage-green" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-deep-emerald">
                        {aw.award_type}
                      </span>
                      <h4 className="text-sm font-bold text-primary-text leading-snug">{aw.title}</h4>
                      <p className="text-xs text-secondary-text mt-0.5 leading-relaxed">
                        {aw.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Personal Quiz History */}
        <section className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-primary-text">{t.quizHistoryLabel}</h3>
            <span className="text-xs text-muted-text tabular-nums">{mySubmissions.length}</span>
          </div>
          <div className="bg-white-surface border border-border-subtle rounded-card divide-y divide-border-subtle shadow-card overflow-hidden">
            {mySubmissions.length === 0 ? (
              <div className="p-6 text-center text-xs text-muted-text">
                No quiz submissions recorded under your participant ID yet.
              </div>
            ) : (
              mySubmissions.map((sub) => (
                <div
                  key={sub.id}
                  className="p-4 flex items-center justify-between gap-3 text-xs sm:text-sm"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    {sub.is_correct ? (
                      <CheckCircle2 className="w-4 h-4 text-deep-emerald shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-error-red shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <p className="font-semibold text-primary-text truncate">
                        {sub.session_title || sub.session_id}
                      </p>
                      <p className="text-xs text-muted-text">
                        Option {sub.selected_option} •{' '}
                        {new Date(sub.submitted_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text-deep-emerald tabular-nums shrink-0">
                    +{sub.points} pts
                  </span>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Explore All Foundation Sections */}
        <section className="flex flex-col gap-2.5">
          <h3 className="text-base font-bold text-primary-text">{t.exploreFoundation}</h3>
          <div className="bg-white-surface border border-border-subtle rounded-card divide-y divide-border-subtle shadow-card overflow-hidden">
            {modules.map((m) => (
              <button
                key={m.screen}
                type="button"
                onClick={() => navigate(m.screen)}
                className="w-full p-4 flex items-center justify-between hover:bg-soft-green/40 transition-colors text-start"
              >
                <div className="flex items-center gap-3">
                  {m.icon}
                  <span className="text-sm font-medium text-primary-text">{m.label}</span>
                </div>
                <ForwardChevron className="w-4 h-4 text-muted-text" />
              </button>
            ))}
          </div>
        </section>

        {/* Preferences (Strictly Public — No Admin Links) */}
        <section className="flex flex-col gap-2.5">
          <h3 className="text-base font-bold text-primary-text">{t.preferences}</h3>
          <div className="bg-white-surface border border-border-subtle rounded-card divide-y divide-border-subtle shadow-card overflow-hidden">
            <button
              type="button"
              onClick={() => navigate('language')}
              className="w-full p-4 flex items-center justify-between hover:bg-soft-green/40 transition-colors text-start"
            >
              <span className="text-sm text-primary-text flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-deep-emerald" />
                <span>{t.appLanguage}</span>
              </span>
              <span className="text-xs font-semibold text-deep-emerald">{langLabel}</span>
            </button>

            <label className="p-4 flex items-center justify-between cursor-pointer">
              <span className="text-sm text-primary-text">{t.dailyReminder}</span>
              <input
                type="checkbox"
                checked={userProfile.dailyReminder}
                onChange={(e) => {
                  updateUserProfile({ dailyReminder: e.target.checked });
                  showToast(
                    e.target.checked ? 'Daily quiz reminder enabled.' : 'Daily quiz reminder paused.'
                  );
                }}
                className="rounded text-deep-emerald focus:ring-deep-emerald w-4 h-4"
              />
            </label>
          </div>
        </section>
      </div>
    </PublicShell>
  );
};

export const LanguageSelectionScreen: React.FC = () => {
  const { language, setLanguage, navigate, t } = useApp();

  const options: {
    code: LanguageCode;
    title: string;
    subtitle: string;
    sample: string;
    fontCls: string;
    dir: 'rtl' | 'ltr';
  }[] = [
    {
      code: 'ur',
      title: 'اردو (Urdu)',
      subtitle: 'Right-to-Left (RTL) • Bombay Black & Noto Nastaliq Urdu',
      sample: 'فیضانِ رضا فاؤنڈیشن: تعلیمی، ادبی اور فلاحی پورٹل۔',
      fontCls: 'font-urdu',
      dir: 'rtl',
    },
    {
      code: 'ar',
      title: 'العربية (Arabic)',
      subtitle: 'Right-to-Left (RTL) • Amiri / Noto Naskh Arabic',
      sample: 'مؤسسة فيضانِ رضا: البوابة التعليمية والأدبية والخيرية.',
      fontCls: 'font-arabic',
      dir: 'rtl',
    },
    {
      code: 'en',
      title: 'English',
      subtitle: 'Left-to-Right (LTR) • Manrope',
      sample: 'Faizan-e-Raza Foundation: Educational, Literary & Welfare Portal.',
      fontCls: 'font-sans',
      dir: 'ltr',
    },
    {
      code: 'hi',
      title: 'हिन्दी (Hindi)',
      subtitle: 'Left-to-Right (LTR) • Noto Sans Devanagari',
      sample: 'फ़ैज़ान-ए-रज़ा फ़ाउंडेशन: शैक्षिक, साहित्यिक और कल्याण पोर्टल।',
      fontCls: 'font-hindi',
      dir: 'ltr',
    },
  ];

  const currentOpt = options.find((o) => o.code === language) || options[0];

  return (
    <PublicShell activeTab="more" title={t.languageDirection} subtitle={t.appShortName} showBack>
      <div className="max-w-xl mx-auto flex flex-col gap-5">
        <p className="text-sm text-secondary-text leading-relaxed">{t.languageDesc}</p>

        <div className="flex flex-col gap-3">
          {options.map((opt) => {
            const active = language === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLanguage(opt.code)}
                className={`w-full text-start rounded-card p-4 flex items-center justify-between gap-4 border transition-colors ${
                  active
                    ? 'bg-soft-green border-2 border-deep-emerald'
                    : 'bg-white-surface border-border-subtle hover:bg-soft-green/40'
                }`}
              >
                <div>
                  <h2
                    dir={opt.dir}
                    lang={opt.code}
                    className={`text-base font-bold ${
                      active ? 'text-deep-emerald' : 'text-primary-text'
                    } ${opt.fontCls}`}
                  >
                    {opt.title}
                  </h2>
                  <p className="text-xs text-secondary-text mt-0.5">{opt.subtitle}</p>
                </div>
                {active ? (
                  <CheckCircle2 className="w-5 h-5 text-deep-emerald shrink-0" />
                ) : (
                  <Circle className="w-5 h-5 text-muted-text shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Live Preview */}
        <section className="bg-white-surface border border-border-subtle rounded-card p-5 flex flex-col gap-2 shadow-card">
          <span className="text-xs font-semibold text-sage-text uppercase tracking-wider">
            Live Layout &amp; Direction Preview ({currentOpt.dir?.toUpperCase()})
          </span>
          <p
            dir={currentOpt.dir}
            lang={currentOpt.code}
            className={`text-base text-primary-text ${currentOpt.fontCls}`}
          >
            {currentOpt.sample}
          </p>
        </section>

        <button
          type="button"
          onClick={() => navigate('home')}
          className="w-full py-3 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90 transition-colors"
        >
          {t.applyReturnHome}
        </button>
      </div>
    </PublicShell>
  );
};

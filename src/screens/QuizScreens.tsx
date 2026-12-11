import React, { useState } from 'react';
import {
  Archive,
  Award,
  CheckCircle2,
  ExternalLink,
  History,
  Lock,
  Share2,
  Trophy,
  Users,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PublicShell } from '../components/Shell';
import { ArchivedQuiz, QuizOptionKey } from '../types/app';

export const DailyQuizScreen: React.FC = () => {
  const {
    quiz,
    archivedQuizzes,
    participant,
    mySubmissions,
    userProfile,
    userSubmission,
    submitQuizAnswer,
    navigate,
    t,
    language,
    shareContent,
    shareOnWhatsApp,
  } = useApp();

  const [selected, setSelected] = useState<QuizOptionKey>(
    userSubmission?.selectedOption || 'B'
  );
  const [submitting, setSubmitting] = useState(false);
  const [viewingArchive, setViewingArchive] = useState<ArchivedQuiz | null>(null);

  const isQuizActive = quiz.isActive !== false;
  // If already locked for this session, or quiz inactive
  const isLocked = Boolean(userSubmission) || !isQuizActive;
  const activeName = participant?.display_name || userProfile.name;

  const sessionCorrectScore = mySubmissions.reduce(
    (sum, sub) => sum + (sub.is_correct ? 1 : sub.correct_answers || 0),
    0
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) {
      navigate('quiz-submitted');
      return;
    }
    setSubmitting(true);
    try {
      await submitQuizAnswer(selected);
    } finally {
      setSubmitting(false);
    }
  };

  const handleShare = () => {
    shareContent(
      `${t.dailyStudyQuiz} — ${t.sessionLabel} #${quiz.sessionNumber}`,
      `${quiz.bookName} (${quiz.pages})\nTopic: ${quiz.topic}\nQuestion: ${quiz.question}`
    );
  };

  return (
    <PublicShell
      activeTab="quiz"
      title={t.dailyStudyQuiz}
      subtitle={`${t.sessionLabel} #${quiz.sessionNumber} • ${t.silsilaLabel} ${quiz.silsilaNumber}`}
      showBack
      rightAction={
        <button
          type="button"
          onClick={handleShare}
          aria-label={t.shareQuiz}
          className="w-9 h-9 rounded-control bg-soft-green border border-border-subtle text-deep-emerald flex items-center justify-center hover:bg-secondary-green/25 transition-colors"
        >
          <Share2 className="w-4 h-4" />
        </button>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 flex flex-col gap-5">
          {/* Study Session Metadata Card */}
          <section className="bg-soft-green border border-border-subtle rounded-card p-4 sm:p-5 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded-lg bg-deep-emerald text-white text-xs font-semibold tabular-nums">
                  {t.sessionLabel} #{quiz.sessionNumber} • {t.silsilaLabel} {quiz.silsilaNumber}
                </span>
                <span
                  className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                    isQuizActive
                      ? 'bg-white border border-deep-emerald/30 text-deep-emerald'
                      : 'bg-amber-50 border border-amber-300 text-amber-800'
                  }`}
                >
                  {isQuizActive ? t.quizStatusActive : t.quizStatusInactive}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-deep-emerald bg-antique-gold-soft px-2.5 py-1 rounded-full border border-antique-gold/50">
                  {t.yourSessionScoreLabel}: {sessionCorrectScore}
                </span>
                <span className="text-xs font-semibold text-deep-emerald">{quiz.schedule}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="sm:col-span-2">
                <span className="text-xs text-muted-text block">{t.bookName}</span>
                <span className="text-base font-bold text-primary-text">{quiz.bookName}</span>
              </div>
              <div>
                <span className="text-xs text-muted-text block">{t.pages}</span>
                <span className="text-base font-bold text-primary-text tabular-nums">
                  {quiz.pages}
                </span>
              </div>
            </div>

            <div className="pt-2.5 border-t border-border-subtle">
              <span className="text-xs text-muted-text block">{t.topic}</span>
              <span className="text-sm font-medium text-primary-text">{quiz.topic}</span>
            </div>
          </section>

          {/* Quiz Question Card */}
          <form
            onSubmit={handleSubmit}
            className="bg-white-surface border border-border-subtle rounded-card p-5 sm:p-6 flex flex-col gap-5 shadow-card"
          >
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-sage-text uppercase tracking-wider">
                {t.questionOfDay}
              </span>
              {viewingArchive ? (
                <div className="space-y-3">
                  <div className="rounded-control bg-amber-50 border border-amber-200 p-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-amber-900">
                      #{viewingArchive.session.sessionNumber} • {viewingArchive.session.bookName} —{' '}
                      {t.archivedQuizNotice}
                    </span>
                    <button
                      type="button"
                      onClick={() => setViewingArchive(null)}
                      className="text-xs font-bold text-deep-emerald underline"
                    >
                      {t.returnTodayQuizBtn}
                    </button>
                  </div>
                  <h2 className="text-lg font-bold text-primary-text">
                    {viewingArchive.session.question}
                  </h2>
                  {viewingArchive.session.questionUr && (
                    <p className="font-urdu text-base text-secondary-text" dir="rtl" lang="ur">
                      {viewingArchive.session.questionUr}
                    </p>
                  )}
                  <div className="space-y-2 pt-2">
                    {viewingArchive.session.options.map((o) => (
                      <div
                        key={o.key}
                        className={`p-3 rounded-control border text-sm flex items-center justify-between gap-2 ${
                          o.key === viewingArchive.session.correctAnswer
                            ? 'bg-soft-green border-deep-emerald font-semibold text-deep-emerald'
                            : 'bg-warm-ivory border-border-subtle text-primary-text'
                        }`}
                      >
                        <span>
                          {o.key}. {o.text}
                        </span>
                        {o.textUr && (
                          <span className="font-urdu text-sm" dir="rtl" lang="ur">
                            {o.textUr}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="text-lg sm:text-xl font-bold text-primary-text leading-snug">
                    {language === 'hi' && quiz.questionHi ? quiz.questionHi : quiz.question}
                  </h2>
                  {quiz.questionUr && (
                    <p
                      className="font-urdu text-base sm:text-lg text-secondary-text pt-1"
                      dir="rtl"
                      lang="ur"
                    >
                      {quiz.questionUr}
                    </p>
                  )}
                </>
              )}
            </div>

            {!viewingArchive && !isQuizActive && (
              <div className="bg-amber-50 border border-amber-200 rounded-control p-3.5 text-xs font-semibold text-amber-900">
                {t.quizInactiveNotice}
              </div>
            )}

            {!viewingArchive && isLocked && userSubmission && (
              <div className="bg-soft-green border border-deep-emerald/40 rounded-control p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-deep-emerald">
                  <Lock className="w-4 h-4 shrink-0" />
                  <span>{t.answerLocked}</span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('quiz-submitted')}
                  className="text-xs font-semibold text-deep-emerald underline shrink-0"
                >
                  {t.viewSubmitted}
                </button>
              </div>
            )}

            {/* Answer Options A, B, C, D */}
            <div className="flex flex-col gap-2.5" role="radiogroup" aria-label="Quiz options">
              {quiz.options.map((opt) => {
                const isSelected = selected === opt.key;
                return (
                  <label
                    key={opt.key}
                    className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 p-3.5 rounded-control border transition-colors ${
                      isLocked ? 'cursor-not-allowed opacity-80' : 'cursor-pointer'
                    } ${
                      isSelected
                        ? 'border-2 border-deep-emerald bg-soft-green'
                        : 'border-border-subtle bg-warm-ivory hover:bg-soft-green/60'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <input
                        type="radio"
                        name="quiz_option"
                        value={opt.key}
                        checked={isSelected}
                        disabled={isLocked}
                        onChange={() => setSelected(opt.key)}
                        className="w-4 h-4 text-deep-emerald focus:ring-deep-emerald border-secondary-green"
                      />
                      <span className="font-bold text-sm text-deep-emerald shrink-0">
                        {opt.key}.
                      </span>
                      <span
                        className={`text-sm ${
                          isSelected ? 'font-semibold text-primary-text' : 'text-primary-text'
                        }`}
                      >
                        {language === 'hi' && opt.textHi ? opt.textHi : opt.text}
                      </span>
                    </div>
                    {opt.textUr && (
                      <span
                        className={`font-urdu text-sm shrink-0 ${
                          isSelected ? 'text-deep-emerald' : 'text-muted-text'
                        }`}
                        dir="rtl"
                        lang="ur"
                      >
                        {opt.textUr}
                      </span>
                    )}
                  </label>
                );
              })}
            </div>

            {/* Permanent Participant Identity & Submit */}
            <div className="flex flex-col gap-3 pt-3 border-t border-border-subtle">
              <div className="rounded-control border border-border-subtle bg-warm-ivory px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold text-muted-text block">
                    {t.participantName}
                  </span>
                  <span className="text-sm font-bold text-primary-text">{activeName}</span>
                </div>
                {participant && (
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-soft-green text-deep-emerald" dir="ltr">
                    ID: {participant.id.slice(0, 8)}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="submit"
                  disabled={submitting || (!isQuizActive && !userSubmission)}
                  className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90 transition-colors disabled:opacity-60"
                >
                  <span>
                    {submitting
                      ? 'Submitting...'
                      : userSubmission
                      ? t.viewSubmitted
                      : t.submitAnswer}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    shareOnWhatsApp(
                      `${t.dailyStudyQuiz} #${quiz.sessionNumber}`,
                      `${quiz.bookName} (${quiz.pages})\n${quiz.question}`,
                      'quiz',
                      quiz.id
                    )
                  }
                  className="px-4 py-3 rounded-control bg-soft-green border border-border-subtle text-deep-emerald text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-sage-green/25"
                >
                  <Share2 className="w-4 h-4 shrink-0" />
                  <span>{t.shareWhatsappBtn}</span>
                </button>
              </div>
            </div>
          </form>

          {/* Previous Quizzes Archive Browser */}
          {archivedQuizzes.length > 0 && (
            <section className="bg-white-surface border border-border-subtle rounded-card p-5 shadow-card space-y-3">
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-deep-emerald shrink-0" />
                <h3 className="text-sm font-bold text-primary-text">{t.previousQuizzesBtn}</h3>
              </div>
              <div className="space-y-2">
                {archivedQuizzes.slice(0, 6).map((arch) => (
                  <div
                    key={arch.id}
                    className="rounded-control bg-warm-ivory border border-border-subtle px-3.5 py-2.5 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-primary-text truncate">
                        #{arch.session.sessionNumber} • {arch.session.topic}
                      </p>
                      <p className="text-[11px] text-muted-text truncate">
                        {arch.session.bookName} • {arch.archivedAt}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setViewingArchive(arch)}
                      className="px-3 py-1.5 rounded-control bg-soft-green text-deep-emerald text-xs font-semibold shrink-0 hover:bg-deep-emerald hover:text-white transition-colors"
                    >
                      <Archive className="w-3.5 h-3.5 inline me-1" />
                      View
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right / Secondary Column: Results link & Next Lesson */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <section className="bg-white-surface border border-border-subtle rounded-card p-5 flex flex-col gap-3 shadow-card">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-primary-text">{t.nextLesson}</h3>
              <span className="text-xs font-semibold text-deep-emerald bg-soft-green px-2.5 py-1 rounded-lg">
                {quiz.nextLessonNumber}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-bold text-primary-text">{quiz.nextTopic}</p>
              <p className="text-xs sm:text-sm text-secondary-text">
                {quiz.nextPages} • {quiz.nextSchedule}
              </p>
            </div>
            <a
              href={quiz.studyGroupLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-deep-emerald hover:underline pt-1"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{t.joinStudyGroup}</span>
            </a>
          </section>

          <button
            type="button"
            onClick={() => navigate('quiz-results')}
            className="bg-antique-gold-soft border border-antique-gold rounded-card p-4 flex items-center justify-between gap-3 text-start hover:bg-antique-gold-soft/80 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-control bg-white-surface border border-antique-gold flex items-center justify-center text-[#90733B]">
                <Trophy className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-primary-text">{t.resultsWinners}</p>
                <p className="text-xs text-secondary-text">{t.topRespondents}</p>
              </div>
            </div>
            <Users className="w-4 h-4 text-[#90733B]" />
          </button>
        </div>
      </div>
    </PublicShell>
  );
};

export const QuizSubmittedScreen: React.FC = () => {
  const { quiz, userSubmission, navigate, t, shareContent, participants } = useApp();

  const submission = userSubmission || {
    sessionNumber: quiz.sessionNumber,
    participantName: 'Muhammad Tariq',
    selectedOption: quiz.correctAnswer,
    isCorrect: true,
    submittedAt: '8:03 PM',
  };

  const sessionTotal = Math.max(
    148,
    participants.filter((p) => p.sessionNumber === quiz.sessionNumber).length + 142
  );
  const sessionCorrect = Math.max(
    112,
    participants.filter((p) => p.sessionNumber === quiz.sessionNumber && p.isCorrect).length + 107
  );

  const handleShare = () => {
    shareContent(
      `${t.dailyStudyQuiz} #${quiz.sessionNumber}`,
      `I participated in Faizan-e-Raza Foundation's Daily Study & Quiz (#${quiz.sessionNumber}: ${quiz.topic}). Join us at ${quiz.schedule}!`
    );
  };

  return (
    <PublicShell
      activeTab="quiz"
      title={`${t.sessionLabel} #${quiz.sessionNumber}`}
      subtitle={t.answerLocked}
      showBack
      onBack={() => navigate('home')}
      rightAction={
        <button
          type="button"
          onClick={handleShare}
          aria-label={t.shareQuiz}
          className="w-9 h-9 rounded-control bg-soft-green border border-border-subtle text-deep-emerald flex items-center justify-center"
        >
          <Share2 className="w-4 h-4" />
        </button>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 flex flex-col gap-5">
          {/* Locked Feedback Banner */}
          <section
            className={`rounded-card p-4 sm:p-5 flex items-start gap-3 border ${
              submission.isCorrect
                ? 'bg-soft-green border-deep-emerald'
                : 'bg-error-red/5 border-error-red/40'
            }`}
          >
            {submission.isCorrect ? (
              <CheckCircle2 className="w-6 h-6 text-deep-emerald shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-6 h-6 text-error-red shrink-0 mt-0.5" />
            )}
            <div className="flex flex-col gap-1">
              <h2
                className={`text-base font-bold ${
                  submission.isCorrect ? 'text-deep-emerald' : 'text-error-red'
                }`}
              >
                {submission.isCorrect ? t.mubarakCorrect : t.incorrectRecorded}
              </h2>
              <p className="text-sm text-primary-text">
                {submission.participantName} — {t.sessionLabel} #{quiz.sessionNumber} ({submission.submittedAt})
              </p>
            </div>
          </section>

          {/* Locked Question & Options */}
          <section className="bg-white-surface border border-border-subtle rounded-card p-5 sm:p-6 flex flex-col gap-4 shadow-card">
            <h3 className="text-base sm:text-lg font-bold text-primary-text leading-snug">
              {quiz.question}
            </h3>

            <div className="flex flex-col gap-2.5">
              {quiz.options.map((opt) => {
                const isCorrectOption = opt.key === quiz.correctAnswer;
                const isUserWrongChoice =
                  opt.key === submission.selectedOption && !isCorrectOption;

                let cls =
                  'border-border-subtle bg-warm-ivory text-muted-text';
                if (isCorrectOption) {
                  cls = 'border-2 border-deep-emerald bg-soft-green text-deep-emerald';
                } else if (isUserWrongChoice) {
                  cls = 'border-2 border-error-red/60 bg-error-red/5 text-error-red';
                }

                return (
                  <div
                    key={opt.key}
                    className={`flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-control border ${cls}`}
                  >
                    <div className="flex items-center gap-2.5">
                      {isCorrectOption && (
                        <CheckCircle2 className="w-4 h-4 text-deep-emerald shrink-0" />
                      )}
                      {isUserWrongChoice && (
                        <XCircle className="w-4 h-4 text-error-red shrink-0" />
                      )}
                      <span
                        className={`text-sm ${
                          isCorrectOption || isUserWrongChoice ? 'font-semibold' : ''
                        }`}
                      >
                        {opt.key}. {opt.text}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {opt.textUr && (
                        <span className="font-urdu text-sm" dir="rtl" lang="ur">
                          {opt.textUr}
                        </span>
                      )}
                      {isCorrectOption && (
                        <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-deep-emerald text-white">
                          Correct
                        </span>
                      )}
                      {isUserWrongChoice && (
                        <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-error-red text-white">
                          Your Pick
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Explanation */}
            <div className="p-4 rounded-control bg-warm-ivory border border-border-subtle flex flex-col gap-1.5">
              <span className="text-xs font-bold text-deep-emerald uppercase tracking-wider">
                {t.lessonExplanation}
              </span>
              <p className="text-sm text-secondary-text leading-relaxed">{quiz.explanation}</p>
            </div>

            <button
              type="button"
              disabled
              className="w-full py-3 rounded-control bg-soft-green text-muted-text text-sm font-semibold border border-border-subtle cursor-not-allowed inline-flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>{t.answerLocked}</span>
            </button>
          </section>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white-surface border border-border-subtle rounded-card p-4 shadow-card">
              <span className="text-xs text-muted-text block">{t.totalParticipants}</span>
              <span className="text-2xl font-bold text-primary-text tabular-nums">
                {sessionTotal}
              </span>
            </div>
            <div className="bg-soft-green border border-border-subtle rounded-card p-4 shadow-card">
              <span className="text-xs text-deep-emerald block">{t.correctRespondents}</span>
              <span className="text-2xl font-bold text-deep-emerald tabular-nums">
                {sessionCorrect}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <button
              type="button"
              onClick={() => navigate('quiz-results')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90 transition-colors"
            >
              <Trophy className="w-4 h-4" />
              <span>{t.viewWinners}</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-control bg-white-surface border border-border-subtle text-deep-emerald text-sm font-semibold hover:bg-soft-green transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>{t.shareQuiz}</span>
            </button>
          </div>

          {/* Next Lesson */}
          <section className="bg-white-surface border border-border-subtle rounded-card p-5 flex flex-col gap-2.5 shadow-card">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-primary-text">{t.nextLesson}</h3>
              <span className="text-xs font-semibold text-deep-emerald bg-soft-green px-2 py-0.5 rounded-lg">
                {quiz.nextLessonNumber}
              </span>
            </div>
            <p className="text-sm font-semibold text-primary-text">{quiz.nextTopic}</p>
            <p className="text-xs text-secondary-text">
              {quiz.nextPages} • {quiz.nextSchedule}
            </p>
            <a
              href={quiz.studyGroupLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-deep-emerald hover:underline pt-1"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{t.joinStudyGroup}</span>
            </a>
          </section>
        </div>
      </div>
    </PublicShell>
  );
};

export const QuizResultsScreen: React.FC = () => {
  const { quiz, participants, t, shareContent, navigate } = useApp();

  const sessionParticipants = participants.filter(
    (p) => p.sessionNumber === quiz.sessionNumber
  );
  const correctList = sessionParticipants.filter((p) => p.isCorrect);
  const winners = sessionParticipants.filter((p) => p.isWinner);
  const displayWinners = winners.length > 0 ? winners : correctList.slice(0, 3);

  const totalCount = Math.max(148, sessionParticipants.length + 142);
  const correctCount = Math.max(112, correctList.length + 107);

  const handleShare = () => {
    shareContent(
      `${t.resultsWinners} — ${t.sessionLabel} #${quiz.sessionNumber}`,
      `Total Participants: ${totalCount}, Correct Respondents: ${correctCount}. Top Winners: ${displayWinners
        .map((w) => w.name)
        .join(', ')}.`
    );
  };

  return (
    <PublicShell
      activeTab="quiz"
      title={t.resultsWinners}
      subtitle={`${t.sessionLabel} #${quiz.sessionNumber} • ${t.silsilaLabel} ${quiz.silsilaNumber}`}
      showBack
      onBack={() => navigate('daily-quiz')}
      rightAction={
        <button
          type="button"
          onClick={handleShare}
          aria-label={t.shareResults}
          className="w-9 h-9 rounded-control bg-soft-green border border-border-subtle text-deep-emerald flex items-center justify-center"
        >
          <Share2 className="w-4 h-4" />
        </button>
      }
    >
      <div className="flex flex-col gap-5">
        {/* Participation Metrics */}
        <section className="grid grid-cols-2 gap-4">
          <div className="bg-white-surface border border-border-subtle rounded-card p-5 shadow-card">
            <span className="text-xs font-medium text-muted-text block">{t.totalParticipants}</span>
            <span className="text-3xl font-bold text-primary-text tabular-nums mt-1 block">
              {totalCount}
            </span>
          </div>
          <div className="bg-soft-green border border-border-subtle rounded-card p-5 shadow-card">
            <span className="text-xs font-semibold text-deep-emerald block">
              {t.correctRespondents}
            </span>
            <span className="text-3xl font-bold text-deep-emerald tabular-nums mt-1 block">
              {correctCount}
            </span>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Winners Highlight */}
          <section className="lg:col-span-5 bg-antique-gold-soft border border-antique-gold rounded-card p-5 flex flex-col gap-3.5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-control bg-white-surface text-[#90733B] flex items-center justify-center border border-antique-gold shrink-0">
                <Award className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-base font-bold text-primary-text">{t.mubarakWinners}</h2>
                <p className="text-xs text-secondary-text">{t.topRespondents}</p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {displayWinners.map((w, idx) => (
                <div
                  key={w.id}
                  className="bg-white-surface rounded-control px-3.5 py-2.5 flex items-center justify-between border border-antique-gold/40"
                >
                  <span className="text-sm font-bold text-primary-text">
                    {idx + 1}. {w.name}
                  </span>
                  <span className="text-xs font-semibold text-deep-emerald tabular-nums">
                    {w.submittedAt}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Correct Respondents List */}
          <section className="lg:col-span-7 bg-white-surface border border-border-subtle rounded-card p-5 flex flex-col gap-3 shadow-card">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-primary-text">{t.correctRespondents}</h3>
              <span className="text-xs text-muted-text tabular-nums">{correctCount} total</span>
            </div>

            {correctList.length === 0 ? (
              <p className="text-sm text-muted-text py-4 text-center">
                No correct respondents recorded yet for this session.
              </p>
            ) : (
              <ul className="divide-y divide-border-subtle">
                {correctList.map((p) => (
                  <li key={p.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-deep-emerald shrink-0" />
                      <span className="text-sm font-medium text-primary-text">{p.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-text tabular-nums">{p.submittedAt}</span>
                      <span className="text-xs font-semibold text-deep-emerald bg-soft-green px-2 py-0.5 rounded-md">
                        Option {p.selectedOption}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <button
              type="button"
              onClick={handleShare}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>{t.shareResults}</span>
            </button>
          </section>
        </div>
      </div>
    </PublicShell>
  );
};

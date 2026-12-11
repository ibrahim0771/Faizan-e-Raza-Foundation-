import React, { useMemo, useState } from 'react';
import {
  Archive,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Edit2,
  Filter,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Trophy,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AdminShell, ConfirmDialog } from '../components/AdminShell';
import {
  ParticipantAwardType,
  ParticipantIdentity,
  ParticipantStatus,
  QuizOptionKey,
  QuizSession,
} from '../types/app';
import { QuizSubmissionRecord } from '../lib/supabase';

export const AdminDashboardScreen: React.FC = () => {
  const {
    quiz,
    participants,
    audios,
    articles,
    poetry,
    books,
    inquiries,
    welfare,
    navigate,
    adminT,
    adminIsRtl,
  } = useApp();

  const ForwardChevron = adminIsRtl ? ChevronLeft : ChevronRight;
  const sessionParticipants = participants.filter((p) => p.sessionNumber === quiz.sessionNumber);
  const totalParticipants = Math.max(148, sessionParticipants.length + 142);
  const correctParticipants = Math.max(
    112,
    sessionParticipants.filter((p) => p.isCorrect).length + 107
  );
  const totalMedia = audios.length + articles.length + poetry.length + books.length;

  return (
    <AdminShell
      title={adminT.platformOverview}
      actions={
        <>
          <span
            className={`px-3 py-1.5 rounded-control text-xs font-semibold ${
              welfare.status === 'active'
                ? 'bg-soft-green text-deep-emerald'
                : 'bg-antique-gold-soft text-primary-text border border-antique-gold'
            }`}
          >
            {adminT.welfareLabel}:{' '}
            {welfare.status === 'active' ? adminT.welfareActive : adminT.welfarePaused}
          </span>
          <button
            type="button"
            onClick={() => navigate('admin-quiz')}
            className="px-4 py-2 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90"
          >
            {adminT.manageQuiz}
          </button>
        </>
      }
    >
      {/* Top Metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white-surface border border-border-subtle rounded-card p-5 flex flex-col gap-1.5 shadow-card">
          <span className="text-xs font-semibold text-muted-text leading-normal">
            {adminT.activeQuizSession}
          </span>
          <span className="text-2xl font-bold text-deep-emerald tabular-nums">
            #{quiz.sessionNumber} ({adminT.silsila} {quiz.silsilaNumber})
          </span>
          <span className="text-sm text-secondary-text truncate">{quiz.bookName}</span>
        </div>

        <div className="bg-white-surface border border-border-subtle rounded-card p-5 flex flex-col gap-1.5 shadow-card">
          <span className="text-xs font-semibold text-muted-text leading-normal">
            {adminT.todaysParticipants}
          </span>
          <span className="text-2xl font-bold text-primary-text tabular-nums">
            {totalParticipants}
          </span>
          <span className="text-sm text-deep-emerald leading-normal">
            {correctParticipants} {adminT.answeredCorrectly}
          </span>
        </div>

        <div className="bg-white-surface border border-border-subtle rounded-card p-5 flex flex-col gap-1.5 shadow-card">
          <span className="text-xs font-semibold text-muted-text leading-normal">
            {adminT.publishedMedia}
          </span>
          <span className="text-2xl font-bold text-primary-text tabular-nums">
            {totalMedia} {adminT.itemsCount}
          </span>
          <span className="text-sm text-secondary-text leading-normal">
            {adminT.mediaTypesSummary}
          </span>
        </div>

        <div className="bg-white-surface border border-border-subtle rounded-card p-5 flex flex-col gap-1.5 shadow-card">
          <span className="text-xs font-semibold text-muted-text leading-normal">
            {adminT.inboxInquiries}
          </span>
          <span className="text-2xl font-bold text-primary-text tabular-nums">
            {inquiries.length} {adminT.messagesCount}
          </span>
          <span className="text-sm text-secondary-text leading-normal">
            {adminT.inquiriesSummary}
          </span>
        </div>
      </section>

      {/* Recent Inquiries & Quick Management */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white-surface border border-border-subtle rounded-card p-5 flex flex-col gap-4 shadow-card">
          <div className="flex items-center justify-between gap-2">
            <h2
              className={`text-base font-bold text-primary-text ${
                adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
              }`}
            >
              {adminT.recentInquiries}
            </h2>
            <button
              type="button"
              onClick={() => navigate('admin-inbox')}
              className="text-xs font-semibold text-deep-emerald hover:underline shrink-0"
            >
              {adminT.openInbox}
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse">
              <thead className="bg-soft-green border-b border-border-subtle">
                <tr>
                  <th className="px-4 py-2.5 text-xs font-semibold text-deep-emerald text-start">
                    {adminT.typeCol}
                  </th>
                  <th className="px-4 py-2.5 text-xs font-semibold text-deep-emerald text-start">
                    {adminT.senderCol}
                  </th>
                  <th className="px-4 py-2.5 text-xs font-semibold text-deep-emerald text-start">
                    {adminT.summaryCol}
                  </th>
                  <th className="px-4 py-2.5 text-xs font-semibold text-deep-emerald text-start">
                    {adminT.dateCol}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {inquiries.slice(0, 5).map((inq) => (
                  <tr key={inq.id}>
                    <td className="px-4 py-3 text-xs font-semibold">
                      <span
                        className={`px-2 py-0.5 rounded-md ${
                          inq.type === 'Assistance'
                            ? 'bg-antique-gold-soft text-primary-text'
                            : 'bg-soft-green text-deep-emerald'
                        }`}
                      >
                        {inq.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm font-semibold text-primary-text">
                      {inq.senderName}
                    </td>
                    <td className="px-4 py-3 text-sm text-secondary-text max-w-xs truncate">
                      {inq.message}
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-text tabular-nums">{inq.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white-surface border border-border-subtle rounded-card p-5 flex flex-col gap-3 shadow-card">
          <h2
            className={`text-base font-bold text-primary-text ${
              adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
            }`}
          >
            {adminT.quickManagement}
          </h2>
          <button
            type="button"
            onClick={() => navigate('admin-quiz')}
            className="p-3 rounded-control bg-soft-green text-deep-emerald text-sm font-semibold flex items-center justify-between gap-2 hover:bg-secondary-green/25 text-start"
          >
            <span>
              {adminT.editDailyQuiz} #{quiz.sessionNumber}
            </span>
            <ForwardChevron className="w-4 h-4 shrink-0" />
          </button>
          <button
            type="button"
            onClick={() => navigate('admin-participants')}
            className="p-3 rounded-control border border-border-subtle text-primary-text text-sm font-semibold flex items-center justify-between gap-2 hover:bg-soft-green text-start"
          >
            <span>{adminT.manageParticipantScores}</span>
            <ForwardChevron className="w-4 h-4 shrink-0" />
          </button>
          <button
            type="button"
            onClick={() => navigate('admin-welfare')}
            className="p-3 rounded-control border border-border-subtle text-primary-text text-sm font-semibold flex items-center justify-between gap-2 hover:bg-soft-green text-start"
          >
            <span>{adminT.toggleWelfareStatus}</span>
            <ForwardChevron className="w-4 h-4 shrink-0" />
          </button>
          <button
            type="button"
            onClick={() => navigate('admin-media')}
            className="p-3 rounded-control border border-border-subtle text-primary-text text-sm font-semibold flex items-center justify-between gap-2 hover:bg-soft-green text-start"
          >
            <span>{adminT.uploadMediaBtn}</span>
            <ForwardChevron className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </section>
    </AdminShell>
  );
};

export const AdminQuizScreen: React.FC = () => {
  const {
    quiz,
    updateQuiz,
    archiveCurrentQuiz,
    bookQuizSessions,
    bookSessionWinners,
    startBookQuizSession,
    endBookQuizSessionAndTop10,
    toggleBookSessionCertsPublished,
    generateTop10DraftCertificates,
    navigate,
    adminT,
    adminIsRtl,
  } = useApp();
  const [form, setForm] = useState<QuizSession>(quiz);
  const [newBookTitle, setNewBookTitle] = useState('');
  const [newSessionTitle, setNewSessionTitle] = useState('');

  const handleOptionChange = (
    key: QuizOptionKey,
    field: 'text' | 'textUr' | 'textHi',
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      options: prev.options.map((o) => (o.key === key ? { ...o, [field]: value } : o)),
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateQuiz(form);
  };

  return (
    <AdminShell
      title={adminT.quizMgmtTitle}
      subtitle={`${adminT.quizMgmtSubtitle} #${form.sessionNumber} • ${adminT.silsila} ${form.silsilaNumber}`}
      actions={
        <>
          <button
            type="button"
            onClick={archiveCurrentQuiz}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-control border border-border-subtle bg-white-surface text-deep-emerald text-sm font-semibold hover:bg-soft-green"
          >
            <Archive className="w-4 h-4 shrink-0" />
            <span>{adminT.archiveAndNext}</span>
          </button>
          <button
            type="submit"
            form="quizMgmtForm"
            className="px-4 py-2 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90"
          >
            {adminT.publishSaveQuiz}
          </button>
        </>
      }
    >
      <form id="quizMgmtForm" onSubmit={handleSave} className="flex flex-col gap-6">
        <section className="bg-white-surface border border-border-subtle rounded-card p-6 flex flex-col gap-5 shadow-card">
          <h2
            className={`text-base font-bold text-deep-emerald ${
              adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
            }`}
          >
            {adminT.currentStudySession}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">{adminT.sessionNumber}</span>
              <input
                type="number"
                value={form.sessionNumber}
                onChange={(e) => setForm({ ...form, sessionNumber: Number(e.target.value) })}
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">{adminT.silsilaNumber}</span>
              <input
                type="number"
                value={form.silsilaNumber}
                onChange={(e) => setForm({ ...form, silsilaNumber: Number(e.target.value) })}
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">{adminT.schedule}</span>
              <input
                type="text"
                value={form.schedule}
                onChange={(e) => setForm({ ...form, schedule: e.target.value })}
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">{adminT.bookName}</span>
              <input
                type="text"
                value={form.bookName}
                onChange={(e) => setForm({ ...form, bookName: e.target.value })}
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">{adminT.topic}</span>
              <input
                type="text"
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">{adminT.pageNumbers}</span>
              <input
                type="text"
                value={form.pages}
                onChange={(e) => setForm({ ...form, pages: e.target.value })}
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">
                {adminT.quizParticipationToggleLabel}
              </span>
              <select
                value={form.isActive === false ? 'inactive' : 'active'}
                onChange={(e) => setForm({ ...form, isActive: e.target.value === 'active' })}
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              >
                <option value="active">{adminT.activeBtn}</option>
                <option value="inactive">{adminT.pausedBtn} (Closed)</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">
                {adminT.bookSessionsHeading}
              </span>
              <select
                value={form.bookSessionId || ''}
                onChange={(e) => setForm({ ...form, bookSessionId: e.target.value || undefined })}
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              >
                <option value="">Standalone Quiz (No Book Session)</option>
                {bookQuizSessions
                  .filter((s) => s.status === 'active')
                  .map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.bookTitle}
                      {s.sessionTitle ? ` · ${s.sessionTitle}` : ''}
                    </option>
                  ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">{adminT.questionEn}</span>
              <textarea
                rows={2}
                dir="ltr"
                value={form.question}
                onChange={(e) => setForm({ ...form, question: e.target.value })}
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">{adminT.questionUr}</span>
              <textarea
                rows={2}
                dir="rtl"
                value={form.questionUr}
                onChange={(e) => setForm({ ...form, questionUr: e.target.value })}
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm font-urdu"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">{adminT.questionHiLabel}</span>
              <textarea
                rows={2}
                dir="ltr"
                value={form.questionHi || ''}
                onChange={(e) => setForm({ ...form, questionHi: e.target.value })}
                placeholder="प्रश्न (हिन्दी)"
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {form.options.map((opt) => (
              <div
                key={opt.key}
                className="p-3.5 rounded-control border border-border-subtle bg-warm-ivory flex flex-col gap-2"
              >
                <span className="text-xs font-bold text-deep-emerald">
                  {adminT.optionLabel} {opt.key}
                </span>
                <input
                  type="text"
                  dir="ltr"
                  value={opt.text}
                  onChange={(e) => handleOptionChange(opt.key, 'text', e.target.value)}
                  placeholder={`Option ${opt.key} (English)`}
                  className="rounded-control border border-border-subtle bg-white-surface px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  dir="rtl"
                  value={opt.textUr}
                  onChange={(e) => handleOptionChange(opt.key, 'textUr', e.target.value)}
                  placeholder={`آپشن ${opt.key} (اردو)`}
                  className="rounded-control border border-border-subtle bg-white-surface px-3 py-2 text-sm font-urdu"
                />
                <input
                  type="text"
                  dir="ltr"
                  value={opt.textHi || ''}
                  onChange={(e) => handleOptionChange(opt.key, 'textHi', e.target.value)}
                  placeholder={`विकल्प ${opt.key} (हिन्दी)`}
                  className="rounded-control border border-border-subtle bg-white-surface px-3 py-2 text-sm"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-deep-emerald">{adminT.correctAnswer}</span>
              <select
                value={form.correctAnswer}
                onChange={(e) =>
                  setForm({ ...form, correctAnswer: e.target.value as QuizOptionKey })
                }
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              >
                <option value="A">{adminT.optionWord} A</option>
                <option value="B">{adminT.optionWord} B</option>
                <option value="C">{adminT.optionWord} C</option>
                <option value="D">{adminT.optionWord} D</option>
              </select>
            </label>
            <label className="md:col-span-2 flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">
                {adminT.lessonExplanation}
              </span>
              <textarea
                rows={2}
                value={form.explanation}
                onChange={(e) => setForm({ ...form, explanation: e.target.value })}
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              />
            </label>
          </div>
        </section>

        {/* Next Lesson Details */}
        <section className="bg-white-surface border border-border-subtle rounded-card p-6 flex flex-col gap-4 shadow-card">
          <h2
            className={`text-base font-bold text-deep-emerald ${
              adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
            }`}
          >
            {adminT.nextLessonSchedule}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">
                {adminT.nextLessonNumber}
              </span>
              <input
                type="text"
                value={form.nextLessonNumber}
                onChange={(e) => setForm({ ...form, nextLessonNumber: e.target.value })}
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">{adminT.nextTopic}</span>
              <input
                type="text"
                value={form.nextTopic}
                onChange={(e) => setForm({ ...form, nextTopic: e.target.value })}
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">{adminT.nextPages}</span>
              <input
                type="text"
                value={form.nextPages}
                onChange={(e) => setForm({ ...form, nextPages: e.target.value })}
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">{adminT.nextSchedule}</span>
              <input
                type="text"
                value={form.nextSchedule}
                onChange={(e) => setForm({ ...form, nextSchedule: e.target.value })}
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              />
            </label>
          </div>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-primary-text">{adminT.studyGroupLink}</span>
            <input
              type="url"
              dir="ltr"
              value={form.studyGroupLink}
              onChange={(e) => setForm({ ...form, studyGroupLink: e.target.value })}
              className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
            />
          </label>
        </section>
      </form>

      {/* Book-Wise Quiz Sessions & Top 10 Certificates */}
      <section className="mt-6 bg-white-surface border border-border-subtle rounded-card p-6 space-y-5 shadow-card">
        <h2
          className={`text-base font-bold text-deep-emerald flex items-center gap-2 ${
            adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
          }`}
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          <span>{adminT.bookSessionsHeading}</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            value={newBookTitle}
            onChange={(e) => setNewBookTitle(e.target.value)}
            placeholder={adminT.bookName}
            className="rounded-control border border-border-subtle px-3 py-2 text-sm bg-warm-ivory/60"
          />
          <input
            value={newSessionTitle}
            onChange={(e) => setNewSessionTitle(e.target.value)}
            placeholder="Session subtitle (e.g., Silsila 15)"
            className="rounded-control border border-border-subtle px-3 py-2 text-sm bg-warm-ivory/60"
          />
          <button
            type="button"
            onClick={() => {
              if (!newBookTitle.trim()) return;
              startBookQuizSession(newBookTitle, newSessionTitle);
              setNewBookTitle('');
              setNewSessionTitle('');
            }}
            className="px-4 py-2 rounded-control bg-deep-emerald text-white text-xs sm:text-sm font-semibold hover:bg-deep-emerald/90 inline-flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>{adminT.startBookSessionBtn}</span>
          </button>
        </div>

        <div className="space-y-3">
          {bookQuizSessions.map((sess) => {
            const winners = bookSessionWinners.filter((w) => w.sessionId === sess.id);
            return (
              <div
                key={sess.id}
                className="rounded-control border border-border-subtle p-4 bg-warm-ivory/40 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-primary-text">
                      {sess.bookTitle}
                      {sess.sessionTitle ? ` · ${sess.sessionTitle}` : ''}
                    </h3>
                    <p className="text-xs text-muted-text uppercase">
                      {sess.status} • Started {new Date(sess.startedAt).toLocaleDateString()}
                      {sess.endedAt
                        ? ` • Ended ${new Date(sess.endedAt).toLocaleDateString()}`
                        : ''}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {sess.status === 'active' ? (
                      <button
                        type="button"
                        onClick={() => endBookQuizSessionAndTop10(sess.id)}
                        className="px-3 py-1.5 rounded-control bg-deep-emerald text-white text-xs font-semibold hover:bg-deep-emerald/90"
                      >
                        {adminT.endSessionTop10Btn}
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => toggleBookSessionCertsPublished(sess.id)}
                          className="px-3 py-1.5 rounded-control bg-soft-green text-deep-emerald text-xs font-semibold"
                        >
                          {sess.certificatesPublished
                            ? adminT.unpublishSessionCertsBtn
                            : adminT.publishSessionCertsBtn}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            generateTop10DraftCertificates(sess.id);
                            navigate('admin-awards');
                          }}
                          className="px-3 py-1.5 rounded-control bg-deep-emerald text-white text-xs font-semibold"
                        >
                          {adminT.importTop10CertsBtn}
                        </button>
                      </>
                    )}
                  </div>
                </div>
                {winners.length > 0 && (
                  <div className="pt-2 border-t border-border-subtle flex flex-wrap gap-2">
                    {winners.map((w) => (
                      <span
                        key={w.id}
                        className="px-2.5 py-1 rounded-md bg-white border border-border-subtle text-[11px] font-medium text-primary-text"
                      >
                        #{w.rank} {w.participantName} ({w.correctAnswers}/{w.totalAnswers})
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </AdminShell>
  );
};

export const AdminParticipantsScreen: React.FC = () => {
  const {
    allParticipants,
    dbSubmissions,
    allAwards,
    auditLogs,
    updateParticipantStatus,
    grantParticipantAward,
    moderateSubmission,
    refreshAdminData,
    showToast,
    adminT,
    adminIsRtl,
  } = useApp();

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ParticipantStatus>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [statusReason, setStatusReason] = useState('Administrative review');
  const [awardTitle, setAwardTitle] = useState('');
  const [awardDesc, setAwardDesc] = useState('');
  const [awardType, setAwardType] = useState<ParticipantAwardType>('award');
  const [awardSession, setAwardSession] = useState('');
  const [showAuditLogs, setShowAuditLogs] = useState(false);

  React.useEffect(() => {
    refreshAdminData();
  }, []);

  const rankedList = useMemo(() => {
    return [...allParticipants].sort(
      (a, b) =>
        b.total_points - a.total_points ||
        b.total_correct - a.total_correct ||
        new Date(a.registration_date).getTime() - new Date(b.registration_date).getTime()
    );
  }, [allParticipants]);

  const filtered = rankedList.filter((p) => {
    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.display_name.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.recovery_code.toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const selectedParticipant: ParticipantIdentity | null =
    allParticipants.find((p) => p.id === selectedId) || null;
  const selectedSubmissions = selectedParticipant
    ? dbSubmissions.filter((s) => s.participant_id === selectedParticipant.id)
    : [];
  const selectedAwards = selectedParticipant
    ? allAwards.filter((a) => a.participant_id === selectedParticipant.id)
    : [];

  const statusLabels: Record<'all' | ParticipantStatus, string> = {
    all: adminT.all,
    active: adminT.active,
    suspended: adminT.suspended,
    archived: adminT.archived,
  };

  const exportParticipantsCSV = () => {
    if (filtered.length === 0) {
      showToast(adminT.toastNoExport, 'error');
      return;
    }
    const headers = [
      'Participant UUID',
      'Display Name',
      'City',
      'Status',
      'Registration Date',
      'Total Quizzes',
      'Total Correct',
      'Accuracy (%)',
      'Total Points',
    ];
    const rows = filtered.map((p) => {
      const acc =
        p.total_quizzes > 0 ? Math.round((p.total_correct / p.total_quizzes) * 1000) / 10 : 0;
      return [
        `"${p.id}"`,
        `"${p.display_name.replace(/"/g, '""')}"`,
        `"${p.city.replace(/"/g, '""')}"`,
        `"${p.status}"`,
        `"${p.registration_date}"`,
        p.total_quizzes,
        p.total_correct,
        acc,
        p.total_points,
      ].join(',');
    });
    const csv = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const a = document.createElement('a');
    a.href = encodeURI(csv);
    a.download = `faizan_participants_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast(adminT.toastCsvExported);
  };

  const handleGrantAward = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedParticipant || !awardTitle.trim()) return;
    await grantParticipantAward(selectedParticipant.id, {
      title: awardTitle.trim(),
      description: awardDesc.trim() || 'Faizan-e-Raza Foundation Honor',
      award_type: awardType,
      session_details: awardSession.trim() || undefined,
    });
    setAwardTitle('');
    setAwardDesc('');
    setAwardSession('');
  };

  return (
    <AdminShell
      title={adminT.participantsTitle}
      subtitle={`${adminT.participantsSubtitle} • ${allParticipants.length}`}
      actions={
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setShowAuditLogs(!showAuditLogs)}
            className="px-3.5 py-2 rounded-control border border-border-subtle bg-white-surface text-xs font-semibold text-primary-text hover:bg-soft-green"
          >
            {showAuditLogs ? adminT.hideAuditLog : `${adminT.auditLogBtn} (${auditLogs.length})`}
          </button>
          <button
            type="button"
            onClick={exportParticipantsCSV}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-control bg-deep-emerald text-white text-xs font-semibold hover:bg-deep-emerald/90"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>{adminT.exportParticipantsCsv}</span>
          </button>
        </div>
      }
    >
      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search className="w-4 h-4 text-muted-text absolute start-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={adminT.searchNameOrUuid}
            className="w-full ps-10 pe-4 py-2.5 rounded-control border border-border-subtle bg-white-surface text-sm focus:border-deep-emerald focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {(['all', 'active', 'suspended', 'archived'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-2 rounded-control text-xs font-semibold capitalize transition-colors ${
                statusFilter === status
                  ? 'bg-deep-emerald text-white'
                  : 'bg-white-surface border border-border-subtle text-secondary-text hover:bg-soft-green'
              }`}
            >
              {statusLabels[status]}
            </button>
          ))}
        </div>
      </div>

      {/* Audit Log Panel */}
      {showAuditLogs && (
        <section className="bg-white-surface border border-border-subtle rounded-card p-4 shadow-card flex flex-col gap-3">
          <h3
            className={`text-sm font-bold text-primary-text ${
              adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
            }`}
          >
            {adminT.auditTrailTitle}
          </h3>
          {auditLogs.length === 0 ? (
            <p className="text-xs text-muted-text">{adminT.noAuditEvents}</p>
          ) : (
            <div className="max-h-56 overflow-y-auto divide-y divide-border-subtle text-xs">
              {auditLogs.slice(0, 25).map((log) => (
                <div key={log.id} className="py-2 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-bold text-deep-emerald" dir="ltr">
                      {log.action}
                    </span>{' '}
                    <span className="text-secondary-text" dir="ltr">
                      on {log.target_table} ({log.target_id || '—'}) • {log.admin_email}
                    </span>
                  </div>
                  <span className="text-muted-text" dir="ltr">
                    {new Date(log.created_at).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Registry Table */}
      <div className="bg-white-surface border border-border-subtle rounded-card overflow-hidden shadow-card">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-muted-text">
            {adminT.noParticipantsFound}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse text-xs sm:text-sm">
              <thead className="bg-soft-green border-b border-border-subtle">
                <tr>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-start">
                    {adminT.rankParticipantCol}
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-start">
                    {adminT.participantUuidCol}
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-start">
                    {adminT.registeredCol}
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-start">
                    {adminT.statusCol}
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-end">
                    {adminT.quizzesCorrectCol}
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-end">
                    {adminT.pointsCol}
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-end">
                    {adminT.inspectCol}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {filtered.map((p) => {
                  const rank = rankedList.findIndex((r) => r.id === p.id) + 1;
                  const acc =
                    p.total_quizzes > 0
                      ? Math.round((p.total_correct / p.total_quizzes) * 1000) / 10
                      : 0;
                  return (
                    <tr key={p.id} className="hover:bg-warm-ivory/60">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-muted-text tabular-nums">
                            #{rank}
                          </span>
                          <div>
                            <p className="font-bold text-primary-text leading-normal">
                              {p.display_name}
                            </p>
                            <p className="text-[11px] text-muted-text">{p.city}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-mono text-[11px] text-secondary-text" dir="ltr">
                        {p.id.slice(0, 13)}...
                      </td>
                      <td className="px-4 py-3.5 text-xs text-secondary-text">
                        {new Date(p.registration_date).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold capitalize ${
                            p.status === 'active'
                              ? 'bg-soft-green text-deep-emerald'
                              : p.status === 'suspended'
                              ? 'bg-error-red/10 text-error-red'
                              : 'bg-warm-ivory text-muted-text'
                          }`}
                        >
                          {statusLabels[p.status]}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-end tabular-nums text-secondary-text">
                        {p.total_correct} / {p.total_quizzes} ({acc}%)
                      </td>
                      <td className="px-4 py-3.5 text-end tabular-nums font-bold text-deep-emerald">
                        {p.total_points} pts
                      </td>
                      <td className="px-4 py-3.5 text-end">
                        <button
                          type="button"
                          onClick={() => setSelectedId(p.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-control bg-soft-green text-deep-emerald text-xs font-semibold hover:bg-secondary-green/30"
                        >
                          <UserCheck className="w-3.5 h-3.5 shrink-0" />
                          <span>{adminT.profileHistoryBtn}</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Participant Full Profile, History, Awards & Status Modal */}
      {selectedParticipant && (
        <div className="fixed inset-0 z-50 bg-primary-text/50 flex items-center justify-center p-4">
          <div className="bg-white-surface border border-border-subtle rounded-card max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-featured flex flex-col gap-5">
            <div className="flex items-start justify-between gap-3 border-b border-border-subtle pb-4">
              <div>
                <h3
                  className={`text-lg font-bold text-primary-text ${
                    adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
                  }`}
                >
                  {selectedParticipant.display_name}
                </h3>
                <p className="text-xs font-mono text-muted-text mt-0.5" dir="ltr">
                  UUID: {selectedParticipant.id} • Recovery: {selectedParticipant.recovery_code}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="px-2.5 py-1 rounded-md bg-warm-ivory text-secondary-text hover:text-primary-text text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {/* Status Management */}
            <div className="bg-warm-ivory border border-border-subtle rounded-control p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-primary-text block">
                  {adminT.participantStatusLabel}
                </span>
                <span className="text-[11px] text-muted-text leading-relaxed block">
                  {adminT.statusNote}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={statusReason}
                  onChange={(e) => setStatusReason(e.target.value)}
                  placeholder={adminT.auditReasonPlaceholder}
                  className="rounded-control border border-border-subtle bg-white-surface px-2.5 py-1.5 text-xs"
                />
                {(['active', 'suspended', 'archived'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => updateParticipantStatus(selectedParticipant.id, st, statusReason)}
                    className={`px-2.5 py-1.5 rounded-control text-xs font-semibold capitalize ${
                      selectedParticipant.status === st
                        ? 'bg-deep-emerald text-white'
                        : 'bg-white-surface border border-border-subtle text-secondary-text hover:bg-soft-green'
                    }`}
                  >
                    {statusLabels[st]}
                  </button>
                ))}
              </div>
            </div>

            {/* Quiz History */}
            <div className="flex flex-col gap-2">
              <h4
                className={`text-sm font-bold text-primary-text ${
                  adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
                }`}
              >
                {adminT.completeQuizHistory} ({selectedSubmissions.length})
              </h4>
              {selectedSubmissions.length === 0 ? (
                <p className="text-xs text-muted-text">{adminT.noSubmissionsYet}</p>
              ) : (
                <div className="border border-border-subtle rounded-control divide-y divide-border-subtle max-h-48 overflow-y-auto">
                  {selectedSubmissions.map((sub) => (
                    <div
                      key={sub.id}
                      className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-primary-text truncate">
                          {sub.session_title || sub.session_id}
                        </p>
                        <p className="text-muted-text">
                          {adminT.optionWord} {sub.selected_option} •{' '}
                          {new Date(sub.submitted_at).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-bold text-deep-emerald">{sub.points} pts</span>
                        <button
                          type="button"
                          onClick={() =>
                            moderateSubmission(
                              sub.id,
                              {
                                points: sub.points + 5,
                                correct_answers: sub.correct_answers,
                              },
                              'Admin bonus / score adjustment from participant profile'
                            )
                          }
                          className="px-2 py-1 rounded bg-soft-green text-deep-emerald font-semibold"
                        >
                          +5 pts
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Awards & Achievements */}
            <div className="flex flex-col gap-3">
              <h4
                className={`text-sm font-bold text-primary-text ${
                  adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
                }`}
              >
                {adminT.awardsAchievements} ({selectedAwards.length})
              </h4>
              {selectedAwards.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedAwards.map((aw) => (
                    <div
                      key={aw.id}
                      className="p-3 rounded-control bg-soft-green/50 border border-border-subtle text-xs"
                    >
                      <span className="uppercase font-bold text-[10px] text-deep-emerald">
                        {aw.award_type}
                      </span>
                      <p className="font-bold text-primary-text">{aw.title}</p>
                      <p className="text-secondary-text">{aw.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Grant New Award Form */}
              <form
                onSubmit={handleGrantAward}
                className="bg-warm-ivory border border-border-subtle rounded-control p-4 flex flex-col gap-3"
              >
                <span className="text-xs font-bold text-deep-emerald flex items-center gap-1.5">
                  <Award className="w-4 h-4 shrink-0" />
                  <span>{adminT.grantNewAwardHeading}</span>
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <select
                    value={awardType}
                    onChange={(e) => setAwardType(e.target.value as ParticipantAwardType)}
                    className="rounded-control border border-border-subtle bg-white-surface px-3 py-2 text-xs"
                  >
                    <option value="award">{adminT.grantTypeAward}</option>
                    <option value="certificate">{adminT.grantTypeCertificate}</option>
                    <option value="achievement">{adminT.grantTypeAchievement}</option>
                  </select>
                  <input
                    type="text"
                    required
                    value={awardTitle}
                    onChange={(e) => setAwardTitle(e.target.value)}
                    placeholder={adminT.awardTitlePlaceholder}
                    className="sm:col-span-2 rounded-control border border-border-subtle bg-white-surface px-3 py-2 text-xs"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={awardDesc}
                    onChange={(e) => setAwardDesc(e.target.value)}
                    placeholder={adminT.descPlaceholder}
                    className="rounded-control border border-border-subtle bg-white-surface px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={awardSession}
                    onChange={(e) => setAwardSession(e.target.value)}
                    placeholder={adminT.sessionNotePlaceholder}
                    className="rounded-control border border-border-subtle bg-white-surface px-3 py-2 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="self-end px-4 py-2 rounded-control bg-deep-emerald text-white text-xs font-semibold hover:bg-deep-emerald/90"
                >
                  {adminT.grantSubmitBtn}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
};

export const AdminArchiveScreen: React.FC = () => {
  const { archivedQuizzes, restoreArchivedQuiz, deleteArchivedQuiz, adminT } = useApp();
  const [query, setQuery] = useState('');
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const filtered = archivedQuizzes.filter(
    (a) =>
      a.session.bookName.toLowerCase().includes(query.toLowerCase()) ||
      a.session.topic.toLowerCase().includes(query.toLowerCase()) ||
      String(a.session.sessionNumber).includes(query)
  );

  return (
    <AdminShell title={adminT.quizArchiveTitle} subtitle={adminT.quizArchiveSub}>
      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-muted-text absolute start-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={adminT.searchArchivePlaceholder}
          className="w-full ps-10 pe-4 py-2.5 rounded-control border border-border-subtle bg-white-surface text-sm focus:border-deep-emerald focus:outline-none"
        />
      </div>

      <div className="bg-white-surface border border-border-subtle rounded-card overflow-hidden shadow-card">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-muted-text">
            {adminT.noArchivedQuizzes}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse">
              <thead className="bg-soft-green border-b border-border-subtle">
                <tr>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-start">
                    {adminT.sessionCol}
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-start">
                    {adminT.bookTopicCol}
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-start">
                    {adminT.participantsCol}
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-start">
                    {adminT.correctCol}
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-start">
                    {adminT.archivedOnCol}
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-end">
                    {adminT.actionsCol}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {filtered.map((item) => (
                  <tr key={item.id}>
                    <td className="px-4 py-3.5 text-sm font-bold text-deep-emerald tabular-nums">
                      #{item.session.sessionNumber} • {adminT.silsila} {item.session.silsilaNumber}
                    </td>
                    <td className="px-4 py-3.5 text-sm text-primary-text">
                      {item.session.bookName} • {item.session.topic}
                    </td>
                    <td className="px-4 py-3.5 text-sm text-secondary-text tabular-nums">
                      {item.totalParticipants}
                    </td>
                    <td className="px-4 py-3.5 text-sm text-deep-emerald font-semibold tabular-nums">
                      {item.correctCount}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-muted-text">{item.archivedAt}</td>
                    <td className="px-4 py-3.5 text-end space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => restoreArchivedQuiz(item.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-soft-green text-deep-emerald text-xs font-semibold hover:bg-secondary-green/25"
                      >
                        <RotateCcw className="w-3 h-3 shrink-0" />
                        <span>{adminT.restoreBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmId(item.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-error-red/30 text-error-red text-xs font-semibold hover:bg-error-red/5"
                      >
                        <Trash2 className="w-3 h-3 shrink-0" />
                        <span>{adminT.deleteBtn}</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(confirmId)}
        title={adminT.deleteArchiveTitle}
        message={adminT.deleteArchiveMsg}
        onCancel={() => setConfirmId(null)}
        onConfirm={() => {
          if (confirmId) deleteArchivedQuiz(confirmId);
          setConfirmId(null);
        }}
      />
    </AdminShell>
  );
};

export const AdminLeaderboardScreen: React.FC = () => {
  const {
    dbSubmissions,
    moderateSubmission,
    deleteSubmissionRecord,
    showToast,
    adminT,
    adminIsRtl,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [sessionFilter, setSessionFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('all');
  const [editRecord, setEditRecord] = useState<QuizSubmissionRecord | null>(null);
  const [moderationReason, setModerationReason] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const distinctSessions = useMemo(() => {
    const set = new Set<string>();
    dbSubmissions.forEach((s) => {
      if (s.session_id) set.add(s.session_id);
    });
    return Array.from(set);
  }, [dbSubmissions]);

  const filteredList = useMemo(() => {
    const now = new Date().getTime();
    const oneWeekMs = 7 * 24 * 60 * 60 * 1000;
    const oneMonthMs = 30 * 24 * 60 * 60 * 1000;

    return dbSubmissions.filter((sub) => {
      const matchSearch =
        !searchQuery.trim() ||
        sub.participant_name.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
        sub.session_title?.toLowerCase().includes(searchQuery.toLowerCase().trim());

      const matchSession = sessionFilter === 'all' || sub.session_id === sessionFilter;

      let matchDate = true;
      const subTime = new Date(sub.submitted_at).getTime();
      if (dateFilter === 'week') {
        matchDate = now - subTime <= oneWeekMs;
      } else if (dateFilter === 'month') {
        matchDate = now - subTime <= oneMonthMs;
      }

      return matchSearch && matchSession && matchDate;
    });
  }, [dbSubmissions, searchQuery, sessionFilter, dateFilter]);

  const topThreePerformers = useMemo(() => {
    const map = new Map<
      string,
      { pid: string; name: string; correct: number; total: number; points: number }
    >();
    dbSubmissions.forEach((sub) => {
      const key = sub.participant_id;
      const existing = map.get(key);
      if (!existing) {
        map.set(key, {
          pid: key,
          name: sub.participant_name.trim(),
          correct: sub.correct_answers,
          total: sub.total_questions,
          points: sub.points,
        });
      } else {
        existing.correct += sub.correct_answers;
        existing.total += sub.total_questions;
        existing.points += sub.points;
      }
    });

    return Array.from(map.values())
      .sort((a, b) => b.points - a.points || b.correct - a.correct)
      .slice(0, 3);
  }, [dbSubmissions]);

  const exportCSV = () => {
    if (filteredList.length === 0) {
      showToast(adminT.toastNoExport, 'error');
      return;
    }
    const headers = [
      'ID',
      'Participant UUID',
      'Participant Name',
      'Session ID',
      'Session Title',
      'Correct Answers',
      'Total Questions',
      'Points',
      'Accuracy (%)',
      'Selected Option',
      'Is Correct',
      'Submitted At',
    ];

    const rows = filteredList.map((r) => [
      `"${r.id}"`,
      `"${r.participant_id}"`,
      `"${r.participant_name.replace(/"/g, '""')}"`,
      `"${r.session_id}"`,
      `"${(r.session_title || '').replace(/"/g, '""')}"`,
      r.correct_answers,
      r.total_questions,
      r.points,
      r.accuracy,
      `"${r.selected_option || ''}"`,
      r.is_correct ? 'YES' : 'NO',
      `"${r.submitted_at}"`,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute(
      'download',
      `faizan_quiz_leaderboard_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(adminT.toastCsvExported);
  };

  const handleSaveModeration = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editRecord) return;
    if (!moderationReason.trim()) {
      showToast(adminT.toastModerationReasonReq, 'error');
      return;
    }
    moderateSubmission(
      editRecord.id,
      {
        participant_name: editRecord.participant_name.trim(),
        correct_answers: editRecord.correct_answers,
        total_questions: editRecord.total_questions,
        points: editRecord.points,
        accuracy:
          editRecord.total_questions > 0
            ? Math.round((editRecord.correct_answers / editRecord.total_questions) * 1000) / 10
            : 0,
      },
      moderationReason.trim()
    );
    setEditRecord(null);
    setModerationReason('');
  };

  return (
    <AdminShell
      title={adminT.leaderboardTitle}
      subtitle={adminT.leaderboardSubtitle}
      actions={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={exportCSV}
            className="flex items-center gap-2 px-3.5 py-2 rounded-control bg-soft-green text-deep-emerald text-xs font-semibold hover:bg-secondary-green/20 transition-colors"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>{adminT.exportCsv}</span>
          </button>
        </div>
      }
    >
      {/* Top 3 Performers Showcase */}
      <section className="bg-white-surface border border-border-subtle rounded-card p-5 shadow-card flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Trophy className="w-5 h-5 text-antique-gold shrink-0" />
            <h2
              className={`text-base font-bold text-primary-text ${
                adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
              }`}
            >
              {adminT.allTimeTopThree}
            </h2>
          </div>
          <span className="text-xs font-semibold text-deep-emerald">
            {adminT.verifiedDbRecords}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {topThreePerformers.map((top, idx) => {
            const isGold = idx === 0;
            const isSilver = idx === 1;
            const badgeClass = isGold
              ? 'bg-antique-gold text-white'
              : isSilver
              ? 'bg-[#9CA3AF] text-white'
              : 'bg-[#CA8A04] text-white';

            return (
              <div
                key={top.pid}
                className={`p-4 rounded-card border flex items-center gap-3.5 ${
                  isGold
                    ? 'bg-antique-gold-soft/40 border-antique-gold'
                    : 'bg-warm-ivory border-border-subtle'
                }`}
              >
                <span
                  className={`w-9 h-9 rounded-full font-bold text-sm flex items-center justify-center shrink-0 ${badgeClass}`}
                >
                  #{idx + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <h4 className="font-bold text-sm text-primary-text truncate" title={top.name}>
                    {top.name}
                  </h4>
                  <p className="text-xs text-secondary-text mt-0.5">
                    {top.correct} {adminT.correctWord} •{' '}
                    <span className="font-bold text-deep-emerald">{top.points} pts</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Filter and Search Controls */}
      <section className="bg-white-surface border border-border-subtle rounded-card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shadow-card">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-muted-text absolute start-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={adminT.searchSubPlaceholder}
            className="w-full rounded-control border border-border-subtle bg-warm-ivory ps-10 pe-4 py-2 text-xs sm:text-sm text-primary-text placeholder:text-muted-text focus:outline-none focus:border-deep-emerald"
          />
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="flex items-center gap-1.5">
            <Filter className="w-4 h-4 text-secondary-text shrink-0" />
            <select
              value={sessionFilter}
              onChange={(e) => setSessionFilter(e.target.value)}
              className="rounded-control border border-border-subtle bg-warm-ivory px-3 py-2 text-xs font-semibold text-primary-text focus:outline-none focus:border-deep-emerald"
            >
              <option value="all">{adminT.allSessions}</option>
              {distinctSessions.map((s) => (
                <option key={s} value={s}>
                  {s.replace('session-', `${adminT.sessionWord} #`)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-secondary-text shrink-0" />
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="rounded-control border border-border-subtle bg-warm-ivory px-3 py-2 text-xs font-semibold text-primary-text focus:outline-none focus:border-deep-emerald"
            >
              <option value="all">{adminT.allDates}</option>
              <option value="week">{adminT.past7Days}</option>
              <option value="month">{adminT.past30Days}</option>
            </select>
          </div>
        </div>
      </section>

      {/* Database Leaderboard Records Table */}
      <section className="bg-white-surface border border-border-subtle rounded-card shadow-card overflow-hidden">
        <div className="p-4 border-b border-border-subtle flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-muted-text">
            {filteredList.length} {adminT.showingRecords}
          </span>
          <span className="text-xs text-deep-emerald font-semibold" dir="ltr">
            public.quiz_submissions
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs sm:text-sm">
            <thead className="bg-warm-ivory border-b border-border-subtle text-muted-text text-[11px] font-bold uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3 text-start">{adminT.rankAndParticipant}</th>
                <th className="px-4 py-3 text-start">{adminT.sessionDetailsCol}</th>
                <th className="px-4 py-3 text-start">{adminT.submissionCol}</th>
                <th className="px-4 py-3 text-end">{adminT.correctTotalCol}</th>
                <th className="px-4 py-3 text-end">{adminT.accuracyCol}</th>
                <th className="px-4 py-3 text-end">{adminT.pointsCol}</th>
                <th className="px-4 py-3 text-end">{adminT.dateCol}</th>
                <th className="px-4 py-3 text-end">{adminT.actionsCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-secondary-text text-xs">
                    {adminT.noParticipantsFound}
                  </td>
                </tr>
              ) : (
                filteredList.map((item, idx) => (
                  <tr key={item.id} className="hover:bg-warm-ivory/50 transition-colors">
                    <td className="px-4 py-3.5 font-bold text-primary-text">
                      <div className="flex items-center gap-2">
                        <span className="text-secondary-text text-xs tabular-nums">#{idx + 1}</span>
                        <span>{item.participant_name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-secondary-text">
                      <span className="font-semibold text-deep-emerald block">
                        {item.session_id.replace('session-', `${adminT.sessionWord} #`)}
                      </span>
                      <span className="text-xs text-muted-text truncate max-w-xs block">
                        {item.session_title || ''}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      {item.is_correct !== undefined ? (
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            item.is_correct
                              ? 'bg-soft-green text-deep-emerald'
                              : 'bg-error-red/10 text-error-red'
                          }`}
                        >
                          {item.is_correct ? (
                            <CheckCircle2 className="w-3 h-3 shrink-0" />
                          ) : (
                            <XCircle className="w-3 h-3 shrink-0" />
                          )}
                          {adminT.optionWord} {item.selected_option || 'N/A'}
                        </span>
                      ) : (
                        <span className="text-xs text-muted-text">{adminT.standardEntry}</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-end tabular-nums text-primary-text">
                      <span className="font-semibold text-deep-emerald">
                        {item.correct_answers}
                      </span>{' '}
                      / {item.total_questions}
                    </td>
                    <td className="px-4 py-3.5 text-end tabular-nums font-semibold text-sage-text">
                      {item.accuracy}%
                    </td>
                    <td className="px-4 py-3.5 text-end tabular-nums font-bold text-primary-text">
                      {item.points} pts
                    </td>
                    <td className="px-4 py-3.5 text-end text-xs text-muted-text whitespace-nowrap">
                      {new Date(item.submitted_at).toLocaleDateString([], {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="px-4 py-3.5 text-end whitespace-nowrap space-x-1">
                      <button
                        type="button"
                        onClick={() => setEditRecord(item)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-control bg-warm-ivory text-primary-text border border-border-subtle hover:bg-soft-green text-xs font-semibold"
                        title={adminT.moderateBtn}
                      >
                        <Edit2 className="w-3 h-3 text-deep-emerald shrink-0" />
                        <span>{adminT.moderateBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteConfirmId(item.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-control border border-error-red/30 text-error-red hover:bg-error-red/10 text-xs font-semibold"
                        title={adminT.deleteBtn}
                      >
                        <Trash2 className="w-3 h-3 shrink-0" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Moderation Edit Modal */}
      {editRecord && (
        <div className="fixed inset-0 z-50 bg-primary-text/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveModeration}
            className="bg-white-surface border border-border-subtle rounded-card max-w-lg w-full p-6 shadow-featured flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-border-subtle pb-3">
              <div>
                <h3
                  className={`text-base font-bold text-primary-text ${
                    adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
                  }`}
                >
                  {adminT.moderateModalTitle}
                </h3>
                <p className="text-xs text-muted-text">{adminT.moderateModalSub}</p>
              </div>
              <button
                type="button"
                onClick={() => setEditRecord(null)}
                className="text-muted-text hover:text-primary-text text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <label className="flex flex-col gap-1 text-xs font-semibold text-primary-text">
              <span>{adminT.participantNameLabel}</span>
              <input
                type="text"
                required
                value={editRecord.participant_name}
                onChange={(e) =>
                  setEditRecord({ ...editRecord, participant_name: e.target.value })
                }
                className="rounded-control border border-border-subtle bg-warm-ivory px-3 py-2 text-sm focus:border-deep-emerald focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-3 gap-3">
              <label className="flex flex-col gap-1 text-xs font-semibold text-primary-text">
                <span>{adminT.correctAnswersLabel}</span>
                <input
                  type="number"
                  min="0"
                  required
                  value={editRecord.correct_answers}
                  onChange={(e) =>
                    setEditRecord({
                      ...editRecord,
                      correct_answers: parseInt(e.target.value) || 0,
                    })
                  }
                  className="rounded-control border border-border-subtle bg-warm-ivory px-3 py-2 text-sm focus:border-deep-emerald focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs font-semibold text-primary-text">
                <span>{adminT.totalQuestionsLabel}</span>
                <input
                  type="number"
                  min="1"
                  required
                  value={editRecord.total_questions}
                  onChange={(e) =>
                    setEditRecord({
                      ...editRecord,
                      total_questions: parseInt(e.target.value) || 1,
                    })
                  }
                  className="rounded-control border border-border-subtle bg-warm-ivory px-3 py-2 text-sm focus:border-deep-emerald focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1 text-xs font-semibold text-primary-text">
                <span>{adminT.pointsAwardedLabel}</span>
                <input
                  type="number"
                  min="0"
                  required
                  value={editRecord.points}
                  onChange={(e) =>
                    setEditRecord({ ...editRecord, points: parseInt(e.target.value) || 0 })
                  }
                  className="rounded-control border border-border-subtle bg-warm-ivory px-3 py-2 text-sm focus:border-deep-emerald focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1 text-xs font-semibold text-primary-text">
              <span>{adminT.moderationReasonLabel}</span>
              <textarea
                required
                rows={2}
                value={moderationReason}
                onChange={(e) => setModerationReason(e.target.value)}
                placeholder={adminT.moderationReasonPlaceholder}
                className="rounded-control border border-border-subtle bg-warm-ivory px-3 py-2 text-sm focus:border-deep-emerald focus:outline-none"
              />
            </label>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-border-subtle">
              <button
                type="button"
                onClick={() => setEditRecord(null)}
                className="px-4 py-2 rounded-control border border-border-subtle text-xs font-semibold text-secondary-text hover:bg-warm-ivory"
              >
                {adminT.cancel}
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-control bg-deep-emerald text-white text-xs font-semibold hover:bg-deep-emerald/90"
              >
                {adminT.saveLogAudit}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={Boolean(deleteConfirmId)}
        title={adminT.removeRecordTitle}
        message={adminT.removeRecordMsg}
        confirmLabel={adminT.removeRecordBtn}
        onCancel={() => setDeleteConfirmId(null)}
        onConfirm={() => {
          if (deleteConfirmId) {
            deleteSubmissionRecord(deleteConfirmId, 'Admin manual removal via dashboard');
          }
          setDeleteConfirmId(null);
        }}
      />
    </AdminShell>
  );
};

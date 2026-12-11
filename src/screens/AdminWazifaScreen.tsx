import React, { useState } from 'react';
import { BarChart3, Check, Edit3, Eye, EyeOff, Moon, Sparkles, Archive } from 'lucide-react';
import { AdminShell } from '../components/AdminShell';
import { useApp } from '../context/AppContext';
import { getTodayIndiaDate, WAZIFA_PARTS_META } from '../lib/referenceFeaturesService';
import { DailyWazifaItem, WazifaPartKey } from '../types/app';

export const AdminWazifaScreen: React.FC = () => {
  const {
    dailyWazifas,
    wazifaIntro,
    wazifaCompletionCounts,
    saveDailyWazifa,
    toggleWazifaStatus,
    archiveWazifa,
    saveWazifaIntro,
    monthlyDua,
    saveMonthlyDua,
    adminT,
    adminIsRtl,
  } = useApp();

  const today = getTodayIndiaDate();
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [wazifaDate, setWazifaDate] = useState(today);
  const [title, setTitle] = useState('Daily Wazifa');
  const [duroodText, setDuroodText] = useState(
    'اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا مُحَمَّدٍ وَّعَلٰى آلِ سَيِّدِنَا مُحَمَّدٍ وَّبَارِكْ وَسَلِّمْ (11 مرتبہ)'
  );
  const [astaghfirullahText, setAstaghfirullahText] = useState(
    'أَسْتَغْفِرُ اللّٰهَ رَبِّيْ مِنْ كُلِّ ذَنْبٍ وَّأَتُوْبُ إِلَيْهِ (11 مرتبہ)'
  );
  const [ayatulKursiText, setAyatulKursiText] = useState(
    'اَللّٰهُ لَآ اِلٰهَ اِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ لَا تَأْخُذُهٗ سِنَةٌ وَّلَا نَوْمٌ ط (1 مرتبہ)'
  );
  const [subhanAllahiText, setSubhanAllahiText] = useState(
    'سُبْحَانَ اللّٰهِ وَبِحَمْدِهِ سُبْحَانَ اللّٰهِ الْعَظِيْمِ (3 مرتبہ)'
  );
  const [status, setStatus] = useState<'draft' | 'published'>('published');

  const [introDraft, setIntroDraft] = useState(wazifaIntro);

  const [duaMonth, setDuaMonth] = useState(monthlyDua.monthDate.slice(0, 7));
  const [duaTitle, setDuaTitle] = useState(monthlyDua.title);
  const [duaText, setDuaText] = useState(monthlyDua.duaText);
  const [duaStatus, setDuaStatus] = useState<'draft' | 'published'>(monthlyDua.status);

  const [reportMonth, setReportMonth] = useState(today.slice(0, 7));
  const [reportDate, setReportDate] = useState(today);
  const [reportMode, setReportMode] = useState<'month' | 'day'>('month');

  const headingCls = adminIsRtl ? 'font-urdu-heading leading-[1.85] py-0.5' : '';

  const resetWazifaForm = () => {
    setEditingId(undefined);
    setWazifaDate(today);
    setTitle('Daily Wazifa');
    setStatus('published');
  };

  const loadWazifaForEdit = (w: DailyWazifaItem) => {
    setEditingId(w.id);
    setWazifaDate(w.wazifaDate);
    setTitle(w.title);
    setDuroodText(w.duroodText);
    setAstaghfirullahText(w.astaghfirullahText);
    setAyatulKursiText(w.ayatulKursiText);
    setSubhanAllahiText(w.subhanAllahiText);
    setStatus(w.status === 'archived' ? 'draft' : w.status);
  };

  const handleSaveWazifa = (e: React.FormEvent) => {
    e.preventDefault();
    saveDailyWazifa({
      id: editingId,
      wazifaDate,
      title: title.trim() || 'Daily Wazifa',
      duroodText: duroodText.trim(),
      astaghfirullahText: astaghfirullahText.trim(),
      ayatulKursiText: ayatulKursiText.trim(),
      subhanAllahiText: subhanAllahiText.trim(),
      status,
    });
    resetWazifaForm();
  };

  const handleSaveDua = (e: React.FormEvent) => {
    e.preventDefault();
    saveMonthlyDua({
      ...monthlyDua,
      monthDate: `${duaMonth}-01`,
      title: duaTitle.trim() || 'Mahana Isale Sawab',
      duaText: duaText.trim(),
      status: duaStatus,
    });
  };

  // Compute Wazifa Report totals across filtered dates
  const reportWazifas = dailyWazifas.filter((w) =>
    reportMode === 'month' ? w.wazifaDate.startsWith(reportMonth) : w.wazifaDate === reportDate
  );

  const totalsByPart: Record<WazifaPartKey, number> = {
    durood: 0,
    astaghfirullah: 0,
    ayatul_kursi: 0,
    subhan_allahi: 0,
  };
  for (const w of reportWazifas) {
    const counts = wazifaCompletionCounts[w.id];
    if (counts) {
      totalsByPart.durood += counts.durood || 0;
      totalsByPart.astaghfirullah += counts.astaghfirullah || 0;
      totalsByPart.ayatul_kursi += counts.ayatul_kursi || 0;
      totalsByPart.subhan_allahi += counts.subhan_allahi || 0;
    }
  }

  return (
    <AdminShell title={adminT.wazifaMgmtTitle} subtitle={adminT.wazifaMgmtSub}>
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Daily Wazifa Form & Wazifa Intro */}
        <div className="xl:col-span-6 space-y-6">
          <form
            onSubmit={handleSaveWazifa}
            className="bg-white-surface border border-border-subtle rounded-card p-5 shadow-card space-y-4"
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-border-subtle">
              <h2 className={`text-base font-bold text-deep-emerald flex items-center gap-2 ${headingCls}`}>
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>{adminT.navWazifa}</span>
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetWazifaForm}
                  className="text-xs font-semibold text-muted-text hover:text-primary-text"
                >
                  {adminT.cancelEdit}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-primary-text">{adminT.wazifaDateLabel}</span>
                <input
                  type="date"
                  required
                  value={wazifaDate}
                  onChange={(e) => setWazifaDate(e.target.value)}
                  className="rounded-control border border-border-subtle px-3 py-2 text-xs bg-warm-ivory/60"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-primary-text">{adminT.wazifaTitleLabel}</span>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="rounded-control border border-border-subtle px-3 py-2 text-xs bg-warm-ivory/60"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-primary-text">{adminT.publishStatusLabel}</span>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as 'draft' | 'published')}
                  className="rounded-control border border-border-subtle px-3 py-2 text-xs bg-warm-ivory/60"
                >
                  <option value="published">{adminT.publishedBadge}</option>
                  <option value="draft">{adminT.draftUnpublishedBadge}</option>
                </select>
              </label>
            </div>

            <div className="space-y-3">
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-primary-text">1. Durood Sharif</span>
                <textarea
                  rows={2}
                  dir="rtl"
                  required
                  value={duroodText}
                  onChange={(e) => setDuroodText(e.target.value)}
                  className="rounded-control border border-border-subtle px-3 py-2 text-sm font-arabic bg-warm-ivory/40"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-primary-text">2. Astaghfirullah</span>
                <textarea
                  rows={2}
                  dir="rtl"
                  required
                  value={astaghfirullahText}
                  onChange={(e) => setAstaghfirullahText(e.target.value)}
                  className="rounded-control border border-border-subtle px-3 py-2 text-sm font-arabic bg-warm-ivory/40"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-primary-text">3. Ayatul Kursi</span>
                <textarea
                  rows={2}
                  dir="rtl"
                  required
                  value={ayatulKursiText}
                  onChange={(e) => setAyatulKursiText(e.target.value)}
                  className="rounded-control border border-border-subtle px-3 py-2 text-sm font-arabic bg-warm-ivory/40"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-primary-text">4. Subhan Allahi Wa Bihamdihi</span>
                <textarea
                  rows={2}
                  dir="rtl"
                  required
                  value={subhanAllahiText}
                  onChange={(e) => setSubhanAllahiText(e.target.value)}
                  className="rounded-control border border-border-subtle px-3 py-2 text-sm font-arabic bg-warm-ivory/40"
                />
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90 inline-flex items-center justify-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>{adminT.saveWazifaBtn}</span>
            </button>
          </form>

          {/* Wazifa Intro (Mukhtasar Taaruf) */}
          <div className="bg-white-surface border border-border-subtle rounded-card p-5 shadow-card space-y-3">
            <h3 className={`text-sm font-bold text-primary-text ${headingCls}`}>
              {adminT.wazifaIntroLabel}
            </h3>
            <textarea
              rows={3}
              value={introDraft}
              onChange={(e) => setIntroDraft(e.target.value)}
              className="w-full rounded-control border border-border-subtle px-3 py-2 text-xs bg-warm-ivory/50"
            />
            <button
              type="button"
              onClick={() => saveWazifaIntro(introDraft.trim())}
              className="px-4 py-2 rounded-control bg-soft-green text-deep-emerald text-xs font-semibold hover:bg-deep-emerald hover:text-white transition-colors"
            >
              {adminT.saveWazifaIntroBtn}
            </button>
          </div>
        </div>

        {/* Right: Monthly Dua + Wazifa History + Reports */}
        <div className="xl:col-span-6 space-y-6">
          <form
            onSubmit={handleSaveDua}
            className="bg-white-surface border border-antique-gold/60 rounded-card p-5 shadow-card space-y-4"
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-border-subtle">
              <h2 className={`text-base font-bold text-deep-emerald flex items-center gap-2 ${headingCls}`}>
                <Moon className="w-4 h-4 text-antique-gold shrink-0" />
                <span>{adminT.monthlyDuaHeading}</span>
              </h2>
              <span className="text-xs font-bold text-antique-gold tabular-nums">
                Ameen: {monthlyDua.ameenCount.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-primary-text">{adminT.monthlyDuaMonthLabel}</span>
                <input
                  type="month"
                  required
                  value={duaMonth}
                  onChange={(e) => setDuaMonth(e.target.value)}
                  className="rounded-control border border-border-subtle px-3 py-2 text-xs bg-warm-ivory/60"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-primary-text">{adminT.titleLabel}</span>
                <input
                  required
                  value={duaTitle}
                  onChange={(e) => setDuaTitle(e.target.value)}
                  className="rounded-control border border-border-subtle px-3 py-2 text-xs bg-warm-ivory/60"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-primary-text">{adminT.publishStatusLabel}</span>
                <select
                  value={duaStatus}
                  onChange={(e) => setDuaStatus(e.target.value as 'draft' | 'published')}
                  className="rounded-control border border-border-subtle px-3 py-2 text-xs bg-warm-ivory/60"
                >
                  <option value="published">{adminT.publishedBadge}</option>
                  <option value="draft">{adminT.draftUnpublishedBadge}</option>
                </select>
              </label>
            </div>

            <textarea
              rows={4}
              dir="rtl"
              required
              value={duaText}
              onChange={(e) => setDuaText(e.target.value)}
              className="w-full rounded-control border border-border-subtle px-3 py-2 text-sm font-arabic bg-warm-ivory/40"
            />

            <button
              type="submit"
              className="w-full py-2.5 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90"
            >
              {adminT.saveMonthlyDuaBtn}
            </button>
          </form>

          {/* Wazifa Completion Reports */}
          <section className="bg-white-surface border border-border-subtle rounded-card p-5 shadow-card space-y-4">
            <h3 className={`text-sm font-bold text-primary-text flex items-center gap-2 ${headingCls}`}>
              <BarChart3 className="w-4 h-4 text-deep-emerald shrink-0" />
              <span>{adminT.wazifaReportsHeading}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center gap-2">
                <input
                  type="month"
                  value={reportMonth}
                  onChange={(e) => {
                    setReportMonth(e.target.value);
                    setReportMode('month');
                  }}
                  className="flex-1 rounded-control border border-border-subtle px-2.5 py-1.5 text-xs bg-warm-ivory"
                />
                <button
                  type="button"
                  onClick={() => setReportMode('month')}
                  className={`px-3 py-1.5 rounded-control text-xs font-semibold ${
                    reportMode === 'month'
                      ? 'bg-deep-emerald text-white'
                      : 'bg-soft-green text-deep-emerald'
                  }`}
                >
                  {adminT.showMonthlyTotalsBtn}
                </button>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="date"
                  value={reportDate}
                  onChange={(e) => {
                    setReportDate(e.target.value);
                    setReportMode('day');
                  }}
                  className="flex-1 rounded-control border border-border-subtle px-2.5 py-1.5 text-xs bg-warm-ivory"
                />
                <button
                  type="button"
                  onClick={() => setReportMode('day')}
                  className={`px-3 py-1.5 rounded-control text-xs font-semibold ${
                    reportMode === 'day'
                      ? 'bg-deep-emerald text-white'
                      : 'bg-soft-green text-deep-emerald'
                  }`}
                >
                  {adminT.showDailyTotalsBtn}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {WAZIFA_PARTS_META.map((p) => (
                <div
                  key={p.key}
                  className="rounded-control bg-soft-green/70 border border-border-subtle p-3 text-center"
                >
                  <span className="text-[11px] font-semibold text-secondary-text block truncate">
                    {p.label}
                  </span>
                  <strong className="text-lg font-bold text-deep-emerald tabular-nums">
                    {totalsByPart[p.key]}
                  </strong>
                </div>
              ))}
            </div>
          </section>

          {/* Saved Daily Wazifas List */}
          <section className="bg-white-surface border border-border-subtle rounded-card p-5 shadow-card space-y-3">
            <h3 className={`text-sm font-bold text-primary-text ${headingCls}`}>
              {adminT.publishedCatalog} ({dailyWazifas.length})
            </h3>
            <div className="space-y-2">
              {dailyWazifas.map((w) => (
                <div
                  key={w.id}
                  className="rounded-control bg-warm-ivory/50 border border-border-subtle p-3 flex flex-wrap items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-xs font-bold text-primary-text">
                      {w.wazifaDate} • {w.title}
                    </p>
                    <p className="text-[11px] text-muted-text uppercase">{w.status}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => loadWazifaForEdit(w)}
                      className="p-1.5 rounded bg-soft-green text-deep-emerald"
                      title={adminT.editBtn}
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    {w.status !== 'archived' && (
                      <>
                        <button
                          type="button"
                          onClick={() => toggleWazifaStatus(w.id)}
                          className="px-2 py-1 rounded border border-border-subtle bg-white text-[11px] font-semibold inline-flex items-center gap-1"
                        >
                          {w.status === 'published' ? (
                            <EyeOff className="w-3 h-3" />
                          ) : (
                            <Eye className="w-3 h-3" />
                          )}
                          <span>
                            {w.status === 'published' ? adminT.unpublishBookBtn : adminT.publishBookBtn}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => archiveWazifa(w.id)}
                          className="p-1.5 rounded bg-amber-50 text-amber-700"
                          title="Archive"
                        >
                          <Archive className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </AdminShell>
  );
};

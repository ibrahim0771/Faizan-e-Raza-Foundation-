import React, { useState } from 'react';
import { Edit2, Plus, Trash2, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AdminShell, ConfirmDialog } from '../components/AdminShell';
import { ARTWORK_CERTIFICATE, createBookCover } from '../assets/artworks';
import { AudioCategory, AwardItem, PoetryCategory, WelfareCampaign } from '../types/app';

export const AdminAwardsScreen: React.FC = () => {
  const { awards, addAward, updateAward, deleteAward, adminT, adminIsRtl } = useApp();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [sessionDetails, setSessionDetails] = useState('Silsila 14 • Annual Honors');
  const [year, setYear] = useState('2026');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState(ARTWORK_CERTIFICATE);
  const [holdersText, setHoldersText] = useState('1st | Hafiz Salman Qadri | Gold Shield');
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setSessionDetails('Silsila 14 • Annual Honors');
    setYear('2026');
    setDescription('');
    setImageUrl(ARTWORK_CERTIFICATE);
    setHoldersText('1st | Hafiz Salman Qadri | Gold Shield');
  };

  const handleEdit = (aw: AwardItem) => {
    setEditingId(aw.id);
    setTitle(aw.title);
    setSessionDetails(aw.sessionDetails);
    setYear(aw.year);
    setDescription(aw.description);
    setImageUrl(aw.imageUrl);
    setHoldersText(
      aw.positionHolders.map((h) => `${h.position} | ${h.name} | ${h.prize}`).join('\n')
    );
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImageUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedHolders = holdersText
      .split('\n')
      .map((line) => line.split('|').map((s) => s.trim()))
      .filter((parts) => parts.length >= 2 && parts[1])
      .map(([position, name, prize]) => ({
        position: position || '1st',
        name,
        prize: prize || 'Certificate',
      }));

    if (editingId) {
      updateAward({
        id: editingId,
        title: title.trim(),
        sessionDetails: sessionDetails.trim(),
        year: year.trim(),
        description: description.trim(),
        imageUrl,
        imageType: 'certificate',
        positionHolders: parsedHolders,
      });
    } else {
      addAward({
        title: title.trim(),
        sessionDetails: sessionDetails.trim(),
        year: year.trim(),
        description: description.trim(),
        imageUrl,
        imageType: 'certificate',
        positionHolders: parsedHolders,
      });
    }
    resetForm();
  };

  return (
    <AdminShell title={adminT.awardsTitle} subtitle={adminT.awardsSub}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-6 bg-white-surface border border-border-subtle rounded-card p-6 flex flex-col gap-4 shadow-card"
        >
          <div className="flex items-center justify-between">
            <h2
              className={`text-base font-bold text-deep-emerald ${
                adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
              }`}
            >
              {editingId ? adminT.editAward : adminT.addAward}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-semibold text-muted-text hover:text-primary-text"
              >
                {adminT.cancelEdit}
              </button>
            )}
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-primary-text">{adminT.awardTitleLabel}</span>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={adminT.awardTitlePlaceholderAdmin}
              className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">
                {adminT.sessionDetailsLabel}
              </span>
              <input
                type="text"
                required
                value={sessionDetails}
                onChange={(e) => setSessionDetails(e.target.value)}
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">{adminT.yearLabel}</span>
              <input
                type="text"
                required
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-primary-text">{adminT.awardDescLabel}</span>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={adminT.awardDescPlaceholder}
              className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-primary-text">
              {adminT.positionHoldersLabel}
            </span>
            <textarea
              rows={2}
              value={holdersText}
              onChange={(e) => setHoldersText(e.target.value)}
              className="rounded-control border border-border-subtle px-3.5 py-2.5 text-xs"
            />
          </label>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-primary-text">{adminT.certImageLabel}</span>
            <div className="flex items-center gap-4">
              <img
                src={imageUrl}
                alt="Award preview"
                className="w-24 h-16 rounded-control object-cover border border-antique-gold bg-warm-ivory shrink-0"
              />
              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-control bg-soft-green text-deep-emerald text-xs font-semibold cursor-pointer hover:bg-secondary-green/25">
                <Upload className="w-4 h-4 shrink-0" />
                <span>{adminT.uploadPhoto}</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90"
          >
            {editingId ? adminT.saveAwardChanges : adminT.publishAward}
          </button>
        </form>

        {/* Published List */}
        <section className="lg:col-span-6 bg-white-surface border border-border-subtle rounded-card p-6 flex flex-col gap-4 shadow-card">
          <h2
            className={`text-base font-bold text-primary-text ${
              adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
            }`}
          >
            {adminT.publishedAwards} ({awards.length})
          </h2>
          {awards.length === 0 ? (
            <p className="text-sm text-muted-text py-6 text-center">{adminT.noAwardsPublished}</p>
          ) : (
            <div className="flex flex-col gap-3">
              {awards.map((aw) => (
                <div
                  key={aw.id}
                  className="border border-border-subtle rounded-control p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={aw.imageUrl}
                      alt={aw.title}
                      className="w-16 h-12 rounded-lg object-cover border border-antique-gold shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-primary-text truncate">{aw.title}</h3>
                      <p className="text-xs text-muted-text truncate">
                        {aw.sessionDetails} • {aw.year}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleEdit(aw)}
                      className="px-2.5 py-1 rounded-md bg-soft-green text-deep-emerald text-xs font-semibold"
                    >
                      {adminT.editBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmId(aw.id)}
                      className="px-2.5 py-1 rounded-md border border-error-red/30 text-error-red text-xs font-semibold"
                    >
                      {adminT.deleteBtn}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <ConfirmDialog
        open={Boolean(confirmId)}
        title={adminT.deleteAwardTitle}
        message={adminT.deleteAwardMsg}
        onCancel={() => setConfirmId(null)}
        onConfirm={() => {
          if (confirmId) deleteAward(confirmId);
          setConfirmId(null);
        }}
      />
    </AdminShell>
  );
};

export const AdminWelfareScreen: React.FC = () => {
  const {
    welfare,
    updateWelfareStatus,
    addWelfareCampaign,
    updateWelfareCampaign,
    deleteWelfareCampaign,
    inquiries,
    adminT,
    adminIsRtl,
  } = useApp();

  const [pausedText, setPausedText] = useState(welfare.pausedSummary);
  const [resumption, setResumption] = useState(welfare.expectedResumption);
  const [activeText, setActiveText] = useState(welfare.activeSummary);

  const [campEditing, setCampEditing] = useState<WelfareCampaign | null>(null);
  const [campTag, setCampTag] = useState('Community Relief');
  const [campReach, setCampReach] = useState('Citywide');
  const [campTitle, setCampTitle] = useState('');
  const [campDesc, setCampDesc] = useState('');
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const welfareRequests = inquiries.filter(
    (i) => i.type === 'Volunteer' || i.type === 'Assistance'
  );

  const handleSaveCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (campEditing) {
      updateWelfareCampaign({
        ...campEditing,
        tag: campTag.trim(),
        reach: campReach.trim(),
        title: campTitle.trim(),
        description: campDesc.trim(),
      });
    } else {
      addWelfareCampaign({
        tag: campTag.trim(),
        reach: campReach.trim(),
        title: campTitle.trim(),
        description: campDesc.trim(),
      });
    }
    setCampEditing(null);
    setCampTitle('');
    setCampDesc('');
  };

  return (
    <AdminShell title={adminT.welfareTitle} subtitle={adminT.welfareSub}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Status Control */}
        <section className="lg:col-span-5 bg-white-surface border border-border-subtle rounded-card p-6 flex flex-col gap-4 shadow-card">
          <h2
            className={`text-base font-bold text-deep-emerald ${
              adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
            }`}
          >
            {adminT.serviceStatusToggle}
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => updateWelfareStatus('active', pausedText, resumption, activeText)}
              className={`py-2.5 px-3 rounded-control text-sm font-semibold border transition-colors ${
                welfare.status === 'active'
                  ? 'bg-deep-emerald text-white border-deep-emerald'
                  : 'bg-warm-ivory text-primary-text border-border-subtle'
              }`}
            >
              {adminT.activeBtn}
            </button>
            <button
              type="button"
              onClick={() => updateWelfareStatus('paused', pausedText, resumption, activeText)}
              className={`py-2.5 px-3 rounded-control text-sm font-semibold border transition-colors ${
                welfare.status === 'paused'
                  ? 'bg-antique-gold-soft text-primary-text border-antique-gold'
                  : 'bg-warm-ivory text-primary-text border-border-subtle'
              }`}
            >
              {adminT.pausedBtn}
            </button>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-primary-text">
              {adminT.activeSummaryLabel}
            </span>
            <textarea
              rows={2}
              value={activeText}
              onChange={(e) => setActiveText(e.target.value)}
              className="rounded-control border border-border-subtle px-3.5 py-2 text-sm"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-primary-text">
              {adminT.pausedNoticeLabel}
            </span>
            <textarea
              rows={2}
              value={pausedText}
              onChange={(e) => setPausedText(e.target.value)}
              className="rounded-control border border-border-subtle px-3.5 py-2 text-sm"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-primary-text">
              {adminT.expectedResumptionLabel}
            </span>
            <input
              type="text"
              value={resumption}
              onChange={(e) => setResumption(e.target.value)}
              className="rounded-control border border-border-subtle px-3.5 py-2 text-sm"
            />
          </label>

          <button
            type="button"
            onClick={() => updateWelfareStatus(welfare.status, pausedText, resumption, activeText)}
            className="w-full py-2.5 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90"
          >
            {adminT.saveWelfareBtn}
          </button>
        </section>

        {/* Campaigns & Requests */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <section className="bg-white-surface border border-border-subtle rounded-card p-6 flex flex-col gap-4 shadow-card">
            <h2
              className={`text-base font-bold text-deep-emerald ${
                adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
              }`}
            >
              {campEditing ? adminT.editCampaign : adminT.addCampaign}
            </h2>

            <form onSubmit={handleSaveCampaign} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={campTitle}
                onChange={(e) => setCampTitle(e.target.value)}
                placeholder={adminT.campaignTitlePlaceholder}
                className="sm:col-span-2 rounded-control border border-border-subtle px-3.5 py-2 text-sm"
              />
              <input
                type="text"
                value={campTag}
                onChange={(e) => setCampTag(e.target.value)}
                placeholder={adminT.campaignTagPlaceholder}
                className="rounded-control border border-border-subtle px-3.5 py-2 text-sm"
              />
              <input
                type="text"
                value={campReach}
                onChange={(e) => setCampReach(e.target.value)}
                placeholder={adminT.campaignReachPlaceholder}
                className="rounded-control border border-border-subtle px-3.5 py-2 text-sm"
              />
              <textarea
                rows={2}
                required
                value={campDesc}
                onChange={(e) => setCampDesc(e.target.value)}
                placeholder={adminT.campaignDescPlaceholder}
                className="sm:col-span-2 rounded-control border border-border-subtle px-3.5 py-2 text-sm"
              />
              <div className="sm:col-span-2 flex gap-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-control bg-deep-emerald text-white text-sm font-semibold"
                >
                  <Plus className="w-4 h-4 shrink-0" />
                  <span>{campEditing ? adminT.updateCampaignBtn : adminT.addCampaignBtn}</span>
                </button>
                {campEditing && (
                  <button
                    type="button"
                    onClick={() => {
                      setCampEditing(null);
                      setCampTitle('');
                      setCampDesc('');
                    }}
                    className="px-4 py-2 rounded-control border border-border-subtle text-sm"
                  >
                    {adminT.cancel}
                  </button>
                )}
              </div>
            </form>

            <div className="divide-y divide-border-subtle pt-2">
              {welfare.campaigns.map((c) => (
                <div key={c.id} className="py-3 flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-deep-emerald">
                      {c.tag} • {c.reach}
                    </span>
                    <h3 className="text-sm font-bold text-primary-text">{c.title}</h3>
                    <p className="text-xs text-secondary-text mt-0.5">{c.description}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setCampEditing(c);
                        setCampTitle(c.title);
                        setCampTag(c.tag);
                        setCampReach(c.reach);
                        setCampDesc(c.description);
                      }}
                      className="text-xs font-semibold text-deep-emerald"
                    >
                      {adminT.editBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmId(c.id)}
                      className="text-xs font-semibold text-error-red"
                    >
                      {adminT.deleteBtn}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white-surface border border-border-subtle rounded-card p-6 flex flex-col gap-3 shadow-card">
            <h2
              className={`text-base font-bold text-primary-text ${
                adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
              }`}
            >
              {adminT.requestsHeading} ({welfareRequests.length})
            </h2>
            {welfareRequests.length === 0 ? (
              <p className="text-sm text-muted-text py-4">{adminT.noRequestsYet}</p>
            ) : (
              <div className="divide-y divide-border-subtle">
                {welfareRequests.map((req) => (
                  <div key={req.id} className="py-3 flex items-start justify-between gap-3">
                    <div>
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
                          req.type === 'Assistance'
                            ? 'bg-antique-gold-soft text-primary-text'
                            : 'bg-soft-green text-deep-emerald'
                        }`}
                      >
                        {req.type}
                      </span>
                      <h3 className="text-sm font-bold text-primary-text mt-1">
                        {req.senderName} • {req.contact}
                      </h3>
                      <p className="text-xs text-secondary-text mt-0.5">{req.message}</p>
                    </div>
                    <span className="text-xs text-muted-text shrink-0">{req.date}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(confirmId)}
        title={adminT.deleteCampaignTitle}
        message={adminT.deleteCampaignMsg}
        onCancel={() => setConfirmId(null)}
        onConfirm={() => {
          if (confirmId) deleteWelfareCampaign(confirmId);
          setConfirmId(null);
        }}
      />
    </AdminShell>
  );
};

export const AdminMediaScreen: React.FC = () => {
  const {
    audios,
    addAudio,
    updateAudio,
    deleteAudio,
    articles,
    addArticle,
    updateArticle,
    deleteArticle,
    poetry,
    addPoetry,
    updatePoetry,
    deletePoetry,
    books,
    addBook,
    updateBook,
    deleteBook,
    adminT,
    adminIsRtl,
  } = useApp();

  const [contentType, setContentType] = useState<'Audio' | 'Article' | 'Poetry' | 'Book'>('Audio');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [authorOrSpeaker, setAuthorOrSpeaker] = useState('');
  const [audioCat, setAudioCat] = useState<AudioCategory>('Tafseer-e-Quran');
  const [poetryCat, setPoetryCat] = useState<PoetryCategory>('Naat-e-Rasool ﷺ');
  const [bookCat, setBookCat] = useState('Daily Quiz Curriculum');
  const [descriptionOrBody, setDescriptionOrBody] = useState('');
  const [externalUrl, setExternalUrl] = useState('');
  const [localAudioUrl, setLocalAudioUrl] = useState('');
  const [confirmDelete, setConfirmDelete] = useState<{
    type: 'Audio' | 'Article' | 'Poetry' | 'Book';
    id: string;
  } | null>(null);

  const reset = () => {
    setEditingId(null);
    setTitle('');
    setAuthorOrSpeaker('');
    setDescriptionOrBody('');
    setExternalUrl('');
    setLocalAudioUrl('');
  };

  const handleAudioFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLocalAudioUrl(URL.createObjectURL(file));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contentType === 'Audio') {
      const payload = {
        title: title.trim(),
        speaker: authorOrSpeaker.trim() || 'Faizan-e-Raza Scholar',
        category: audioCat,
        duration: '24:00',
        durationSeconds: 1440,
        progressSeconds: 0,
        description: descriptionOrBody.trim(),
        audioUrl: localAudioUrl || externalUrl || undefined,
      };
      if (editingId) updateAudio({ id: editingId, ...payload });
      else addAudio(payload);
    } else if (contentType === 'Article') {
      const paras = descriptionOrBody
        .split('\n\n')
        .map((p) => p.trim())
        .filter(Boolean);
      const payload = {
        title: title.trim(),
        category: 'Reformative Essay',
        readTime: '4 min read',
        author: authorOrSpeaker.trim() || 'Faizan-e-Raza Editorial',
        publishedDate: 'November 2026',
        summary: paras[0] || descriptionOrBody.trim(),
        paragraphs: paras.length ? paras : [descriptionOrBody.trim()],
      };
      if (editingId) updateArticle({ id: editingId, ...payload });
      else addArticle(payload);
    } else if (contentType === 'Poetry') {
      const lines = descriptionOrBody
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      const couplets: [string, string][] = [];
      for (let i = 0; i < lines.length; i += 2) {
        couplets.push([lines[i], lines[i + 1] || '']);
      }
      const payload = {
        category: poetryCat,
        titleUr: title.trim(),
        titleEn: title.trim(),
        poetUr: authorOrSpeaker.trim() || 'فیضانِ رضا ادبی مجلس',
        poetEn: authorOrSpeaker.trim() || 'Faizan-e-Raza Literary Council',
        couplets: (couplets.length ? couplets : [[title.trim(), '']]) as [string, string][],
      };
      if (editingId) updatePoetry({ id: editingId, ...payload });
      else addPoetry(payload);
    } else {
      const payload = {
        title: title.trim(),
        author: authorOrSpeaker.trim() || 'Classical Scholar',
        category: bookCat,
        pagesCount: '240 pp',
        description: descriptionOrBody.trim(),
        coverUrl: createBookCover(title.trim().slice(0, 18), bookCat, 'emerald'),
        pdfUrl: externalUrl.trim() || 'https://faizaneraza.org/books/sample.pdf',
      };
      if (editingId) updateBook({ id: editingId, ...payload });
      else addBook(payload);
    }
    reset();
  };

  const contentTypeLabels: Record<typeof contentType, string> = {
    Audio: adminT.audioOption,
    Article: adminT.articleOption,
    Poetry: adminT.poetryOption,
    Book: adminT.bookOption,
  };

  return (
    <AdminShell title={adminT.mediaTitle} subtitle={adminT.mediaSub}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-6 bg-white-surface border border-border-subtle rounded-card p-6 flex flex-col gap-4 shadow-card"
        >
          <div className="flex items-center justify-between">
            <h2
              className={`text-base font-bold text-deep-emerald ${
                adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
              }`}
            >
              {editingId ? `${adminT.editContent} (${contentTypeLabels[contentType]})` : adminT.addNewContent}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={reset}
                className="text-xs font-semibold text-muted-text"
              >
                {adminT.cancelEdit}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">{adminT.contentType}</span>
              <select
                value={contentType}
                onChange={(e) => {
                  setContentType(e.target.value as typeof contentType);
                  setEditingId(null);
                }}
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              >
                <option value="Audio">{adminT.audioOption}</option>
                <option value="Article">{adminT.articleOption}</option>
                <option value="Poetry">{adminT.poetryOption}</option>
                <option value="Book">{adminT.bookOption}</option>
              </select>
            </label>

            {contentType === 'Audio' && (
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-primary-text">
                  {adminT.audioCategory}
                </span>
                <select
                  value={audioCat}
                  onChange={(e) => setAudioCat(e.target.value as AudioCategory)}
                  className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
                >
                  <option value="Tafseer-e-Quran">Tafseer-e-Quran</option>
                  <option value="Speeches and Bayanat">Speeches and Bayanat</option>
                  <option value="Q&A — Questions and Answers">Q&amp;A — Questions and Answers</option>
                  <option value="Reformative Messages">Reformative Messages</option>
                  <option value="Miscellaneous">Miscellaneous</option>
                </select>
              </label>
            )}

            {contentType === 'Poetry' && (
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-primary-text">
                  {adminT.poetryCategory}
                </span>
                <select
                  value={poetryCat}
                  onChange={(e) => setPoetryCat(e.target.value as PoetryCategory)}
                  className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
                >
                  <option value="Hamd">Hamd</option>
                  <option value="Naat-e-Rasool ﷺ">Naat-e-Rasool ﷺ</option>
                  <option value="Reformative Urdu Poetry">Reformative Urdu Poetry</option>
                </select>
              </label>
            )}

            {contentType === 'Book' && (
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-primary-text">
                  {adminT.studyCategory}
                </span>
                <input
                  type="text"
                  value={bookCat}
                  onChange={(e) => setBookCat(e.target.value)}
                  className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
                />
              </label>
            )}
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-primary-text">{adminT.titleLabel}</span>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={contentType === 'Poetry' ? 'عنوانِ کلام (Urdu Title)' : adminT.titleLabel}
              className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-primary-text">
              {contentType === 'Audio'
                ? adminT.speakerLabel
                : contentType === 'Poetry'
                ? adminT.poetLabel
                : adminT.authorLabel}
            </span>
            <input
              type="text"
              value={authorOrSpeaker}
              onChange={(e) => setAuthorOrSpeaker(e.target.value)}
              placeholder={adminT.optionalAuthorPlaceholder}
              className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-primary-text">
              {contentType === 'Poetry' ? adminT.coupletsLabel : adminT.descriptionContentLabel}
            </span>
            <textarea
              rows={4}
              required
              dir={contentType === 'Poetry' ? 'rtl' : adminIsRtl ? 'rtl' : 'ltr'}
              value={descriptionOrBody}
              onChange={(e) => setDescriptionOrBody(e.target.value)}
              placeholder={adminT.contentPlaceholder}
              className={`rounded-control border border-border-subtle px-3.5 py-2.5 text-sm ${
                contentType === 'Poetry' ? 'font-urdu' : ''
              }`}
            />
          </label>

          {(contentType === 'Audio' || contentType === 'Book') && (
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">
                {adminT.externalUrlLabel} (
                {contentType === 'Audio' ? adminT.audioStream : adminT.pdfLink})
              </span>
              <input
                type="url"
                dir="ltr"
                value={externalUrl}
                onChange={(e) => setExternalUrl(e.target.value)}
                placeholder="https://..."
                className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
              />
            </label>
          )}

          {contentType === 'Audio' && (
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-primary-text">
                {adminT.uploadAudioFile}
              </span>
              <input
                type="file"
                accept="audio/*"
                onChange={handleAudioFile}
                className="rounded-control border border-border-subtle p-2 text-xs"
              />
            </label>
          )}

          <button
            type="submit"
            className="w-full py-2.5 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90"
          >
            {editingId ? adminT.saveChanges : `${adminT.publishWord} (${contentTypeLabels[contentType]})`}
          </button>
        </form>

        {/* Published Catalog */}
        <section className="lg:col-span-6 bg-white-surface border border-border-subtle rounded-card p-6 flex flex-col gap-4 shadow-card">
          <h2
            className={`text-base font-bold text-primary-text ${
              adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
            }`}
          >
            {adminT.publishedCatalog}
          </h2>
          <div className="divide-y divide-border-subtle max-h-[620px] overflow-y-auto">
            {audios.map((a) => (
              <div key={a.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-deep-emerald">
                    {adminT.audioOption} • {a.category}
                  </span>
                  <h3 className="text-sm font-bold text-primary-text truncate">{a.title}</h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setContentType('Audio');
                      setEditingId(a.id);
                      setTitle(a.title);
                      setAuthorOrSpeaker(a.speaker);
                      setAudioCat(a.category);
                      setDescriptionOrBody(a.description);
                      setExternalUrl(a.audioUrl || '');
                    }}
                    className="p-1.5 text-deep-emerald hover:bg-soft-green rounded-md"
                    aria-label={adminT.editBtn}
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete({ type: 'Audio', id: a.id })}
                    className="p-1.5 text-error-red hover:bg-error-red/5 rounded-md"
                    aria-label={adminT.deleteBtn}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}

            {articles.map((art) => (
              <div key={art.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-sage-text">
                    {adminT.articleOption}
                  </span>
                  <h3 className="text-sm font-bold text-primary-text truncate">{art.title}</h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setContentType('Article');
                      setEditingId(art.id);
                      setTitle(art.title);
                      setAuthorOrSpeaker(art.author);
                      setDescriptionOrBody(art.paragraphs.join('\n\n'));
                    }}
                    className="p-1.5 text-deep-emerald hover:bg-soft-green rounded-md"
                    aria-label={adminT.editBtn}
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete({ type: 'Article', id: art.id })}
                    className="p-1.5 text-error-red hover:bg-error-red/5 rounded-md"
                    aria-label={adminT.deleteBtn}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}

            {poetry.map((po) => (
              <div key={po.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-sage-text">
                    {adminT.poetryOption} • {po.category}
                  </span>
                  <h3 className="text-sm font-bold text-primary-text truncate">{po.titleEn}</h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setContentType('Poetry');
                      setEditingId(po.id);
                      setTitle(po.titleUr);
                      setAuthorOrSpeaker(po.poetUr);
                      setPoetryCat(po.category);
                      setDescriptionOrBody(po.couplets.flat().join('\n'));
                    }}
                    className="p-1.5 text-deep-emerald hover:bg-soft-green rounded-md"
                    aria-label={adminT.editBtn}
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete({ type: 'Poetry', id: po.id })}
                    className="p-1.5 text-error-red hover:bg-error-red/5 rounded-md"
                    aria-label={adminT.deleteBtn}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}

            {books.map((bk) => (
              <div key={bk.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-sage-text">{adminT.bookOption}</span>
                  <h3 className="text-sm font-bold text-primary-text truncate">{bk.title}</h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setContentType('Book');
                      setEditingId(bk.id);
                      setTitle(bk.title);
                      setAuthorOrSpeaker(bk.author);
                      setBookCat(bk.category);
                      setDescriptionOrBody(bk.description);
                      setExternalUrl(bk.pdfUrl);
                    }}
                    className="p-1.5 text-deep-emerald hover:bg-soft-green rounded-md"
                    aria-label={adminT.editBtn}
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete({ type: 'Book', id: bk.id })}
                    className="p-1.5 text-error-red hover:bg-error-red/5 rounded-md"
                    aria-label={adminT.deleteBtn}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <ConfirmDialog
        open={Boolean(confirmDelete)}
        title={adminT.deleteContentTitle}
        message={adminT.deleteContentMsg}
        onCancel={() => setConfirmDelete(null)}
        onConfirm={() => {
          if (confirmDelete) {
            if (confirmDelete.type === 'Audio') deleteAudio(confirmDelete.id);
            if (confirmDelete.type === 'Article') deleteArticle(confirmDelete.id);
            if (confirmDelete.type === 'Poetry') deletePoetry(confirmDelete.id);
            if (confirmDelete.type === 'Book') deleteBook(confirmDelete.id);
          }
          setConfirmDelete(null);
        }}
      />
    </AdminShell>
  );
};

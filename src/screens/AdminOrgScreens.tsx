import React, { useState } from 'react';
import { CheckCircle2, MessageCircle, RotateCcw, Search, Trash2, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AdminShell, ConfirmDialog } from '../components/AdminShell';
import { InquiryType, LeadershipMember } from '../types/app';

export const AdminLeadershipScreen: React.FC = () => {
  const { leadership, updateLeadershipMember, intro, updateIntro, adminT, adminIsRtl } = useApp();
  const [drafts, setDrafts] = useState<LeadershipMember[]>(leadership);
  const [introDraft, setIntroDraft] = useState(intro);

  const handleMemberChange = (id: string, field: 'name' | 'description', value: string) => {
    setDrafts((prev) => prev.map((m) => (m.id === id ? { ...m, [field]: value } : m)));
  };

  const handleSaveAll = () => {
    drafts.forEach((m) => updateLeadershipMember(m));
    updateIntro(introDraft);
  };

  return (
    <AdminShell
      title={adminT.leadershipTitle}
      subtitle={adminT.leadershipSub}
      actions={
        <button
          type="button"
          onClick={handleSaveAll}
          className="px-4 py-2 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90"
        >
          {adminT.saveAllChanges}
        </button>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {drafts.map((member) => (
          <section
            key={member.id}
            className="bg-white-surface border border-border-subtle rounded-card p-5 flex flex-col gap-3.5 shadow-card"
          >
            <div className="flex items-center gap-3">
              <img
                src={member.portraitUrl}
                alt={member.name}
                className="w-12 h-12 rounded-control object-cover border border-border-subtle shrink-0"
              />
              <span className="text-xs font-bold text-deep-emerald bg-soft-green px-2.5 py-1 rounded-md">
                {member.role}
              </span>
            </div>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-muted-text">{adminT.nameLabel}</span>
              <input
                type="text"
                value={member.name}
                onChange={(e) => handleMemberChange(member.id, 'name', e.target.value)}
                className="rounded-control border border-border-subtle px-3 py-2 text-sm"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-muted-text">
                {adminT.designationBioLabel}
              </span>
              <textarea
                rows={3}
                value={member.description}
                onChange={(e) => handleMemberChange(member.id, 'description', e.target.value)}
                className="rounded-control border border-border-subtle px-3 py-2 text-sm"
              />
            </label>
          </section>
        ))}
      </div>

      <section className="bg-white-surface border border-border-subtle rounded-card p-6 flex flex-col gap-4 shadow-card">
        <h2
          className={`text-base font-bold text-deep-emerald ${
            adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
          }`}
        >
          {adminT.missionObjectives}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-primary-text">
              {adminT.aboutFoundation}
            </span>
            <textarea
              rows={2}
              value={introDraft.about}
              onChange={(e) => setIntroDraft({ ...introDraft, about: e.target.value })}
              className="rounded-control border border-border-subtle px-3.5 py-2 text-sm"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-primary-text">
              {adminT.educationalMission}
            </span>
            <textarea
              rows={2}
              value={introDraft.educationalMission}
              onChange={(e) =>
                setIntroDraft({ ...introDraft, educationalMission: e.target.value })
              }
              className="rounded-control border border-border-subtle px-3.5 py-2 text-sm"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-primary-text">
              {adminT.literaryMission}
            </span>
            <textarea
              rows={2}
              value={introDraft.literaryMission}
              onChange={(e) => setIntroDraft({ ...introDraft, literaryMission: e.target.value })}
              className="rounded-control border border-border-subtle px-3.5 py-2 text-sm"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-primary-text">
              {adminT.reformativeObjectives}
            </span>
            <textarea
              rows={2}
              value={introDraft.reformativeObjectives}
              onChange={(e) =>
                setIntroDraft({ ...introDraft, reformativeObjectives: e.target.value })
              }
              className="rounded-control border border-border-subtle px-3.5 py-2 text-sm"
            />
          </label>
        </div>
      </section>
    </AdminShell>
  );
};

export const AdminBrandingScreen: React.FC = () => {
  const { branding, updateBranding, restoreOriginalLogo, showToast, adminT, adminIsRtl } = useApp();
  const [previewLogo, setPreviewLogo] = useState(branding.logoUrl);
  const [foundationName, setFoundationName] = useState(branding.foundationName);
  const [subtitle, setSubtitle] = useState(branding.subtitle);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    updateBranding({
      logoUrl: previewLogo,
      isCustomLogo: previewLogo !== '/logo.png',
      foundationName: foundationName.trim() || branding.foundationName,
      subtitle: subtitle.trim() || branding.subtitle,
    });
    showToast(adminT.toastBrandingSaved);
  };

  const handleRestore = () => {
    setPreviewLogo('/logo.png');
    restoreOriginalLogo();
  };

  return (
    <AdminShell title={adminT.brandingTitle} subtitle={adminT.brandingSub}>
      <div className="max-w-2xl bg-white-surface border border-border-subtle rounded-card p-6 flex flex-col gap-6 shadow-card">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <img
            src={previewLogo}
            alt="Logo preview"
            className="w-28 h-28 rounded-card object-cover border border-antique-gold bg-warm-ivory shrink-0"
          />
          <div className="flex flex-col gap-2">
            <h2
              className={`text-base font-bold text-primary-text ${
                adminIsRtl ? 'font-urdu-heading leading-relaxed' : ''
              }`}
            >
              {adminT.officialLogoHeading}
            </h2>
            <p className="text-sm text-secondary-text leading-relaxed">
              {adminT.officialLogoDesc}
            </p>
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-control bg-soft-green text-deep-emerald text-xs font-semibold cursor-pointer w-fit hover:bg-secondary-green/25">
              <Upload className="w-4 h-4 shrink-0" />
              <span>{adminT.uploadCustomLogo}</span>
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-border-subtle">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-primary-text">
              {adminT.foundationNameLabel}
            </span>
            <input
              type="text"
              value={foundationName}
              onChange={(e) => setFoundationName(e.target.value)}
              className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-primary-text">
              {adminT.portalSubtitleLabel}
            </span>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="rounded-control border border-border-subtle px-3.5 py-2.5 text-sm"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2.5 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90"
          >
            {adminT.saveCustomBranding}
          </button>
          <button
            type="button"
            onClick={handleRestore}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-control border border-border-subtle text-deep-emerald text-sm font-semibold hover:bg-soft-green"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span>{adminT.restoreOriginalLogo}</span>
          </button>
        </div>
      </div>
    </AdminShell>
  );
};

export const AdminInboxScreen: React.FC = () => {
  const { inquiries, deleteInquiry, publishInquiryReply, adminT } = useApp();
  const [typeFilter, setTypeFilter] = useState<'All' | InquiryType>('All');
  const [query, setQuery] = useState('');
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [replyTargetId, setReplyTargetId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [replyAudioFile, setReplyAudioFile] = useState<File | null>(null);
  const [savingReply, setSavingReply] = useState(false);

  const types: ('All' | InquiryType)[] = [
    'All',
    'Ask a Question',
    'Volunteer',
    'Assistance',
    'Donation',
    'General Inquiry',
  ];

  const filtered = inquiries.filter((i) => {
    const matchesType = typeFilter === 'All' || i.type === typeFilter;
    const matchesQuery =
      i.senderName.toLowerCase().includes(query.toLowerCase()) ||
      i.message.toLowerCase().includes(query.toLowerCase()) ||
      i.contact.toLowerCase().includes(query.toLowerCase());
    return matchesType && matchesQuery;
  });

  return (
    <AdminShell title={adminT.inboxTitle} subtitle={adminT.inboxSub}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search className="w-4 h-4 text-muted-text absolute start-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={adminT.searchInboxPlaceholder}
            className="w-full ps-10 pe-4 py-2.5 rounded-control border border-border-subtle bg-white-surface text-sm focus:border-deep-emerald focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {types.map((tp) => (
            <button
              key={tp}
              type="button"
              onClick={() => setTypeFilter(tp)}
              className={`px-3 py-2 rounded-control text-xs font-semibold transition-colors ${
                typeFilter === tp
                  ? 'bg-deep-emerald text-white'
                  : 'bg-white-surface border border-border-subtle text-secondary-text hover:bg-soft-green'
              }`}
            >
              {tp === 'All' ? adminT.all : tp}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white-surface border border-border-subtle rounded-card overflow-hidden shadow-card">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-muted-text">
            {adminT.noInboxMessages}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse">
              <thead className="bg-soft-green border-b border-border-subtle">
                <tr>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-start">
                    {adminT.typeCol}
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-start">
                    {adminT.senderCol}
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-start">
                    {adminT.contactCol}
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-start">
                    {adminT.messageCol}
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-start">
                    {adminT.dateCol}
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold text-deep-emerald text-end">
                    {adminT.actionCol}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {filtered.map((inq) => (
                  <tr key={inq.id}>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                          inq.type === 'Assistance'
                            ? 'bg-antique-gold-soft text-primary-text'
                            : 'bg-soft-green text-deep-emerald'
                        }`}
                      >
                        {inq.type}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-sm font-semibold text-primary-text whitespace-nowrap">
                      {inq.senderName}
                    </td>
                    <td className="px-4 py-3.5 text-sm text-secondary-text whitespace-nowrap">
                      {inq.contact}
                    </td>
                    <td className="px-4 py-3.5 text-sm text-secondary-text min-w-[240px]">
                      <p>{inq.message}</p>
                      {inq.answer && (
                        <p className="text-xs text-deep-emerald mt-1 bg-soft-green/60 px-2 py-1 rounded">
                          A ({inq.qaStatus || 'published'}): {inq.answer}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-muted-text tabular-nums whitespace-nowrap">
                      {inq.date}
                    </td>
                    <td className="px-4 py-3.5 text-end whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        {inq.type === 'Ask a Question' && (
                          <button
                            type="button"
                            onClick={() => {
                              setReplyTargetId(replyTargetId === inq.id ? null : inq.id);
                              setReplyText(inq.answer || '');
                              setReplyAudioFile(null);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-soft-green text-deep-emerald text-xs font-semibold hover:bg-deep-emerald hover:text-white transition-colors"
                          >
                            <CheckCircle2 className="w-3 h-3 shrink-0" />
                            <span>Q&amp;A</span>
                          </button>
                        )}
                        {inq.contact && /\d{6,}/.test(inq.contact) && (
                          <a
                            href={`https://wa.me/${inq.contact.replace(/\D/g, '')}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-border-subtle text-deep-emerald text-xs font-semibold hover:bg-soft-green"
                            title={adminT.replyWhatsappBtn}
                          >
                            <MessageCircle className="w-3 h-3 shrink-0" />
                            <span>WA</span>
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => setConfirmId(inq.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-error-red/30 text-error-red text-xs font-semibold hover:bg-error-red/5"
                        >
                          <Trash2 className="w-3 h-3 shrink-0" />
                          <span>{adminT.deleteBtn}</span>
                        </button>
                      </div>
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
        title={adminT.deleteInquiryTitle}
        message={adminT.deleteInquiryMsg}
        onCancel={() => setConfirmId(null)}
        onConfirm={() => {
          if (confirmId) deleteInquiry(confirmId);
          setConfirmId(null);
        }}
      />

      {replyTargetId && (
        <div className="mt-4 bg-white-surface border border-deep-emerald/40 rounded-card p-5 shadow-card space-y-3">
          <h3 className="text-sm font-bold text-deep-emerald">{adminT.publishQaAnswerBtn}</h3>
          <textarea
            rows={3}
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder={adminT.qaReplyPlaceholder}
            className="w-full rounded-control border border-border-subtle px-3 py-2 text-sm bg-warm-ivory"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-control bg-soft-green text-deep-emerald text-xs font-semibold cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              <span>
                {replyAudioFile ? replyAudioFile.name : adminT.attachAudioAnswerLabel}
              </span>
              <input
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={(e) => setReplyAudioFile(e.target.files?.[0] || null)}
              />
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={savingReply}
                onClick={async () => {
                  setSavingReply(true);
                  await publishInquiryReply({
                    inquiryId: replyTargetId,
                    answerText: replyText,
                    audioFile: replyAudioFile,
                    publishStatus: 'pending',
                  });
                  setSavingReply(false);
                  setReplyTargetId(null);
                }}
                className="px-3 py-2 rounded-control border border-border-subtle text-xs font-semibold"
              >
                {adminT.keepPendingBtn}
              </button>
              <button
                type="button"
                disabled={savingReply}
                onClick={async () => {
                  setSavingReply(true);
                  await publishInquiryReply({
                    inquiryId: replyTargetId,
                    answerText: replyText,
                    audioFile: replyAudioFile,
                    publishStatus: 'published',
                  });
                  setSavingReply(false);
                  setReplyTargetId(null);
                }}
                className="px-4 py-2 rounded-control bg-deep-emerald text-white text-xs font-semibold"
              >
                {adminT.publishQaAnswerBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
};

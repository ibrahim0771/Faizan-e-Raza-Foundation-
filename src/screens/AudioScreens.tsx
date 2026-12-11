import React, { useState } from 'react';
import {
  CheckCircle2,
  Headphones,
  HelpCircle,
  Pause,
  Play,
  Share2,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatTime, PublicShell } from '../components/Shell';
import { AudioCategory } from '../types/app';

const AUDIO_CATEGORIES: ('All Audios' | AudioCategory)[] = [
  'All Audios',
  'Tafseer-e-Quran',
  'Speeches and Bayanat',
  'Q&A — Questions and Answers',
  'Reformative Messages',
  'Miscellaneous',
];

export const AudioLibraryScreen: React.FC = () => {
  const {
    audios,
    currentAudioId,
    isPlaying,
    currentTimeSec,
    playAudioTrack,
    publishedQA,
    shareOnWhatsApp,
    navigate,
    t,
  } = useApp();

  const [selectedCat, setSelectedCat] = useState<'All Audios' | AudioCategory>('All Audios');

  const filtered =
    selectedCat === 'All Audios'
      ? audios
      : audios.filter((a) => a.category === selectedCat);

  return (
    <PublicShell
      activeTab="audio"
      title={t.audioLibrary}
      subtitle="Bayanat, Tafseer & Q&A"
      showBack
      rightAction={
        <button
          type="button"
          onClick={() => navigate('ask-question')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-control bg-deep-emerald text-white text-xs font-semibold hover:bg-deep-emerald/90 transition-colors"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>{t.askQuestion}</span>
        </button>
      }
    >
      <div className="flex flex-col gap-5">
        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {AUDIO_CATEGORIES.map((cat) => {
            const active = selectedCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-2 rounded-control text-xs sm:text-sm font-semibold shrink-0 transition-colors ${
                  active
                    ? 'bg-deep-emerald text-white'
                    : 'bg-white-surface border border-border-subtle text-secondary-text hover:bg-soft-green'
                }`}
              >
                {cat === 'All Audios' ? t.allAudios : cat}
              </button>
            );
          })}
        </div>

        {/* Audio List */}
        {filtered.length === 0 ? (
          <div className="bg-white-surface border border-border-subtle rounded-card p-10 text-center text-sm text-muted-text">
            No audio recordings in this category yet.
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((item) => {
              const isCurrent = item.id === currentAudioId;
              const isTrackPlaying = isCurrent && isPlaying;
              const progressSec = isCurrent ? currentTimeSec : item.progressSeconds;
              const pct = Math.min(
                100,
                Math.round((progressSec / Math.max(1, item.durationSeconds)) * 100)
              );

              return (
                <article
                  key={item.id}
                  className={`bg-white-surface border rounded-card p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-card transition-colors ${
                    isCurrent ? 'border-deep-emerald' : 'border-border-subtle'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="text-xs font-semibold text-deep-emerald bg-soft-green px-2.5 py-0.5 rounded-md w-fit">
                        {item.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => playAudioTrack(item.id, true)}
                        className="text-start text-base font-bold text-primary-text hover:text-deep-emerald transition-colors mt-0.5"
                      >
                        {item.title}
                      </button>
                      <p className="text-xs sm:text-sm text-secondary-text">
                        {item.speaker} • <span className="tabular-nums">{item.duration}</span>
                      </p>
                      <p className="text-xs text-muted-text line-clamp-2 mt-0.5">
                        {item.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => playAudioTrack(item.id, false)}
                      aria-label={isTrackPlaying ? `Pause ${item.title}` : `Play ${item.title}`}
                      className={`w-11 h-11 rounded-control flex items-center justify-center shrink-0 transition-colors ${
                        isCurrent
                          ? 'bg-deep-emerald text-white'
                          : 'bg-soft-green border border-border-subtle text-deep-emerald hover:bg-deep-emerald hover:text-white'
                      }`}
                    >
                      {isTrackPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    </button>
                  </div>

                  <div className="flex items-center gap-3 pt-1">
                    <div className="flex-1 h-1.5 bg-soft-green rounded-full overflow-hidden">
                      <div
                        className="h-full bg-deep-emerald rounded-full transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => playAudioTrack(item.id, true)}
                      className="text-xs font-medium text-muted-text hover:text-deep-emerald tabular-nums"
                    >
                      {formatTime(progressSec)} / {item.duration}
                    </button>
                  </div>
                </article>
              );
            })}
          </section>
        )}

        {selectedCat === 'Q&A — Questions and Answers' && (
          <section className="bg-white-surface border border-border-subtle rounded-card p-5 shadow-card space-y-3">
            <h2 className="text-base font-bold text-primary-text">{t.publishedQaHeading}</h2>
            {publishedQA.filter((q) => q.status === 'published').length === 0 ? (
              <p className="text-sm text-muted-text">{t.noPublishedQa}</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {publishedQA
                  .filter((q) => q.status === 'published')
                  .map((qa) => (
                    <article
                      key={qa.id}
                      className="rounded-control bg-warm-ivory border border-border-subtle p-4 space-y-2"
                    >
                      <p className="text-xs font-bold text-deep-emerald">Q: {qa.question}</p>
                      {qa.answer && (
                        <p className="text-sm text-primary-text leading-relaxed">{qa.answer}</p>
                      )}
                      {qa.answerAudioUrl && (
                        <audio controls preload="none" src={qa.answerAudioUrl} className="w-full" />
                      )}
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            shareOnWhatsApp(
                              'Faizan-e-Raza Q&A',
                              `Q: ${qa.question}\nA: ${qa.answer || t.audioReplyLabel}`,
                              'qa',
                              qa.id
                            )
                          }
                          className="inline-flex items-center gap-1 text-xs font-semibold text-deep-emerald hover:underline"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                          <span>{t.shareWhatsappBtn}</span>
                        </button>
                      </div>
                    </article>
                  ))}
              </div>
            )}
          </section>
        )}
      </div>
    </PublicShell>
  );
};

export const AudioPlayerScreen: React.FC = () => {
  const {
    audios,
    currentAudioId,
    isPlaying,
    currentTimeSec,
    togglePlayPause,
    seekAudio,
    nextAudioTrack,
    prevAudioTrack,
    branding,
    t,
    shareContent,
    navigate,
  } = useApp();

  const track = audios.find((a) => a.id === currentAudioId) || audios[0];
  if (!track) return null;

  const handleShare = () => {
    shareContent(track.title, `Listen to ${track.title} by ${track.speaker} (${track.category})`);
  };

  return (
    <PublicShell
      activeTab="audio"
      title={t.nowPlaying}
      subtitle={track.category}
      showBack
      onBack={() => navigate('audio')}
      rightAction={
        <button
          type="button"
          onClick={handleShare}
          aria-label="Share Audio"
          className="w-9 h-9 rounded-control bg-soft-green border border-border-subtle text-deep-emerald flex items-center justify-center"
        >
          <Share2 className="w-4 h-4" />
        </button>
      }
    >
      <div className="max-w-lg mx-auto py-4 flex flex-col items-center gap-6">
        {/* Artwork Card */}
        <div className="w-64 h-64 rounded-banner bg-deep-emerald p-6 flex flex-col items-center justify-center text-center gap-3 shadow-featured relative overflow-hidden">
          <svg
            className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
            viewBox="0 0 240 240"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="120" cy="120" r="95" stroke="#C6A568" strokeWidth="1.2" />
            <circle cx="120" cy="120" r="70" stroke="#EFF5EF" strokeWidth="0.9" />
          </svg>
          <img
            src={branding.logoUrl}
            alt="Faizan-e-Raza Audio"
            className="relative z-10 w-20 h-20 rounded-card object-cover border border-antique-gold bg-white-surface"
          />
          {track.arabicTag && (
            <p className="relative z-10 font-arabic text-xl text-antique-gold-soft" dir="rtl" lang="ar">
              {track.arabicTag}
            </p>
          )}
          <span className="relative z-10 text-xs font-semibold text-soft-green flex items-center gap-1.5">
            <Headphones className="w-3.5 h-3.5" />
            <span>Faizan-e-Raza Audio</span>
          </span>
        </div>

        {/* Track Title & Speaker */}
        <div className="text-center flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-sage-text uppercase tracking-wider">
            {track.category}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-primary-text">{track.title}</h2>
          <p className="text-sm text-secondary-text">{track.speaker}</p>
        </div>

        {/* Seek / Progress Bar */}
        <div className="w-full flex flex-col gap-2 bg-white-surface border border-border-subtle rounded-card p-5 shadow-card">
          <input
            type="range"
            min={0}
            max={track.durationSeconds}
            value={Math.min(currentTimeSec, track.durationSeconds)}
            onChange={(e) => seekAudio(Number(e.target.value))}
            aria-label="Audio playback progress"
            className="w-full sage-range cursor-pointer"
          />
          <div className="flex items-center justify-between text-xs font-medium text-muted-text tabular-nums">
            <span>{formatTime(currentTimeSec)}</span>
            <span>{track.duration}</span>
          </div>

          {/* Playback Controls */}
          <div className="flex items-center justify-center gap-6 pt-3">
            <button
              type="button"
              onClick={prevAudioTrack}
              aria-label="Previous audio"
              className="w-12 h-12 rounded-control bg-warm-ivory border border-border-subtle text-primary-text flex items-center justify-center hover:bg-soft-green transition-colors"
            >
              <SkipBack className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
              className="w-16 h-16 rounded-banner bg-deep-emerald text-white flex items-center justify-center shadow-featured hover:bg-deep-emerald/90 transition-colors"
            >
              {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7" />}
            </button>
            <button
              type="button"
              onClick={nextAudioTrack}
              aria-label="Next audio"
              className="w-12 h-12 rounded-control bg-warm-ivory border border-border-subtle text-primary-text flex items-center justify-center hover:bg-soft-green transition-colors"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </div>

        <p className="text-sm text-secondary-text text-center leading-relaxed max-w-md">
          {track.description}
        </p>
      </div>
    </PublicShell>
  );
};

export const AskQuestionScreen: React.FC = () => {
  const { submitInquiry, publishedQA, shareOnWhatsApp, userProfile, t, navigate } = useApp();
  const [name, setName] = useState(userProfile.name);
  const [cityOrContact, setCityOrContact] = useState(userProfile.city);
  const [question, setQuestion] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const visibleAnswers = publishedQA.filter((q) => q.status === 'published');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitInquiry({
      type: 'Ask a Question',
      senderName: name.trim(),
      contact: cityOrContact.trim() || 'Not specified',
      message: question.trim(),
    });
    setSubmitted(true);
    setQuestion('');
  };

  return (
    <PublicShell
      activeTab="audio"
      title={t.askQuestion}
      subtitle={t.audioLibrary}
      showBack
      onBack={() => navigate('audio')}
    >
      <div className="max-w-xl mx-auto flex flex-col gap-5">
        <section className="bg-soft-green border border-border-subtle rounded-card p-5">
          <h2 className="text-base font-bold text-deep-emerald">Religious &amp; Educational Q&amp;A</h2>
          <p className="text-sm text-secondary-text mt-1 leading-relaxed">
            Submit your religious or study-related question. Selected questions are answered by our
            scholars in the Q&amp;A audio series.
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
            <span className="text-sm font-semibold text-primary-text">
              City or Contact Number (Optional)
            </span>
            <input
              type="text"
              value={cityOrContact}
              onChange={(e) => setCityOrContact(e.target.value)}
              placeholder="e.g., Lucknow or +91 98765 43210"
              className="w-full rounded-control border border-border-subtle bg-warm-ivory px-4 py-3 text-sm text-primary-text focus:border-deep-emerald focus:ring-1 focus:ring-deep-emerald focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-primary-text">{t.messageOrQuestion}</span>
            <textarea
              rows={5}
              required
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Write your religious or educational question clearly..."
              className="w-full rounded-control border border-border-subtle bg-warm-ivory px-4 py-3 text-sm text-primary-text focus:border-deep-emerald focus:ring-1 focus:ring-deep-emerald focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="w-full py-3 rounded-control bg-deep-emerald text-white text-sm font-semibold hover:bg-deep-emerald/90 transition-colors"
          >
            {t.submitQuestion}
          </button>
        </form>

        {submitted && (
          <div
            role="status"
            className="bg-soft-green border border-deep-emerald rounded-card p-4 flex items-start gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-deep-emerald shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-deep-emerald">Question Submitted</h3>
              <p className="text-sm text-primary-text mt-0.5">
                Your question has been forwarded to our scholarly panel for review.
              </p>
            </div>
          </div>
        )}

        {/* Published Scholarly Answers (Text & Audio) */}
        <section className="bg-white-surface border border-border-subtle rounded-card p-5 shadow-card space-y-4">
          <h3 className="text-base font-bold text-primary-text">{t.publishedQaHeading}</h3>
          {visibleAnswers.length === 0 ? (
            <p className="text-sm text-muted-text">{t.noPublishedQa}</p>
          ) : (
            <div className="space-y-3">
              {visibleAnswers.map((qa) => (
                <article
                  key={qa.id}
                  className="rounded-control bg-warm-ivory border border-border-subtle p-4 space-y-2"
                >
                  <p className="text-xs font-bold text-deep-emerald">Q: {qa.question}</p>
                  {qa.answer && (
                    <p className="text-sm text-primary-text leading-relaxed whitespace-pre-wrap">
                      <strong>A:</strong> {qa.answer}
                    </p>
                  )}
                  {qa.answerAudioUrl && (
                    <div className="pt-1 space-y-1">
                      <span className="text-[11px] font-semibold text-secondary-text block">
                        {t.audioReplyLabel}
                      </span>
                      <audio controls preload="none" src={qa.answerAudioUrl} className="w-full" />
                    </div>
                  )}
                  <div className="pt-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        shareOnWhatsApp(
                          'Faizan-e-Raza Q&A',
                          `Q: ${qa.question}\nA: ${qa.answer || t.audioReplyLabel}`,
                          'qa',
                          qa.id
                        )
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-deep-emerald hover:underline"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{t.shareWhatsappBtn}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </PublicShell>
  );
};

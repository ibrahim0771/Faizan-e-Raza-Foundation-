import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Medal, Search, Sparkles, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';

export type LeaderboardFilter = 'session' | 'weekly' | 'monthly' | 'overall';

interface AggregateParticipant {
  participantId: string;
  name: string;
  totalCorrect: number;
  totalAttempted: number;
  accuracy: number;
  totalPoints: number;
  lastActive: string;
  isCurrentUser: boolean;
  sessions: string[];
}

export const QuizLeaderboardSection: React.FC = () => {
  const {
    dbSubmissions,
    leaderboardEntries,
    refreshLeaderboard,
    allParticipants,
    participant,
    quiz,
    t,
    isRtl,
  } = useApp();
  const [filter, setFilter] = useState<LeaderboardFilter>('overall');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllRanks, setShowAllRanks] = useState(false);

  useEffect(() => {
    refreshLeaderboard(filter, filter === 'session' ? `session-${quiz.sessionNumber}` : undefined);
  }, [filter, quiz.sessionNumber]);

  // Compute aggregated leaderboard strictly keyed by participant_id UUID (NEVER merges identical names)
  const rankedParticipants = useMemo(() => {
    if (leaderboardEntries.length > 0) {
      return leaderboardEntries.map((entry) => ({
        participantId: entry.participant_id,
        name: entry.display_name,
        totalCorrect: Number(entry.total_correct),
        totalAttempted: Number(entry.total_attempted),
        accuracy: Number(entry.accuracy),
        totalPoints: Number(entry.total_points),
        lastActive: entry.last_active,
        isCurrentUser: Boolean(participant && entry.participant_id === participant.id),
        sessions: [],
      }));
    }

    const now = Date.now();
    const oneWeekMs = 7 * 24 * 60 * 60 * 1000;
    const oneMonthMs = 30 * 24 * 60 * 60 * 1000;

    // Exclude suspended/archived participants if status known
    const activeStatusMap = new Map<string, string>();
    allParticipants.forEach((p) => activeStatusMap.set(p.id, p.status));

    const filteredSubs = dbSubmissions.filter((sub) => {
      const status = activeStatusMap.get(sub.participant_id);
      if (status && status !== 'active') return false;

      const subTime = new Date(sub.submitted_at).getTime();
      if (filter === 'session') {
        return (
          sub.session_id === `session-${quiz.sessionNumber}` ||
          sub.session_number === quiz.sessionNumber
        );
      }
      if (filter === 'weekly') {
        return now - subTime <= oneWeekMs;
      }
      if (filter === 'monthly') {
        return now - subTime <= oneMonthMs;
      }
      return true;
    });

    // Strict grouping by UUID participant_id (NOT display_name)
    const map = new Map<string, AggregateParticipant>();

    filteredSubs.forEach((sub) => {
      const pid = sub.participant_id;
      const existing = map.get(pid);
      const isCur = Boolean(participant && pid === participant.id);
      const latestDisplayName =
        allParticipants.find((ap) => ap.id === pid)?.display_name || sub.participant_name;

      if (!existing) {
        map.set(pid, {
          participantId: pid,
          name: latestDisplayName,
          totalCorrect: sub.correct_answers,
          totalAttempted: sub.total_questions || 1,
          accuracy: sub.accuracy,
          totalPoints: sub.points,
          lastActive: sub.submitted_at,
          isCurrentUser: isCur,
          sessions: [sub.session_id],
        });
      } else {
        existing.totalCorrect += sub.correct_answers;
        existing.totalAttempted += sub.total_questions || 1;
        existing.totalPoints += sub.points;
        existing.accuracy =
          existing.totalAttempted > 0
            ? Math.round((existing.totalCorrect / existing.totalAttempted) * 1000) / 10
            : 0;
        if (new Date(sub.submitted_at) > new Date(existing.lastActive)) {
          existing.lastActive = sub.submitted_at;
        }
        if (!existing.sessions.includes(sub.session_id)) {
          existing.sessions.push(sub.session_id);
        }
        if (isCur) existing.isCurrentUser = true;
      }
    });

    // Deterministic tie-breaking: Total Points -> Accuracy % -> Total Correct -> Earliest Timestamp -> UUID
    return Array.from(map.values()).sort((a, b) => {
      if (b.totalPoints !== a.totalPoints) return b.totalPoints - a.totalPoints;
      if (b.accuracy !== a.accuracy) return b.accuracy - a.accuracy;
      if (b.totalCorrect !== a.totalCorrect) return b.totalCorrect - a.totalCorrect;
      const timeDiff = new Date(a.lastActive).getTime() - new Date(b.lastActive).getTime();
      if (timeDiff !== 0) return timeDiff;
      return a.participantId.localeCompare(b.participantId);
    });
  }, [
    leaderboardEntries,
    dbSubmissions,
    allParticipants,
    filter,
    quiz.sessionNumber,
    participant,
  ]);

  // Detect duplicate display names so we can show a subtle short-ID disambiguator when needed
  const nameCounts = useMemo(() => {
    const counts = new Map<string, number>();
    rankedParticipants.forEach((p) => {
      const k = p.name.trim().toLowerCase();
      counts.set(k, (counts.get(k) || 0) + 1);
    });
    return counts;
  }, [rankedParticipants]);

  const currentUserIndex = participant
    ? rankedParticipants.findIndex((p) => p.participantId === participant.id)
    : -1;
  const currentUserRanking = currentUserIndex >= 0 ? currentUserIndex + 1 : null;
  const currentUserData = currentUserIndex >= 0 ? rankedParticipants[currentUserIndex] : null;

  const displayedList = useMemo(() => {
    if (!searchQuery.trim()) return rankedParticipants;
    const q = searchQuery.toLowerCase().trim();
    return rankedParticipants.filter(
      (p) => p.name.toLowerCase().includes(q) || p.participantId.toLowerCase().includes(q)
    );
  }, [rankedParticipants, searchQuery]);

  const topThree = displayedList.slice(0, 3);
  const remainingRanks = displayedList.slice(3);

  const renderName = (p: AggregateParticipant) => {
    const isDup = (nameCounts.get(p.name.trim().toLowerCase()) || 0) > 1;
    return (
      <>
        <span>{p.name}</span>
        {isDup && (
          <span className="text-[10px] font-mono text-muted-text px-1.5 py-0.5 rounded bg-warm-ivory border border-border-subtle" dir="ltr">
            #{p.participantId.slice(0, 4)}
          </span>
        )}
      </>
    );
  };

  return (
    <section className="bg-white-surface border border-border-subtle rounded-card p-4 sm:p-6 shadow-card flex flex-col gap-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-control bg-antique-gold-soft text-primary-text border border-antique-gold/40 flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5 text-[#90733B]" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-primary-text font-urdu-heading flex items-center gap-2">
              <span>{t.quizLeaderboard}</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-soft-green text-deep-emerald font-sans font-medium">
                Live
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-secondary-text mt-0.5">
              {t.leaderboardSubtitle}
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 bg-warm-ivory rounded-control border border-border-subtle overflow-x-auto max-w-full">
          {([
            { id: 'session', label: t.currentSessionTab },
            { id: 'weekly', label: t.weeklyTab },
            { id: 'monthly', label: t.monthlyTab },
            { id: 'overall', label: t.overallTab },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                filter === tab.id
                  ? 'bg-deep-emerald text-white shadow-sm'
                  : 'text-secondary-text hover:text-primary-text'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Current Participant Highlight Card (Matched strictly by UUID) */}
      {currentUserRanking && currentUserData ? (
        <div className="bg-gradient-to-r from-soft-green via-[#E8F2E9] to-warm-ivory border border-deep-emerald/30 rounded-control p-3.5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-deep-emerald text-white flex items-center justify-center font-bold text-sm shadow-sm shrink-0">
              #{currentUserRanking}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-deep-emerald">
                  {t.yourRanking}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-white text-deep-emerald font-semibold border border-deep-emerald/20">
                  {currentUserData.name}
                </span>
              </div>
              <p className="text-xs text-secondary-text mt-0.5">
                {currentUserData.totalCorrect} {t.correctAnswers} • {currentUserData.accuracy}%{' '}
                {t.accuracy}
              </p>
            </div>
          </div>
          <div className="text-end">
            <span className="text-xs text-secondary-text block">{t.points}</span>
            <span className="text-lg font-bold text-deep-emerald tabular-nums">
              {currentUserData.totalPoints} pts
            </span>
          </div>
        </div>
      ) : (
        <div className="bg-warm-ivory border border-border-subtle rounded-control px-4 py-3 flex items-center justify-between gap-3 text-xs text-secondary-text">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-antique-gold shrink-0" />
            <span>{t.notRankedYet}</span>
          </div>
          {participant && (
            <span className="font-semibold text-deep-emerald">{participant.display_name}</span>
          )}
        </div>
      )}

      {/* Search Bar */}
      <div className="relative">
        <Search
          className={`w-4 h-4 text-muted-text absolute top-1/2 -translate-y-1/2 ${
            isRtl ? 'right-3.5' : 'left-3.5'
          }`}
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t.searchParticipant}
          className={`w-full rounded-control border border-border-subtle bg-warm-ivory py-2.5 text-xs sm:text-sm text-primary-text placeholder:text-muted-text focus:outline-none focus:border-deep-emerald ${
            isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'
          }`}
        />
      </div>

      {/* Top 3 Podium Cards */}
      {topThree.length > 0 && !searchQuery && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          {topThree[1] && (
            <div className="order-2 sm:order-1 bg-gradient-to-b from-[#F3F4F6] to-white border border-[#D1D5DB] rounded-card p-4 flex flex-col items-center text-center gap-2 shadow-sm relative">
              <span className="w-7 h-7 rounded-full bg-[#E5E7EB] text-[#4B5563] font-bold text-xs flex items-center justify-center border border-[#9CA3AF] shadow-sm">
                2
              </span>
              <div className="min-w-0 w-full">
                <p
                  className="font-bold text-sm text-primary-text truncate flex items-center justify-center gap-1"
                  title={topThree[1].name}
                >
                  {renderName(topThree[1])}
                </p>
                <p className="text-xs text-secondary-text mt-0.5">
                  {topThree[1].accuracy}% {t.accuracy}
                </p>
              </div>
              <div className="mt-1 pt-2 border-t border-border-subtle w-full flex items-center justify-between text-xs text-secondary-text">
                <span>
                  {topThree[1].totalCorrect} {t.correctAnswers}
                </span>
                <span className="font-bold text-primary-text">{topThree[1].totalPoints} pts</span>
              </div>
            </div>
          )}

          {topThree[0] && (
            <div className="order-1 sm:order-2 bg-gradient-to-b from-antique-gold-soft/70 to-white border border-antique-gold rounded-card p-4 flex flex-col items-center text-center gap-2 shadow-featured relative -translate-y-1 sm:-translate-y-2">
              <span className="absolute -top-3 px-2 py-0.5 rounded-full bg-antique-gold text-white text-[10px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1">
                <Medal className="w-3 h-3" /> #1
              </span>
              <span className="w-9 h-9 rounded-full bg-antique-gold text-white font-bold text-sm flex items-center justify-center border-2 border-white shadow-md">
                1
              </span>
              <div className="min-w-0 w-full mt-1">
                <p
                  className="font-bold text-base text-primary-text truncate flex items-center justify-center gap-1"
                  title={topThree[0].name}
                >
                  {renderName(topThree[0])}
                </p>
                <p className="text-xs text-sage-text font-semibold mt-0.5">
                  {topThree[0].accuracy}% {t.accuracy}
                </p>
              </div>
              <div className="mt-1 pt-2 border-t border-antique-gold/30 w-full flex items-center justify-between text-xs text-secondary-text">
                <span className="text-deep-emerald font-semibold">
                  {topThree[0].totalCorrect} {t.correctAnswers}
                </span>
                <span className="font-bold text-deep-emerald text-sm">
                  {topThree[0].totalPoints} pts
                </span>
              </div>
            </div>
          )}

          {topThree[2] && (
            <div className="order-3 bg-gradient-to-b from-[#FDF4EE] to-white border border-[#E7C5AF] rounded-card p-4 flex flex-col items-center text-center gap-2 shadow-sm relative">
              <span className="w-7 h-7 rounded-full bg-[#E7C5AF] text-[#854D0E] font-bold text-xs flex items-center justify-center border border-[#CA8A04] shadow-sm">
                3
              </span>
              <div className="min-w-0 w-full">
                <p
                  className="font-bold text-sm text-primary-text truncate flex items-center justify-center gap-1"
                  title={topThree[2].name}
                >
                  {renderName(topThree[2])}
                </p>
                <p className="text-xs text-secondary-text mt-0.5">
                  {topThree[2].accuracy}% {t.accuracy}
                </p>
              </div>
              <div className="mt-1 pt-2 border-t border-border-subtle w-full flex items-center justify-between text-xs text-secondary-text">
                <span>
                  {topThree[2].totalCorrect} {t.correctAnswers}
                </span>
                <span className="font-bold text-primary-text">{topThree[2].totalPoints} pts</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Ranked List */}
      <div className="flex flex-col border border-border-subtle rounded-control overflow-hidden divide-y divide-border-subtle">
        <div className="bg-warm-ivory px-4 py-2.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-muted-text">
          <div className="flex items-center gap-3">
            <span className="w-8 text-center">{t.rank}</span>
            <span>{t.participantName}</span>
          </div>
          <div className="flex items-center gap-5 sm:gap-8">
            <span className="hidden sm:inline">{t.correctAnswers}</span>
            <span>{t.accuracy}</span>
            <span className="w-14 text-end">{t.points}</span>
          </div>
        </div>

        {displayedList.length === 0 ? (
          <div className="p-8 text-center text-secondary-text text-xs">
            No participants found matching the selected filter.
          </div>
        ) : (
          (searchQuery
            ? displayedList
            : showAllRanks
            ? remainingRanks
            : remainingRanks.slice(0, 5)
          ).map((p, idx) => {
            const actualRank = searchQuery
              ? rankedParticipants.findIndex((rp) => rp.participantId === p.participantId) + 1
              : idx + 4;
            const isHighlight = p.isCurrentUser;

            return (
              <div
                key={p.participantId}
                className={`px-4 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm transition-colors ${
                  isHighlight
                    ? 'bg-soft-green font-semibold text-deep-emerald'
                    : 'hover:bg-warm-ivory/60'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-8 text-center font-bold text-secondary-text tabular-nums">
                    #{actualRank}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-primary-text truncate flex items-center gap-1.5">
                      {renderName(p)}
                      {isHighlight && (
                        <span className="px-1.5 py-0.5 rounded-full bg-deep-emerald text-white text-[10px] font-medium">
                          You
                        </span>
                      )}
                    </p>
                    <span className="text-[11px] text-muted-text block sm:hidden">
                      {p.totalCorrect}/{p.totalAttempted} {t.correctAnswers}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-5 sm:gap-8 shrink-0">
                  <span className="hidden sm:inline tabular-nums text-secondary-text">
                    {p.totalCorrect} / {p.totalAttempted}
                  </span>
                  <span className="tabular-nums font-medium text-sage-text">{p.accuracy}%</span>
                  <span className="w-14 text-end font-bold text-primary-text tabular-nums">
                    {p.totalPoints} pts
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {!searchQuery && remainingRanks.length > 5 && (
        <button
          type="button"
          onClick={() => setShowAllRanks(!showAllRanks)}
          className="self-center px-4 py-2 rounded-control border border-border-subtle bg-warm-ivory hover:bg-soft-green text-deep-emerald text-xs font-semibold flex items-center gap-1.5 transition-colors"
        >
          <span>
            {showAllRanks ? 'Show Less' : `View All Participants (${remainingRanks.length})`}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform ${showAllRanks ? 'rotate-180' : ''}`}
          />
        </button>
      )}
    </section>
  );
};

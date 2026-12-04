import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  ArticleItem,
  ArchivedQuiz,
  AudioItem,
  AwardItem,
  BookItem,
  BrandingData,
  FoundationIntroData,
  InquiryItem,
  InquiryType,
  LanguageCode,
  LeaderboardEntry,
  LeadershipMember,
  ParticipantAwardRecord,
  ParticipantAwardType,
  ParticipantIdentity,
  ParticipantStatus,
  PoetryItem,
  QuizOptionKey,
  QuizParticipant,
  QuizSession,
  ScreenId,
  UserProfileData,
  UserQuizSubmission,
  WelfareCampaign,
  WelfareState,
} from '../types/app';
import {
  INITIAL_ARTICLES,
  INITIAL_ARCHIVED_QUIZZES,
  INITIAL_AUDIOS,
  INITIAL_AWARDS,
  INITIAL_BOOKS,
  INITIAL_BRANDING,
  INITIAL_INQUIRIES,
  INITIAL_INTRO,
  INITIAL_LEADERSHIP,
  INITIAL_PARTICIPANTS,
  INITIAL_POETRY,
  INITIAL_QUIZ,
  INITIAL_USER_PROFILE,
  INITIAL_WELFARE,
} from '../data/initialData';
import { TRANSLATIONS, TranslationDict } from '../i18n/translations';
import {
  ADMIN_TRANSLATIONS,
  AdminLanguageCode,
  AdminTranslationDict,
} from '../i18n/adminTranslations';
import {
  AUTHORIZED_ADMIN_EMAIL,
  AdminAuditLog,
  QuizSubmissionRecord,
  generateUUID,
  getLocalAuditLogs,
  getLocalAwards,
  getLocalParticipants,
  getLocalSubmissions,
  isSupabaseConfigured,
  recalculateLocalParticipantStats,
  recordAuditLog,
  recoverIdentityByCode,
  registerSilentAnonymousParticipant,
  restoreParticipantIdentity,
  saveIdentityToIndexedDB,
  saveLocalAwards,
  saveLocalParticipants,
  saveLocalSubmissions,
  supabase,
  supabaseAdmin,
  updateLocalParticipantStatus,
  updateMyDisplayNameOnly,
} from '../lib/supabase';

export const ADMIN_PORTAL_PATH = '/secure-admin-portal';

interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'error' | 'info';
}

interface AppContextValue {
  screen: ScreenId;
  navigate: (next: ScreenId) => void;
  goBack: () => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationDict;
  isRtl: boolean;

  // Content state
  branding: BrandingData;
  updateBranding: (patch: Partial<BrandingData>) => void;
  restoreOriginalLogo: () => void;

  quiz: QuizSession;
  updateQuiz: (next: QuizSession) => void;
  archiveCurrentQuiz: () => void;
  archivedQuizzes: ArchivedQuiz[];
  restoreArchivedQuiz: (archiveId: string) => void;
  deleteArchivedQuiz: (archiveId: string) => void;

  participants: QuizParticipant[];
  addPointToParticipant: (id: string) => void;
  deleteParticipant: (id: string) => void;
  toggleWinner: (id: string) => void;

  userSubmission: UserQuizSubmission | null;
  submitQuizAnswer: (option: QuizOptionKey) => Promise<void>;

  awards: AwardItem[];
  addAward: (award: Omit<AwardItem, 'id'>) => void;
  updateAward: (award: AwardItem) => void;
  deleteAward: (id: string) => void;

  welfare: WelfareState;
  updateWelfareStatus: (status: 'active' | 'paused', pausedSummary?: string, expectedResumption?: string, activeSummary?: string) => void;
  addWelfareCampaign: (c: Omit<WelfareCampaign, 'id'>) => void;
  updateWelfareCampaign: (c: WelfareCampaign) => void;
  deleteWelfareCampaign: (id: string) => void;

  audios: AudioItem[];
  addAudio: (item: Omit<AudioItem, 'id'>) => void;
  updateAudio: (item: AudioItem) => void;
  deleteAudio: (id: string) => void;

  articles: ArticleItem[];
  selectedArticleId: string;
  setSelectedArticleId: (id: string) => void;
  addArticle: (item: Omit<ArticleItem, 'id'>) => void;
  updateArticle: (item: ArticleItem) => void;
  deleteArticle: (id: string) => void;

  poetry: PoetryItem[];
  selectedPoetryId: string;
  setSelectedPoetryId: (id: string) => void;
  addPoetry: (item: Omit<PoetryItem, 'id'>) => void;
  updatePoetry: (item: PoetryItem) => void;
  deletePoetry: (id: string) => void;

  books: BookItem[];
  selectedBookId: string;
  setSelectedBookId: (id: string) => void;
  addBook: (item: Omit<BookItem, 'id'>) => void;
  updateBook: (item: BookItem) => void;
  deleteBook: (id: string) => void;

  intro: FoundationIntroData;
  updateIntro: (next: FoundationIntroData) => void;
  leadership: LeadershipMember[];
  updateLeadershipMember: (member: LeadershipMember) => void;

  inquiries: InquiryItem[];
  submitInquiry: (payload: {
    type: InquiryType;
    senderName: string;
    contact: string;
    categoryDetail?: string;
    message: string;
    notifyFuture?: boolean;
  }) => void;
  deleteInquiry: (id: string) => void;

  userProfile: UserProfileData;
  updateUserProfile: (patch: Partial<UserProfileData>) => void;

  // Permanent Anonymous Participant Identity (UUID-based)
  identityReady: boolean;
  participant: ParticipantIdentity | null;
  mySubmissions: QuizSubmissionRecord[];
  myAwards: ParticipantAwardRecord[];
  completeWelcomeRegistration: (displayName: string, city?: string) => Promise<void>;
  recoverParticipant: (recoveryCode: string) => Promise<void>;
  updateParticipantDisplayName: (displayName: string, city?: string) => Promise<void>;

  // Audio playback state
  currentAudioId: string;
  isPlaying: boolean;
  currentTimeSec: number;
  playAudioTrack: (id: string, openPlayer?: boolean) => void;
  togglePlayPause: () => void;
  seekAudio: (sec: number) => void;
  nextAudioTrack: () => void;
  prevAudioTrack: () => void;

  // Toasts & sharing
  toast: ToastMessage | null;
  showToast: (text: string, tone?: 'success' | 'error' | 'info') => void;
  shareContent: (title: string, text: string) => void;

  // Admin Authentication & Session (Separated from public app)
  isAdminRoute: boolean;
  isAdminAuthenticated: boolean;
  adminEmail: string | null;
  adminLanguage: AdminLanguageCode;
  setAdminLanguage: (lang: AdminLanguageCode) => void;
  adminT: AdminTranslationDict;
  adminIsRtl: boolean;
  loginAsAdmin: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  logoutAdmin: () => Promise<void>;

  // Real-time Database Quiz Leaderboard & Admin Management
  dbSubmissions: QuizSubmissionRecord[];
  leaderboardEntries: LeaderboardEntry[];
  refreshLeaderboard: (timeframe?: 'session' | 'weekly' | 'monthly' | 'overall', sessionId?: string) => Promise<void>;
  allParticipants: ParticipantIdentity[];
  allAwards: ParticipantAwardRecord[];
  auditLogs: AdminAuditLog[];
  refreshAdminData: () => Promise<void>;
  moderateSubmission: (id: string, updates: Partial<QuizSubmissionRecord>, reason: string) => Promise<void>;
  deleteSubmissionRecord: (id: string, reason: string) => Promise<void>;
  updateParticipantStatus: (participantId: string, status: ParticipantStatus, reason: string) => Promise<void>;
  grantParticipantAward: (
    participantId: string,
    payload: { title: string; description: string; award_type: ParticipantAwardType; session_details?: string }
  ) => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEY = 'faizan_e_raza_app_state_v1';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY}:${key}`);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveStored<T>(key: string, value: T) {
  try {
    localStorage.setItem(`${STORAGE_KEY}:${key}`, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function detectAdminRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const pathMatch = window.location.pathname.replace(/\/+$/, '').startsWith(ADMIN_PORTAL_PATH);
  const hashMatch = window.location.hash.startsWith(`#${ADMIN_PORTAL_PATH}`);
  const queryMatch =
    new URLSearchParams(window.location.search).get('portal') === 'secure-admin-portal';
  return pathMatch || hashMatch || queryMatch;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => detectAdminRoute());
  const [screen, setScreen] = useState<ScreenId>(() =>
    detectAdminRoute() ? 'admin-login' : 'splash'
  );
  const [history, setHistory] = useState<ScreenId[]>(['home']);
  // Default language is Urdu ('ur')
  const [language, setLanguageState] = useState<LanguageCode>(() => loadStored('language', 'ur'));

  const [branding, setBranding] = useState<BrandingData>(() => loadStored('branding', INITIAL_BRANDING));
  const [quiz, setQuiz] = useState<QuizSession>(() => loadStored('quiz', INITIAL_QUIZ));
  const [participants, setParticipants] = useState<QuizParticipant[]>(() =>
    loadStored('participants', INITIAL_PARTICIPANTS)
  );
  const [archivedQuizzes, setArchivedQuizzes] = useState<ArchivedQuiz[]>(() =>
    loadStored('archivedQuizzes', INITIAL_ARCHIVED_QUIZZES)
  );
  const [submissionsMap, setSubmissionsMap] = useState<Record<number, UserQuizSubmission>>(() =>
    loadStored('submissionsMap', {})
  );

  const [awards, setAwards] = useState<AwardItem[]>(() => loadStored('awards', INITIAL_AWARDS));
  const [welfare, setWelfare] = useState<WelfareState>(() => loadStored('welfare', INITIAL_WELFARE));
  const [audios, setAudios] = useState<AudioItem[]>(() => loadStored('audios', INITIAL_AUDIOS));
  const [articles, setArticles] = useState<ArticleItem[]>(() => loadStored('articles', INITIAL_ARTICLES));
  const [poetry, setPoetry] = useState<PoetryItem[]>(() => loadStored('poetry', INITIAL_POETRY));
  const [books, setBooks] = useState<BookItem[]>(() => loadStored('books', INITIAL_BOOKS));
  const [intro, setIntro] = useState<FoundationIntroData>(() => loadStored('intro', INITIAL_INTRO));
  const [leadership, setLeadership] = useState<LeadershipMember[]>(() =>
    loadStored('leadership', INITIAL_LEADERSHIP)
  );
  const [inquiries, setInquiries] = useState<InquiryItem[]>(() => loadStored('inquiries', INITIAL_INQUIRIES));
  const [userProfile, setUserProfile] = useState<UserProfileData>(() =>
    loadStored('userProfile', INITIAL_USER_PROFILE)
  );

  // Permanent Participant Identity (UUID-based via Supabase Anonymous Auth)
  const [identityReady, setIdentityReady] = useState<boolean>(false);
  const [participant, setParticipant] = useState<ParticipantIdentity | null>(null);
  const [allParticipants, setAllParticipants] = useState<ParticipantIdentity[]>(() =>
    getLocalParticipants()
  );
  const [allAwards, setAllAwards] = useState<ParticipantAwardRecord[]>(() => getLocalAwards());
  const [auditLogs, setAuditLogs] = useState<AdminAuditLog[]>(() => getLocalAuditLogs());

  // Admin Auth & Database Leaderboard States (strictly isolated)
  const [adminLanguage, setAdminLanguageState] = useState<AdminLanguageCode>(() => {
    try {
      const saved = localStorage.getItem('faizan_admin_language_v1');
      return saved === 'ur' ? 'ur' : 'en';
    } catch {
      return 'en';
    }
  });
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('faizan_admin_auth') === 'true';
  });
  const [adminEmail, setAdminEmail] = useState<string | null>(() => {
    return localStorage.getItem('faizan_admin_email') || null;
  });
  const [dbSubmissions, setDbSubmissions] = useState<QuizSubmissionRecord[]>(() => {
    return getLocalSubmissions();
  });
  const [leaderboardEntries, setLeaderboardEntries] = useState<LeaderboardEntry[]>([]);

  // Restore permanent participant identity + verify admin session on startup
  useEffect(() => {
    let mounted = true;
    const init = async () => {
      // 1. Restore participant identity silently from Supabase session / IndexedDB
      const restored = await restoreParticipantIdentity();
      if (mounted) {
        if (restored) {
          setParticipant(restored);
          setUserProfile((prev) => ({
            ...prev,
            name: restored.display_name,
            city: restored.city || prev.city,
          }));
          // Sync any submissions for this participant UUID
          if (isSupabaseConfigured) {
            const { data: subs } = await supabase
              .from('quiz_submissions')
              .select('*')
              .eq('participant_id', restored.id)
              .order('submitted_at', { ascending: false });
            if (subs && subs.length > 0) {
              const map: Record<number, UserQuizSubmission> = {};
              (subs as QuizSubmissionRecord[]).forEach((s) => {
                if (s.session_number) {
                  map[s.session_number] = {
                    participantId: s.participant_id,
                    sessionNumber: s.session_number,
                    participantName: s.participant_name,
                    selectedOption: (s.selected_option as QuizOptionKey) || 'B',
                    isCorrect: Boolean(s.is_correct),
                    pointsAwarded: s.points,
                    submittedAt: new Date(s.submitted_at).toLocaleTimeString([], {
                      hour: 'numeric',
                      minute: '2-digit',
                    }),
                  };
                }
              });
              setSubmissionsMap((prev) => ({ ...map, ...prev }));
            }
          }
        }
        setIdentityReady(true);
      }

      // 2. Verify admin session ONLY if on /secure-admin-portal
      if (detectAdminRoute()) {
        if (isSupabaseConfigured) {
          const { data: sess } = await supabaseAdmin.auth.getSession();
          if (sess?.session && !sess.session.user.is_anonymous) {
            const { data: ok } = await supabaseAdmin.rpc('is_authorized_admin');
            if (ok && mounted) {
              setIsAdminAuthenticated(true);
              setAdminEmail(sess.session.user.email || AUTHORIZED_ADMIN_EMAIL);
              setScreen('admin-dashboard');
              return;
            }
          }
          if (mounted) {
            setIsAdminAuthenticated(false);
            setAdminEmail(null);
            setScreen('admin-login');
          }
        } else if (mounted) {
          const localAuth = localStorage.getItem('faizan_admin_auth') === 'true';
          setIsAdminAuthenticated(localAuth);
          setScreen(localAuth ? 'admin-dashboard' : 'admin-login');
        }
      }
    };

    init();

    const handleRouteChange = () => {
      const adminPath = detectAdminRoute();
      setIsAdminRoute(adminPath);
      if (adminPath) {
        const localAuth = localStorage.getItem('faizan_admin_auth') === 'true';
        setScreen(localAuth ? 'admin-dashboard' : 'admin-login');
      } else {
        setScreen((prev) => (prev.startsWith('admin-') ? 'home' : prev));
      }
    };

    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);
    return () => {
      mounted = false;
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
    };
  }, []);

  const completeWelcomeRegistration = async (displayName: string, city = 'India') => {
    const created = await registerSilentAnonymousParticipant(displayName, city);
    setParticipant(created);
    setUserProfile((prev) => ({ ...prev, name: created.display_name, city: created.city }));
    setAllParticipants(getLocalParticipants());
    setAllAwards(getLocalAwards());
    navigate('home');
  };

  const recoverParticipant = async (recoveryCode: string) => {
    const recovered = await recoverIdentityByCode(recoveryCode);
    setParticipant(recovered);
    setUserProfile((prev) => ({ ...prev, name: recovered.display_name, city: recovered.city }));
    setAllParticipants(getLocalParticipants());
    showToast(`${t.assalamuAlaikum}, ${recovered.display_name}!`);
    navigate('home');
  };

  const updateParticipantDisplayName = async (displayName: string, city?: string) => {
    if (!participant) return;
    const updated = await updateMyDisplayNameOnly(participant.id, displayName, city);
    if (updated) {
      setParticipant(updated);
      setUserProfile((prev) => ({
        ...prev,
        name: updated.display_name,
        city: updated.city || prev.city,
      }));
      setAllParticipants(getLocalParticipants());
      showToast('Profile details updated.');
    }
  };

  const [selectedArticleId, setSelectedArticleId] = useState<string>(articles[0]?.id || 'art-1');
  const [selectedPoetryId, setSelectedPoetryId] = useState<string>(poetry[0]?.id || 'poe-1');
  const [selectedBookId, setSelectedBookId] = useState<string>(books[0]?.id || 'bk-1');

  // Audio playback
  const [currentAudioId, setCurrentAudioId] = useState<string>(audios[0]?.id || 'aud-1');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(audios[0]?.progressSeconds || 680);
  const audioElRef = useRef<HTMLAudioElement | null>(null);

  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const isRtl = language === 'ur' || language === 'ar';
  const t = TRANSLATIONS[language];
  const adminIsRtl = adminLanguage === 'ur';
  const adminT = ADMIN_TRANSLATIONS[adminLanguage];

  const setAdminLanguage = (lang: AdminLanguageCode) => {
    setAdminLanguageState(lang);
    try {
      localStorage.setItem('faizan_admin_language_v1', lang);
    } catch {
      // ignore storage errors
    }
  };

  // Sync HTML dir & lang attributes depending on active portal (public vs admin) without cross-contamination
  useEffect(() => {
    const inAdmin = screen.startsWith('admin-') || isAdminRoute;
    if (inAdmin) {
      document.documentElement.dir = adminIsRtl ? 'rtl' : 'ltr';
      document.documentElement.lang = adminLanguage;
    } else {
      document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
      document.documentElement.lang = language;
    }
  }, [screen, isAdminRoute, language, isRtl, adminLanguage, adminIsRtl]);

  // Persist ONLY public language separately
  useEffect(() => {
    saveStored('language', language);
  }, [language]);

  // Persist domain states
  useEffect(() => saveStored('branding', branding), [branding]);
  useEffect(() => saveStored('quiz', quiz), [quiz]);
  useEffect(() => saveStored('participants', participants), [participants]);
  useEffect(() => saveStored('archivedQuizzes', archivedQuizzes), [archivedQuizzes]);
  useEffect(() => saveStored('submissionsMap', submissionsMap), [submissionsMap]);
  useEffect(() => saveStored('awards', awards), [awards]);
  useEffect(() => saveStored('welfare', welfare), [welfare]);
  useEffect(() => saveStored('audios', audios), [audios]);
  useEffect(() => saveStored('articles', articles), [articles]);
  useEffect(() => saveStored('poetry', poetry), [poetry]);
  useEffect(() => saveStored('books', books), [books]);
  useEffect(() => saveStored('intro', intro), [intro]);
  useEffect(() => saveStored('leadership', leadership), [leadership]);
  useEffect(() => saveStored('inquiries', inquiries), [inquiries]);
  useEffect(() => saveStored('userProfile', userProfile), [userProfile]);

  const currentTrack = audios.find((a) => a.id === currentAudioId) || audios[0];

  // Handle real <audio> if URL exists, or simulated progress timer for sample tracks
  useEffect(() => {
    if (!currentTrack) return;
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current = null;
    }
    if (currentTrack.audioUrl) {
      const audio = new Audio(currentTrack.audioUrl);
      audioElRef.current = audio;
      audio.currentTime = currentTimeSec;
      audio.ontimeupdate = () => setCurrentTimeSec(Math.floor(audio.currentTime));
      audio.onended = () => setIsPlaying(false);
      if (isPlaying) {
        audio.play().catch(() => {});
      }
    }
    return () => {
      if (audioElRef.current) {
        audioElRef.current.pause();
      }
    };
  }, [currentTrack?.id, currentTrack?.audioUrl]);

  useEffect(() => {
    if (audioElRef.current) {
      if (isPlaying) audioElRef.current.play().catch(() => {});
      else audioElRef.current.pause();
      return;
    }
    if (!isPlaying || !currentTrack) return;
    const interval = window.setInterval(() => {
      setCurrentTimeSec((prev) => {
        if (prev + 1 >= currentTrack.durationSeconds) {
          setIsPlaying(false);
          return currentTrack.durationSeconds;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying, currentTrack?.id, currentTrack?.durationSeconds]);

  const showToast = (text: string, tone: 'success' | 'error' | 'info' = 'success') => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), text, tone });
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  };

  const navigate = (next: ScreenId) => {
    // Strictly block unauthorized participant navigation into any admin-* route
    if (next.startsWith('admin-')) {
      if (!isAdminAuthenticated && next !== 'admin-login') {
        showToast(adminT.toastUnauthorized, 'error');
        if (detectAdminRoute()) {
          setScreen('admin-login');
        } else {
          setScreen('home');
        }
        return;
      }
      if (!detectAdminRoute()) {
        if (!isAdminAuthenticated) {
          setScreen('home');
          return;
        }
        window.history.pushState({}, '', ADMIN_PORTAL_PATH);
        setIsAdminRoute(true);
      }
    } else if (detectAdminRoute()) {
      window.history.pushState({}, '', '/');
      setIsAdminRoute(false);
    }

    setHistory((prev) => (prev[prev.length - 1] === next ? prev : [...prev.slice(-15), next]));
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    if (history.length > 1) {
      const nextHist = history.slice(0, -1);
      const target = nextHist[nextHist.length - 1];
      setHistory(nextHist);
      setScreen(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('home');
    }
  };

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
  };

  const updateBranding = (patch: Partial<BrandingData>) => {
    setBranding((prev) => ({ ...prev, ...patch }));
  };

  const restoreOriginalLogo = () => {
    setBranding((prev) => ({ ...prev, logoUrl: '/logo.png', isCustomLogo: false }));
    showToast(adminT.toastLogoRestored);
  };

  const userSubmission =
    submissionsMap[quiz.sessionNumber] ||
    (() => {
      if (!participant) return null;
      const found = dbSubmissions.find(
        (s) =>
          s.participant_id === participant.id &&
          (s.session_id === `session-${quiz.sessionNumber}` ||
            s.session_number === quiz.sessionNumber)
      );
      if (!found) return null;
      return {
        participantId: found.participant_id,
        sessionNumber: quiz.sessionNumber,
        participantName: found.participant_name,
        selectedOption: (found.selected_option as QuizOptionKey) || 'B',
        isCorrect: Boolean(found.is_correct),
        pointsAwarded: found.points,
        submittedAt: new Date(found.submitted_at).toLocaleTimeString([], {
          hour: 'numeric',
          minute: '2-digit',
        }),
      };
    })();

  const submitQuizAnswer = async (option: QuizOptionKey) => {
    if (!participant) {
      showToast('Please enter your name on the welcome screen first.', 'error');
      navigate('welcome');
      return;
    }

    const sessionId = `session-${quiz.sessionNumber}`;
    const alreadySubmitted =
      Boolean(submissionsMap[quiz.sessionNumber]) ||
      dbSubmissions.some(
        (s) => s.participant_id === participant.id && s.session_id === sessionId
      );

    if (alreadySubmitted) {
      showToast(t.answerLocked, 'info');
      navigate('quiz-submitted');
      return;
    }

    const nowTime = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    let finalCorrect = option === quiz.correctAnswer;
    let finalPoints = finalCorrect ? 15 : 5;
    let savedRecordId = `sub-${generateUUID()}`;

    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase.rpc('submit_quiz_answer_secure', {
          p_session_id: sessionId,
          p_session_number: quiz.sessionNumber,
          p_session_title: `${quiz.bookName} (${quiz.topic})`,
          p_selected_option: option,
          p_fallback_correct_option: quiz.correctAnswer,
        });
        if (error) {
          if (error.message.includes('duplicate') || error.code === '23505') {
            showToast(t.answerLocked, 'info');
            navigate('quiz-submitted');
            return;
          }
          throw error;
        }
        if (data) {
          const row = data as QuizSubmissionRecord;
          finalCorrect = Boolean(row.is_correct);
          finalPoints = row.points;
          savedRecordId = row.id;
        }
      } catch (err) {
        console.warn('Supabase RPC quiz submit error:', err);
      }
    }

    const submission: UserQuizSubmission = {
      participantId: participant.id,
      sessionNumber: quiz.sessionNumber,
      participantName: participant.display_name,
      selectedOption: option,
      isCorrect: finalCorrect,
      pointsAwarded: finalPoints,
      submittedAt: nowTime,
    };
    setSubmissionsMap((prev) => ({ ...prev, [quiz.sessionNumber]: submission }));

    const newParticipantEntry: QuizParticipant = {
      id: `p-${Date.now()}`,
      sessionNumber: quiz.sessionNumber,
      name: participant.display_name,
      selectedOption: option,
      isCorrect: finalCorrect,
      score: finalPoints,
      submittedAt: nowTime,
      isWinner: false,
    };
    setParticipants((prev) => [newParticipantEntry, ...prev]);

    const newDbRecord: QuizSubmissionRecord = {
      id: savedRecordId,
      participant_id: participant.id,
      session_id: sessionId,
      session_number: quiz.sessionNumber,
      session_title: `${quiz.bookName} (${quiz.topic})`,
      participant_name: participant.display_name,
      total_questions: 1,
      correct_answers: finalCorrect ? 1 : 0,
      incorrect_answers: finalCorrect ? 0 : 1,
      points: finalPoints,
      accuracy: finalCorrect ? 100 : 0,
      selected_option: option,
      is_correct: finalCorrect,
      submitted_at: new Date().toISOString(),
    };

    const currentSubs = getLocalSubmissions();
    // Enforce uniqueness by (participant_id, session_id)
    if (
      !currentSubs.some(
        (s) => s.participant_id === participant.id && s.session_id === sessionId
      )
    ) {
      const nextSubs = [newDbRecord, ...currentSubs];
      saveLocalSubmissions(nextSubs);
      setDbSubmissions(nextSubs);

      const updatedPart = recalculateLocalParticipantStats(participant.id);
      if (updatedPart) {
        setParticipant(updatedPart);
        await saveIdentityToIndexedDB(updatedPart);
        setAllParticipants(getLocalParticipants());

        // Auto-unlock first quiz or scholar milestones in local mirror
        const currentAwards = getLocalAwards();
        const nextAwards = [...currentAwards];
        if (
          updatedPart.total_quizzes === 1 &&
          !currentAwards.some(
            (a) => a.participant_id === participant.id && a.title === 'First Step of Knowledge'
          )
        ) {
          nextAwards.unshift({
            id: generateUUID(),
            participant_id: participant.id,
            title: 'First Step of Knowledge',
            description: 'Completed your first Daily Study Quiz.',
            award_type: 'achievement',
            session_details: `${quiz.bookName}`,
            awarded_by: 'Faizan-e-Raza Foundation',
            awarded_at: new Date().toISOString(),
          });
          saveLocalAwards(nextAwards);
          setAllAwards(nextAwards);
        }
      }
    }

    await refreshLeaderboard();
    navigate('quiz-submitted');
  };

  const refreshLeaderboard = async (
    timeframe: 'session' | 'weekly' | 'monthly' | 'overall' = 'overall',
    sessionId?: string
  ) => {
    if (isSupabaseConfigured) {
      try {
        const { data: lbData, error: lbErr } = await supabase.rpc('get_public_leaderboard', {
          p_timeframe: timeframe,
          p_session_id: sessionId || null,
        });
        if (!lbErr && lbData) {
          setLeaderboardEntries(lbData as LeaderboardEntry[]);
        }
      } catch (e) {
        console.warn('Could not fetch public leaderboard from Supabase:', e);
      }
    }
    setDbSubmissions(getLocalSubmissions());
  };

  const refreshAdminData = async () => {
    if (!isAdminAuthenticated) return;
    if (isSupabaseConfigured) {
      try {
        const [partsRes, subsRes, awdsRes, logsRes] = await Promise.all([
          supabaseAdmin.from('participants').select('*').order('total_points', { ascending: false }),
          supabaseAdmin.from('quiz_submissions').select('*').order('submitted_at', { ascending: false }),
          supabaseAdmin.from('participant_awards').select('*').order('awarded_at', { ascending: false }),
          supabaseAdmin.from('admin_audit_logs').select('*').order('created_at', { ascending: false }).limit(100),
        ]);
        if (partsRes.data) setAllParticipants(partsRes.data as ParticipantIdentity[]);
        if (subsRes.data) setDbSubmissions(subsRes.data as QuizSubmissionRecord[]);
        if (awdsRes.data) setAllAwards(awdsRes.data as ParticipantAwardRecord[]);
        if (logsRes.data) setAuditLogs(logsRes.data as AdminAuditLog[]);
        return;
      } catch (err) {
        console.warn('Admin data fetch error:', err);
      }
    }
    setAllParticipants(getLocalParticipants());
    setDbSubmissions(getLocalSubmissions());
    setAllAwards(getLocalAwards());
    setAuditLogs(getLocalAuditLogs());
  };

  const moderateSubmission = async (
    id: string,
    updates: Partial<QuizSubmissionRecord>,
    reason: string
  ) => {
    if (!isAdminAuthenticated) {
      showToast(adminT.toastUnauthorized, 'error');
      return;
    }

    const record = dbSubmissions.find((s) => s.id === id);
    if (!record) return;

    if (isSupabaseConfigured) {
      try {
        await supabaseAdmin.rpc('admin_moderate_submission', {
          p_submission_id: id,
          p_correct_answers: updates.correct_answers ?? record.correct_answers,
          p_total_questions: updates.total_questions ?? record.total_questions,
          p_points: updates.points ?? record.points,
          p_reason: reason,
        });
      } catch (e) {
        console.warn('Supabase moderate error:', e);
      }
    }

    const updatedRecord: QuizSubmissionRecord = { ...record, ...updates };
    const nextSubs = getLocalSubmissions().map((s) => (s.id === id ? updatedRecord : s));
    saveLocalSubmissions(nextSubs);
    setDbSubmissions(nextSubs);

    const updatedPart = recalculateLocalParticipantStats(record.participant_id);
    if (updatedPart && participant && updatedPart.id === participant.id) {
      setParticipant(updatedPart);
    }
    setAllParticipants(getLocalParticipants());

    await recordAuditLog({
      admin_email: adminEmail || AUTHORIZED_ADMIN_EMAIL,
      action: 'MODERATE_SUBMISSION',
      target_table: 'quiz_submissions',
      target_id: id,
      details: { updates, reason, original: record },
    });
    setAuditLogs(getLocalAuditLogs());
    showToast(adminT.toastModerated);
  };

  const deleteSubmissionRecord = async (id: string, reason: string) => {
    if (!isAdminAuthenticated) {
      showToast(adminT.toastUnauthorized, 'error');
      return;
    }

    const target = dbSubmissions.find((s) => s.id === id);
    if (isSupabaseConfigured) {
      try {
        await supabaseAdmin.from('quiz_submissions').delete().eq('id', id);
      } catch (e) {
        console.warn('Supabase delete submission error:', e);
      }
    }

    const nextSubs = getLocalSubmissions().filter((s) => s.id !== id);
    saveLocalSubmissions(nextSubs);
    setDbSubmissions(nextSubs);

    if (target) {
      const updatedPart = recalculateLocalParticipantStats(target.participant_id);
      if (updatedPart && participant && updatedPart.id === participant.id) {
        setParticipant(updatedPart);
      }
      setAllParticipants(getLocalParticipants());
    }

    await recordAuditLog({
      admin_email: adminEmail || AUTHORIZED_ADMIN_EMAIL,
      action: 'DELETE_SUBMISSION',
      target_table: 'quiz_submissions',
      target_id: id,
      details: { reason },
    });
    setAuditLogs(getLocalAuditLogs());
    showToast(adminT.toastRemovedLeaderboard);
  };

  const updateParticipantStatus = async (
    participantId: string,
    status: ParticipantStatus,
    reason: string
  ) => {
    if (!isAdminAuthenticated) {
      showToast(adminT.toastUnauthorized, 'error');
      return;
    }
    if (isSupabaseConfigured) {
      try {
        await supabaseAdmin.rpc('admin_update_participant_status', {
          p_participant_id: participantId,
          p_status: status,
          p_reason: reason,
        });
      } catch (e) {
        console.warn('Supabase status update error:', e);
      }
    }

    const updated = updateLocalParticipantStatus(participantId, status);
    if (updated && participant && updated.id === participant.id) {
      setParticipant(updated);
    }
    setAllParticipants(getLocalParticipants());

    await recordAuditLog({
      admin_email: adminEmail || AUTHORIZED_ADMIN_EMAIL,
      action: 'UPDATE_PARTICIPANT_STATUS',
      target_table: 'participants',
      target_id: participantId,
      details: { status, reason },
    });
    setAuditLogs(getLocalAuditLogs());
    showToast(adminT.toastStatusChanged);
  };

  const grantParticipantAward = async (
    participantId: string,
    payload: {
      title: string;
      description: string;
      award_type: ParticipantAwardType;
      session_details?: string;
    }
  ) => {
    if (!isAdminAuthenticated) {
      showToast(adminT.toastUnauthorized, 'error');
      return;
    }

    let createdId = generateUUID();
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabaseAdmin.rpc('admin_grant_participant_award', {
          p_participant_id: participantId,
          p_title: payload.title,
          p_description: payload.description,
          p_award_type: payload.award_type,
          p_session_details: payload.session_details || null,
        });
        if (!error && data) {
          createdId = (data as ParticipantAwardRecord).id;
        }
      } catch (e) {
        console.warn('Supabase grant award error:', e);
      }
    }

    const newAward: ParticipantAwardRecord = {
      id: createdId,
      participant_id: participantId,
      title: payload.title,
      description: payload.description,
      award_type: payload.award_type,
      session_details: payload.session_details,
      awarded_by: adminEmail || AUTHORIZED_ADMIN_EMAIL,
      awarded_at: new Date().toISOString(),
    };
    const nextAwards = [newAward, ...getLocalAwards()];
    saveLocalAwards(nextAwards);
    setAllAwards(nextAwards);

    await recordAuditLog({
      admin_email: adminEmail || AUTHORIZED_ADMIN_EMAIL,
      action: 'GRANT_AWARD',
      target_table: 'participant_awards',
      target_id: createdId,
      details: { participant_id: participantId, ...payload },
    });
    setAuditLogs(getLocalAuditLogs());
    showToast(adminT.toastAwardGranted);
  };

  const loginAsAdmin = async (
    email: string,
    pass: string
  ): Promise<{ success: boolean; error?: string }> => {
    const trimmedEmail = email.trim().toLowerCase();

    // Enforce single authorized administrator account initially
    if (trimmedEmail !== AUTHORIZED_ADMIN_EMAIL) {
      return {
        success: false,
        error: adminT.errUnauthorized,
      };
    }

    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabaseAdmin.auth.signInWithPassword({
          email: trimmedEmail,
          password: pass,
        });
        if (error) {
          return { success: false, error: error.message };
        }
        if (data.session) {
          // Verify non-anonymous & server-side admin_users table authorization
          if (data.user?.is_anonymous) {
            await supabaseAdmin.auth.signOut();
            return { success: false, error: adminT.errAnonBlocked };
          }
          const { data: isAdmin, error: checkErr } = await supabaseAdmin.rpc('is_authorized_admin');
          if (checkErr || !isAdmin) {
            await supabaseAdmin.auth.signOut();
            return {
              success: false,
              error: adminT.errUnauthorized,
            };
          }
          setIsAdminAuthenticated(true);
          setAdminEmail(trimmedEmail);
          localStorage.setItem('faizan_admin_auth', 'true');
          localStorage.setItem('faizan_admin_email', trimmedEmail);
          await recordAuditLog({
            admin_email: trimmedEmail,
            action: 'ADMIN_LOGIN_SUCCESS',
            target_table: 'auth',
            details: { method: 'supabase_auth' },
          });
          await refreshAdminData();
          return { success: true };
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : adminT.errInvalidCreds;
        return { success: false, error: msg };
      }
    }

    // Fallback offline/dev authorization for the single authorized admin account only
    if (trimmedEmail === AUTHORIZED_ADMIN_EMAIL && pass.length >= 6) {
      setIsAdminAuthenticated(true);
      setAdminEmail(trimmedEmail);
      localStorage.setItem('faizan_admin_auth', 'true');
      localStorage.setItem('faizan_admin_email', trimmedEmail);
      await recordAuditLog({
        admin_email: trimmedEmail,
        action: 'ADMIN_LOGIN_LOCAL',
        target_table: 'auth',
        details: { method: 'authorized_admin' },
      });
      setAuditLogs(getLocalAuditLogs());
      return { success: true };
    }

    return {
      success: false,
      error: adminT.errInvalidCreds,
    };
  };

  const logoutAdmin = async () => {
    if (isSupabaseConfigured) {
      try {
        await supabaseAdmin.auth.signOut();
      } catch (e) {
        console.warn('Sign out error:', e);
      }
    }
    setIsAdminAuthenticated(false);
    setAdminEmail(null);
    localStorage.removeItem('faizan_admin_auth');
    localStorage.removeItem('faizan_admin_email');
    showToast(adminT.toastSignedOut);
    setScreen('admin-login');
  };

  const updateQuiz = (next: QuizSession) => {
    setQuiz(next);
    showToast(adminT.toastQuizUpdated);
  };

  const archiveCurrentQuiz = () => {
    const sessionParticipants = participants.filter((p) => p.sessionNumber === quiz.sessionNumber);
    const total = Math.max(148, sessionParticipants.length);
    const correct = sessionParticipants.filter((p) => p.isCorrect).length + 107;
    const archived: ArchivedQuiz = {
      id: `arch-${Date.now()}`,
      session: quiz,
      totalParticipants: total,
      correctCount: correct,
      archivedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };
    setArchivedQuizzes((prev) => [archived, ...prev]);
    const nextNum = quiz.sessionNumber + 1;
    setQuiz({
      ...quiz,
      id: `quiz-${nextNum}`,
      sessionNumber: nextNum,
      silsilaNumber: quiz.silsilaNumber + 1,
      topic: quiz.nextTopic,
      pages: quiz.nextPages,
      publishedAt: new Date().toISOString().slice(0, 10),
    });
    showToast(adminT.toastQuizArchived);
  };

  const restoreArchivedQuiz = (archiveId: string) => {
    const target = archivedQuizzes.find((a) => a.id === archiveId);
    if (!target) return;
    setQuiz(target.session);
    setArchivedQuizzes((prev) => prev.filter((a) => a.id !== archiveId));
    showToast(adminT.toastQuizRestored);
  };

  const deleteArchivedQuiz = (archiveId: string) => {
    setArchivedQuizzes((prev) => prev.filter((a) => a.id !== archiveId));
    showToast(adminT.toastArchiveDeleted, 'info');
  };

  const addPointToParticipant = (id: string) => {
    setParticipants((prev) => prev.map((p) => (p.id === id ? { ...p, score: p.score + 1 } : p)));
    showToast('Added +1 point to participant score.');
  };

  const deleteParticipant = (id: string) => {
    setParticipants((prev) => prev.filter((p) => p.id !== id));
    showToast('Participant record deleted.', 'info');
  };

  const toggleWinner = (id: string) => {
    setParticipants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isWinner: !p.isWinner } : p))
    );
    showToast('Winner status updated.');
  };

  const addAward = (award: Omit<AwardItem, 'id'>) => {
    setAwards((prev) => [{ ...award, id: `aw-${Date.now()}` }, ...prev]);
    showToast(adminT.toastAwardAdded);
  };

  const updateAward = (award: AwardItem) => {
    setAwards((prev) => prev.map((a) => (a.id === award.id ? award : a)));
    showToast(adminT.toastAwardUpdated);
  };

  const deleteAward = (id: string) => {
    setAwards((prev) => prev.filter((a) => a.id !== id));
    showToast(adminT.toastAwardDeleted, 'info');
  };

  const updateWelfareStatus = (
    status: 'active' | 'paused',
    pausedSummary?: string,
    expectedResumption?: string,
    activeSummary?: string
  ) => {
    setWelfare((prev) => ({
      ...prev,
      status,
      pausedSummary: pausedSummary ?? prev.pausedSummary,
      expectedResumption: expectedResumption ?? prev.expectedResumption,
      activeSummary: activeSummary ?? prev.activeSummary,
    }));
    showToast(adminT.toastWelfareUpdated);
  };

  const addWelfareCampaign = (c: Omit<WelfareCampaign, 'id'>) => {
    setWelfare((prev) => ({
      ...prev,
      campaigns: [{ ...c, id: `wc-${Date.now()}` }, ...prev.campaigns],
    }));
    showToast(adminT.toastCampaignAdded);
  };

  const updateWelfareCampaign = (c: WelfareCampaign) => {
    setWelfare((prev) => ({
      ...prev,
      campaigns: prev.campaigns.map((item) => (item.id === c.id ? c : item)),
    }));
    showToast(adminT.toastCampaignUpdated);
  };

  const deleteWelfareCampaign = (id: string) => {
    setWelfare((prev) => ({
      ...prev,
      campaigns: prev.campaigns.filter((item) => item.id !== id),
    }));
    showToast(adminT.toastCampaignRemoved, 'info');
  };

  const addAudio = (item: Omit<AudioItem, 'id'>) => {
    setAudios((prev) => [{ ...item, id: `aud-${Date.now()}` }, ...prev]);
    showToast(adminT.toastAudioAdded);
  };
  const updateAudio = (item: AudioItem) => {
    setAudios((prev) => prev.map((a) => (a.id === item.id ? item : a)));
    showToast(adminT.toastAudioUpdated);
  };
  const deleteAudio = (id: string) => {
    setAudios((prev) => prev.filter((a) => a.id !== id));
    showToast(adminT.toastAudioDeleted, 'info');
  };

  const addArticle = (item: Omit<ArticleItem, 'id'>) => {
    const id = `art-${Date.now()}`;
    setArticles((prev) => [{ ...item, id }, ...prev]);
    showToast(adminT.toastArticlePublished);
  };
  const updateArticle = (item: ArticleItem) => {
    setArticles((prev) => prev.map((a) => (a.id === item.id ? item : a)));
    showToast(adminT.toastArticleUpdated);
  };
  const deleteArticle = (id: string) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
    showToast(adminT.toastArticleDeleted, 'info');
  };

  const addPoetry = (item: Omit<PoetryItem, 'id'>) => {
    setPoetry((prev) => [{ ...item, id: `poe-${Date.now()}` }, ...prev]);
    showToast(adminT.toastPoetryAdded);
  };
  const updatePoetry = (item: PoetryItem) => {
    setPoetry((prev) => prev.map((p) => (p.id === item.id ? item : p)));
    showToast(adminT.toastPoetryUpdated);
  };
  const deletePoetry = (id: string) => {
    setPoetry((prev) => prev.filter((p) => p.id !== id));
    showToast(adminT.toastPoetryDeleted, 'info');
  };

  const addBook = (item: Omit<BookItem, 'id'>) => {
    setBooks((prev) => [{ ...item, id: `bk-${Date.now()}` }, ...prev]);
    showToast(adminT.toastBookAdded);
  };
  const updateBook = (item: BookItem) => {
    setBooks((prev) => prev.map((b) => (b.id === item.id ? item : b)));
    showToast(adminT.toastBookUpdated);
  };
  const deleteBook = (id: string) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
    showToast(adminT.toastBookDeleted, 'info');
  };

  const updateIntro = (next: FoundationIntroData) => {
    setIntro(next);
    showToast(adminT.toastIntroUpdated);
  };

  const updateLeadershipMember = (member: LeadershipMember) => {
    setLeadership((prev) => prev.map((m) => (m.id === member.id ? member : m)));
    showToast(`${member.role}: ${adminT.saveAllChanges}`);
  };

  const submitInquiry = (payload: {
    type: InquiryType;
    senderName: string;
    contact: string;
    categoryDetail?: string;
    message: string;
    notifyFuture?: boolean;
  }) => {
    const newItem: InquiryItem = {
      id: `inq-${Date.now()}`,
      type: payload.type,
      senderName: payload.senderName,
      contact: payload.contact,
      categoryDetail: payload.categoryDetail,
      message: payload.message,
      notifyFuture: payload.notifyFuture,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    };
    setInquiries((prev) => [newItem, ...prev]);
  };

  const deleteInquiry = (id: string) => {
    setInquiries((prev) => prev.filter((i) => i.id !== id));
    showToast(adminT.toastInquiryDeleted, 'info');
  };

  const updateUserProfile = (patch: Partial<UserProfileData>) => {
    setUserProfile((prev) => ({ ...prev, ...patch }));
  };

  const playAudioTrack = (id: string, openPlayer = false) => {
    const track = audios.find((a) => a.id === id);
    if (!track) return;
    if (currentAudioId !== id) {
      setCurrentAudioId(id);
      setCurrentTimeSec(track.progressSeconds || 0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
    if (openPlayer) navigate('audio-player');
  };

  const togglePlayPause = () => setIsPlaying((p) => !p);

  const seekAudio = (sec: number) => {
    setCurrentTimeSec(sec);
    if (audioElRef.current) {
      audioElRef.current.currentTime = sec;
    }
    setAudios((prev) =>
      prev.map((a) => (a.id === currentAudioId ? { ...a, progressSeconds: sec } : a))
    );
  };

  const nextAudioTrack = () => {
    const idx = audios.findIndex((a) => a.id === currentAudioId);
    const next = audios[(idx + 1) % audios.length];
    if (next) {
      setCurrentAudioId(next.id);
      setCurrentTimeSec(next.progressSeconds || 0);
      setIsPlaying(true);
    }
  };

  const prevAudioTrack = () => {
    const idx = audios.findIndex((a) => a.id === currentAudioId);
    const prev = audios[(idx - 1 + audios.length) % audios.length];
    if (prev) {
      setCurrentAudioId(prev.id);
      setCurrentTimeSec(prev.progressSeconds || 0);
      setIsPlaying(true);
    }
  };

  const shareContent = async (title: string, text: string) => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(`${title}\n\n${text}`);
      showToast(t.copiedToast);
    } catch {
      showToast(t.copiedToast);
    }
  };

  const mySubmissions = participant
    ? dbSubmissions.filter((s) => s.participant_id === participant.id)
    : [];
  const myAwards = participant
    ? allAwards.filter((a) => a.participant_id === participant.id)
    : [];

  return (
    <AppContext.Provider
      value={{
        screen,
        navigate,
        goBack,
        language,
        setLanguage,
        t,
        isRtl,
        branding,
        updateBranding,
        restoreOriginalLogo,
        quiz,
        updateQuiz,
        archiveCurrentQuiz,
        archivedQuizzes,
        restoreArchivedQuiz,
        deleteArchivedQuiz,
        participants,
        addPointToParticipant,
        deleteParticipant,
        toggleWinner,
        userSubmission,
        submitQuizAnswer,
        awards,
        addAward,
        updateAward,
        deleteAward,
        welfare,
        updateWelfareStatus,
        addWelfareCampaign,
        updateWelfareCampaign,
        deleteWelfareCampaign,
        audios,
        addAudio,
        updateAudio,
        deleteAudio,
        articles,
        selectedArticleId,
        setSelectedArticleId,
        addArticle,
        updateArticle,
        deleteArticle,
        poetry,
        selectedPoetryId,
        setSelectedPoetryId,
        addPoetry,
        updatePoetry,
        deletePoetry,
        books,
        selectedBookId,
        setSelectedBookId,
        addBook,
        updateBook,
        deleteBook,
        intro,
        updateIntro,
        leadership,
        updateLeadershipMember,
        inquiries,
        submitInquiry,
        deleteInquiry,
        userProfile,
        updateUserProfile,
        identityReady,
        participant,
        mySubmissions,
        myAwards,
        completeWelcomeRegistration,
        recoverParticipant,
        updateParticipantDisplayName,
        currentAudioId,
        isPlaying,
        currentTimeSec,
        playAudioTrack,
        togglePlayPause,
        seekAudio,
        nextAudioTrack,
        prevAudioTrack,
        toast,
        showToast,
        shareContent,
        isAdminRoute,
        isAdminAuthenticated,
        adminEmail,
        adminLanguage,
        setAdminLanguage,
        adminT,
        adminIsRtl,
        loginAsAdmin,
        logoutAdmin,
        dbSubmissions,
        leaderboardEntries,
        refreshLeaderboard,
        allParticipants,
        allAwards,
        auditLogs,
        refreshAdminData,
        moderateSubmission,
        deleteSubmissionRecord,
        updateParticipantStatus,
        grantParticipantAward,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

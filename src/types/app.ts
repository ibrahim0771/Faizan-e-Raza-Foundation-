export type LanguageCode = 'en' | 'ur' | 'ar' | 'hi';

export type ScreenId =
  | 'splash'
  | 'welcome'
  | 'home'
  | 'daily-quiz'
  | 'quiz-submitted'
  | 'quiz-results'
  | 'introduction'
  | 'awards'
  | 'welfare'
  | 'volunteer'
  | 'assistance'
  | 'audio'
  | 'audio-player'
  | 'ask-question'
  | 'articles'
  | 'article-detail'
  | 'poetry'
  | 'poetry-reading'
  | 'books'
  | 'book-detail'
  | 'contact'
  | 'profile'
  | 'language'
  | 'admin-login'
  | 'admin-dashboard'
  | 'admin-leaderboard'
  | 'admin-quiz'
  | 'admin-participants'
  | 'admin-archive'
  | 'admin-awards'
  | 'admin-welfare'
  | 'admin-media'
  | 'admin-leadership'
  | 'admin-branding'
  | 'admin-inbox';

export type QuizOptionKey = 'A' | 'B' | 'C' | 'D';

export interface QuizOption {
  key: QuizOptionKey;
  text: string;
  textUr: string;
}

export interface QuizSession {
  id: string;
  sessionNumber: number;
  silsilaNumber: number;
  bookName: string;
  topic: string;
  pages: string;
  schedule: string;
  question: string;
  questionUr: string;
  options: QuizOption[];
  correctAnswer: QuizOptionKey;
  explanation: string;
  nextLessonNumber: string;
  nextTopic: string;
  nextPages: string;
  nextSchedule: string;
  studyGroupLink: string;
  publishedAt: string;
}

export interface QuizParticipant {
  id: string;
  sessionNumber: number;
  name: string;
  selectedOption: QuizOptionKey;
  isCorrect: boolean;
  score: number;
  submittedAt: string;
  isWinner?: boolean;
  rank?: number;
}

export interface ArchivedQuiz {
  id: string;
  session: QuizSession;
  totalParticipants: number;
  correctCount: number;
  archivedAt: string;
}

export interface AwardItem {
  id: string;
  title: string;
  sessionDetails: string;
  year: string;
  description: string;
  imageUrl: string;
  imageType: 'certificate' | 'prize';
  positionHolders: { position: string; name: string; prize: string }[];
}

export interface WelfareCampaign {
  id: string;
  tag: string;
  reach: string;
  title: string;
  description: string;
}

export interface WelfareState {
  status: 'active' | 'paused';
  activeSummary: string;
  pausedSummary: string;
  expectedResumption: string;
  campaigns: WelfareCampaign[];
}

export type AudioCategory =
  | 'Tafseer-e-Quran'
  | 'Speeches and Bayanat'
  | 'Q&A — Questions and Answers'
  | 'Reformative Messages'
  | 'Miscellaneous';

export interface AudioItem {
  id: string;
  title: string;
  speaker: string;
  category: AudioCategory;
  duration: string;
  durationSeconds: number;
  progressSeconds: number;
  description: string;
  arabicTag?: string;
  audioUrl?: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  readTime: string;
  author: string;
  publishedDate: string;
  summary: string;
  featured?: boolean;
  arabicQuote?: string;
  quoteTranslation?: string;
  paragraphs: string[];
}

export type PoetryCategory = 'Hamd' | 'Naat-e-Rasool ﷺ' | 'Reformative Urdu Poetry';

export interface PoetryItem {
  id: string;
  category: PoetryCategory;
  titleUr: string;
  titleEn: string;
  poetUr: string;
  poetEn: string;
  couplets: [string, string][];
}

export interface BookItem {
  id: string;
  title: string;
  author: string;
  category: string;
  pagesCount: string;
  currentStudyPages?: string;
  description: string;
  coverUrl: string;
  pdfUrl: string;
}

export interface LeadershipMember {
  id: string;
  role: 'Founder' | 'Patron-in-Chief' | 'General Supervisor';
  name: string;
  description: string;
  portraitUrl: string;
}

export interface FoundationIntroData {
  about: string;
  educationalMission: string;
  literaryMission: string;
  reformativeObjectives: string;
}

export type InquiryType = 'Ask a Question' | 'Volunteer' | 'Assistance' | 'General Inquiry';

export interface InquiryItem {
  id: string;
  type: InquiryType;
  senderName: string;
  contact: string;
  categoryDetail?: string;
  message: string;
  date: string;
  notifyFuture?: boolean;
}

export interface UserProfileData {
  name: string;
  city: string;
  dailyReminder: boolean;
}

export interface BrandingData {
  logoUrl: string;
  isCustomLogo: boolean;
  foundationName: string;
  subtitle: string;
}

export interface UserQuizSubmission {
  participantId?: string;
  sessionNumber: number;
  participantName: string;
  selectedOption: QuizOptionKey;
  isCorrect: boolean;
  pointsAwarded?: number;
  submittedAt: string;
}

export type ParticipantStatus = 'active' | 'suspended' | 'archived';

export interface ParticipantIdentity {
  id: string; // Permanent UUID primary key
  auth_user_id: string; // Supabase Anonymous Auth UID
  display_name: string;
  city: string;
  recovery_code: string;
  status: ParticipantStatus;
  total_points: number;
  total_quizzes: number;
  total_correct: number;
  registration_date: string;
  created_at: string;
  updated_at?: string;
}

export type ParticipantAwardType = 'award' | 'certificate' | 'achievement';

export interface ParticipantAwardRecord {
  id: string;
  participant_id: string;
  title: string;
  description: string;
  award_type: ParticipantAwardType;
  session_details?: string;
  awarded_by: string;
  awarded_at: string;
}

export interface LeaderboardEntry {
  rank: number;
  participant_id: string;
  display_name: string;
  total_correct: number;
  total_attempted: number;
  accuracy: number;
  total_points: number;
  last_active: string;
}

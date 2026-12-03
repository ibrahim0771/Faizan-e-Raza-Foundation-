import React from 'react';
import { ADMIN_PORTAL_PATH, AppProvider, useApp } from './context/AppContext';
import { ToastBanner } from './components/Shell';
import { SplashScreen } from './screens/SplashScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { HomeScreen } from './screens/HomeScreen';
import {
  DailyQuizScreen,
  QuizResultsScreen,
  QuizSubmittedScreen,
} from './screens/QuizScreens';
import {
  AwardsGalleryScreen,
  FoundationIntroScreen,
} from './screens/IntroAndAwardsScreens';
import {
  AssistanceRequestScreen,
  VolunteerRegisterScreen,
  WelfareOverviewScreen,
} from './screens/WelfareScreens';
import {
  AskQuestionScreen,
  AudioLibraryScreen,
  AudioPlayerScreen,
} from './screens/AudioScreens';
import {
  ArticleDetailScreen,
  ArticlesListScreen,
  BookDetailScreen,
  BooksLibraryScreen,
  PoetryCategoriesScreen,
  PoetryReadingScreen,
} from './screens/EditorialScreens';
import {
  ContactInquiryScreen,
  LanguageSelectionScreen,
  UserProfileScreen,
} from './screens/AccountAndContactScreens';
import {
  AdminArchiveScreen,
  AdminDashboardScreen,
  AdminLeaderboardScreen,
  AdminParticipantsScreen,
  AdminQuizScreen,
} from './screens/AdminCoreScreens';
import {
  AdminAwardsScreen,
  AdminMediaScreen,
  AdminWelfareScreen,
} from './screens/AdminContentScreens';
import {
  AdminBrandingScreen,
  AdminInboxScreen,
  AdminLeadershipScreen,
} from './screens/AdminOrgScreens';
import { AdminLoginScreen } from './screens/AdminLoginScreen';

const ScreenRouter: React.FC = () => {
  const { screen, isAdminAuthenticated, isAdminRoute, participant } = useApp();

  // Separate Admin Portal Route Gate (/secure-admin-portal)
  const isAtAdminUrl =
    isAdminRoute ||
    (typeof window !== 'undefined' && window.location.pathname.startsWith(ADMIN_PORTAL_PATH));

  if (screen.startsWith('admin-') || isAtAdminUrl) {
    if (!isAdminAuthenticated) {
      // Unauthenticated visitor opening /secure-admin-portal sees dedicated Admin Login
      if (isAtAdminUrl) {
        return <AdminLoginScreen />;
      }
      // Normal participant attempting to access admin pages is redirected away
      return participant ? <HomeScreen /> : <WelcomeScreen />;
    }
    if (screen === 'admin-login') {
      return <AdminDashboardScreen />;
    }
  }

  switch (screen) {
    case 'splash':
      return <SplashScreen />;
    case 'welcome':
      return participant ? <HomeScreen /> : <WelcomeScreen />;
    case 'home':
      return <HomeScreen />;
    case 'daily-quiz':
      return <DailyQuizScreen />;
    case 'quiz-submitted':
      return <QuizSubmittedScreen />;
    case 'quiz-results':
      return <QuizResultsScreen />;
    case 'introduction':
      return <FoundationIntroScreen />;
    case 'awards':
      return <AwardsGalleryScreen />;
    case 'welfare':
      return <WelfareOverviewScreen />;
    case 'volunteer':
      return <VolunteerRegisterScreen />;
    case 'assistance':
      return <AssistanceRequestScreen />;
    case 'audio':
      return <AudioLibraryScreen />;
    case 'audio-player':
      return <AudioPlayerScreen />;
    case 'ask-question':
      return <AskQuestionScreen />;
    case 'articles':
      return <ArticlesListScreen />;
    case 'article-detail':
      return <ArticleDetailScreen />;
    case 'poetry':
      return <PoetryCategoriesScreen />;
    case 'poetry-reading':
      return <PoetryReadingScreen />;
    case 'books':
      return <BooksLibraryScreen />;
    case 'book-detail':
      return <BookDetailScreen />;
    case 'contact':
      return <ContactInquiryScreen />;
    case 'profile':
      return <UserProfileScreen />;
    case 'language':
      return <LanguageSelectionScreen />;
    case 'admin-login':
      return isAtAdminUrl ? <AdminLoginScreen /> : <HomeScreen />;
    case 'admin-dashboard':
      return <AdminDashboardScreen />;
    case 'admin-leaderboard':
      return <AdminLeaderboardScreen />;
    case 'admin-quiz':
      return <AdminQuizScreen />;
    case 'admin-participants':
      return <AdminParticipantsScreen />;
    case 'admin-archive':
      return <AdminArchiveScreen />;
    case 'admin-awards':
      return <AdminAwardsScreen />;
    case 'admin-welfare':
      return <AdminWelfareScreen />;
    case 'admin-media':
      return <AdminMediaScreen />;
    case 'admin-leadership':
      return <AdminLeadershipScreen />;
    case 'admin-branding':
      return <AdminBrandingScreen />;
    case 'admin-inbox':
      return <AdminInboxScreen />;
    default:
      return <HomeScreen />;
  }
};

export function App() {
  return (
    <AppProvider>
      <ToastBanner />
      <ScreenRouter />
    </AppProvider>
  );
}

export default App;

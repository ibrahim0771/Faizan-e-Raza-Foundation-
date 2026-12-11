import { LanguageCode } from '../types/app';

export interface TranslationDict {
  appName: string;
  appShortName: string;
  subtitle: string;
  hijriDate: string;
  assalamuAlaikum: string;
  navHome: string;
  navQuiz: string;
  navLibrary: string;
  navAudio: string;
  navMore: string;
  dailyStudyQuiz: string;
  sessionLabel: string;
  silsilaLabel: string;
  participantsToday: string;
  startQuiz: string;
  viewSubmitted: string;
  quickAccess: string;
  allServices: string;
  aboutUs: string;
  awards: string;
  welfare: string;
  contact: string;
  literaryTreasury: string;
  durarESukhan: string;
  poetrySubtitle: string;
  audioBayanat: string;
  audioSubtitle: string;
  booksPdfs: string;
  booksSubtitle: string;
  latestArticlesUpdates: string;
  viewAll: string;
  winterCampaignTitle: string;
  winterCampaignDesc: string;
  preparingPortal: string;
  enterPortal: string;
  bookName: string;
  pages: string;
  topic: string;
  questionOfDay: string;
  participantName: string;
  enterFullName: string;
  submitAnswer: string;
  answerLocked: string;
  mubarakCorrect: string;
  incorrectRecorded: string;
  lessonExplanation: string;
  viewWinners: string;
  shareQuiz: string;
  nextLesson: string;
  joinStudyGroup: string;
  resultsWinners: string;
  totalParticipants: string;
  correctRespondents: string;
  mubarakWinners: string;
  topRespondents: string;
  shareResults: string;
  foundationIntro: string;
  educationalMission: string;
  literaryMission: string;
  reformativeObjectives: string;
  foundationLeadership: string;
  awardsCertificates: string;
  tapToView: string;
  positionHolders: string;
  welfareRelief: string;
  serviceActive: string;
  servicePaused: string;
  activeHeading: string;
  pausedHeading: string;
  expectedResumption: string;
  currentCampaigns: string;
  registerVolunteer: string;
  submitAssistance: string;
  registerUpdates: string;
  volunteerReg: string;
  assistanceReq: string;
  audioLibrary: string;
  askQuestion: string;
  allAudios: string;
  nowPlaying: string;
  articlesEssays: string;
  recentPublications: string;
  readEssay: string;
  shareArticle: string;
  hamd: string;
  naat: string;
  reformativePoetry: string;
  shareKalam: string;
  booksReferences: string;
  allBooks: string;
  openBook: string;
  openReadPdf: string;
  goToQuiz: string;
  contactInquiry: string;
  sendMessage: string;
  profileMore: string;
  exploreFoundation: string;
  preferences: string;
  appLanguage: string;
  dailyReminder: string;
  openAdminPortal: string;
  languageDirection: string;
  languageDesc: string;
  applyReturnHome: string;
  fullName: string;
  phoneNumber: string;
  contactInfo: string;
  quizLeaderboard: string;
  leaderboardSubtitle: string;
  currentSessionTab: string;
  weeklyTab: string;
  monthlyTab: string;
  overallTab: string;
  rank: string;
  accuracy: string;
  points: string;
  correctAnswers: string;
  attempted: string;
  yourRanking: string;
  notRankedYet: string;
  topPerformers: string;
  searchParticipant: string;
  inquiryCategory: string;
  messageOrQuestion: string;
  submitQuestion: string;
  back: string;
  quizScore: string;
  copiedToast: string;
  welcomeTitle: string;
  welcomePrompt: string;
  enterYourName: string;
  continueToPortal: string;
  noPasswordNeeded: string;
  participantIdLabel: string;
  registrationDateLabel: string;
  quizHistoryLabel: string;
  achievementsLabel: string;
  certificatesLabel: string;
  recoveryCodeLabel: string;
  restoreWithCode: string;
  aboutUsDesc: string;
  awardsDesc: string;
  welfareDesc: string;
  contactDesc: string;
  searchBooksPlaceholder: string;
  allLanguagesFilter: string;
  allCategoriesFilter: string;
  continueReadingHeading: string;
  featuredBooksHeading: string;
  recentlyAddedHeading: string;
  personalBookmarksHeading: string;
  readingHistoryHeading: string;
  resumeReadingBtn: string;
  openReaderBtn: string;
  lastReadPageLabel: string;
  bookmarksCountLabel: string;
  noBooksFound: string;
  pageLabel: string;
  ofLabel: string;
  zoomInLabel: string;
  zoomOutLabel: string;
  fitWidthLabel: string;
  fullscreenLabel: string;
  exitFullscreenLabel: string;
  bookmarkPageBtn: string;
  bookmarkedPageBtn: string;
  rtlReadingToggle: string;
  ltrReadingToggle: string;
  goToPageLabel: string;
  savedBookmarksLabel: string;
  loadingPdfMessage: string;
  pdfErrorMessage: string;
  closeReaderBtn: string;
  previousPageBtn: string;
  nextPageBtn: string;
  langUrdu: string;
  langArabic: string;
  langEnglish: string;
  langHindi: string;
  dailyWazifa: string;
  dailyWazifaDesc: string;
  mahanaIsaleSawab: string;
  wazifaIntroHeading: string;
  completeBtn: string;
  completedBtn: string;
  ameenBtn: string;
  ameenSaidBtn: string;
  ameenCountLabel: string;
  shareWhatsappBtn: string;
  publishedQaHeading: string;
  noPublishedQa: string;
  audioReplyLabel: string;
  certificatesTab: string;
  achievementsTab: string;
  viewDownloadCertBtn: string;
  printSavePdfBtn: string;
  chooseSessionLabel: string;
  otherCertificatesLabel: string;
  welfareFundsHeading: string;
  totalFundsReceived: string;
  totalFundsUtilized: string;
  availableFundBalance: string;
  fundLedgerHeading: string;
  contributeFundsHeading: string;
  contributeFundsDesc: string;
  sendContributionBtn: string;
  servicePausedBadge: string;
  quizInactiveNotice: string;
  quizStatusActive: string;
  quizStatusInactive: string;
  yourSessionScoreLabel: string;
  previousQuizzesBtn: string;
  returnTodayQuizBtn: string;
  archivedQuizNotice: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = {
  en: {
    appName: 'Faizan-e-Raza Foundation',
    appShortName: 'Faizan-e-Raza',
    subtitle: 'Educational, Literary, Welfare & Audio Portal',
    hijriDate: '16 Jumada al-Ula 1448 AH',
    assalamuAlaikum: 'Assalamu Alaikum',
    navHome: 'Home',
    navQuiz: 'Daily Quiz',
    navLibrary: 'Library',
    navAudio: 'Audio',
    navMore: 'More',
    dailyStudyQuiz: 'Daily Study & Quiz',
    sessionLabel: 'Session',
    silsilaLabel: 'Silsila',
    participantsToday: 'participants today',
    startQuiz: 'Start Quiz',
    viewSubmitted: 'View Submission',
    quickAccess: 'Quick Access',
    allServices: 'All Services',
    aboutUs: 'About Us',
    awards: 'Awards',
    welfare: 'Welfare',
    contact: 'Contact',
    literaryTreasury: 'Literary Treasury',
    durarESukhan: 'Durar-e-Sukhan (Poetry)',
    poetrySubtitle: 'Hamd, Naat-e-Rasool ﷺ & Reformative Kalam',
    audioBayanat: 'Audio & Bayanat',
    audioSubtitle: 'Tafseer, Q&A & speeches',
    booksPdfs: 'Books & PDFs',
    booksSubtitle: 'Curriculum & references',
    latestArticlesUpdates: 'Latest Articles & Updates',
    viewAll: 'View all',
    winterCampaignTitle: 'Winter Relief Campaign Active',
    winterCampaignDesc: 'Volunteer registrations open for December ration & blanket distribution.',
    preparingPortal: 'Preparing your daily study portal',
    enterPortal: 'Enter Portal',
    bookName: 'Book Name',
    pages: 'Pages',
    topic: 'Topic',
    questionOfDay: 'Question of the Day',
    participantName: 'Participant Name',
    enterFullName: 'Enter your full name',
    submitAnswer: 'Submit Answer',
    answerLocked: 'Answer Permanently Locked for This Session',
    mubarakCorrect: 'Mubarak! Correct Answer Recorded',
    incorrectRecorded: 'Answer Recorded — Review the Correct Lesson',
    lessonExplanation: 'Lesson Explanation',
    viewWinners: 'View Winners & Results',
    shareQuiz: 'Share Quiz',
    nextLesson: 'Next Lesson',
    joinStudyGroup: 'Join Study Group',
    resultsWinners: 'Results & Winners',
    totalParticipants: 'Total Participants',
    correctRespondents: 'Correct Respondents',
    mubarakWinners: "Mubarak to Today's Winners",
    topRespondents: 'Earliest correct submissions',
    shareResults: 'Share Quiz & Results',
    foundationIntro: 'Foundation Introduction',
    educationalMission: 'Educational Mission',
    literaryMission: 'Literary Mission',
    reformativeObjectives: 'Reformative Objectives',
    foundationLeadership: 'Foundation Leadership',
    awardsCertificates: 'Awards & Certificates',
    tapToView: 'Tap to view',
    positionHolders: 'Position Holders',
    welfareRelief: 'Welfare & Relief Services',
    serviceActive: 'Service Status: Active',
    servicePaused: 'Service Status: Temporarily Paused',
    activeHeading: 'Community Relief Drives Open',
    pausedHeading: 'Welfare Intake Temporarily Paused',
    expectedResumption: 'Expected resumption',
    currentCampaigns: 'Current Welfare Campaigns',
    registerVolunteer: 'Register as a Volunteer',
    submitAssistance: 'Submit Assistance Request',
    registerUpdates: 'Register for Updates & Volunteering',
    volunteerReg: 'Volunteer Registration',
    assistanceReq: 'Assistance Request',
    audioLibrary: 'Audio Library',
    askQuestion: 'Ask Question',
    allAudios: 'All Audios',
    nowPlaying: 'Now Playing',
    articlesEssays: 'Articles & Essays',
    recentPublications: 'Recent Publications',
    readEssay: 'Read Essay',
    shareArticle: 'Share Article',
    hamd: 'Hamd',
    naat: 'Naat-e-Rasool ﷺ',
    reformativePoetry: 'Reformative Urdu Poetry',
    shareKalam: 'Share Kalam',
    booksReferences: 'Books & References',
    allBooks: 'All Books',
    openBook: 'Open Book',
    openReadPdf: 'Open & Read PDF',
    goToQuiz: "Go to Today's Quiz",
    contactInquiry: 'Contact & Inquiry',
    sendMessage: 'Send Message',
    profileMore: 'Profile & More',
    exploreFoundation: 'Explore Foundation',
    preferences: 'Preferences',
    appLanguage: 'App Language (EN / اردو / عربي / हिं)',
    dailyReminder: 'Daily Quiz Reminder (8:00 PM)',
    openAdminPortal: 'Open Admin Portal',
    languageDirection: 'Language & Direction',
    languageDesc:
      'Choose your preferred language. Selecting Urdu automatically switches the entire interface, navigation, and forms to right-to-left (RTL).',
    applyReturnHome: 'Apply & Return Home',
    fullName: 'Full Name',
    phoneNumber: 'Phone Number',
    contactInfo: 'Contact Information',
    quizLeaderboard: 'Quiz Leaderboard',
    leaderboardSubtitle: 'Real-time performance rankings of daily quiz participants',
    currentSessionTab: 'Current Session',
    weeklyTab: 'Weekly',
    monthlyTab: 'Monthly',
    overallTab: 'Overall',
    rank: 'Rank',
    accuracy: 'Accuracy',
    points: 'Points',
    correctAnswers: 'Correct',
    attempted: 'Attempted',
    yourRanking: 'Your Ranking',
    notRankedYet: 'Submit a quiz to see your live ranking',
    topPerformers: 'Top Performers',
    searchParticipant: 'Search participant name...',
    inquiryCategory: 'Inquiry Category',
    messageOrQuestion: 'Message / Question',
    submitQuestion: 'Submit Question',
    back: 'Back',
    quizScore: 'Quiz Score',
    copiedToast: 'Share details copied to clipboard',
    welcomeTitle: 'Welcome to Faizan-e-Raza Foundation',
    welcomePrompt: 'Enter your name once to create your permanent study & quiz identity. No password, email, or phone number required.',
    enterYourName: 'Enter your full name',
    continueToPortal: 'Continue to Portal',
    noPasswordNeeded: 'Automatic permanent identity on this device — no login required.',
    participantIdLabel: 'Participant ID',
    registrationDateLabel: 'Member Since',
    quizHistoryLabel: 'Quiz History',
    achievementsLabel: 'Achievements',
    certificatesLabel: 'Certificates',
    recoveryCodeLabel: 'Identity Recovery Code',
    restoreWithCode: 'Have a Recovery Code?',
    aboutUsDesc: 'Foundation mission, leadership & educational vision',
    awardsDesc: 'Annual shields, certificates & position holders',
    welfareDesc: 'Community relief drives, volunteers & aid requests',
    contactDesc: 'Send religious queries, feedback or inquiries',
    searchBooksPlaceholder: 'Search books by title or author...',
    allLanguagesFilter: 'All Languages',
    allCategoriesFilter: 'All Categories',
    continueReadingHeading: 'Continue Reading',
    featuredBooksHeading: 'Featured Books',
    recentlyAddedHeading: 'Recently Added',
    personalBookmarksHeading: 'Personal Bookmarks',
    readingHistoryHeading: 'Reading History',
    resumeReadingBtn: 'Continue Reading',
    openReaderBtn: 'Read Book In-App',
    lastReadPageLabel: 'Last read page',
    bookmarksCountLabel: 'bookmarks',
    noBooksFound: 'No books match your search or filters.',
    pageLabel: 'Page',
    ofLabel: 'of',
    zoomInLabel: 'Zoom In',
    zoomOutLabel: 'Zoom Out',
    fitWidthLabel: 'Fit Width',
    fullscreenLabel: 'Fullscreen',
    exitFullscreenLabel: 'Exit Fullscreen',
    bookmarkPageBtn: 'Bookmark Page',
    bookmarkedPageBtn: 'Bookmarked',
    rtlReadingToggle: 'RTL Book Mode',
    ltrReadingToggle: 'LTR Book Mode',
    goToPageLabel: 'Go to page',
    savedBookmarksLabel: 'Bookmarked Pages',
    loadingPdfMessage: 'Rendering sacred study pages...',
    pdfErrorMessage: 'Unable to load this PDF document. Please check connectivity or try again.',
    closeReaderBtn: 'Close Reader',
    previousPageBtn: 'Previous',
    nextPageBtn: 'Next',
    langUrdu: 'Urdu',
    langArabic: 'Arabic',
    langEnglish: 'English',
    langHindi: 'Hindi',
    dailyWazifa: 'Daily Wazifa & Dua',
    dailyWazifaDesc: 'Recite daily Awrad, mark completion & say Ameen on monthly Dua',
    mahanaIsaleSawab: 'Mahana Isal-e-Sawab',
    wazifaIntroHeading: 'Wazifa Introduction',
    completeBtn: 'Complete',
    completedBtn: 'Completed',
    ameenBtn: 'Ameen',
    ameenSaidBtn: 'Ameen Said',
    ameenCountLabel: 'believers said Ameen',
    shareWhatsappBtn: 'Share on WhatsApp',
    publishedQaHeading: 'Published Scholarly Answers (Q&A)',
    noPublishedQa: 'No answered questions have been published yet.',
    audioReplyLabel: 'Audio Answer',
    certificatesTab: 'Certificates',
    achievementsTab: 'Achievements',
    viewDownloadCertBtn: 'View / Print Certificate',
    printSavePdfBtn: 'Print / Save as PDF',
    chooseSessionLabel: 'Select Book Quiz Session',
    otherCertificatesLabel: 'Other Certificates',
    welfareFundsHeading: 'Welfare Funds & Transparency',
    totalFundsReceived: 'Total Funds Received',
    totalFundsUtilized: 'Funds Utilized',
    availableFundBalance: 'Available Balance',
    fundLedgerHeading: 'Fund Usage Ledger',
    contributeFundsHeading: 'Contribute Funds',
    contributeFundsDesc: 'Wish to support a community relief drive? Send your contact details and our team will coordinate.',
    sendContributionBtn: 'Send Fund Support Request',
    servicePausedBadge: 'Paused',
    quizInactiveNotice: 'This quiz session is currently inactive. Participation is closed.',
    quizStatusActive: 'ACTIVE',
    quizStatusInactive: 'INACTIVE',
    yourSessionScoreLabel: 'Session Score',
    previousQuizzesBtn: 'Previous Quizzes Archive',
    returnTodayQuizBtn: "Return to Today's Quiz",
    archivedQuizNotice: 'This is a previous quiz session. New answers are closed.',
  },
  ur: {
    appName: 'فیضانِ رضا فاؤنڈیشن',
    appShortName: 'فیضانِ رضا',
    subtitle: 'تعلیمی، ادبی، فلاحی اور آڈیو پورٹل',
    hijriDate: '16 جمادی الاولیٰ 1448ھ',
    assalamuAlaikum: 'السلام علیکم',
    navHome: 'ہوم',
    navQuiz: 'روزانہ کوئز',
    navLibrary: 'لائبریری',
    navAudio: 'آڈیو',
    navMore: 'مزید',
    dailyStudyQuiz: 'روزانہ مطالعہ و کوئز',
    sessionLabel: 'نشست',
    silsilaLabel: 'سلسلہ',
    participantsToday: 'شرکاء آج',
    startQuiz: 'کوئز شروع کریں',
    viewSubmitted: 'جواب دیکھیں',
    quickAccess: 'فوری رسائی',
    allServices: 'تمام خدمات',
    aboutUs: 'تعارف',
    awards: 'انعامات',
    welfare: 'فلاحی خدمات',
    contact: 'رابطہ',
    literaryTreasury: 'ادبی خزانہ',
    durarESukhan: 'دررِ سخن (شاعری)',
    poetrySubtitle: 'حمد، نعتِ رسول ﷺ اور اصلاحی کلام',
    audioBayanat: 'آڈیو اور بیانات',
    audioSubtitle: 'تفسیر، سوال و جواب اور تقاریر',
    booksPdfs: 'کتب و حوالہ جات',
    booksSubtitle: 'نصاب اور مطالعہ',
    latestArticlesUpdates: 'تازہ مضامین اور اعلانات',
    viewAll: 'سب دیکھیں',
    winterCampaignTitle: 'سرما ریلیف مہم جاری ہے',
    winterCampaignDesc: 'دسمبر راشن اور کمبل تقسیم مہم کے لیے رضاکاروں کی رجسٹریشن کھلی ہے۔',
    preparingPortal: 'آپ کا تعلیمی پورٹل تیار ہو رہا ہے',
    enterPortal: 'پورٹل کھولیں',
    bookName: 'کتاب کا نام',
    pages: 'صفحات',
    topic: 'عنوان',
    questionOfDay: 'آج کا سوال',
    participantName: 'شریک کا نام',
    enterFullName: 'اپنا مکمل نام درج کریں',
    submitAnswer: 'جواب جمع کریں',
    answerLocked: 'اس نشست کے لیے جواب مستقل لاک ہو چکا ہے',
    mubarakCorrect: 'مبارک ہو! درست جواب محفوظ کر لیا گیا',
    incorrectRecorded: 'جواب محفوظ ہو گیا — درست سبق ملاحظہ فرمائیں',
    lessonExplanation: 'سبق کی وضاحت',
    viewWinners: 'فاتحین اور نتائج دیکھیں',
    shareQuiz: 'کوئز شیئر کریں',
    nextLesson: 'اگلا سبق',
    joinStudyGroup: 'اسٹڈی گروپ جوائن کریں',
    resultsWinners: 'نتائج اور فاتحین',
    totalParticipants: 'کل شرکاء',
    correctRespondents: 'درست جواب دہندگان',
    mubarakWinners: 'آج کے فاتحین کو مبارکباد',
    topRespondents: 'سب سے پہلے درست جواب دینے والے',
    shareResults: 'کوئز اور نتائج شیئر کریں',
    foundationIntro: 'فاؤنڈیشن کا تعارف',
    educationalMission: 'تعلیمی مشن',
    literaryMission: 'ادبی مشن',
    reformativeObjectives: 'اصلاحی مقاصد',
    foundationLeadership: 'قیادت و سرپرستان',
    awardsCertificates: 'انعامات اور اسناد',
    tapToView: 'بڑا دیکھنے کے لیے کلک کریں',
    positionHolders: 'پوزیشن ہولڈرز',
    welfareRelief: 'فلاحی و امدادی خدمات',
    serviceActive: 'خدمت کی کیفیت: جاری ہے',
    servicePaused: 'خدمت کی کیفیت: عارضی طور پر معطل',
    activeHeading: 'فلاحی و امدادی مہمات جاری ہیں',
    pausedHeading: 'فلاحی اندراج عارضی طور پر معطل ہے',
    expectedResumption: 'متوقع بحالی',
    currentCampaigns: 'موجودہ فلاحی مہمات',
    registerVolunteer: 'رضاکار کے طور پر رجسٹریشن کریں',
    submitAssistance: 'امداد کی درخواست جمع کریں',
    registerUpdates: 'اطلاعات و رضاکاری کے لیے اندراج کریں',
    volunteerReg: 'رضاکار رجسٹریشن',
    assistanceReq: 'امداد کی درخواست',
    audioLibrary: 'آڈیو لائبریری',
    askQuestion: 'سوال پوچھیں',
    allAudios: 'تمام آڈیوز',
    nowPlaying: 'اب چل رہا ہے',
    articlesEssays: 'مضامین اور مقالات',
    recentPublications: 'حالیہ اشاعتیں',
    readEssay: 'مضمون پڑھیں',
    shareArticle: 'مضمون شیئر کریں',
    hamd: 'حمدِ باری تعالیٰ',
    naat: 'نعتِ رسولِ مقبول ﷺ',
    reformativePoetry: 'اصلاحی اردو شاعری',
    shareKalam: 'کلام شیئر کریں',
    booksReferences: 'کتب اور حوالہ جات',
    allBooks: 'تمام کتابیں',
    openBook: 'کتاب کھولیں',
    openReadPdf: 'پی ڈی ایف کھولیں اور پڑھیں',
    goToQuiz: 'آج کے کوئز پر جائیں',
    contactInquiry: 'رابطہ اور استفسار',
    sendMessage: 'پیغام بھیجیں',
    profileMore: 'پروفائل اور مزید',
    exploreFoundation: 'فاؤنڈیشن کے تمام شعبے',
    preferences: 'ترجیحات',
    appLanguage: 'ایپ کی زبان (EN / اردو / عربي / हिं)',
    dailyReminder: 'روزانہ کوئز یاد دہانی (رات 8:00 بجے)',
    openAdminPortal: 'ایڈمن پورٹل کھولیں',
    languageDirection: 'زبان اور سمت کا انتخاب',
    languageDesc:
      'اپنی پسندیدہ زبان منتخب کریں۔ اردو منتخب کرنے پر پورا انٹرفیس، نیویگیشن اور فارم خودکار طور پر دائیں سے بائیں (RTL) ہو جاتے ہیں۔',
    applyReturnHome: 'محفوظ کریں اور ہوم پر جائیں',
    fullName: 'مکمل نام',
    phoneNumber: 'فون نمبر',
    contactInfo: 'رابطے کی تفصیلات',
    quizLeaderboard: 'کوئز لیڈر بورڈ',
    leaderboardSubtitle: 'روزانہ کوئز کے شرکاء کی حقیقی اور براہِ راست کارکردگی کی درجہ بندی',
    currentSessionTab: 'موجودہ سیشن',
    weeklyTab: 'ہفتہ وار',
    monthlyTab: 'ماہانہ',
    overallTab: 'مجموعی رینکنگ',
    rank: 'درجہ',
    accuracy: 'درستگی',
    points: 'پوائنٹس',
    correctAnswers: 'درست جوابات',
    attempted: 'کل سوالات',
    yourRanking: 'آپ کی رینکنگ',
    notRankedYet: 'اپنی براہِ راست رینکنگ دیکھنے کے لیے کوئز جمع کریں',
    topPerformers: 'نمایاں پوزیشن ہولڈرز',
    searchParticipant: 'شریک کا نام تلاش کریں...',
    inquiryCategory: 'استفسار کی قسم',
    messageOrQuestion: 'پیغام / سوال',
    submitQuestion: 'سوال جمع کریں',
    back: 'واپس',
    quizScore: 'کوئز اسکور',
    copiedToast: 'تفصیلات کلپ بورڈ پر کاپی ہو گئیں',
    welcomeTitle: 'فیضانِ رضا فاؤنڈیشن میں خوش آمدید',
    welcomePrompt: 'اپنی مستقل تعلیمی و کوئز شناخت کے لیے صرف اپنا نام درج کریں۔ کسی پاس ورڈ، ای میل یا فون نمبر کی ضرورت نہیں۔',
    enterYourName: 'اپنا مکمل نام درج کریں',
    continueToPortal: 'پورٹل میں داخل ہوں',
    noPasswordNeeded: 'اس ڈیوائس پر خودکار مستقل شناخت — لاگ ان کی ضرورت نہیں۔',
    participantIdLabel: 'شرکت کنندہ آئی ڈی',
    registrationDateLabel: 'تاریخِ شمولیت',
    quizHistoryLabel: 'کوئز ہسٹری',
    achievementsLabel: 'کامیابیاں',
    certificatesLabel: 'اسناد و سرٹیفکیٹس',
    recoveryCodeLabel: 'شناخت ریکوری کوڈ',
    restoreWithCode: 'کیا آپ کے پاس ریکوری کوڈ ہے؟',
    aboutUsDesc: 'فاؤنڈیشن کا تعارف، قیادت اور تعلیمی و اصلاحی مقاصد',
    awardsDesc: 'سالانہ انعامات، اسناد، شیلڈز اور پوزیشن ہولڈرز',
    welfareDesc: 'فلاحی مہمات، رضاکارانہ شمولیت اور امدادی خدمات',
    contactDesc: 'شرعی و تعلیمی سوالات، مشورے اور رابطہ فارم',
    searchBooksPlaceholder: 'کتاب کا عنوان یا مصنف تلاش کریں...',
    allLanguagesFilter: 'تمام زبانیں',
    allCategoriesFilter: 'تمام زمرات',
    continueReadingHeading: 'مطالعہ جاری رکھیں',
    featuredBooksHeading: 'منتخب کتب',
    recentlyAddedHeading: 'حال ہی میں شامل کتب',
    personalBookmarksHeading: 'ذاتی بک مارکس',
    readingHistoryHeading: 'مطالعے کی ہسٹری',
    resumeReadingBtn: 'مطالعہ جاری رکھیں',
    openReaderBtn: 'ایپ میں کتاب پڑھیں',
    lastReadPageLabel: 'آخری پڑھا گیا صفحہ',
    bookmarksCountLabel: 'بک مارکس',
    noBooksFound: 'آپ کی تلاش کے مطابق کوئی کتاب نہیں ملی۔',
    pageLabel: 'صفحہ',
    ofLabel: 'از',
    zoomInLabel: 'زوم ان',
    zoomOutLabel: 'زوم آؤٹ',
    fitWidthLabel: 'مکمل چوڑائی',
    fullscreenLabel: 'فل اسکرین',
    exitFullscreenLabel: 'فل اسکرین بند کریں',
    bookmarkPageBtn: 'صفحہ محفوظ کریں',
    bookmarkedPageBtn: 'محفوظ شدہ',
    rtlReadingToggle: 'دائیں سے بائیں مطالعہ',
    ltrReadingToggle: 'بائیں سے دائیں مطالعہ',
    goToPageLabel: 'صفحہ پر جائیں',
    savedBookmarksLabel: 'محفوظ صفحات',
    loadingPdfMessage: 'کتاب کے صفحات لوڈ ہو رہے ہیں...',
    pdfErrorMessage: 'PDF دستاویز لوڈ کرنے میں دشواری پیش آئی۔ براہ کرم دوبارہ کوشش کریں۔',
    closeReaderBtn: 'ریڈر بند کریں',
    previousPageBtn: 'پچھلا صفحہ',
    nextPageBtn: 'اگلا صفحہ',
    langUrdu: 'اردو',
    langArabic: 'عربی',
    langEnglish: 'انگریزی',
    langHindi: 'ہندی',
    dailyWazifa: 'روزانہ وظیفہ و دعا',
    dailyWazifaDesc: 'روزانہ اوراد پڑھیں، تکمیل درج کریں اور ماہانہ دعا پر آمین کہیں',
    mahanaIsaleSawab: 'ماہانہ ایصالِ ثواب',
    wazifaIntroHeading: 'مختصر تعارف',
    completeBtn: 'مکمل کریں',
    completedBtn: 'مکمل ہوگیا',
    ameenBtn: 'آمین',
    ameenSaidBtn: 'آمین کہا',
    ameenCountLabel: 'احباب نے آمین کہا',
    shareWhatsappBtn: 'واٹس ایپ پر شیئر کریں',
    publishedQaHeading: 'شائع شدہ سوالات و جوابات',
    noPublishedQa: 'ابھی تک کوئی شائع شدہ جواب موجود نہیں۔',
    audioReplyLabel: 'آڈیو جواب',
    certificatesTab: 'اسناد و سرٹیفکیٹس',
    achievementsTab: 'کارکردگیاں',
    viewDownloadCertBtn: 'سرٹیفکیٹ دیکھیں / پرنٹ کریں',
    printSavePdfBtn: 'پرنٹ / PDF محفوظ کریں',
    chooseSessionLabel: 'کتاب کوئز سیشن منتخب کریں',
    otherCertificatesLabel: 'دیگر سرٹیفکیٹس',
    welfareFundsHeading: 'فلاحی فنڈز اور شفافیت',
    totalFundsReceived: 'کل موصولہ فنڈز',
    totalFundsUtilized: 'استعمال شدہ فنڈز',
    availableFundBalance: 'باقی دستیاب رقم',
    fundLedgerHeading: 'فنڈز کے استعمال کی تفصیل',
    contributeFundsHeading: 'فنڈز میں تعاون کریں',
    contributeFundsDesc: 'اگر آپ فلاحی کاموں میں مالی تعاون کرنا چاہتے ہیں تو رابطہ نمبر درج کریں، ہماری ٹیم رہنمائی کرے گی۔',
    sendContributionBtn: 'مالی تعاون کی درخواست بھیجیں',
    servicePausedBadge: 'موقوف',
    quizInactiveNotice: 'یہ کوئز فی الحال غیر فعال ہے۔ نئے جوابات جمع نہیں ہو سکتے۔',
    quizStatusActive: 'فعال',
    quizStatusInactive: 'غیر فعال',
    yourSessionScoreLabel: 'سیشن اسکور',
    previousQuizzesBtn: 'سابقہ کوئز آرکائیو',
    returnTodayQuizBtn: 'آج کے کوئز پر واپس جائیں',
    archivedQuizNotice: 'یہ سابقہ کوئز ہے۔ اس پر نئے جوابات قبول نہیں کیے جاتے۔',
  },
  ar: {
    appName: 'مؤسسة فيضانِ رضا',
    appShortName: 'فيضانِ رضا',
    subtitle: 'البوابة التعليمية والأدبية والخيرية والصوتية',
    hijriDate: '16 جمادى الأولى 1448هـ',
    assalamuAlaikum: 'السلام عليكم',
    navHome: 'الرئيسية',
    navQuiz: 'الاختبار اليومي',
    navLibrary: 'المكتبة',
    navAudio: 'الصوتيات',
    navMore: 'المزيد',
    dailyStudyQuiz: 'الدراسة والاختبار اليومي',
    sessionLabel: 'الجلسة',
    silsilaLabel: 'السلسلة',
    participantsToday: 'مشارك اليوم',
    startQuiz: 'ابدأ الاختبار',
    viewSubmitted: 'عرض الإجابة',
    quickAccess: 'الوصول السريع',
    allServices: 'جميع الخدمات',
    aboutUs: 'نبذة عنا',
    awards: 'الجوائز',
    welfare: 'الخدمات الخيرية',
    contact: 'اتصل بنا',
    literaryTreasury: 'الخزانة الأدبية',
    durarESukhan: 'دررِ سخن (الشعر)',
    poetrySubtitle: 'الحمد والمديح النبوي والشعر الإصلاحي',
    audioBayanat: 'الصوتيات والخطب',
    audioSubtitle: 'التفسير والأسئلة والأجوبة والبيانات',
    booksPdfs: 'الكتب والمراجع',
    booksSubtitle: 'المناهج الدراسية وملفات PDF',
    latestArticlesUpdates: 'أحدث المقالات والتحديثات',
    viewAll: 'عرض الكل',
    winterCampaignTitle: 'حملة الإغاثة الشتوية نشطة',
    winterCampaignDesc: 'التسجيل مفتوح للمتطوعين في توزيع المواد الغذائية والبطانيات.',
    preparingPortal: 'جاري تجهيز بوابة الدراسة اليومية',
    enterPortal: 'دخول البوابة',
    bookName: 'اسم الكتاب',
    pages: 'الصفحات',
    topic: 'الموضوع',
    questionOfDay: 'سؤال اليوم',
    participantName: 'اسم المشارك',
    enterFullName: 'أدخل اسمك الكامل',
    submitAnswer: 'إرسال الإجابة',
    answerLocked: 'تم قفل الإجابة بشكل دائم لهذه الجلسة',
    mubarakCorrect: 'مبارك! تم تسجيل إجابتك الصحيحة',
    incorrectRecorded: 'تم تسجيل الإجابة — راجع الشرح الصحيح',
    lessonExplanation: 'شرح الدرس',
    viewWinners: 'عرض الفائزين والنتائج',
    shareQuiz: 'مشاركة الاختبار',
    nextLesson: 'الدرس القادم',
    joinStudyGroup: 'انضم لمجموعة الدراسة',
    resultsWinners: 'النتائج والفائزون',
    totalParticipants: 'إجمالي المشاركين',
    correctRespondents: 'الإجابات الصحيحة',
    mubarakWinners: 'تهنئة للفائزين اليوم',
    topRespondents: 'أوائل المجيبين بدقة',
    shareResults: 'مشاركة النتائج',
    foundationIntro: 'تعريف المؤسسة',
    educationalMission: 'الرسالة التعليمية',
    literaryMission: 'الرسالة الأدبية',
    reformativeObjectives: 'الأهداف الإصلاحية',
    foundationLeadership: 'قيادة المؤسسة',
    awardsCertificates: 'الجوائز والشهادات',
    tapToView: 'اضغط للتكبير',
    positionHolders: 'أصحاب المراكز الأولى',
    welfareRelief: 'الخدمات الخيرية والإغاثية',
    serviceActive: 'حالة الخدمة: نشطة',
    servicePaused: 'حالة الخدمة: متوقفة مؤقتاً',
    activeHeading: 'الحملات الإغاثية المجتمعية مستمرة',
    pausedHeading: 'التسجيل الخيري متوقف مؤقتاً',
    expectedResumption: 'الاستئناف المتوقع',
    currentCampaigns: 'الحملات الحالية',
    registerVolunteer: 'سجل كمتطوع',
    submitAssistance: 'تقديم طلب مساعدة',
    registerUpdates: 'سجل للتحديثات والتطوع',
    volunteerReg: 'تسجيل المتطوعين',
    assistanceReq: 'طلب مساعدة',
    audioLibrary: 'المكتبة الصوتية',
    askQuestion: 'اسأل سؤالاً',
    allAudios: 'جميع الصوتيات',
    nowPlaying: 'يعمل الآن',
    articlesEssays: 'المقالات والأبحاث',
    recentPublications: 'أحدث المنشورات',
    readEssay: 'اقرأ المقال',
    shareArticle: 'مشاركة المقال',
    hamd: 'الحمد لله تعالى',
    naat: 'المديح النبوي ﷺ',
    reformativePoetry: 'الشعر الإصلاحي',
    shareKalam: 'مشاركة القصيدة',
    booksReferences: 'الكتب والمراجع',
    allBooks: 'جميع الكتب',
    openBook: 'فتح الكتاب',
    openReadPdf: 'فتح وقراءة PDF',
    goToQuiz: 'الانتقال إلى اختبار اليوم',
    contactInquiry: 'التواصل والاستفسار',
    sendMessage: 'إرسال رسالة',
    profileMore: 'لوحة المشارك والمزيد',
    exploreFoundation: 'استكشاف أقسام المؤسسة',
    preferences: 'التفضيلات',
    appLanguage: 'لغة التطبيق (EN / اردو / عربي / हिं)',
    dailyReminder: 'تذكير الاختبار اليومي (8:00 مساءً)',
    openAdminPortal: 'بوابة الإدارة',
    languageDirection: 'اللغة والاتجاه',
    languageDesc: 'اختر لغتك المفضلة. يتم تحويل الواجهة تلقائياً إلى اليمين لليسار للغة الأردية والعربية.',
    applyReturnHome: 'تطبيق والعودة للرئيسية',
    fullName: 'الاسم الكامل',
    phoneNumber: 'رقم الهاتف',
    contactInfo: 'معلومات التواصل',
    quizLeaderboard: 'لوحة المتصدرين',
    leaderboardSubtitle: 'تصنيف الأداء المباشر للمشاركين في الاختبار اليومي',
    currentSessionTab: 'الجلسة الحالية',
    weeklyTab: 'أسبوعي',
    monthlyTab: 'شهري',
    overallTab: 'الترتيب العام',
    rank: 'المركز',
    accuracy: 'الدقة',
    points: 'النقاط',
    correctAnswers: 'الصحيحة',
    attempted: 'المحاولة',
    yourRanking: 'ترتيبك الحالي',
    notRankedYet: 'شارك في الاختبار اليومي لعرض ترتيبك المباشر',
    topPerformers: 'أوائل المتفوقين',
    searchParticipant: 'ابحث باسم المشارك...',
    inquiryCategory: 'فئة الاستفسار',
    messageOrQuestion: 'الرسالة / السؤال',
    submitQuestion: 'إرسال السؤال',
    back: 'رجوع',
    quizScore: 'نقاط الاختبار',
    copiedToast: 'تم النسخ إلى الحافظة',
    welcomeTitle: 'مرحباً بكم في مؤسسة فيضانِ رضا',
    welcomePrompt: 'أدخل اسمك مرة واحدة فقط لإنشاء هويتك الدائمة للدراسة والاختبارات. لا يلزم كلمة مرور أو بريد إلكتروني أو رقم هاتف.',
    enterYourName: 'أدخل اسمك الكامل',
    continueToPortal: 'الدخول إلى البوابة',
    noPasswordNeeded: 'هوية دائمة تلقائية على هذا الجهاز — بدون تسجيل دخول.',
    participantIdLabel: 'معرّف المشارك',
    registrationDateLabel: 'تاريخ الانضمام',
    quizHistoryLabel: 'سجل الاختبارات',
    achievementsLabel: 'الإنجازات',
    certificatesLabel: 'الشهادات',
    recoveryCodeLabel: 'رمز استرداد الهوية',
    restoreWithCode: 'هل لديك رمز استرداد؟',
    aboutUsDesc: 'رسالة المؤسسة والقيادة والرؤية التعليمية والإصلاحية',
    awardsDesc: 'الجوائز السنوية والشهادات وأصحاب المراكز الأولى',
    welfareDesc: 'حملات الإغاثة المجتمعية والتطوع وطلبات المساعدة',
    contactDesc: 'أرسل استفساراتك الدينية أو التعليمية أو ملاحظاتك',
    searchBooksPlaceholder: 'ابحث بالعنوان أو اسم المؤلف...',
    allLanguagesFilter: 'جميع اللغات',
    allCategoriesFilter: 'جميع التصنيفات',
    continueReadingHeading: 'متابعة القراءة',
    featuredBooksHeading: 'كتب مختارة',
    recentlyAddedHeading: 'أُضيفت حديثاً',
    personalBookmarksHeading: 'العلامات المرجعية الشخصية',
    readingHistoryHeading: 'سجل القراءة',
    resumeReadingBtn: 'متابعة القراءة',
    openReaderBtn: 'قراءة الكتاب داخل التطبيق',
    lastReadPageLabel: 'آخر صفحة مقروءة',
    bookmarksCountLabel: 'علامات مرجعية',
    noBooksFound: 'لم يتم العثور على كتب مطابقة للبحث.',
    pageLabel: 'صفحة',
    ofLabel: 'من',
    zoomInLabel: 'تكبير',
    zoomOutLabel: 'تصغير',
    fitWidthLabel: 'ملء العرض',
    fullscreenLabel: 'ملء الشاشة',
    exitFullscreenLabel: 'إغلاق ملء الشاشة',
    bookmarkPageBtn: 'حفظ الصفحة',
    bookmarkedPageBtn: 'محفوظة',
    rtlReadingToggle: 'قراءة من اليمين لليسار',
    ltrReadingToggle: 'قراءة من اليسار لليمين',
    goToPageLabel: 'انتقل إلى صفحة',
    savedBookmarksLabel: 'الصفحات المحفوظة',
    loadingPdfMessage: 'جارٍ تجهيز صفحات الكتاب...',
    pdfErrorMessage: 'تعذر تحميل ملف PDF. يرجى المحاولة مرة أخرى.',
    closeReaderBtn: 'إغلاق القارئ',
    previousPageBtn: 'السابق',
    nextPageBtn: 'التالي',
    langUrdu: 'الأردية',
    langArabic: 'العربية',
    langEnglish: 'الإنجليزية',
    langHindi: 'الهندية',
    dailyWazifa: 'الوظيفة اليومية والدعاء',
    dailyWazifaDesc: 'اقرأ الأوراد اليومية وسجّل الإكمال وأمّن على الدعاء الشهري',
    mahanaIsaleSawab: 'دعاء إيصال الثواب الشهري',
    wazifaIntroHeading: 'نبذة مختصرة',
    completeBtn: 'إكمال',
    completedBtn: 'مكتمل',
    ameenBtn: 'آمين',
    ameenSaidBtn: 'تم التأمين',
    ameenCountLabel: 'مشاركاً قالوا آمين',
    shareWhatsappBtn: 'مشاركة عبر واتساب',
    publishedQaHeading: 'الأسئلة والأجوبة المنشورة',
    noPublishedQa: 'لم يتم نشر إجابات بعد.',
    audioReplyLabel: 'إجابة صوتية',
    certificatesTab: 'الشهادات',
    achievementsTab: 'الإنجازات',
    viewDownloadCertBtn: 'عرض / طباعة الشهادة',
    printSavePdfBtn: 'طباعة / حفظ كملف PDF',
    chooseSessionLabel: 'اختر دورة المسابقة',
    otherCertificatesLabel: 'شهادات أخرى',
    welfareFundsHeading: 'صندوق الخدمات الخيرية والشفافية',
    totalFundsReceived: 'إجمالي التبرعات المستلمة',
    totalFundsUtilized: 'الأموال المستخدمة',
    availableFundBalance: 'الرصيد المتاح',
    fundLedgerHeading: 'تفاصيل استخدام الصندوق',
    contributeFundsHeading: 'المساهمة في الصندوق',
    contributeFundsDesc: 'هل ترغب في دعم أنشطة الإغاثة؟ اترك بياناتك وسيتواصل معك فريقنا.',
    sendContributionBtn: 'إرسال طلب المساهمة',
    servicePausedBadge: 'متوقفة',
    quizInactiveNotice: 'هذا الاختبار غير نشط حالياً. تم إغلاق المشاركة.',
    quizStatusActive: 'نشط',
    quizStatusInactive: 'غير نشط',
    yourSessionScoreLabel: 'نقاط الدورة',
    previousQuizzesBtn: 'أرشيف الاختبارات السابقة',
    returnTodayQuizBtn: 'العودة إلى اختبار اليوم',
    archivedQuizNotice: 'هذا اختبار سابق ولا تُقبل فيه إجابات جديدة.',
  },
  hi: {
    appName: 'फ़ैज़ान-ए-रज़ा फ़ाउंडेशन',
    appShortName: 'फ़ैज़ान-ए-रज़ा',
    subtitle: 'शैक्षिक, साहित्यिक, कल्याण एवं ऑडियो पोर्टल',
    hijriDate: '16 जुमादा अल-ऊला 1448 हिजरी',
    assalamuAlaikum: 'अस्सलामु अलैकुम',
    navHome: 'होम',
    navQuiz: 'दैनिक क्विज़',
    navLibrary: 'पुस्तकालय',
    navAudio: 'ऑडियो',
    navMore: 'अधिक',
    dailyStudyQuiz: 'दैनिक अध्ययन एवं क्विज़',
    sessionLabel: 'सत्र',
    silsilaLabel: 'सिलसिला',
    participantsToday: 'आज के प्रतिभागी',
    startQuiz: 'क्विज़ शुरू करें',
    viewSubmitted: 'जमा उत्तर देखें',
    quickAccess: 'त्वरित पहुँच',
    allServices: 'सभी सेवाएँ',
    aboutUs: 'परिचय',
    awards: 'पुरस्कार',
    welfare: 'कल्याण सेवा',
    contact: 'संपर्क',
    literaryTreasury: 'साहित्यिक कोष',
    durarESukhan: 'दुरर-ए-सुख़न (शायरी)',
    poetrySubtitle: 'हम्द, नात-ए-रसूल ﷺ और सुधारवादी कलाम',
    audioBayanat: 'ऑडियो एवं बयानात',
    audioSubtitle: 'तफ़सीर, प्रश्नोत्तर व भाषण',
    booksPdfs: 'पुस्तकें एवं PDF',
    booksSubtitle: 'पाठ्यक्रम और संदर्भ',
    latestArticlesUpdates: 'नवीनतम लेख एवं सूचनाएँ',
    viewAll: 'सभी देखें',
    winterCampaignTitle: 'शीतकालीन राहत अभियान सक्रिय',
    winterCampaignDesc: 'दिसंबर राशन व कंबल वितरण के लिए स्वयंसेवक पंजीकरण खुला है।',
    preparingPortal: 'आपका दैनिक अध्ययन पोर्टल तैयार हो रहा है',
    enterPortal: 'पोर्टल में प्रवेश करें',
    bookName: 'पुस्तक का नाम',
    pages: 'पृष्ठ',
    topic: 'विषय',
    questionOfDay: 'आज का प्रश्न',
    participantName: 'प्रतिभागी का नाम',
    enterFullName: 'अपना पूरा नाम लिखें',
    submitAnswer: 'उत्तर जमा करें',
    answerLocked: 'इस सत्र के लिए उत्तर स्थायी रूप से लॉक है',
    mubarakCorrect: 'मुबारक! सही उत्तर दर्ज हो गया',
    incorrectRecorded: 'उत्तर दर्ज हुआ — सही पाठ की समीक्षा करें',
    lessonExplanation: 'पाठ की व्याख्या',
    viewWinners: 'विजेता व परिणाम देखें',
    shareQuiz: 'क्विज़ साझा करें',
    nextLesson: 'अगला पाठ',
    joinStudyGroup: 'अध्ययन समूह से जुड़ें',
    resultsWinners: 'परिणाम एवं विजेता',
    totalParticipants: 'कुल प्रतिभागी',
    correctRespondents: 'सही उत्तर देने वाले',
    mubarakWinners: 'आज के विजेताओं को मुबारकबाद',
    topRespondents: 'सबसे पहले सही उत्तर देने वाले',
    shareResults: 'क्विज़ व परिणाम साझा करें',
    foundationIntro: 'फ़ाउंडेशन परिचय',
    educationalMission: 'शैक्षिक मिशन',
    literaryMission: 'साहित्यिक मिशन',
    reformativeObjectives: 'सुधारवादी उद्देश्य',
    foundationLeadership: 'नेतृत्व परिचय',
    awardsCertificates: 'पुरस्कार एवं प्रमाणपत्र',
    tapToView: 'बड़ा देखने के लिए टैप करें',
    positionHolders: 'स्थान प्राप्तकर्ता',
    welfareRelief: 'कल्याण एवं राहत सेवाएँ',
    serviceActive: 'सेवा स्थिति: सक्रिय',
    servicePaused: 'सेवा स्थिति: अस्थायी रूप से रुकी हुई',
    activeHeading: 'सामुदायिक राहत अभियान जारी हैं',
    pausedHeading: 'कल्याण पंजीकरण अस्थायी रूप से स्थगित है',
    expectedResumption: 'अपेक्षित पुनः आरंभ',
    currentCampaigns: 'वर्तमान कल्याण अभियान',
    registerVolunteer: 'स्वयंसेवक के रूप में पंजीकरण करें',
    submitAssistance: 'सहायता अनुरोध भेजें',
    registerUpdates: 'अपडेट और स्वयंसेवा के लिए पंजीकरण करें',
    volunteerReg: 'स्वयंसेवक पंजीकरण',
    assistanceReq: 'सहायता अनुरोध',
    audioLibrary: 'ऑडियो लाइब्रेरी',
    askQuestion: 'प्रश्न पूछें',
    allAudios: 'सभी ऑडियो',
    nowPlaying: 'अभी चल रहा है',
    articlesEssays: 'लेख एवं निबंध',
    recentPublications: 'हालिया प्रकाशन',
    readEssay: 'लेख पढ़ें',
    shareArticle: 'लेख साझा करें',
    hamd: 'हम्द',
    naat: 'नात-ए-रसूल ﷺ',
    reformativePoetry: 'सुधारवादी उर्दू शायरी',
    shareKalam: 'कलाम साझा करें',
    booksReferences: 'पुस्तकें एवं संदर्भ',
    allBooks: 'सभी पुस्तकें',
    openBook: 'पुस्तक खोलें',
    openReadPdf: 'PDF खोलें और पढ़ें',
    goToQuiz: 'आज के क्विज़ पर जाएँ',
    contactInquiry: 'संपर्क एवं पूछताछ',
    sendMessage: 'संदेश भेजें',
    profileMore: 'प्रोफ़ाइल और अधिक',
    exploreFoundation: 'फ़ाउंडेशन के सभी अनुभाग',
    preferences: 'प्राथमिकताएँ',
    appLanguage: 'ऐप भाषा (EN / اردو / عربي / हिं)',
    dailyReminder: 'दैनिक क्विज़ अनुस्मारक (रात 8:00 बजे)',
    openAdminPortal: 'एडमिन पोर्टल खोलें',
    languageDirection: 'भाषा एवं दिशा',
    languageDesc:
      'अपनी पसंदीदा भाषा चुनें। उर्दू चुनने पर पूरा इंटरफ़ेस, नेविगेशन और फ़ॉर्म दाएँ-से-बाएँ (RTL) हो जाते हैं।',
    applyReturnHome: 'लागू करें और होम पर लौटें',
    fullName: 'पूरा नाम',
    phoneNumber: 'फ़ोन नंबर',
    contactInfo: 'संपर्क जानकारी',
    quizLeaderboard: 'क्विज़ लीडरबोर्ड',
    leaderboardSubtitle: 'दैनिक क्विज़ प्रतिभागियों की वास्तविक और लाइव रैंकिंग',
    currentSessionTab: 'वर्तमान सत्र',
    weeklyTab: 'साप्ताहिक',
    monthlyTab: 'मासिक',
    overallTab: 'समग्र रैंकिंग',
    rank: 'रैंक',
    accuracy: 'सटीकता',
    points: 'अंक',
    correctAnswers: 'सही उत्तर',
    attempted: 'कुल प्रश्न',
    yourRanking: 'आपकी रैंकिंग',
    notRankedYet: 'अपनी लाइव रैंकिंग देखने के लिए क्विज़ जमा करें',
    topPerformers: 'शीर्ष प्रतिभागी',
    searchParticipant: 'प्रतिभागी का नाम खोजें...',
    inquiryCategory: 'पूछताछ श्रेणी',
    messageOrQuestion: 'संदेश / प्रश्न',
    submitQuestion: 'प्रश्न भेजें',
    back: 'वापस',
    quizScore: 'क्विज़ स्कोर',
    copiedToast: 'साझा विवरण क्लिपबोर्ड पर कॉपी हो गया',
    welcomeTitle: 'फ़ैज़ान-ए-रज़ा फ़ाउंडेशन में आपका स्वागत है',
    welcomePrompt: 'अपनी स्थायी अध्ययन और क्विज़ पहचान बनाने के लिए केवल एक बार अपना नाम दर्ज करें। किसी पासवर्ड, ईमेल या फ़ोन नंबर की आवश्यकता नहीं है।',
    enterYourName: 'अपना पूरा नाम दर्ज करें',
    continueToPortal: 'पोर्टल में प्रवेश करें',
    noPasswordNeeded: 'इस डिवाइस पर स्वचालित स्थायी पहचान — लॉगिन की आवश्यकता नहीं।',
    participantIdLabel: 'प्रतिभागी आईडी',
    registrationDateLabel: 'सदस्यता तिथि',
    quizHistoryLabel: 'क्विज़ इतिहास',
    achievementsLabel: 'उपलब्धियाँ',
    certificatesLabel: 'प्रमाणपत्र',
    recoveryCodeLabel: 'पहचान रिकवरी कोड',
    restoreWithCode: 'क्या आपके पास रिकवरी कोड है?',
    aboutUsDesc: 'फ़ाउंडेशन का परिचय, नेतृत्व और शैक्षिक उद्देश्य',
    awardsDesc: 'वार्षिक सम्मान, प्रमाणपत्र और शीर्ष स्थान प्राप्तकर्ता',
    welfareDesc: 'सामुदायिक राहत अभियान, स्वयंसेवा और सहायता अनुरोध',
    contactDesc: 'धार्मिक व शैक्षिक प्रश्न, सुझाव या पूछताछ भेजें',
    searchBooksPlaceholder: 'शीर्षक या लेखक द्वारा पुस्तक खोजें...',
    allLanguagesFilter: 'सभी भाषाएँ',
    allCategoriesFilter: 'सभी श्रेणियाँ',
    continueReadingHeading: 'पढ़ना जारी रखें',
    featuredBooksHeading: 'प्रमुख पुस्तकें',
    recentlyAddedHeading: 'हाल ही में जोड़ी गईं',
    personalBookmarksHeading: 'व्यक्तिगत बुकमार्क',
    readingHistoryHeading: 'पठन इतिहास',
    resumeReadingBtn: 'पढ़ना जारी रखें',
    openReaderBtn: 'ऐप में पुस्तक पढ़ें',
    lastReadPageLabel: 'अंतिम पढ़ा गया पृष्ठ',
    bookmarksCountLabel: 'बुकमार्क',
    noBooksFound: 'आपकी खोज के अनुसार कोई पुस्तक नहीं मिली।',
    pageLabel: 'पृष्ठ',
    ofLabel: 'का',
    zoomInLabel: 'ज़ूम इन',
    zoomOutLabel: 'ज़ूम आउट',
    fitWidthLabel: 'चौड़ाई के अनुसार',
    fullscreenLabel: 'फ़ुलस्क्रीन',
    exitFullscreenLabel: 'फ़ुलस्क्रीन बंद करें',
    bookmarkPageBtn: 'पृष्ठ बुकमार्क करें',
    bookmarkedPageBtn: 'बुकमार्क किया गया',
    rtlReadingToggle: 'दाएँ से बाएँ पठन',
    ltrReadingToggle: 'बाएँ से दाएँ पठन',
    goToPageLabel: 'पृष्ठ पर जाएँ',
    savedBookmarksLabel: 'सहेजे गए बुकमार्क',
    loadingPdfMessage: 'पुस्तक के पृष्ठ लोड हो रहे हैं...',
    pdfErrorMessage: 'PDF लोड करने में त्रुटि हुई। कृपया पुनः प्रयास करें।',
    closeReaderBtn: 'रीडर बंद करें',
    previousPageBtn: 'पिछला',
    nextPageBtn: 'अगला',
    langUrdu: 'उर्दू',
    langArabic: 'अरबी',
    langEnglish: 'अंग्रेज़ी',
    langHindi: 'हिन्दी',
    dailyWazifa: 'दैनिक वज़ीफ़ा व दुआ',
    dailyWazifaDesc: 'दैनिक औराद पढ़ें, पूर्ण चिह्नित करें और मासिक दुआ पर आमीन कहें',
    mahanaIsaleSawab: 'माहाना ईसाल-ए-सवाब',
    wazifaIntroHeading: 'संक्षिप्त परिचय',
    completeBtn: 'पूरा करें',
    completedBtn: 'पूरा हुआ',
    ameenBtn: 'आमीन',
    ameenSaidBtn: 'आमीन कहा गया',
    ameenCountLabel: 'लोगों ने आमीन कहा',
    shareWhatsappBtn: 'व्हाट्सएप पर साझा करें',
    publishedQaHeading: 'प्रकाशित प्रश्न एवं उत्तर (Q&A)',
    noPublishedQa: 'अभी तक कोई प्रकाशित उत्तर उपलब्ध नहीं है।',
    audioReplyLabel: 'ऑडियो उत्तर',
    certificatesTab: 'प्रमाणपत्र',
    achievementsTab: 'उपलब्धियाँ',
    viewDownloadCertBtn: 'प्रमाणपत्र देखें / प्रिंट करें',
    printSavePdfBtn: 'प्रिंट / PDF सहेजें',
    chooseSessionLabel: 'पुस्तक क्विज़ सत्र चुनें',
    otherCertificatesLabel: 'अन्य प्रमाणपत्र',
    welfareFundsHeading: 'वेलफ़ेयर फ़ंड एवं पारदर्शिता',
    totalFundsReceived: 'कुल प्राप्त फ़ंड',
    totalFundsUtilized: 'उपयोग किया गया फ़ंड',
    availableFundBalance: 'उपलब्ध शेष राशि',
    fundLedgerHeading: 'फ़ंड उपयोग विवरण',
    contributeFundsHeading: 'फ़ंड में योगदान दें',
    contributeFundsDesc: 'सामाजिक सेवा कार्यों में सहयोग करने के लिए अपना विवरण भेजें, हमारी टीम संपर्क करेगी।',
    sendContributionBtn: 'सहयोग अनुरोध भेजें',
    servicePausedBadge: 'स्थगित',
    quizInactiveNotice: 'यह क्विज़ वर्तमान में निष्क्रिय है। नए उत्तर स्वीकार नहीं किए जा रहे हैं।',
    quizStatusActive: 'सक्रिय',
    quizStatusInactive: 'निष्क्रिय',
    yourSessionScoreLabel: 'सत्र स्कोर',
    previousQuizzesBtn: 'पिछले क्विज़ संग्रह',
    returnTodayQuizBtn: 'आज के क्विज़ पर लौटें',
    archivedQuizNotice: 'यह पिछला क्विज़ है। नए उत्तर स्वीकार नहीं किए जाते।',
  },
};

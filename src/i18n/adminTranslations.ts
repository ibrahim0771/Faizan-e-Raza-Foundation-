export type AdminLanguageCode = 'en' | 'ur';

export interface AdminTranslationDict {
  adminPortal: string;
  adminSubtitle: string;
  navDashboard: string;
  navLeaderboard: string;
  navQuizMgmt: string;
  navWazifa: string;
  navParticipants: string;
  navArchive: string;
  navAwards: string;
  navWelfare: string;
  navBooks: string;
  navMedia: string;
  navLeadership: string;
  navBranding: string;
  navInbox: string;
  signedInAs: string;
  openPublicPortal: string;
  signOutAdmin: string;
  languageLabel: string;
  langEn: string;
  langUr: string;
  closeSidebar: string;
  openAdminNav: string;

  // Login
  loginBadge: string;
  loginTitle: string;
  loginSubtitle: string;
  emailLabel: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  resetPassword: string;
  resetToast: string;
  keepSignedIn: string;
  signInButton: string;
  verifying: string;
  restrictedNote: string;
  returnPublic: string;
  loginSuccess: string;
  errMissingFields: string;
  errUnauthorized: string;
  errInvalidCreds: string;
  errAnonBlocked: string;

  // Dashboard
  platformOverview: string;
  welfareLabel: string;
  welfareActive: string;
  welfarePaused: string;
  manageQuiz: string;
  activeQuizSession: string;
  silsila: string;
  todaysParticipants: string;
  answeredCorrectly: string;
  publishedMedia: string;
  itemsCount: string;
  mediaTypesSummary: string;
  inboxInquiries: string;
  messagesCount: string;
  inquiriesSummary: string;
  recentInquiries: string;
  openInbox: string;
  typeCol: string;
  senderCol: string;
  summaryCol: string;
  dateCol: string;
  quickManagement: string;
  editDailyQuiz: string;
  manageParticipantScores: string;
  toggleWelfareStatus: string;
  uploadMediaBtn: string;

  // Quiz Management
  quizMgmtTitle: string;
  quizMgmtSubtitle: string;
  archiveAndNext: string;
  publishSaveQuiz: string;
  currentStudySession: string;
  sessionNumber: string;
  silsilaNumber: string;
  schedule: string;
  bookName: string;
  topic: string;
  pageNumbers: string;
  questionEn: string;
  questionUr: string;
  optionLabel: string;
  correctAnswer: string;
  lessonExplanation: string;
  nextLessonSchedule: string;
  nextLessonNumber: string;
  nextTopic: string;
  nextPages: string;
  nextSchedule: string;
  studyGroupLink: string;

  // Participants Management
  participantsTitle: string;
  participantsSubtitle: string;
  hideAuditLog: string;
  auditLogBtn: string;
  exportParticipantsCsv: string;
  searchNameOrUuid: string;
  all: string;
  active: string;
  suspended: string;
  archived: string;
  noParticipantsFound: string;
  rankParticipantCol: string;
  participantUuidCol: string;
  registeredCol: string;
  statusCol: string;
  quizzesCorrectCol: string;
  pointsCol: string;
  inspectCol: string;
  profileHistoryBtn: string;
  auditTrailTitle: string;
  noAuditEvents: string;
  participantStatusLabel: string;
  statusNote: string;
  auditReasonPlaceholder: string;
  completeQuizHistory: string;
  noSubmissionsYet: string;
  awardsAchievements: string;
  grantNewAwardHeading: string;
  grantTypeAward: string;
  grantTypeCertificate: string;
  grantTypeAchievement: string;
  awardTitlePlaceholder: string;
  descPlaceholder: string;
  sessionNotePlaceholder: string;
  grantSubmitBtn: string;

  // Leaderboard & Archive
  leaderboardTitle: string;
  leaderboardSubtitle: string;
  exportCsv: string;
  allTimeTopThree: string;
  verifiedDbRecords: string;
  searchSubPlaceholder: string;
  allSessions: string;
  allDates: string;
  past7Days: string;
  past30Days: string;
  showingRecords: string;
  rankAndParticipant: string;
  sessionDetailsCol: string;
  submissionCol: string;
  correctTotalCol: string;
  accuracyCol: string;
  actionsCol: string;
  moderateBtn: string;
  moderateModalTitle: string;
  moderateModalSub: string;
  participantNameLabel: string;
  correctAnswersLabel: string;
  totalQuestionsLabel: string;
  pointsAwardedLabel: string;
  moderationReasonLabel: string;
  moderationReasonPlaceholder: string;
  cancel: string;
  saveLogAudit: string;
  removeRecordTitle: string;
  removeRecordMsg: string;
  removeRecordBtn: string;
  standardEntry: string;
  optionWord: string;
  sessionWord: string;
  correctWord: string;

  quizArchiveTitle: string;
  quizArchiveSub: string;
  searchArchivePlaceholder: string;
  noArchivedQuizzes: string;
  sessionCol: string;
  bookTopicCol: string;
  participantsCol: string;
  correctCol: string;
  archivedOnCol: string;
  restoreBtn: string;
  deleteBtn: string;
  deleteArchiveTitle: string;
  deleteArchiveMsg: string;

  // Awards
  awardsTitle: string;
  awardsSub: string;
  editAward: string;
  addAward: string;
  cancelEdit: string;
  awardTitleLabel: string;
  awardTitlePlaceholderAdmin: string;
  sessionDetailsLabel: string;
  yearLabel: string;
  awardDescLabel: string;
  awardDescPlaceholder: string;
  positionHoldersLabel: string;
  certImageLabel: string;
  uploadPhoto: string;
  saveAwardChanges: string;
  publishAward: string;
  publishedAwards: string;
  noAwardsPublished: string;
  editBtn: string;
  deleteAwardTitle: string;
  deleteAwardMsg: string;

  // Welfare
  welfareTitle: string;
  welfareSub: string;
  serviceStatusToggle: string;
  activeBtn: string;
  pausedBtn: string;
  activeSummaryLabel: string;
  pausedNoticeLabel: string;
  expectedResumptionLabel: string;
  saveWelfareBtn: string;
  editCampaign: string;
  addCampaign: string;
  campaignTitlePlaceholder: string;
  campaignTagPlaceholder: string;
  campaignReachPlaceholder: string;
  campaignDescPlaceholder: string;
  updateCampaignBtn: string;
  addCampaignBtn: string;
  requestsHeading: string;
  noRequestsYet: string;
  deleteCampaignTitle: string;
  deleteCampaignMsg: string;

  // Media
  mediaTitle: string;
  mediaSub: string;
  editContent: string;
  addNewContent: string;
  contentType: string;
  audioOption: string;
  articleOption: string;
  poetryOption: string;
  bookOption: string;
  audioCategory: string;
  poetryCategory: string;
  studyCategory: string;
  titleLabel: string;
  speakerLabel: string;
  poetLabel: string;
  authorLabel: string;
  optionalAuthorPlaceholder: string;
  coupletsLabel: string;
  descriptionContentLabel: string;
  contentPlaceholder: string;
  externalUrlLabel: string;
  audioStream: string;
  pdfLink: string;
  uploadAudioFile: string;
  saveChanges: string;
  publishWord: string;
  publishedCatalog: string;
  deleteContentTitle: string;
  deleteContentMsg: string;

  // Leadership, Branding, Inbox
  leadershipTitle: string;
  leadershipSub: string;
  saveAllChanges: string;
  nameLabel: string;
  designationBioLabel: string;
  missionObjectives: string;
  aboutFoundation: string;
  educationalMission: string;
  literaryMission: string;
  reformativeObjectives: string;

  brandingTitle: string;
  brandingSub: string;
  officialLogoHeading: string;
  officialLogoDesc: string;
  uploadCustomLogo: string;
  foundationNameLabel: string;
  portalSubtitleLabel: string;
  saveCustomBranding: string;
  restoreOriginalLogo: string;

  inboxTitle: string;
  inboxSub: string;
  searchInboxPlaceholder: string;
  noInboxMessages: string;
  contactCol: string;
  messageCol: string;
  actionCol: string;
  deleteInquiryTitle: string;
  deleteInquiryMsg: string;
  confirmDelete: string;

  // Toasts & messages
  toastUnauthorized: string;
  toastModerated: string;
  toastRemovedLeaderboard: string;
  toastStatusChanged: string;
  toastAwardGranted: string;
  toastSignedOut: string;
  toastCsvExported: string;
  toastNoExport: string;
  toastModerationReasonReq: string;
  toastBrandingSaved: string;
  toastLogoRestored: string;
  toastQuizUpdated: string;
  toastQuizArchived: string;
  toastQuizRestored: string;
  toastArchiveDeleted: string;
  toastAwardAdded: string;
  toastAwardUpdated: string;
  toastAwardDeleted: string;
  toastWelfareUpdated: string;
  toastCampaignAdded: string;
  toastCampaignUpdated: string;
  toastCampaignRemoved: string;
  toastAudioAdded: string;
  toastAudioUpdated: string;
  toastAudioDeleted: string;
  toastArticlePublished: string;
  toastArticleUpdated: string;
  toastArticleDeleted: string;
  toastPoetryAdded: string;
  toastPoetryUpdated: string;
  toastPoetryDeleted: string;
  toastBookAdded: string;
  toastBookUpdated: string;
  toastBookDeleted: string;
  toastIntroUpdated: string;
  toastInquiryDeleted: string;

  // Digital Book Management
  booksMgmtTitle: string;
  booksMgmtSub: string;
  uploadNewBook: string;
  editBookDetails: string;
  uploadPdfFile: string;
  replacePdfFile: string;
  uploadCoverImage: string;
  replaceCoverImage: string;
  bookLanguageLabel: string;
  bookCategoryLabel: string;
  bookAuthorLabel: string;
  bookPagesLabel: string;
  bookStudyPagesLabel: string;
  publishStatusLabel: string;
  publishedBadge: string;
  draftUnpublishedBadge: string;
  featuredBookLabel: string;
  featuredBadge: string;
  previewBeforePublishBtn: string;
  publishBookBtn: string;
  unpublishBookBtn: string;
  uploadingProgressLabel: string;
  uploadSuccessMsg: string;
  uploadErrorMsg: string;
  pdfSelectedLabel: string;
  noCoverUploaded: string;
  booksCatalogCount: string;
  deleteBookTitle: string;
  deleteBookMsg: string;
  searchBooksAdminPlaceholder: string;
  filterAllLanguages: string;
  filterAllStatus: string;
  filterPublishedOnly: string;
  filterDraftsOnly: string;
  noBooksAdminMsg: string;

  // Wazifa, Sessions, Certificates, Funds & Q&A Parity
  wazifaMgmtTitle: string;
  wazifaMgmtSub: string;
  wazifaDateLabel: string;
  wazifaTitleLabel: string;
  wazifaIntroLabel: string;
  saveWazifaBtn: string;
  saveWazifaIntroBtn: string;
  monthlyDuaHeading: string;
  monthlyDuaMonthLabel: string;
  saveMonthlyDuaBtn: string;
  wazifaReportsHeading: string;
  showMonthlyTotalsBtn: string;
  showDailyTotalsBtn: string;
  bookSessionsHeading: string;
  startBookSessionBtn: string;
  endSessionTop10Btn: string;
  importTop10CertsBtn: string;
  publishSessionCertsBtn: string;
  unpublishSessionCertsBtn: string;
  quizParticipationToggleLabel: string;
  questionHiLabel: string;
  certificatesSectionHeading: string;
  certNameEnLabel: string;
  certNameUrLabel: string;
  certBookLabel: string;
  certRankLabel: string;
  certScoreLabel: string;
  certTotalLabel: string;
  certDateLabel: string;
  previewPrintCertBtn: string;
  saveCertBtn: string;
  welfareHiddenBtn: string;
  welfareFundsHeadingAdmin: string;
  fundReceivedOption: string;
  fundUtilizedOption: string;
  fundAmountLabel: string;
  fundNoteLabel: string;
  addFundEntryBtn: string;
  qaReplyPlaceholder: string;
  attachAudioAnswerLabel: string;
  publishQaAnswerBtn: string;
  keepPendingBtn: string;
  replyWhatsappBtn: string;
}

export const ADMIN_TRANSLATIONS: Record<AdminLanguageCode, AdminTranslationDict> = {
  en: {
    adminPortal: 'Admin Portal',
    adminSubtitle: 'Faizan-e-Raza Foundation • Administration',
    navDashboard: 'Dashboard',
    navLeaderboard: 'Quiz Leaderboard',
    navQuizMgmt: 'Quiz Management',
    navWazifa: 'Daily Wazifa & Dua',
    navParticipants: 'Participants & Results',
    navArchive: 'Quiz Archive',
    navAwards: 'Awards & Certificates',
    navWelfare: 'Welfare Management',
    navBooks: 'Manage Books',
    navMedia: 'Media & Content',
    navLeadership: 'Leadership',
    navBranding: 'Branding',
    navInbox: 'Inquiry Inbox',
    signedInAs: 'Signed in as:',
    openPublicPortal: 'Open Public Portal',
    signOutAdmin: 'Sign Out Admin',
    languageLabel: 'Admin Language',
    langEn: 'EN',
    langUr: 'اردو',
    closeSidebar: 'Close sidebar',
    openAdminNav: 'Open admin navigation',

    loginBadge: 'Administration Portal',
    loginTitle: 'Faizan-e-Raza Admin',
    loginSubtitle: 'Authorized access for quiz management, welfare oversight, and content publishing.',
    emailLabel: 'Administrator Email',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Enter administrator password',
    resetPassword: 'Reset password',
    resetToast: 'Contact Foundation Secretary for administrative password reset.',
    keepSignedIn: 'Keep this workstation signed in',
    signInButton: 'Sign In to Admin Portal',
    verifying: 'Verifying Administrator Credentials...',
    restrictedNote: 'Restricted single-administrator portal. Unauthorized access is denied.',
    returnPublic: 'Return to Public Application',
    loginSuccess: 'Signed in to Faizan-e-Raza Admin Portal.',
    errMissingFields: 'Please enter both administrator email and password.',
    errUnauthorized: 'Access denied. Only the authorized foundation administrator may sign in.',
    errInvalidCreds: 'Invalid administrator credentials. Access denied.',
    errAnonBlocked: 'Anonymous sessions cannot access the Admin Portal.',

    platformOverview: 'Platform Overview',
    welfareLabel: 'Welfare',
    welfareActive: 'Active',
    welfarePaused: 'Temporarily Paused',
    manageQuiz: 'Manage Quiz',
    activeQuizSession: 'Active Quiz Session',
    silsila: 'Silsila',
    todaysParticipants: "Today's Participants",
    answeredCorrectly: 'answered correctly',
    publishedMedia: 'Published Media',
    itemsCount: 'Items',
    mediaTypesSummary: 'Audio, Articles, Poetry, Books',
    inboxInquiries: 'Inbox Inquiries',
    messagesCount: 'Messages',
    inquiriesSummary: 'Q&A, Volunteers & Assistance',
    recentInquiries: 'Recent Inquiries & Requests',
    openInbox: 'Open Inbox',
    typeCol: 'Type',
    senderCol: 'Sender',
    summaryCol: 'Summary',
    dateCol: 'Date',
    quickManagement: 'Quick Management',
    editDailyQuiz: 'Edit Daily Quiz',
    manageParticipantScores: 'Manage Participant Scores & Profiles',
    toggleWelfareStatus: 'Toggle Welfare Status',
    uploadMediaBtn: 'Upload Audio / Article / Book',

    quizMgmtTitle: 'Quiz Management',
    quizMgmtSubtitle: 'Active Session',
    archiveAndNext: 'Archive & Start Next',
    publishSaveQuiz: 'Publish & Save Quiz',
    currentStudySession: 'Current Study Session & Question',
    sessionNumber: 'Session Number',
    silsilaNumber: 'Silsila / Series Number',
    schedule: 'Schedule',
    bookName: 'Book Name',
    topic: 'Topic',
    pageNumbers: 'Page Numbers',
    questionEn: 'Quiz Question (English)',
    questionUr: 'Quiz Question (Urdu)',
    optionLabel: 'Option',
    correctAnswer: 'Correct Answer',
    lessonExplanation: 'Lesson Explanation',
    nextLessonSchedule: 'Next Lesson Schedule',
    nextLessonNumber: 'Next Lesson / Series Number',
    nextTopic: 'Next Topic',
    nextPages: 'Next Pages',
    nextSchedule: 'Next Schedule',
    studyGroupLink: 'Study Group / External Link',

    participantsTitle: 'Participant Identity & Records Management',
    participantsSubtitle: 'UUID Registry',
    hideAuditLog: 'Hide Audit Log',
    auditLogBtn: 'Audit Log',
    exportParticipantsCsv: 'Export Participants CSV',
    searchNameOrUuid: 'Search by participant name or UUID...',
    all: 'all',
    active: 'active',
    suspended: 'suspended',
    archived: 'archived',
    noParticipantsFound: 'No matching participants found.',
    rankParticipantCol: 'Rank / Participant',
    participantUuidCol: 'Participant UUID',
    registeredCol: 'Registered',
    statusCol: 'Status',
    quizzesCorrectCol: 'Quizzes / Correct',
    pointsCol: 'Points',
    inspectCol: 'Inspect',
    profileHistoryBtn: 'Profile & History',
    auditTrailTitle: 'Administrative Audit Trail',
    noAuditEvents: 'No audit events recorded yet.',
    participantStatusLabel: 'Participant Status',
    statusNote: 'Changes are audit-logged; suspended participants are excluded from public leaderboard.',
    auditReasonPlaceholder: 'Audit reason...',
    completeQuizHistory: 'Complete Quiz History',
    noSubmissionsYet: 'No quiz submissions yet.',
    awardsAchievements: 'Awards & Achievements',
    grantNewAwardHeading: 'Grant New Award / Certificate / Achievement',
    grantTypeAward: 'Award',
    grantTypeCertificate: 'Certificate',
    grantTypeAchievement: 'Achievement',
    awardTitlePlaceholder: 'Title (e.g. Monthly Top Scholar)',
    descPlaceholder: 'Description...',
    sessionNotePlaceholder: 'Session / Note (optional)',
    grantSubmitBtn: 'Grant & Log to Participant UUID',

    leaderboardTitle: 'Quiz Leaderboard & Results Moderation',
    leaderboardSubtitle: 'Comprehensive participant score tracking, tie-breaking audit, and database moderation',
    exportCsv: 'Export CSV',
    allTimeTopThree: 'All-Time Top Three Participants',
    verifiedDbRecords: 'Verified Database Records',
    searchSubPlaceholder: 'Search participant by name or session topic...',
    allSessions: 'All Quiz Sessions',
    allDates: 'All Dates',
    past7Days: 'Past 7 Days',
    past30Days: 'Past 30 Days',
    showingRecords: 'participant submission records',
    rankAndParticipant: 'Rank / Participant',
    sessionDetailsCol: 'Session Details',
    submissionCol: 'Submission',
    correctTotalCol: 'Correct / Total',
    accuracyCol: 'Accuracy',
    actionsCol: 'Actions',
    moderateBtn: 'Moderate',
    moderateModalTitle: 'Moderate Participant Submission',
    moderateModalSub: 'Database changes create an immutable audit trail',
    participantNameLabel: 'Participant Name',
    correctAnswersLabel: 'Correct Answers',
    totalQuestionsLabel: 'Total Questions',
    pointsAwardedLabel: 'Points Awarded',
    moderationReasonLabel: 'Moderation Reason (Required for Audit Log)',
    moderationReasonPlaceholder: 'e.g., Typo correction in name, verified offline score adjustment',
    cancel: 'Cancel',
    saveLogAudit: 'Save & Log Audit',
    removeRecordTitle: 'Remove Leaderboard Submission',
    removeRecordMsg:
      'Are you sure you want to remove this participant record from the database leaderboard? This action will be recorded in the admin audit trail.',
    removeRecordBtn: 'Remove Record',
    standardEntry: 'Standard Entry',
    optionWord: 'Option',
    sessionWord: 'Session',
    correctWord: 'correct',

    quizArchiveTitle: 'Quiz Archive',
    quizArchiveSub: 'Previous study sessions and historical results',
    searchArchivePlaceholder: 'Search archive by book, topic, or session...',
    noArchivedQuizzes: 'No archived quiz sessions yet.',
    sessionCol: 'Session',
    bookTopicCol: 'Book & Topic',
    participantsCol: 'Participants',
    correctCol: 'Correct',
    archivedOnCol: 'Archived On',
    restoreBtn: 'Restore',
    deleteBtn: 'Delete',
    deleteArchiveTitle: 'Delete Archived Session',
    deleteArchiveMsg: 'Remove this archived quiz session permanently?',

    awardsTitle: 'Awards & Certificates',
    awardsSub: 'Manage honors, shields, and certificate gallery',
    editAward: 'Edit Award',
    addAward: 'Add Award / Certificate',
    cancelEdit: 'Cancel Edit',
    awardTitleLabel: 'Award Title',
    awardTitlePlaceholderAdmin: 'e.g., Excellence in Daily Study',
    sessionDetailsLabel: 'Session Details',
    yearLabel: 'Year',
    awardDescLabel: 'Award Description',
    awardDescPlaceholder: 'Describe the distinction or prize...',
    positionHoldersLabel: 'Position Holders (one per line: Position | Name | Prize)',
    certImageLabel: 'Certificate / Prize Image',
    uploadPhoto: 'Upload Photo',
    saveAwardChanges: 'Save Award Changes',
    publishAward: 'Publish Award',
    publishedAwards: 'Published Awards',
    noAwardsPublished: 'No awards published yet.',
    editBtn: 'Edit',
    deleteAwardTitle: 'Delete Award',
    deleteAwardMsg: 'Remove this award from the public gallery?',

    welfareTitle: 'Welfare Management',
    welfareSub: 'Control service status, relief campaigns, and requests',
    serviceStatusToggle: 'Service Status Toggle',
    activeBtn: 'Active',
    pausedBtn: 'Temporarily Paused',
    activeSummaryLabel: 'Active Status Summary',
    pausedNoticeLabel: 'Paused Notice Message',
    expectedResumptionLabel: 'Expected Resumption Info',
    saveWelfareBtn: 'Save Welfare Information',
    editCampaign: 'Edit Welfare Campaign',
    addCampaign: 'Add / Manage Welfare Campaigns',
    campaignTitlePlaceholder: 'Campaign title',
    campaignTagPlaceholder: 'Tag (e.g., Winter Relief)',
    campaignReachPlaceholder: 'Reach (e.g., 14 Neighborhoods)',
    campaignDescPlaceholder: 'Campaign description...',
    updateCampaignBtn: 'Update Campaign',
    addCampaignBtn: 'Add Campaign',
    requestsHeading: 'Volunteer & Assistance Requests',
    noRequestsYet: 'No requests received yet.',
    deleteCampaignTitle: 'Delete Campaign',
    deleteCampaignMsg: 'Remove this welfare campaign?',

    mediaTitle: 'Media & Content Management',
    mediaSub: 'Manage Audio, Articles, Durar-e-Sukhan Poetry, and Books',
    editContent: 'Edit Content',
    addNewContent: 'Add New Content',
    contentType: 'Content Type',
    audioOption: 'Audio',
    articleOption: 'Article',
    poetryOption: 'Poetry (Durar-e-Sukhan)',
    bookOption: 'Book / PDF',
    audioCategory: 'Audio Category',
    poetryCategory: 'Poetry Category',
    studyCategory: 'Study Category',
    titleLabel: 'Title',
    speakerLabel: 'Speaker',
    poetLabel: 'Poet',
    authorLabel: 'Author',
    optionalAuthorPlaceholder: 'Optional scholar / author name',
    coupletsLabel: 'Couplets (each line is one hemistich / misra)',
    descriptionContentLabel: 'Description / Content',
    contentPlaceholder: 'Enter description, article paragraphs, or poetry verses...',
    externalUrlLabel: 'External URL',
    audioStream: 'Audio Stream',
    pdfLink: 'PDF Link',
    uploadAudioFile: 'Upload Local Audio File',
    saveChanges: 'Save Changes',
    publishWord: 'Publish',
    publishedCatalog: 'Published Catalog',
    deleteContentTitle: 'Delete Content Item',
    deleteContentMsg: 'Are you sure you want to permanently remove this content item?',

    leadershipTitle: 'Leadership & Mission',
    leadershipSub: 'Manage Founder, Patron, Supervisor, and Foundation missions',
    saveAllChanges: 'Save All Changes',
    nameLabel: 'Name',
    designationBioLabel: 'Designation & Bio',
    missionObjectives: 'Mission & Objectives',
    aboutFoundation: 'About the Foundation',
    educationalMission: 'Educational Mission',
    literaryMission: 'Literary Mission',
    reformativeObjectives: 'Reformative Objectives',

    brandingTitle: 'Foundation Branding',
    brandingSub: 'Customize logo and official portal identity',
    officialLogoHeading: 'Official Foundation Logo',
    officialLogoDesc:
      'Upload a square PNG or SVG emblem to replace the header & splash logo across the app, or restore the original Faizan-e-Raza emblem at any time.',
    uploadCustomLogo: 'Upload Custom Logo',
    foundationNameLabel: 'Foundation Name',
    portalSubtitleLabel: 'Portal Subtitle',
    saveCustomBranding: 'Save Custom Branding',
    restoreOriginalLogo: 'Restore Original Logo',

    inboxTitle: 'Inquiry Inbox',
    inboxSub: 'Questions, volunteer applications, assistance requests, and general messages',
    searchInboxPlaceholder: 'Search sender, contact, or message...',
    noInboxMessages: 'No messages match your current filter.',
    contactCol: 'Contact',
    messageCol: 'Message',
    actionCol: 'Action',
    deleteInquiryTitle: 'Delete Inquiry',
    deleteInquiryMsg: 'Permanently delete this message from the inquiry inbox?',
    confirmDelete: 'Confirm Delete',

    toastUnauthorized: 'Unauthorized: Admin access required.',
    toastModerated: 'Submission moderated & logged to audit trail.',
    toastRemovedLeaderboard: 'Submission removed from leaderboard.',
    toastStatusChanged: 'Participant status updated.',
    toastAwardGranted: 'Award / achievement granted to participant.',
    toastSignedOut: 'Administrator signed out securely.',
    toastCsvExported: 'CSV exported successfully.',
    toastNoExport: 'No records available to export.',
    toastModerationReasonReq: 'Please provide an audit trail reason for this correction.',
    toastBrandingSaved: 'Foundation branding saved.',
    toastLogoRestored: 'Original Faizan-e-Raza logo restored.',
    toastQuizUpdated: 'Quiz session updated and published.',
    toastQuizArchived: 'Current quiz session archived and next prepared.',
    toastQuizRestored: 'Archived quiz session restored as active.',
    toastArchiveDeleted: 'Archived quiz deleted.',
    toastAwardAdded: 'Award added to gallery.',
    toastAwardUpdated: 'Award updated.',
    toastAwardDeleted: 'Award deleted.',
    toastWelfareUpdated: 'Welfare status updated.',
    toastCampaignAdded: 'Welfare campaign added.',
    toastCampaignUpdated: 'Welfare campaign updated.',
    toastCampaignRemoved: 'Campaign removed.',
    toastAudioAdded: 'Audio added to library.',
    toastAudioUpdated: 'Audio updated.',
    toastAudioDeleted: 'Audio deleted.',
    toastArticlePublished: 'Article published.',
    toastArticleUpdated: 'Article updated.',
    toastArticleDeleted: 'Article deleted.',
    toastPoetryAdded: 'Poetry added to Durar-e-Sukhan.',
    toastPoetryUpdated: 'Poetry updated.',
    toastPoetryDeleted: 'Poetry removed.',
    toastBookAdded: 'Book added to library.',
    toastBookUpdated: 'Book updated.',
    toastBookDeleted: 'Book removed.',
    toastIntroUpdated: 'Foundation introduction updated.',
    toastInquiryDeleted: 'Inquiry deleted.',

    booksMgmtTitle: 'Manage Digital Books',
    booksMgmtSub: 'Upload PDF books, manage covers, preview reader output, and control publishing status',
    uploadNewBook: 'Upload New Book',
    editBookDetails: 'Edit Book Details',
    uploadPdfFile: 'Upload PDF Document (Resumable)',
    replacePdfFile: 'Replace PDF File',
    uploadCoverImage: 'Upload Cover Image',
    replaceCoverImage: 'Replace Cover Image',
    bookLanguageLabel: 'Book Language',
    bookCategoryLabel: 'Book Category',
    bookAuthorLabel: 'Author / Compiler',
    bookPagesLabel: 'Total Pages / Length',
    bookStudyPagesLabel: 'Current Study Pages (optional)',
    publishStatusLabel: 'Visibility Status',
    publishedBadge: 'Published',
    draftUnpublishedBadge: 'Unpublished Draft',
    featuredBookLabel: 'Mark as Featured Book',
    featuredBadge: 'Featured',
    previewBeforePublishBtn: 'Preview PDF Before Publishing',
    publishBookBtn: 'Publish',
    unpublishBookBtn: 'Unpublish',
    uploadingProgressLabel: 'Uploading book assets...',
    uploadSuccessMsg: 'Book assets uploaded and saved successfully.',
    uploadErrorMsg: 'Failed to upload book assets. Please verify file format and admin session.',
    pdfSelectedLabel: 'Selected PDF:',
    noCoverUploaded: 'No custom cover uploaded',
    booksCatalogCount: 'books in library',
    deleteBookTitle: 'Delete Book Permanently',
    deleteBookMsg: 'Remove this book, its PDF document, and cover image from the digital library?',
    searchBooksAdminPlaceholder: 'Search books by title or author...',
    filterAllLanguages: 'All Languages',
    filterAllStatus: 'All Statuses',
    filterPublishedOnly: 'Published Only',
    filterDraftsOnly: 'Unpublished Drafts',
    noBooksAdminMsg: 'No digital books match your filters.',

    wazifaMgmtTitle: 'Daily Wazifa & Monthly Dua',
    wazifaMgmtSub: 'Publish daily Awrad, Wazifa introduction, Mahana Isal-e-Sawab Dua, and inspect completion reports',
    wazifaDateLabel: 'Wazifa Date',
    wazifaTitleLabel: 'Wazifa Title',
    wazifaIntroLabel: 'Wazifa Introduction (Mukhtasar Taaruf)',
    saveWazifaBtn: 'Save Daily Wazifa',
    saveWazifaIntroBtn: 'Save Introduction',
    monthlyDuaHeading: 'Mahana Isal-e-Sawab Dua',
    monthlyDuaMonthLabel: 'Month',
    saveMonthlyDuaBtn: 'Save Monthly Dua',
    wazifaReportsHeading: 'Wazifa Recitation Reports',
    showMonthlyTotalsBtn: 'Show Monthly Totals',
    showDailyTotalsBtn: 'Show Selected Day',
    bookSessionsHeading: 'Book-Wise Quiz Sessions',
    startBookSessionBtn: 'Start New Book Session',
    endSessionTop10Btn: 'End Session & Calculate Top 10',
    importTop10CertsBtn: 'Generate Top 10 Draft Certificates',
    publishSessionCertsBtn: 'Publish Certificates to Visitors',
    unpublishSessionCertsBtn: 'Hide Session Certificates',
    quizParticipationToggleLabel: 'Quiz Participation Status',
    questionHiLabel: 'Question (Hindi)',
    certificatesSectionHeading: 'Printable Quiz Certificates',
    certNameEnLabel: 'Participant Name (English)',
    certNameUrLabel: 'Participant Name (Urdu)',
    certBookLabel: 'Book Name',
    certRankLabel: 'Rank (e.g. 1st)',
    certScoreLabel: 'Correct Score',
    certTotalLabel: 'Total Questions',
    certDateLabel: 'Certificate Date',
    previewPrintCertBtn: 'Preview / Print Certificate',
    saveCertBtn: 'Save Certificate',
    welfareHiddenBtn: 'Hidden',
    welfareFundsHeadingAdmin: 'Welfare Funds & Transparency Ledger',
    fundReceivedOption: 'Funds Received',
    fundUtilizedOption: 'Funds Utilized',
    fundAmountLabel: 'Amount (INR)',
    fundNoteLabel: 'Description / Note',
    addFundEntryBtn: 'Save Fund Entry',
    qaReplyPlaceholder: 'Write scholarly answer here...',
    attachAudioAnswerLabel: 'Optional Audio Answer (MP3/M4A)',
    publishQaAnswerBtn: 'Save & Publish Answer',
    keepPendingBtn: 'Keep Pending',
    replyWhatsappBtn: 'Reply on WhatsApp',
  },
  ur: {
    adminPortal: 'ایڈمن پورٹل',
    adminSubtitle: 'فیضانِ رضا فاؤنڈیشن • انتظامی پینل',
    navDashboard: 'ڈیش بورڈ',
    navLeaderboard: 'کوئز لیڈر بورڈ',
    navQuizMgmt: 'کوئز مینجمنٹ',
    navWazifa: 'روزانہ وظیفہ و دعا',
    navParticipants: 'شرکاء اور نتائج',
    navArchive: 'کوئز آرکائیو',
    navAwards: 'انعامات و اسناد',
    navWelfare: 'فلاحی انتظامات',
    navBooks: 'کتب مینجمنٹ',
    navMedia: 'میڈیا اور مواد',
    navLeadership: 'قیادت و مشن',
    navBranding: 'برانڈنگ',
    navInbox: 'انکوائری ان باکس',
    signedInAs: 'لاگ ان بطور:',
    openPublicPortal: 'عوامی پورٹل کھولیں',
    signOutAdmin: 'ایڈمن لاگ آؤٹ',
    languageLabel: 'ایڈمن زبان',
    langEn: 'EN',
    langUr: 'اردو',
    closeSidebar: 'سائیڈ بار بند کریں',
    openAdminNav: 'ایڈمن مینو کھولیں',

    loginBadge: 'انتظامی پورٹل',
    loginTitle: 'فیضانِ رضا ایڈمن',
    loginSubtitle: 'کوئز انتظام، فلاحی نگرانی اور مواد کی اشاعت کے لیے مجاز رسائی۔',
    emailLabel: 'ایڈمنسٹریٹر ای میل',
    passwordLabel: 'پاس ورڈ',
    passwordPlaceholder: 'ایڈمنسٹریٹر پاس ورڈ درج کریں',
    resetPassword: 'پاس ورڈ ری سیٹ',
    resetToast: 'پاس ورڈ کی بحالی کے لیے فاؤنڈیشن سیکریٹری سے رابطہ کریں۔',
    keepSignedIn: 'اس ورک اسٹیشن پر لاگ ان برقرار رکھیں',
    signInButton: 'ایڈمن پورٹل میں لاگ ان کریں',
    verifying: 'ایڈمن اسناد کی تصدیق ہو رہی ہے...',
    restrictedNote: 'محدود واحد ایڈمنسٹریٹر پورٹل۔ غیر مجاز رسائی ممنوع ہے۔',
    returnPublic: 'عوامی پورٹل پر واپس جائیں',
    loginSuccess: 'فیضانِ رضا ایڈمن پورٹل میں کامیابی سے لاگ ان ہو گیا۔',
    errMissingFields: 'براہِ کرم ایڈمنسٹریٹر ای میل اور پاس ورڈ دونوں درج کریں۔',
    errUnauthorized: 'رسائی مسترد۔ صرف مجاز فاؤنڈیشن ایڈمنسٹریٹر ہی لاگ ان کر سکتا ہے۔',
    errInvalidCreds: 'غلط ایڈمنسٹریٹر اسناد۔ رسائی مسترد کر دی گئی۔',
    errAnonBlocked: 'گمنام (Anonymous) صارفین ایڈمن پورٹل تک رسائی حاصل نہیں کر سکتے۔',

    platformOverview: 'پلیٹ فارم کا مجموعی جائزہ',
    welfareLabel: 'فلاحی خدمت',
    welfareActive: 'جاری ہے',
    welfarePaused: 'عارضی طور پر معطل',
    manageQuiz: 'کوئز منظم کریں',
    activeQuizSession: 'موجودہ کوئز سیشن',
    silsila: 'سلسلہ',
    todaysParticipants: 'آج کے شرکاء',
    answeredCorrectly: 'نے درست جواب دیا',
    publishedMedia: 'شائع شدہ مواد',
    itemsCount: 'آئٹمز',
    mediaTypesSummary: 'آڈیو، مضامین، شاعری، کتب',
    inboxInquiries: 'موصولہ پیغامات',
    messagesCount: 'پیغامات',
    inquiriesSummary: 'سوالات، رضاکار اور امداد',
    recentInquiries: 'حالیہ استفسارات اور درخواستیں',
    openInbox: 'ان باکس کھولیں',
    typeCol: 'قسم',
    senderCol: 'مرسل',
    summaryCol: 'خلاصہ',
    dateCol: 'تاریخ',
    quickManagement: 'فوری انتظامات',
    editDailyQuiz: 'روزانہ کوئز میں ترمیم کریں',
    manageParticipantScores: 'شرکاء کے اسکور اور پروفائل منظم کریں',
    toggleWelfareStatus: 'فلاحی خدمت کی کیفیت تبدیل کریں',
    uploadMediaBtn: 'آڈیو / مضمون / کتاب اپ لوڈ کریں',

    quizMgmtTitle: 'کوئز مینجمنٹ',
    quizMgmtSubtitle: 'موجودہ سیشن',
    archiveAndNext: 'محفوظ کریں اور اگلا سیشن شروع کریں',
    publishSaveQuiz: 'کوئز شائع اور محفوظ کریں',
    currentStudySession: 'موجودہ مطالعہ سیشن اور سوال',
    sessionNumber: 'سیشن نمبر',
    silsilaNumber: 'سلسلہ نمبر',
    schedule: 'شیڈول',
    bookName: 'کتاب کا نام',
    topic: 'عنوان / موضوع',
    pageNumbers: 'صفحہ نمبر',
    questionEn: 'کوئز سوال (انگریزی)',
    questionUr: 'کوئز سوال (اردو)',
    optionLabel: 'آپشن',
    correctAnswer: 'درست جواب',
    lessonExplanation: 'سبق کی وضاحت',
    nextLessonSchedule: 'اگلے سبق کا شیڈول',
    nextLessonNumber: 'اگلا سبق / سلسلہ نمبر',
    nextTopic: 'اگلا موضوع',
    nextPages: 'اگلے صفحات',
    nextSchedule: 'اگلا شیڈول',
    studyGroupLink: 'اسٹڈی گروپ / بیرونی لنک',

    participantsTitle: 'شرکاء کی شناخت اور ریکارڈ مینجمنٹ',
    participantsSubtitle: 'یو یو آئی ڈی رجسٹری',
    hideAuditLog: 'آڈٹ لاگ چھپائیں',
    auditLogBtn: 'آڈٹ لاگ',
    exportParticipantsCsv: 'شرکاء CSV برآمد کریں',
    searchNameOrUuid: 'شریک کے نام یا UUID سے تلاش کریں...',
    all: 'تمام',
    active: 'فعال',
    suspended: 'معطل',
    archived: 'محفوظ شدہ',
    noParticipantsFound: 'کوئی مماثل شریک نہیں ملا۔',
    rankParticipantCol: 'درجہ / شریک',
    participantUuidCol: 'شریک UUID',
    registeredCol: 'تاریخِ شمولیت',
    statusCol: 'حالت',
    quizzesCorrectCol: 'کوئزز / درست',
    pointsCol: 'پوائنٹس',
    inspectCol: 'معائنہ',
    profileHistoryBtn: 'پروفائل اور ہسٹری',
    auditTrailTitle: 'انتظامی آڈٹ ٹریل',
    noAuditEvents: 'ابھی تک کوئی آڈٹ سرگرمی ریکارڈ نہیں ہوئی۔',
    participantStatusLabel: 'شریک کی کیفیت',
    statusNote: 'تبدیلیاں آڈٹ لاگ میں محفوظ ہوتی ہیں؛ معطل شرکاء عوامی لیڈر بورڈ سے خارج رہتے ہیں۔',
    auditReasonPlaceholder: 'آڈٹ کی وجہ لکھیں...',
    completeQuizHistory: 'مکمل کوئز ہسٹری',
    noSubmissionsYet: 'ابھی تک کوئی کوئز جمع نہیں کرایا گیا۔',
    awardsAchievements: 'انعامات اور کامیابیاں',
    grantNewAwardHeading: 'نیا انعام / سرٹیفکیٹ / کامیابی تفویض کریں',
    grantTypeAward: 'انعام',
    grantTypeCertificate: 'سرٹیفکیٹ',
    grantTypeAchievement: 'کامیابی',
    awardTitlePlaceholder: 'عنوان (مثلاً: ماہانہ بہترین طالب علم)',
    descPlaceholder: 'تفصیل...',
    sessionNotePlaceholder: 'سیشن / نوٹ (اختیاری)',
    grantSubmitBtn: 'تفویض کریں اور UUID میں محفوظ کریں',

    leaderboardTitle: 'کوئز لیڈر بورڈ اور نتائج کی نگرانی',
    leaderboardSubtitle: 'شرکاء کے اسکور، ٹائی بریکنگ آڈٹ اور ڈیٹا بیس ماڈریشن',
    exportCsv: 'CSV برآمد کریں',
    allTimeTopThree: 'اب تک کے سرفہرست تین شرکاء',
    verifiedDbRecords: 'تصدیق شدہ ڈیٹا بیس ریکارڈز',
    searchSubPlaceholder: 'شریک کے نام یا سیشن کے موضوع سے تلاش کریں...',
    allSessions: 'تمام کوئز سیشنز',
    allDates: 'تمام تاریخیں',
    past7Days: 'گزشتہ 7 دن',
    past30Days: 'گزشتہ 30 دن',
    showingRecords: 'شرکاء کے جمع کردہ ریکارڈز',
    rankAndParticipant: 'درجہ / شریک',
    sessionDetailsCol: 'سیشن کی تفصیلات',
    submissionCol: 'جمع کردہ جواب',
    correctTotalCol: 'درست / کل',
    accuracyCol: 'درستگی',
    actionsCol: 'اقدامات',
    moderateBtn: 'ترمیم کریں',
    moderateModalTitle: 'شریک کے ریکارڈ میں ترمیم کریں',
    moderateModalSub: 'ڈیٹا بیس میں تبدیلیاں مستقل آڈٹ ٹریل بناتی ہیں',
    participantNameLabel: 'شریک کا نام',
    correctAnswersLabel: 'درست جوابات',
    totalQuestionsLabel: 'کل سوالات',
    pointsAwardedLabel: 'دیے گئے پوائنٹس',
    moderationReasonLabel: 'ترمیم کی وجہ (آڈٹ لاگ کے لیے لازمی)',
    moderationReasonPlaceholder: 'مثلاً: نام کی تصحیح یا آف لائن اسکور کی درستی',
    cancel: 'منسوخ کریں',
    saveLogAudit: 'محفوظ کریں اور آڈٹ لاگ بنائیں',
    removeRecordTitle: 'لیڈر بورڈ ریکارڈ حذف کریں',
    removeRecordMsg:
      'کیا آپ واقعی اس شریک کا ریکارڈ ڈیٹا بیس لیڈر بورڈ سے حذف کرنا چاہتے ہیں؟ یہ عمل ایڈمن آڈٹ ٹریل میں ریکارڈ ہوگا۔',
    removeRecordBtn: 'ریکارڈ حذف کریں',
    standardEntry: 'معیاری اندراج',
    optionWord: 'آپشن',
    sessionWord: 'سیشن',
    correctWord: 'درست',

    quizArchiveTitle: 'کوئز آرکائیو',
    quizArchiveSub: 'پچھلے مطالعہ سیشنز اور تاریخی نتائج',
    searchArchivePlaceholder: 'کتاب، موضوع یا سیشن کے ذریعے آرکائیو تلاش کریں...',
    noArchivedQuizzes: 'ابھی تک کوئی کوئز سیشن آرکائیو نہیں ہوا۔',
    sessionCol: 'سیشن',
    bookTopicCol: 'کتاب اور موضوع',
    participantsCol: 'شرکاء',
    correctCol: 'درست',
    archivedOnCol: 'آرکائیو کی تاریخ',
    restoreBtn: 'بحال کریں',
    deleteBtn: 'حذف کریں',
    deleteArchiveTitle: 'آرکائیو شدہ سیشن حذف کریں',
    deleteArchiveMsg: 'کیا آپ اس آرکائیو شدہ کوئز سیشن کو مستقل طور پر حذف کرنا چاہتے ہیں؟',

    awardsTitle: 'انعامات و اسناد',
    awardsSub: 'اعزازات، شیلڈز اور سرٹیفکیٹ گیلری منظم کریں',
    editAward: 'انعام میں ترمیم کریں',
    addAward: 'نیا انعام / سرٹیفکیٹ شامل کریں',
    cancelEdit: 'ترمیم منسوخ کریں',
    awardTitleLabel: 'انعام کا عنوان',
    awardTitlePlaceholderAdmin: 'مثلاً: روزانہ مطالعہ میں نمایاں کارکردگی',
    sessionDetailsLabel: 'سیشن کی تفصیلات',
    yearLabel: 'سال',
    awardDescLabel: 'انعام کی تفصیل',
    awardDescPlaceholder: 'اعزاز یا انعام کی وضاحت لکھیں...',
    positionHoldersLabel: 'پوزیشن ہولڈرز (ہر سطر میں: پوزیشن | نام | انعام)',
    certImageLabel: 'سرٹیفکیٹ / انعام کی تصویر',
    uploadPhoto: 'تصویر اپ لوڈ کریں',
    saveAwardChanges: 'تبدیلیاں محفوظ کریں',
    publishAward: 'انعام شائع کریں',
    publishedAwards: 'شائع شدہ انعامات',
    noAwardsPublished: 'ابھی تک کوئی انعام شائع نہیں ہوا۔',
    editBtn: 'ترمیم',
    deleteAwardTitle: 'انعام حذف کریں',
    deleteAwardMsg: 'کیا آپ اس انعام کو عوامی گیلری سے ہٹانا چاہتے ہیں؟',

    welfareTitle: 'فلاحی انتظامات',
    welfareSub: 'خدمت کی کیفیت، امدادی مہمات اور درخواستیں منظم کریں',
    serviceStatusToggle: 'خدمت کی کیفیت کی تبدیلی',
    activeBtn: 'جاری ہے',
    pausedBtn: 'عارضی طور پر معطل',
    activeSummaryLabel: 'فعال کیفیت کا خلاصہ',
    pausedNoticeLabel: 'معطلی کا پیغام',
    expectedResumptionLabel: 'متوقع بحالی کی اطلاع',
    saveWelfareBtn: 'فلاحی معلومات محفوظ کریں',
    editCampaign: 'فلاحی مہم میں ترمیم کریں',
    addCampaign: 'فلاحی مہمات شامل / منظم کریں',
    campaignTitlePlaceholder: 'مہم کا عنوان',
    campaignTagPlaceholder: 'ٹیگ (مثلاً: موسمِ سرما امداد)',
    campaignReachPlaceholder: 'دائرہ کار (مثلاً: 14 علاقے)',
    campaignDescPlaceholder: 'مہم کی تفصیل...',
    updateCampaignBtn: 'مہم اپ ڈیٹ کریں',
    addCampaignBtn: 'مہم شامل کریں',
    requestsHeading: 'رضاکار اور امداد کی درخواستیں',
    noRequestsYet: 'ابھی تک کوئی درخواست موصول نہیں ہوئی۔',
    deleteCampaignTitle: 'مہم حذف کریں',
    deleteCampaignMsg: 'کیا آپ اس فلاحی مہم کو حذف کرنا چاہتے ہیں؟',

    mediaTitle: 'میڈیا اور مواد کا انتظام',
    mediaSub: 'آڈیو، مضامین، دررِ سخن شاعری اور کتب منظم کریں',
    editContent: 'مواد میں ترمیم کریں',
    addNewContent: 'نیا مواد شامل کریں',
    contentType: 'مواد کی قسم',
    audioOption: 'آڈیو',
    articleOption: 'مضمون',
    poetryOption: 'شاعری (دررِ سخن)',
    bookOption: 'کتاب / PDF',
    audioCategory: 'آڈیو زمرہ',
    poetryCategory: 'شاعری زمرہ',
    studyCategory: 'مطالعہ زمرہ',
    titleLabel: 'عنوان',
    speakerLabel: 'مقرر / خطیب',
    poetLabel: 'شاعر',
    authorLabel: 'مصنف',
    optionalAuthorPlaceholder: 'عالم / مصنف کا نام (اختیاری)',
    coupletsLabel: 'اشعار (ہر سطر ایک مصرع ہے)',
    descriptionContentLabel: 'تفصیل / متن',
    contentPlaceholder: 'تفصیل، مضمون کے پیراگراف یا اشعار درج کریں...',
    externalUrlLabel: 'بیرونی لنک',
    audioStream: 'آڈیو لنک',
    pdfLink: 'PDF لنک',
    uploadAudioFile: 'مقامی آڈیو فائل اپ لوڈ کریں',
    saveChanges: 'تبدیلیاں محفوظ کریں',
    publishWord: 'شائع کریں',
    publishedCatalog: 'شائع شدہ کیٹلاگ',
    deleteContentTitle: 'مواد حذف کریں',
    deleteContentMsg: 'کیا آپ واقعی اس مواد کو مستقل طور پر حذف کرنا چاہتے ہیں؟',

    leadershipTitle: 'قیادت اور مشن',
    leadershipSub: 'بانی، سرپرست، ناظم اور فاؤنڈیشن کے مقاصد منظم کریں',
    saveAllChanges: 'تمام تبدیلیاں محفوظ کریں',
    nameLabel: 'نام',
    designationBioLabel: 'عہدہ اور تعارف',
    missionObjectives: 'مشن اور مقاصد',
    aboutFoundation: 'فاؤنڈیشن کا تعارف',
    educationalMission: 'تعلیمی مشن',
    literaryMission: 'ادبی مشن',
    reformativeObjectives: 'اصلاحی مقاصد',

    brandingTitle: 'فاؤنڈیشن برانڈنگ',
    brandingSub: 'لوگو اور پورٹل کی سرکاری شناخت تبدیل کریں',
    officialLogoHeading: 'فاؤنڈیشن کا سرکاری لوگو',
    officialLogoDesc:
      'ہیڈر اور اسپلیش اسکرین کا لوگو تبدیل کرنے کے لیے چوکور PNG یا SVG تصویر اپ لوڈ کریں، یا کسی بھی وقت اصل لوگو بحال کریں۔',
    uploadCustomLogo: 'نیا لوگو اپ لوڈ کریں',
    foundationNameLabel: 'فاؤنڈیشن کا نام',
    portalSubtitleLabel: 'پورٹل ذیلی عنوان',
    saveCustomBranding: 'کسٹم برانڈنگ محفوظ کریں',
    restoreOriginalLogo: 'اصل لوگو بحال کریں',

    inboxTitle: 'انکوائری ان باکس',
    inboxSub: 'سوالات، رضاکارانہ درخواستیں، امداد کی درخواستیں اور عام پیغامات',
    searchInboxPlaceholder: 'مرسل، رابطہ یا پیغام تلاش کریں...',
    noInboxMessages: 'آپ کے فلٹر سے مماثل کوئی پیغام نہیں ملا۔',
    contactCol: 'رابطہ',
    messageCol: 'پیغام',
    actionCol: 'عمل',
    deleteInquiryTitle: 'انکوائری حذف کریں',
    deleteInquiryMsg: 'کیا آپ اس پیغام کو انکوائری ان باکس سے مستقل طور پر حذف کرنا چاہتے ہیں؟',
    confirmDelete: 'حذف کی تصدیق کریں',

    toastUnauthorized: 'غیر مجاز: ایڈمن رسائی درکار ہے۔',
    toastModerated: 'ریکارڈ میں ترمیم کر دی گئی اور آڈٹ ٹریل میں محفوظ ہو گیا۔',
    toastRemovedLeaderboard: 'ریکارڈ لیڈر بورڈ سے ہٹا دیا گیا۔',
    toastStatusChanged: 'شریک کی کیفیت تبدیل کر دی گئی۔',
    toastAwardGranted: 'شریک کو انعام / کامیابی تفویض کر دی گئی۔',
    toastSignedOut: 'ایڈمنسٹریٹر محفوظ طریقے سے لاگ آؤٹ ہو گیا۔',
    toastCsvExported: 'CSV فائل کامیابی سے برآمد ہو گئی۔',
    toastNoExport: 'برآمد کرنے کے لیے کوئی ریکارڈ دستیاب نہیں۔',
    toastModerationReasonReq: 'براہِ کرم اس ترمیم کے لیے آڈٹ ٹریل کی وجہ درج کریں۔',
    toastBrandingSaved: 'فاؤنڈیشن برانڈنگ محفوظ ہو گئی۔',
    toastLogoRestored: 'اصل فیضانِ رضا لوگو بحال کر دیا گیا۔',
    toastQuizUpdated: 'کوئز سیشن اپ ڈیٹ اور شائع کر دیا گیا۔',
    toastQuizArchived: 'موجودہ کوئز محفوظ ہو گیا اور نیا سیشن تیار ہے۔',
    toastQuizRestored: 'آرکائیو شدہ کوئز بطور فعال سیشن بحال ہو گیا۔',
    toastArchiveDeleted: 'آرکائیو شدہ کوئز حذف کر دیا گیا۔',
    toastAwardAdded: 'انعام گیلری میں شامل کر دیا گیا۔',
    toastAwardUpdated: 'انعام اپ ڈیٹ کر دیا گیا۔',
    toastAwardDeleted: 'انعام حذف کر دیا گیا۔',
    toastWelfareUpdated: 'فلاحی کیفیت اپ ڈیٹ ہو گئی۔',
    toastCampaignAdded: 'فلاحی مہم شامل کر دی گئی۔',
    toastCampaignUpdated: 'فلاحی مہم اپ ڈیٹ کر دی گئی۔',
    toastCampaignRemoved: 'فلاحی مہم ہٹا دی گئی۔',
    toastAudioAdded: 'آڈیو لائبریری میں شامل کر دی گئی۔',
    toastAudioUpdated: 'آڈیو اپ ڈیٹ ہو گئی۔',
    toastAudioDeleted: 'آڈیو حذف کر دی گئی۔',
    toastArticlePublished: 'مضمون شائع کر دیا گیا۔',
    toastArticleUpdated: 'مضمون اپ ڈیٹ کر دیا گیا۔',
    toastArticleDeleted: 'مضمون حذف کر دیا گیا۔',
    toastPoetryAdded: 'کلام دررِ سخن میں شامل کر دیا گیا۔',
    toastPoetryUpdated: 'کلام اپ ڈیٹ کر دیا گیا۔',
    toastPoetryDeleted: 'کلام ہٹا دیا گیا۔',
    toastBookAdded: 'کتاب لائبریری میں شامل کر دی گئی۔',
    toastBookUpdated: 'کتاب اپ ڈیٹ ہو گئی۔',
    toastBookDeleted: 'کتاب ہٹا دی گئی۔',
    toastIntroUpdated: 'فاؤنڈیشن کا تعارف اپ ڈیٹ ہو گیا۔',
    toastInquiryDeleted: 'پیغام حذف کر دیا گیا۔',

    booksMgmtTitle: 'ڈیجیٹل کتب مینجمنٹ',
    booksMgmtSub: 'PDF کتب اپ لوڈ کریں، سرورق منظم کریں، شائع کرنے سے پہلے پیش نظارہ کریں اور اشاعت کنٹرول کریں',
    uploadNewBook: 'نئی کتاب اپ لوڈ کریں',
    editBookDetails: 'کتاب کی تفصیلات میں ترمیم',
    uploadPdfFile: 'PDF کتاب اپ لوڈ کریں (Resumable)',
    replacePdfFile: 'PDF فائل تبدیل کریں',
    uploadCoverImage: 'سرورق (Cover) اپ لوڈ کریں',
    replaceCoverImage: 'سرورق تبدیل کریں',
    bookLanguageLabel: 'کتاب کی زبان',
    bookCategoryLabel: 'کتاب کا زمرہ',
    bookAuthorLabel: 'مصنف / مرتب',
    bookPagesLabel: 'کل صفحات',
    bookStudyPagesLabel: 'موجودہ مطالعہ صفحات (اختیاری)',
    publishStatusLabel: 'اشاعت کی کیفیت',
    publishedBadge: 'شائع شدہ',
    draftUnpublishedBadge: 'غیر شائع شدہ مسودہ',
    featuredBookLabel: 'منتخب کتاب (Featured) کے طور پر نشان زد کریں',
    featuredBadge: 'منتخب',
    previewBeforePublishBtn: 'شائع کرنے سے پہلے PDF پیش نظارہ کریں',
    publishBookBtn: 'شائع کریں',
    unpublishBookBtn: 'غیر شائع کریں',
    uploadingProgressLabel: 'کتاب کی فائلیں اپ لوڈ ہو رہی ہیں...',
    uploadSuccessMsg: 'کتاب اور اس کی فائلیں کامیابی سے محفوظ ہو گئیں۔',
    uploadErrorMsg: 'اپ لوڈ ناکام رہا۔ براہ کرم فائل کی قسم اور ایڈمن سیشن چیک کریں۔',
    pdfSelectedLabel: 'منتخب شدہ PDF:',
    noCoverUploaded: 'کوئی کسٹم سرورق اپ لوڈ نہیں',
    booksCatalogCount: 'کتب لائبریری میں موجود ہیں',
    deleteBookTitle: 'کتاب مستقل حذف کریں',
    deleteBookMsg: 'کیا آپ واقعی اس کتاب، اس کی PDF فائل اور سرورق کو مستقل طور پر حذف کرنا چاہتے ہیں؟',
    searchBooksAdminPlaceholder: 'عنوان یا مصنف سے کتاب تلاش کریں...',
    filterAllLanguages: 'تمام زبانیں',
    filterAllStatus: 'تمام کیفیات',
    filterPublishedOnly: 'صرف شائع شدہ',
    filterDraftsOnly: 'غیر شائع شدہ مسودے',
    noBooksAdminMsg: 'آپ کے فلٹر کے مطابق کوئی کتاب نہیں ملی۔',

    wazifaMgmtTitle: 'روزانہ وظیفہ اور ماہانہ دعا',
    wazifaMgmtSub: 'روزانہ اوراد، مختصر تعارف، ماہانہ ایصالِ ثواب دعا شائع کریں اور رپورٹس دیکھیں',
    wazifaDateLabel: 'وظیفہ کی تاریخ',
    wazifaTitleLabel: 'وظیفہ کا عنوان',
    wazifaIntroLabel: 'مختصر تعارف (وظیفہ کی وضاحت)',
    saveWazifaBtn: 'روزانہ وظیفہ محفوظ کریں',
    saveWazifaIntroBtn: 'تعارف محفوظ کریں',
    monthlyDuaHeading: 'ماہانہ ایصالِ ثواب دعا',
    monthlyDuaMonthLabel: 'مہینہ',
    saveMonthlyDuaBtn: 'ماہانہ دعا محفوظ کریں',
    wazifaReportsHeading: 'وظیفہ تکمیل رپورٹس',
    showMonthlyTotalsBtn: 'ماہانہ مجموعہ دیکھیں',
    showDailyTotalsBtn: 'منتخب دن کی رپورٹ',
    bookSessionsHeading: 'کتاب وار کوئز سیشنز',
    startBookSessionBtn: 'نیا کتاب سیشن شروع کریں',
    endSessionTop10Btn: 'سیشن ختم کریں اور ٹاپ 10 نکالیں',
    importTop10CertsBtn: 'ٹاپ 10 مسودہ سرٹیفکیٹس بنائیں',
    publishSessionCertsBtn: 'سرٹیفکیٹس شائع کریں',
    unpublishSessionCertsBtn: 'سرٹیفکیٹس پوشیدہ کریں',
    quizParticipationToggleLabel: 'کوئز شرکت کی کیفیت',
    questionHiLabel: 'سوال (ہندی)',
    certificatesSectionHeading: 'پرنٹ ایبل کوئز سرٹیفکیٹس',
    certNameEnLabel: 'شرکت کنندہ کا نام (انگریزی)',
    certNameUrLabel: 'شرکت کنندہ کا نام (اردو)',
    certBookLabel: 'کتاب کا نام',
    certRankLabel: 'درجہ / پوزیشن',
    certScoreLabel: 'درست اسکور',
    certTotalLabel: 'کل سوالات',
    certDateLabel: 'تاریخِ سرٹیفکیٹ',
    previewPrintCertBtn: 'پیش نظارہ / پرنٹ سرٹیفکیٹ',
    saveCertBtn: 'سرٹیفکیٹ محفوظ کریں',
    welfareHiddenBtn: 'پوشیدہ',
    welfareFundsHeadingAdmin: 'فلاحی فنڈز اور شفافیت لیجر',
    fundReceivedOption: 'موصولہ فنڈ',
    fundUtilizedOption: 'استعمال شدہ فنڈ',
    fundAmountLabel: 'رقم (روپے)',
    fundNoteLabel: 'تفصیل / نوٹ',
    addFundEntryBtn: 'فنڈ اندراج محفوظ کریں',
    qaReplyPlaceholder: 'یہاں علمی و شرعی جواب تحریر کریں...',
    attachAudioAnswerLabel: 'اختیاری آڈیو جواب منسلک کریں',
    publishQaAnswerBtn: 'جواب محفوظ و شائع کریں',
    keepPendingBtn: 'زیرِ غور رکھیں',
    replyWhatsappBtn: 'واٹس ایپ پر جواب دیں',
  },
};

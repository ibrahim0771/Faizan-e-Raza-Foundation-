import {
  ArticleItem,
  ArchivedQuiz,
  AudioItem,
  AwardItem,
  BookItem,
  BookQuizSession,
  BrandingData,
  DailyWazifaItem,
  FoundationIntroData,
  InquiryItem,
  LeadershipMember,
  MonthlyIsaleSawabDua,
  PoetryItem,
  PublishedQAItem,
  QuizCertificate,
  QuizParticipant,
  QuizSession,
  UserProfileData,
  WelfareFundEntry,
  WelfareState,
} from '../types/app';
import {
  ARTWORK_CERTIFICATE,
  ARTWORK_PRIZE,
  createBookCover,
  createScholarPortrait,
} from '../assets/artworks';

export const INITIAL_BRANDING: BrandingData = {
  logoUrl: '/logo.png',
  isCustomLogo: false,
  foundationName: 'Faizan-e-Raza Foundation',
  subtitle: 'Educational, Literary, Welfare & Audio Portal',
};

export const INITIAL_QUIZ: QuizSession = {
  id: 'quiz-42',
  sessionNumber: 42,
  silsilaNumber: 14,
  bookName: 'Bahar-e-Shariat, Vol. 1',
  topic: 'Etiquette of Seeking Knowledge & Sincerity',
  pages: 'pp. 114–128',
  schedule: 'Daily 8:00 PM IST',
  question:
    "According to today's lesson, what is the primary condition for knowledge to become a source of spiritual benefit?",
  questionUr: 'آج کے سبق کے مطابق علم کے نفع بخش ہونے کی بنیادی شرط کیا ہے؟',
  questionHi: 'आज के पाठ के अनुसार, ज्ञान के लाभकारी होने की मुख्य शर्त क्या है?',
  options: [
    {
      key: 'A',
      text: 'Memorizing texts without reflection',
      textUr: 'بغیر غور کے حفظ',
      textHi: 'बिना चिंतन के केवल कंठस्थ करना',
    },
    {
      key: 'B',
      text: 'Sincerity of intention (Ikhlas) & practice',
      textUr: 'اخلاصِ نیت اور عمل',
      textHi: 'नियत की सच्चाई (इख्लास) और अमल',
    },
    {
      key: 'C',
      text: 'Debating in public gatherings',
      textUr: 'محفلوں میں بحث',
      textHi: 'सार्वजनिक सभाओं में बहस करना',
    },
    {
      key: 'D',
      text: 'Collecting rare manuscripts only',
      textUr: 'صرف کتابیں جمع کرنا',
      textHi: 'केवल दुर्लभ पुस्तकें एकत्र करना',
    },
  ],
  correctAnswer: 'B',
  explanation:
    'In Bahar-e-Shariat (pp. 118–120), sacred knowledge bears fruit only when sought purely for the pleasure of Allah Almighty and translated into righteous action.',
  nextLessonNumber: 'Silsila #15',
  nextTopic: 'Respect for Teachers & Scholars',
  nextPages: 'pp. 129–142',
  nextSchedule: 'Tomorrow, 8:00 PM IST',
  studyGroupLink: 'https://faizaneraza.org/study-group-15',
  publishedAt: '2026-11-28',
  isActive: true,
  bookSessionId: 'bs-1',
};

export const INITIAL_PARTICIPANTS: QuizParticipant[] = [
  {
    id: 'p1',
    sessionNumber: 42,
    name: 'Hafiz Salman Qadri',
    selectedOption: 'B',
    isCorrect: true,
    score: 18,
    submittedAt: '8:01 PM',
    isWinner: true,
    rank: 1,
  },
  {
    id: 'p2',
    sessionNumber: 42,
    name: 'Ayesha Siddiqui',
    selectedOption: 'B',
    isCorrect: true,
    score: 16,
    submittedAt: '8:02 PM',
    isWinner: true,
    rank: 2,
  },
  {
    id: 'p3',
    sessionNumber: 42,
    name: 'Zainab Fatima',
    selectedOption: 'B',
    isCorrect: true,
    score: 15,
    submittedAt: '8:03 PM',
    isWinner: true,
    rank: 3,
  },
  {
    id: 'p4',
    sessionNumber: 42,
    name: 'Bilal Ahmed Ansari',
    selectedOption: 'C',
    isCorrect: false,
    score: 11,
    submittedAt: '8:04 PM',
  },
  {
    id: 'p5',
    sessionNumber: 42,
    name: 'Farhan Raza Khan',
    selectedOption: 'B',
    isCorrect: true,
    score: 14,
    submittedAt: '8:05 PM',
  },
  {
    id: 'p6',
    sessionNumber: 42,
    name: 'Sanaullah Misbahi',
    selectedOption: 'B',
    isCorrect: true,
    score: 13,
    submittedAt: '8:06 PM',
  },
];

export const INITIAL_ARCHIVED_QUIZZES: ArchivedQuiz[] = [
  {
    id: 'arch-41',
    totalParticipants: 136,
    correctCount: 104,
    archivedAt: 'Nov 27, 2026',
    session: {
      ...INITIAL_QUIZ,
      id: 'quiz-41',
      sessionNumber: 41,
      silsilaNumber: 13,
      bookName: 'Bahar-e-Shariat, Vol. 1',
      topic: 'Intention & Purity of Heart',
      pages: 'pp. 100–113',
      question: 'Which inner quality protects acts of worship from ostentation (Riya)?',
      questionUr: 'کون سی باطنی صفت عبادات کو ریاکاری سے محفوظ رکھتی ہے؟',
      options: [
        { key: 'A', text: 'Ikhlas (Pure Sincerity)', textUr: 'اخلاصِ نیت' },
        { key: 'B', text: 'Public applause', textUr: 'عوامی تعریف' },
        { key: 'C', text: 'Haste in prayer', textUr: 'نماز میں جلدی' },
        { key: 'D', text: 'Accumulating titles', textUr: 'القاب جمع کرنا' },
      ],
      correctAnswer: 'A',
      explanation: 'Ikhlas anchors every righteous deed solely to seeking Allah’s acceptance.',
      nextLessonNumber: 'Silsila #14',
      nextTopic: 'Etiquette of Seeking Knowledge & Sincerity',
      nextPages: 'pp. 114–128',
      nextSchedule: 'Nov 28, 8:00 PM IST',
      publishedAt: '2026-11-27',
    },
  },
  {
    id: 'arch-40',
    totalParticipants: 152,
    correctCount: 129,
    archivedAt: 'Nov 26, 2026',
    session: {
      ...INITIAL_QUIZ,
      id: 'quiz-40',
      sessionNumber: 40,
      silsilaNumber: 12,
      bookName: 'Seerat-e-Mustafa ﷺ',
      topic: 'Early Madinah Brotherhood',
      pages: 'pp. 210–224',
      question: 'What historic bond did the Noble Prophet ﷺ establish between Muhajirin and Ansar?',
      questionUr: 'نبی کریم ﷺ نے مہاجرین اور انصار کے درمیان کون سا تاریخی رشتہ قائم فرمایا؟',
      options: [
        { key: 'A', text: 'Trade guild', textUr: 'تجارتی معاہدہ' },
        { key: 'B', text: 'Muakhat (Brotherhood in Faith)', textUr: 'مواخات (اسلامی بھائی چارہ)' },
        { key: 'C', text: 'Military garrison', textUr: 'عسکری چھاؤنی' },
        { key: 'D', text: 'Tax registry', textUr: 'محصولات کا رجسٹر' },
      ],
      correctAnswer: 'B',
      explanation: 'Muakhat united believers in selfless solidarity, sharing homes and livelihoods.',
      nextLessonNumber: 'Silsila #13',
      nextTopic: 'Intention & Purity of Heart',
      nextPages: 'pp. 100–113',
      nextSchedule: 'Nov 27, 8:00 PM IST',
      publishedAt: '2026-11-26',
    },
  },
];

export const INITIAL_AWARDS: AwardItem[] = [
  {
    id: 'aw-1',
    title: 'Excellence in Daily Study',
    sessionDetails: 'Silsila 14 • Annual Honors',
    year: '2026',
    description:
      'Presented to top-performing participants who completed 30 consecutive sessions of Bahar-e-Shariat with distinction.',
    imageUrl: ARTWORK_CERTIFICATE,
    imageType: 'certificate',
    positionHolders: [
      { position: '1st', name: 'Hafiz Salman Qadri', prize: 'Gold Shield' },
      { position: '2nd', name: 'Ayesha Siddiqui', prize: 'Certificate + Books' },
      { position: '3rd', name: 'Zainab Fatima', prize: 'Merit Certificate' },
    ],
  },
  {
    id: 'aw-2',
    title: 'Hardcover Reference Set & Shield',
    sessionDetails: 'Session #13 Prize Distribution',
    year: '2026',
    description:
      'Awarded to monthly quiz leaders at the Faizan-e-Raza scholarly gathering for exemplary consistency.',
    imageUrl: ARTWORK_PRIZE,
    imageType: 'prize',
    positionHolders: [
      { position: '1st', name: 'Sanaullah Misbahi', prize: 'Hardcover Fiqh Set' },
      { position: '2nd', name: 'Farhan Raza Khan', prize: 'Seerah Volume + Shield' },
    ],
  },
];

export const INITIAL_WELFARE: WelfareState = {
  status: 'active',
  activeSummary:
    'Our welfare team is currently distributing winter essentials and monthly ration support with dignity and confidentiality.',
  pausedSummary:
    'New relief distributions are paused during our annual audit and inventory restocking.',
  expectedResumption: '1st Rajab 1448 AH',
  campaigns: [
    {
      id: 'wc-1',
      tag: 'Winter Relief',
      reach: '14 Neighborhoods',
      title: 'Winter Blanket & Ration Distribution',
      description:
        'Providing warm blankets, flour, lentils, and cooking oil to deserving families and elderly residents.',
    },
    {
      id: 'wc-2',
      tag: 'Education Aid',
      reach: 'Ongoing',
      title: 'Orphan & Student Book Support',
      description:
        'Covering textbooks, stationery, and madrasa/school fees for deserving students.',
    },
  ],
};

export const INITIAL_AUDIOS: AudioItem[] = [
  {
    id: 'aud-1',
    title: 'Surah Al-Hujurat: Etiquette of Speech',
    speaker: 'Allama Ahmad Hasan Misbahi',
    category: 'Tafseer-e-Quran',
    duration: '34:18',
    durationSeconds: 2058,
    progressSeconds: 680,
    arabicTag: 'تفسیرِ قرآن',
    description:
      'Commentary on verses 1–5 of Surah Al-Hujurat, emphasizing reverence, verification of news, and brotherhood.',
  },
  {
    id: 'aud-2',
    title: 'Love of the Noble Prophet ﷺ & Character',
    speaker: 'Maulana Muhammad Raza Qadri',
    category: 'Speeches and Bayanat',
    duration: '42:05',
    durationSeconds: 2525,
    progressSeconds: 0,
    arabicTag: 'سیرتِ طیبہ ﷺ',
    description:
      'A heart-softening discourse on aligning daily conduct, mercy, and speech with the Prophetic example.',
  },
  {
    id: 'aud-3',
    title: 'Rulings on Zakat & Family Savings',
    speaker: 'Mufti Abdul Karim Rizvi',
    category: 'Q&A — Questions and Answers',
    duration: '18:45',
    durationSeconds: 1125,
    progressSeconds: 0,
    arabicTag: 'فقہی مسائل',
    description:
      'Clear jurisprudential answers on gold nisab calculations, annual due dates, and helping relatives.',
  },
  {
    id: 'aud-4',
    title: 'Guarding the Tongue in Digital Spaces',
    speaker: 'Short Reformative Reminder',
    category: 'Reformative Messages',
    duration: '09:12',
    durationSeconds: 552,
    progressSeconds: 0,
    arabicTag: 'اصلاحی پیغام',
    description:
      'Practical Prophetic reminders on avoiding rumor, harshness, and backbiting online.',
  },
  {
    id: 'aud-5',
    title: 'Ramadan Preparation & Daily Routine',
    speaker: 'Faizan-e-Raza Study Circle',
    category: 'Miscellaneous',
    duration: '22:30',
    durationSeconds: 1350,
    progressSeconds: 0,
    arabicTag: 'دینی تربیت',
    description:
      'Organizing daily recitation, nafilah prayers, and family study circles ahead of blessed months.',
  },
];

export const INITIAL_ARTICLES: ArticleItem[] = [
  {
    id: 'art-1',
    title: 'Reviving Sincerity in Daily Worship & Character',
    category: 'Spiritual Reformation',
    readTime: '5 min read',
    author: 'Maulana Ahmad Raza',
    publishedDate: 'November 2026',
    featured: true,
    summary:
      'How quiet consistency, remembrance of Allah, and humility transform routine acts into enduring spiritual strength.',
    arabicQuote: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',
    quoteTranslation: '"Verily, actions are judged by intentions."',
    paragraphs: [
      'Every act of devotion—whether prayer, charity, or seeking sacred knowledge—draws its true weight from the quiet intention of the heart. When the heart turns solely toward Allah Almighty, even small, consistent deeds carry immense blessing.',
      'Classical scholars remind us that sincerity is not a single moment of resolve; it is a daily renewal. Before opening a book of Fiqh or extending a helping hand to a neighbor, pausing to purify one’s purpose protects the soul from vanity.',
      'In our daily study circles, let us strive not merely to answer questions accurately, but to embody the humility and grace of the righteous predecessors in our homes and communities.',
    ],
  },
  {
    id: 'art-2',
    title: 'Mercy Within the Household: Prophetic Lessons',
    category: 'Moral Reformation',
    readTime: '4 min read',
    author: 'Allama Ahmad Hasan Misbahi',
    publishedDate: 'November 2026',
    summary: 'Reflections on gentleness, patience, and mutual respect drawn from the blessed Seerah.',
    arabicQuote: 'خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ',
    quoteTranslation: '"The best among you are those who are best to their families."',
    paragraphs: [
      'The foundation of a healthy community begins inside the home. Through gentle speech, forbearance during fatigue, and gratitude for small kindnesses, a believer brings light into daily family life.',
      'Studying the Seerah teaches us that strength of character is measured not by loudness, but by steadiness, compassion, and fairness toward parents, spouses, and children.',
    ],
  },
  {
    id: 'art-3',
    title: 'The Etiquettes of Reading Classical Islamic Texts',
    category: 'Educational',
    readTime: '6 min read',
    author: 'Mufti Abdul Karim Rizvi',
    publishedDate: 'November 2026',
    summary: 'Practical guidance for students beginning structured study with Bahar-e-Shariat.',
    paragraphs: [
      'Approaching a classical work of jurisprudence requires consistency, clean notes, and consultation with qualified teachers. Reading ten pages attentively with reflection yields far greater understanding than rushing through chapters.',
      'Always keep a notebook alongside your study circle reading so key rulings and Arabic terms remain clear for review.',
    ],
  },
  {
    id: 'art-4',
    title: 'Serving Neighbors Without Expecting Praise',
    category: 'Community',
    readTime: '3 min read',
    author: 'Faizan-e-Raza Editorial Desk',
    publishedDate: 'November 2026',
    summary: 'Why silent charity and community care preserve dignity for both giver and receiver.',
    paragraphs: [
      'True welfare service honors the dignity of every recipient. Keeping records confidential and avoiding public display protects both the giver’s sincerity and the neighbor’s self-respect.',
    ],
  },
];

export const INITIAL_POETRY: PoetryItem[] = [
  {
    id: 'poe-1',
    category: 'Naat-e-Rasool ﷺ',
    titleUr: 'مصطفیٰ جانِ رحمت پہ لاکھوں سلام',
    titleEn: 'Mustafa Jaan-e-Rehmat Pe Lakhon Salaam',
    poetUr: 'امام احمد رضا خان بریلوی رحمۃ اللہ علیہ',
    poetEn: 'Imam Ahmad Raza Khan Barelvi (RA)',
    couplets: [
      ['مصطفیٰ جانِ رحمت پہ لاکھوں سلام', 'شمعِ بزمِ ہدایت پہ لاکھوں سلام'],
      ['مہرِ چرخِ نبوت پہ روشن درود', 'گلِ باغِ رسالت پہ لاکھوں سلام'],
      ['شہرِ یارِ اِرم تاجدارِ حرم', 'نو بہارِ شفاعت پہ لاکھوں سلام'],
      ['جس کے ماتھے شفاعت کا سہرا رہا', 'اس جبینِ سعادت پہ لاکھوں سلام'],
    ],
  },
  {
    id: 'poe-2',
    category: 'Hamd',
    titleUr: 'حمدِ باری تعالیٰ — تو ہی خالقِ کون و مکاں',
    titleEn: 'Hamd-e-Bari Taala — Creator of the Worlds',
    poetUr: 'فیضانِ رضا ادبی مجلس',
    poetEn: 'Faizan-e-Raza Literary Council',
    couplets: [
      ['تیری حمد و ثنا سے ہے روشن جہاں', 'تو ہی خالقِ ارض و سماء و مکاں'],
      ['تیرے لطف و کرم کا کوئی انت نہیں', 'ہر نفس میں عیاں تیری رحمت کا نشاں'],
      ['دل کو نورِ یقیں اور اخلاص دے', 'ہو زبانوں پہ جاری تیرا ہی بیاں'],
    ],
  },
  {
    id: 'poe-3',
    category: 'Reformative Urdu Poetry',
    titleUr: 'اصلاحِ قلب و عمل کی صدا',
    titleEn: 'Call to Spiritual Awakening & Character',
    poetUr: 'مولانا محمد رضا قادری',
    poetEn: 'Maulana Muhammad Raza Qadri',
    couplets: [
      ['سنبھل جا کہ وقتِ سفر آ رہا ہے', 'ہر اک سانس پیغامِ حق لا رہا ہے'],
      ['عمل کی کتابت میں اخلاص رکھنا', 'یہی نور عقبیٰ میں کام آ رہا ہے'],
      ['ادب سیکھ لے بزمِ اہلِ صفا سے', 'یہیں سے دلوں کو سکوں مل رہا ہے'],
    ],
  },
];

export const INITIAL_BOOKS: BookItem[] = [
  {
    id: 'bk-1',
    title: 'Bahar-e-Shariat (Vol. 1)',
    author: 'Sadrush Shariah Mufti Amjad Ali Azami',
    category: 'Daily Quiz Curriculum',
    language: 'ur',
    pagesCount: '412 pp',
    totalPages: 5,
    currentStudyPages: 'pp. 114–128',
    description:
      'A foundational encyclopedic work of Hanafi Fiqh and Islamic creed written in clear, accessible Urdu. Volume 1 covers foundational beliefs, purification, and the etiquette of sacred knowledge.',
    coverUrl: createBookCover('Bahar-e-Shariat', 'Volume 1 • Hanafi Fiqh', 'emerald'),
    pdfUrl: '/sample-book.pdf',
    isPublished: true,
    isFeatured: true,
    createdAt: '2026-11-28T09:00:00Z',
  },
  {
    id: 'bk-2',
    title: 'Seerat-e-Mustafa ﷺ',
    author: 'Allama Abdul Mustafa Azami',
    category: 'Seerah & Fiqh',
    language: 'ur',
    pagesCount: '560 pp',
    totalPages: 5,
    currentStudyPages: 'pp. 210–224',
    description:
      'A classic, deeply moving biography of the Noble Prophet ﷺ detailing his blessed life, character, patience, and lessons for the Ummah.',
    coverUrl: createBookCover('Seerat-e-Mustafa', 'Blessed Biography', 'sage'),
    pdfUrl: '/sample-book.pdf',
    isPublished: true,
    isFeatured: true,
    createdAt: '2026-11-25T09:00:00Z',
  },
  {
    id: 'bk-3',
    title: 'Adab-ud-Deen wal-Dunya',
    author: 'Classical Ethics Reference',
    category: 'Seerah & Fiqh',
    language: 'ar',
    pagesCount: '218 pp',
    totalPages: 5,
    description:
      'Timeless guidance on Islamic ethics, scholarly discipline, gratitude, and balanced conduct in both religious and worldly affairs.',
    coverUrl: createBookCover('Adab-ud-Deen', 'Ethics & Conduct', 'gold'),
    pdfUrl: '/sample-book.pdf',
    isPublished: true,
    isFeatured: false,
    createdAt: '2026-11-20T09:00:00Z',
  },
];

export const INITIAL_INTRO: FoundationIntroData = {
  about:
    'Dedicated to authentic Islamic education, classical Urdu literature, community welfare, and moral reformation.',
  educationalMission:
    'Cultivating structured daily study circles (Silsila-e-Raza) in Fiqh, Seerah, and Aqeedah for youth and families.',
  literaryMission:
    'Preserving classical Hamd, Naat-e-Rasool ﷺ, and reformative Urdu essays through Durar-e-Sukhan and curated digital books.',
  reformativeObjectives:
    'Strengthening character, brotherhood, and selfless community relief rooted in Sunnah and scholarly guidance.',
};

export const INITIAL_LEADERSHIP: LeadershipMember[] = [
  {
    id: 'lead-1',
    role: 'Founder',
    name: 'Maulana Muhammad Raza Qadri',
    description: 'Established the daily study & literary outreach circles.',
    portraitUrl: createScholarPortrait('MQ', 'emerald'),
  },
  {
    id: 'lead-2',
    role: 'Patron-in-Chief',
    name: 'Mufti Abdul Karim Rizvi',
    description: 'Provides scholarly oversight for curriculum and fatawa Q&A.',
    portraitUrl: createScholarPortrait('AR', 'sage'),
  },
  {
    id: 'lead-3',
    role: 'General Supervisor',
    name: 'Allama Ahmad Hasan Misbahi',
    description: 'Leads weekly bayanat, editorial review, and welfare drives.',
    portraitUrl: createScholarPortrait('AM', 'emerald'),
  },
];

export const INITIAL_INQUIRIES: InquiryItem[] = [
  {
    id: 'inq-1',
    type: 'Ask a Question',
    senderName: 'Imran Siddiqui',
    contact: 'Lucknow',
    message: 'Question regarding Zakat calculation on family gold jewelry.',
    date: 'Nov 27',
  },
  {
    id: 'inq-2',
    type: 'Volunteer',
    senderName: 'Farhan Raza',
    contact: '+91 98765 11223',
    message: 'Available on weekends for winter blanket & ration distribution.',
    date: 'Nov 26',
    notifyFuture: true,
  },
  {
    id: 'inq-3',
    type: 'Assistance',
    senderName: 'Zainab Begum',
    contact: '+91 98111 44556',
    message: 'Requesting educational textbook support for two students.',
    date: 'Nov 25',
  },
  {
    id: 'inq-4',
    type: 'General Inquiry',
    senderName: 'Sanaullah Misbahi',
    contact: 'sanaullah@example.org',
    categoryDetail: 'Feedback & Suggestions',
    message: 'Feedback on the new Nastaliq poetry layout in Durar-e-Sukhan.',
    date: 'Nov 24',
  },
];

export const INITIAL_USER_PROFILE: UserProfileData = {
  name: 'Muhammad Tariq',
  city: 'Lucknow',
  dailyReminder: true,
};

export const INITIAL_WAZIFA_INTRO =
  'Daily Wazifa nurtures consistent remembrance of Allah and blessings upon the Noble Prophet ﷺ. Complete each blessed recitation attentively with sincerity and tap Complete once finished.';

export const INITIAL_DAILY_WAZIFAS: DailyWazifaItem[] = [
  {
    id: 'waz-1',
    wazifaDate: '2026-12-11',
    title: 'Daily Wazifa — Friday Blessings',
    duroodText: 'اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا مُحَمَّدٍ وَّعَلٰى آلِ سَيِّدِنَا مُحَمَّدٍ وَّبَارِكْ وَسَلِّمْ (11 مرتبہ)',
    astaghfirullahText: 'أَسْتَغْفِرُ اللّٰهَ رَبِّيْ مِنْ كُلِّ ذَنْبٍ وَّأَتُوْبُ إِلَيْهِ (11 مرتبہ)',
    ayatulKursiText:
      'اَللّٰهُ لَآ اِلٰهَ اِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ لَا تَأْخُذُهٗ سِنَةٌ وَّلَا نَوْمٌ ط (1 مرتبہ)',
    subhanAllahiText: 'سُبْحَانَ اللّٰهِ وَبِحَمْدِهِ سُبْحَانَ اللّٰهِ الْعَظِيْمِ (3 مرتبہ)',
    status: 'published',
    publishedAt: '2026-12-11T05:00:00Z',
  },
];

export const INITIAL_MONTHLY_DUA: MonthlyIsaleSawabDua = {
  id: 'dua-1',
  monthDate: '2026-12-01',
  title: 'Mahana Isal-e-Sawab Dua',
  duaText:
    'اَللّٰهُمَّ أَوْصِلْ ثَوَابَ مَا قَرَأْنَاهُ إِلٰى رُوْحِ سَيِّدِنَا مُحَمَّدٍ ﷺ وَإِلٰى أَرْوَاحِ آبَائِنَا وَأُمَّهَاتِنَا وَمَشَائِخِنَا وَجَمِيْعِ الْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ۔ آمین یَا رَبَّ الْعَالَمِیْن۔',
  status: 'published',
  ameenCount: 284,
};

export const INITIAL_BOOK_QUIZ_SESSIONS: BookQuizSession[] = [
  {
    id: 'bs-1',
    bookTitle: 'Bahar-e-Shariat, Vol. 1',
    sessionTitle: 'Silsila 14 Study Circle',
    status: 'active',
    certificatesPublished: false,
    startedAt: '2026-11-01T08:00:00Z',
  },
  {
    id: 'bs-0',
    bookTitle: 'Seerat-e-Mustafa ﷺ',
    sessionTitle: 'Rabi-ul-Awwal Reading Session',
    status: 'ended',
    certificatesPublished: true,
    startedAt: '2026-09-15T08:00:00Z',
    endedAt: '2026-10-25T20:00:00Z',
  },
];

export const INITIAL_QUIZ_CERTIFICATES: QuizCertificate[] = [
  {
    id: 'cert-1',
    sessionId: 'bs-0',
    participantName: 'Hafiz Salman Qadri',
    participantNameUr: 'حافظ سلمان قادری',
    bookName: 'Seerat-e-Mustafa ﷺ',
    rank: '1st',
    score: 28,
    totalQuestions: 30,
    certificateDate: '2026-10-25',
    status: 'published',
  },
  {
    id: 'cert-2',
    sessionId: 'bs-0',
    participantName: 'Ayesha Siddiqui',
    participantNameUr: 'عائشہ صدیقی',
    bookName: 'Seerat-e-Mustafa ﷺ',
    rank: '2nd',
    score: 27,
    totalQuestions: 30,
    certificateDate: '2026-10-25',
    status: 'published',
  },
];

export const INITIAL_WELFARE_FUNDS: WelfareFundEntry[] = [
  {
    id: 'wf-1',
    entryType: 'received',
    amount: 45000,
    entryDate: '2026-11-18',
    note: 'Monthly community Sadaqah & winter relief contributions',
    status: 'published',
  },
  {
    id: 'wf-2',
    entryType: 'utilized',
    amount: 28500,
    entryDate: '2026-11-24',
    note: 'Winter ration kits & warm blankets for 38 families',
    status: 'published',
  },
];

export const INITIAL_PUBLISHED_QA: PublishedQAItem[] = [
  {
    id: 'qa-1',
    senderName: 'Imran Siddiqui',
    contact: 'Lucknow',
    question: 'What is the ruling regarding Zakat on family gold ornaments kept for occasional wear?',
    answer:
      'In the Hanafi school, if gold ornaments meet or exceed the Nisab threshold (7.5 tola / 87.48 grams of gold) and a full lunar year passes over them, Zakat at 2.5% becomes obligatory even if worn occasionally.',
    status: 'published',
    createdAt: '2026-11-27T11:30:00Z',
  },
];

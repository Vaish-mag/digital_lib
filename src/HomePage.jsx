import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Bell,
  Video,
  FileText,
  Clock,
  ArrowUpRight,
  GraduationCap,
  Layers,
  Calendar,
  ExternalLink,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  BookMarked,
  X,
  Award,
  BookmarkCheck,
  ScrollText,
  Info,
  LogIn,
  UserCheck,
  Shield,
  Landmark,
  Briefcase,
  Building2,
  TrainFront,
  Scale,
  MapPin,
  Cpu,
  Siren,
  Search,
  Newspaper,
  Link2,
} from 'lucide-react';
import Navbar from './components/Navbar';
import NewsCarousel from './components/NewsCarousel';
import StudentRegistrationForm from './StudentRegistrationForm';
import {
  EXAM_CARDS_DATA,
  getCategoriesForExam,
  getUniqueExamsWithCategories,
} from './data/examsData';

const CATEGORY_ICONS = {
  Landmark,
  Briefcase,
  Building2,
  ShieldCheck,
  TrainFront,
  Shield,
  GraduationCap,
  Scale,
  MapPin,
  Cpu,
  Siren,
};

const CATEGORY_GRADIENTS = {
  UPSC: 'from-[#0A7E46] to-[#0A7E46]',
  SSC: 'from-[#0A7E46] to-[#16B364]',
  BANKING: 'from-[#0A7E46] to-[#0A7E46]',
  INSURANCE: 'from-[#0A7E46] to-[#07120C]',
  RAILWAYS: 'from-[#0A7E46] to-[#0A7E46]',
  DEFENCE: 'from-[#0E1913] to-[#1E3328]',
  TEACHING: 'from-[#16B364] to-[#0E1913]',
  JUDICIARY: 'from-[#0A7E46] to-[#0A7E46]',
  'STATE PSC': 'from-[#0A7E46] to-[#0A7E46]',
  'PSU / ENGG': 'from-[#0A7E46] to-[#0E1913]',
  'STATE POLICE': 'from-[#0A7E46] to-[#0E1913]',
  MPSC: 'from-[#0A7E46] to-[#07120C]',
};
const categoryGradient = (badge = '') => CATEGORY_GRADIENTS[badge] || 'from-[#0A7E46] to-[#0E1913]';

const UI_TEXT = {
  en: {
    home: 'Home',
    news: 'News',
    about: 'About',
    courses: 'Courses',
    library: 'Library',
    testSeries: 'Test Series',
    login: 'Login',
    register: 'Register',
    heroBadge: 'CENTRAL & MAHARASHTRA GOVT EXAM PORTAL',
    heroTitle: 'Digital Library & LMS for Central & Maharashtra Competitive Exams',
    heroSubtitle:
      'Structured preparation across 11 major examination wings—UPSC, SSC, Banking, Insurance, Railways, Defence, Teaching, Judiciary, State PSCs, PSU/Engineering, and State Police—with NCERT & Balbharati archives, question banks, and bilingual current affairs.',
    startFree: 'Start Learning Free',
    exploreExams: 'Explore All 11 Categories',
    readNewsBtn: 'Latest Current Affairs',
    interactiveHint: 'Move your cursor across the banner to experience the warm archival glow',
    trustFree: 'Free NCERT & Balbharati resources',
    trustBilingual: 'English + मराठी content',
    trustUpdated: 'Current affairs updated daily',
    previewLive: 'Platform live',
    previewExamName: 'UPSC Civil Services',
    previewExamStage: 'Prelims + Mains',
    previewCheck1: 'NCERT & Balbharati notes mapped',
    previewCheck2: 'Bilingual quiz generated',
    previewCheck3: 'Attendance & analytics synced',
    previewCheck4: 'Certificate on completion',
    previewStatChip: 'Exam Wings Covered',
    aboutEyebrow: 'STUDY ECOSYSTEM',
    aboutTitle: 'Three Pillars of Institutional Preparation',
    watchTitle: '90% Watch-Time Milestone',
    watchDesc:
      'Automated lecture tracking helps aspirants complete at least 90% of video modules for steady syllabus coverage and completion milestones.',
    lecturesTitle: 'Online Lectures',
    lecturesDesc:
      'Topic-wise video classes in English and Marathi tailored to Central and Maharashtra State exam patterns.',
    notesTitle: 'Notes & Question Banks (QB)',
    notesDesc:
      'Concise PDF notes, NCERT & Balbharati book mappings, and previous year question banks organized by stage.',
    coursesEyebrow: 'ALL 11 EXAMINATION CATEGORIES',
    coursesTitle: 'Examinations & Competitive Tracks',
    coursesDesc:
      'Filter by category, search any exam by name, or click Explore to inspect syllabus, eligibility, age limits, and selection stages.',
    searchPlaceholder: 'Search exam (e.g., NDA, CDS, CGL, SBI PO, MPSC, GATE, PCS-J, ISRO)...',
    clearSearch: 'Clear',
    allCategoriesTab: 'All Categories (11)',
    viewAllCategoriesBtn: 'View All Categories',
    viewDetailsBtn: 'View Details',
    exploreBtn: 'Explore Category',
    showAllExamsInCard: 'View All',
    showLessExamsInCard: 'Show Less',
    examsUnderLbl: 'Exams',
    sharedExamBadge: 'Shared Record (UPSC & Defence)',
    alsoListedUnder: 'Also under:',
    noExamMatches: 'No examinations matched your search query.',
    resetFilters: 'Reset Search & Filters',
    aboutExamLbl: 'What This Exam Is About',
    eligibilityLbl: 'Eligibility',
    ageLbl: 'Age Group',
    stagesLbl: 'Selection Stages',
    syllabusLbl: 'Syllabus Overview',
    officialSiteLbl: 'Official Exam Portal',
    registerForExam: 'Register for This Exam',
    closePopup: 'Close',
    libraryEyebrow: 'DIGITAL BOOKSHELF & QUESTION BANK',
    libraryTitle: 'Books & Question Banks',
    libraryDesc:
      'Click QB Options on any book card to view Yearly Papers, All Previous Year Papers, and E-Books.',
    qbOptionsBtn: 'QB Options',
    yearlyPapers: 'Yearly Papers',
    allPyqs: 'All Previous Year Papers (PYQs)',
    ebooksLbl: 'E-Books & NCERT / State Board PDFs',
    quickApplyTitle: 'Quick Exam Apply',
    testSeriesTitle: 'Test Series & Current Affairs',
    quizQuestion:
      'Q. Under which Article of the Indian Constitution are Public Service Commissions for the Union and States established?',
    startMockBtn: 'Start Full Mock Test Series',
    notifTitle: 'Notification Centre',
    viewNewsPageLink: 'Open Full News & Current Affairs',
    liveBadge: 'LIVE',
    correctTitle: 'Correct Answer!',
    correctDesc:
      'Article 315 of the Constitution of India provides for Public Service Commissions for the Union and for each State.',
    practiceMore: 'Practice More',
    footerBrand: 'EduBharat Digital Library & LMS',
    footerTagline: 'Central & Maharashtra State Competitive Exam Portal • Study-Focused Repository',
    footerCopy: '© 2026 EduBharat Digital Library Portal • English & मराठी',
    demoLoginTitle: 'Demo Login',
    demoLoginSub: 'Choose a demo role to continue (temporary for testing)',
    demoStudentBtn: 'Demo Student Login',
    demoTeacherBtn: 'Demo Teacher Login',
    demoAdminBtn: 'Demo Admin Login',
  },
  mr: {
    home: 'मुख्यपृष्ठ',
    news: 'बातम्या',
    about: 'माहिती',
    courses: 'अभ्यासक्रम व परीक्षा',
    library: 'ग्रंथालय',
    testSeries: 'चाचणी मालिका',
    login: 'लॉगिन',
    register: 'नोंदणी',
    heroBadge: 'केंद्रीय व महाराष्ट्र शासकीय परीक्षा पोर्टल',
    heroTitle: 'केंद्रीय व महाराष्ट्र परीक्षांसाठी डिजिटल ग्रंथालय आणि LMS',
    heroSubtitle:
      'UPSC, SSC, बँकिंग, विमा, रेल्वे, संरक्षण, शिक्षक भरती, न्यायिक सेवा, राज्य PSC, PSU/अभियांत्रिकी आणि राज्य पोलीस या ११ प्रमुख परीक्षा गटांसाठी NCERT व बालभारती पुस्तके, प्रश्नसंच आणि द्विभाषिक चालू घडामोडी.',
    startFree: 'मोफत शिकायला सुरुवात करा',
    exploreExams: 'सर्व ११ परीक्षा विभाग पहा',
    readNewsBtn: 'ताज्या चालू घडामोडी',
    interactiveHint: 'पार्श्वभूमीवरील उबदार प्रकाश तरंग अनुभवण्यासाठी कर्सर फिरवा',
    trustFree: 'मोफत NCERT व बालभारती साहित्य',
    trustBilingual: 'इंग्रजी + मराठी आशय',
    trustUpdated: 'रोज अद्ययावत चालू घडामोडी',
    previewLive: 'मंच कार्यरत',
    previewExamName: 'UPSC नागरी सेवा',
    previewExamStage: 'पूर्व + मुख्य परीक्षा',
    previewCheck1: 'NCERT व बालभारती नोट्स जोडल्या',
    previewCheck2: 'द्विभाषिक प्रश्नसंच तयार',
    previewCheck3: 'हजेरी व विश्लेषण सिंक्रोनाइझ्ड',
    previewCheck4: 'पूर्ण झाल्यावर प्रमाणपत्र',
    previewStatChip: 'परीक्षा विभाग समाविष्ट',
    aboutEyebrow: 'अभ्यास व्यवस्था',
    aboutTitle: 'परीक्षा तयारीचे ३ प्रमुख आधारस्तंभ',
    watchTitle: '९०% व्हिडिओ पूर्णता (Watch-Time)',
    watchDesc:
      'अभ्यासाचा वेग टिकवण्यासाठी किमान ९०% व्हिडिओ घटक पूर्ण करण्याची स्वयंचलित प्रगती नोंद.',
    lecturesTitle: 'ऑनलाइन व्याख्याने',
    lecturesDesc:
      'केंद्रीय व महाराष्ट्र राज्य परीक्षांच्या अभ्यासक्रमानुसार मराठी आणि इंग्रजीतील विषयवार व्हिडिओ मार्गदर्शन.',
    notesTitle: 'नोट्स व प्रश्नसंच (QB)',
    notesDesc:
      'उजळणी नोट्स, NCERT व बालभारती संदर्भ पुस्तके आणि मागील वर्षांच्या प्रश्नपत्रिकांचा संच.',
    coursesEyebrow: 'सर्व ११ परीक्षा विभाग',
    coursesTitle: 'अभ्यासक्रम व स्पर्धा परीक्षा',
    coursesDesc:
      'विभागानुसार निवडा, परीक्षेचे नाव शोधा किंवा पात्रता, वयोमर्यादा व अभ्यासक्रम पाहण्यासाठी Explore वर क्लिक करा.',
    searchPlaceholder: 'परीक्षा शोधा (उदा. NDA, CDS, CGL, SBI PO, MPSC, GATE, PCS-J, ISRO)...',
    clearSearch: 'पुसा',
    allCategoriesTab: 'सर्व विभाग (११)',
    viewAllCategoriesBtn: 'सर्व विभाग पहा',
    viewDetailsBtn: 'सविस्तर पहा',
    exploreBtn: 'विभाग पहा',
    showAllExamsInCard: 'सर्व पहा',
    showLessExamsInCard: 'कमी पहा',
    examsUnderLbl: 'परीक्षा',
    sharedExamBadge: 'संयुक्त नोंद (UPSC व संरक्षण)',
    alsoListedUnder: 'इतर विभाग:',
    noExamMatches: 'तुमच्या शोधाशी जुळणारी परीक्षा आढळली नाही.',
    resetFilters: 'शोध व फिल्टर पूर्ववत करा',
    aboutExamLbl: 'ही परीक्षा कशासाठी आहे',
    eligibilityLbl: 'शैक्षणिक पात्रता',
    ageLbl: 'वयोमर्यादा',
    stagesLbl: 'निवड टप्पे',
    syllabusLbl: 'अभ्यासक्रम',
    officialSiteLbl: 'अधिकृत संकेतस्थळ',
    registerForExam: 'या परीक्षेसाठी नोंदणी करा',
    closePopup: 'बंद करा',
    libraryEyebrow: 'डिजिटल ग्रंथसंग्रह व प्रश्नसंच',
    libraryTitle: 'पुस्तके व प्रश्नसंच (Books & QB)',
    libraryDesc:
      'वार्षिक प्रश्नपत्रिका, मागील सर्व प्रश्नपत्रिका आणि ई-पुस्तके पाहण्यासाठी QB पर्याय वर क्लिक करा.',
    qbOptionsBtn: 'QB पर्याय',
    yearlyPapers: 'वार्षिक प्रश्नपत्रिका (Yearly Papers)',
    allPyqs: 'मागील सर्व प्रश्नपत्रिका (All PYQs)',
    ebooksLbl: 'ई-पुस्तके व NCERT / बालभारती PDF',
    quickApplyTitle: 'त्वरित अर्ज पोर्टल',
    testSeriesTitle: 'चाचणी मालिका व चालू घडामोडी',
    quizQuestion:
      'प्र. भारतीय संविधानाच्या कोणत्या कलमानुसार संघ व राज्यांसाठी लोकसेवा आयोगाची तरतूद आहे?',
    startMockBtn: 'संपूर्ण सराव चाचणी सुरू करा',
    notifTitle: 'सूचना केंद्र (Notification Centre)',
    viewNewsPageLink: 'संपूर्ण बातम्या व चालू घडामोडी पहा',
    liveBadge: 'थेट',
    correctTitle: 'बरोबर उत्तर!',
    correctDesc:
      'भारतीय संविधानाच्या कलम ३१५ नुसार केंद्रीय व राज्य लोकसेवा आयोगाची स्थापना केली जाते.',
    practiceMore: 'अधिक सराव करा',
    footerBrand: 'एज्युभारत डिजिटल ग्रंथालय व LMS',
    footerTagline: 'केंद्रीय व महाराष्ट्र राज्य स्पर्धा परीक्षा पोर्टल • अभ्यास केंद्रित व्यासपीठ',
    footerCopy: '© २०२६ एज्युभारत डिजिटल ग्रंथालय पोर्टल • English व मराठी',
    demoLoginTitle: 'डेमो लॉगिन',
    demoLoginSub: 'तात्पुरत्या चाचणीसाठी डेमो भूमिका निवडा',
    demoStudentBtn: 'डेमो विद्यार्थी लॉगिन',
    demoTeacherBtn: 'डेमो शिक्षक लॉगिन',
    demoAdminBtn: 'डेमो प्रशासक लॉगिन',
  },
};

const DIGITAL_BOOKS = [
  {
    id: 'bk-polity',
    title: 'Indian Polity & NCERT Civics',
    titleMr: 'भारतीय राज्यघटना व NCERT नागरिकशास्त्र',
    edition: 'NCERT Std 6–12 + Reference',
    editionMr: 'NCERT इ. ६ ते १२ + संदर्भ',
    spineColor: 'from-[#0A7E46] to-[#0A7E46]',
    accent: 'text-[#6EE7B7]',
    yearlyPapers: ['UPSC Prelims 2024 & 2025 Polity Set', 'MPSC Rajyaseva 2024 & 2025 Polity Set'],
    allPyqs: ['10-Year UPSC & MPSC Polity PYQ Bank (2015–2025)', 'SSC & RRB Polity Topic-wise PYQs'],
    ebooks: ['Class 11 Indian Constitution at Work', 'Class 6–10 Democratic Politics Compendium'],
  },
  {
    id: 'bk-history',
    title: 'History & Maharashtra State Board',
    titleMr: 'इतिहास व महाराष्ट्र बालभारती',
    edition: 'NCERT + Balbharati Std 4–12',
    editionMr: 'NCERT + बालभारती इ. ४ ते १२',
    spineColor: 'from-[#0A7E46] to-[#0A7E46]',
    accent: 'text-[#86EFAC]',
    yearlyPapers: ['MPSC Group B & C History 2024–2025', 'UPSC Modern India & Art 2024–2025'],
    allPyqs: ['Maharashtra & Modern India 12-Year PYQs', 'Maratha & Social Reformers MCQ Bank'],
    ebooks: ['Balbharati Std 5, 7, 9 & 11 History Notes', 'NCERT Our Pasts I–III & Themes I–III'],
  },
  {
    id: 'bk-geo-env',
    title: 'Geography & Environment',
    titleMr: 'भूगोल व पर्यावरण शास्त्र',
    edition: 'NCERT Std 6–12 + MH Geography',
    editionMr: 'NCERT इ. ६ ते १२ + महाराष्ट्र भूगोल',
    spineColor: 'from-[#0E1913] to-[#0A7E46]',
    accent: 'text-[#86EFAC]',
    yearlyPapers: ['Talathi & ZP Geography 2024–2025', 'UPSC & MPSC Environment 2024–2025'],
    allPyqs: ['Rivers, Soils, Monsoon & Biosphere PYQs', 'Maharashtra Districts & Physiography Bank'],
    ebooks: ['Class 11 Fundamentals of Physical Geography', 'Class 12 Biology Ecology (Ch. 13–16)'],
  },
  {
    id: 'bk-apt-sci',
    title: 'Science, Maths & Aptitude QB',
    titleMr: 'विज्ञान, गणित व बौद्धिक चाचणी QB',
    edition: 'NCERT Std 6–10 + Speed QB',
    editionMr: 'NCERT इ. ६ ते १० + सराव प्रश्नसंच',
    spineColor: 'from-[#0A7E46] to-[#0A7E46]',
    accent: 'text-[#F7FAF9]',
    yearlyPapers: ['SSC CGL, CHSL & RRB NTPC 2024–2025', 'Police Bharti & Combine Science 2024–2025'],
    allPyqs: ['Arithmetic, Reasoning & General Science PYQs', 'Banking DI, Puzzles & Quantitative Bank'],
    ebooks: ['Class 9 & 10 NCERT Science Digest', 'Quantitative & Reasoning Formula Handbook'],
  },
];

export default function HomePage({
  lang = 'en',
  setLang = () => {},
  darkMode = false,
  setDarkMode = () => {},
  onDemoLogin = () => {},
  onRegisterSuccess = () => {},
  onNavigateNews = () => {},
  onSelectNewsArticle = () => {},
  cachedNewsArticles = null,
  onNewsArticlesLoaded = () => {},
  demoLoginOpen = false,
  setDemoLoginOpen = () => {},
  registerOpen = false,
  setRegisterOpen = () => {},
  preselectedExam = '',
  setPreselectedExam = () => {},
}) {
  const t = UI_TEXT[lang] || UI_TEXT.en;

  const [navVisible, setNavVisible] = useState(true);
  const [heroGlow, setHeroGlow] = useState({ x: 50, y: 45 });

  // Examination section state
  const [activeCategoryTab, setActiveCategoryTab] = useState('all');
  const [examSearchQuery, setExamSearchQuery] = useState('');
  const [expandedCards, setExpandedCards] = useState({});

  // Explore modal state
  const [exploreGroup, setExploreGroup] = useState(null);
  const [selectedExamId, setSelectedExamId] = useState(null);

  // Digital books QB modal state
  const [activeBookQb, setActiveBookQb] = useState(null);
  const [qbTab, setQbTab] = useState('yearly');

  // Test series mini quiz state
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [showAnswerPopup, setShowAnswerPopup] = useState(false);

  const openRegistration = (examName = '') => {
    setPreselectedExam(examName);
    setRegisterOpen(true);
  };

  const triggerDemoRole = (role) => {
    setDemoLoginOpen(false);
    onDemoLogin(role);
  };

  const handleOpenExplorePopup = (group, initialExamId = null) => {
    setExploreGroup(group);
    setSelectedExamId(initialExamId || group.exams[0]?.id || null);
  };

  const handleOpenExamFromSearch = (examWithCats) => {
    const primaryCatId = examWithCats.categories?.[0]?.id;
    const group =
      EXAM_CARDS_DATA.find((g) => g.id === primaryCatId) || EXAM_CARDS_DATA[0];
    handleOpenExplorePopup(group, examWithCats.id);
  };

  const activeExamInSidebar =
    exploreGroup?.exams?.find((ex) => ex.id === selectedExamId) ||
    exploreGroup?.exams?.[0] ||
    null;

  const totalExamsCovered = useMemo(
    () => EXAM_CARDS_DATA.reduce((sum, cat) => sum + (cat.exams?.length || 0), 0),
    []
  );

  const sharedCategoriesForActiveExam = useMemo(() => {
    if (!activeExamInSidebar) return [];
    return getCategoriesForExam(activeExamInSidebar.id);
  }, [activeExamInSidebar]);

  const selectedCategoryGroup = useMemo(() => {
    if (activeCategoryTab === 'all') return null;
    return EXAM_CARDS_DATA.find((cat) => cat.id === activeCategoryTab) || null;
  }, [activeCategoryTab]);

  // Deduplicated search across canonical EXAMS_BY_ID records
  const searchMatchedExams = useMemo(() => {
    const q = examSearchQuery.trim().toLowerCase();
    if (!q) return [];
    const allUnique = getUniqueExamsWithCategories();
    const filtered = allUnique.filter((ex) => {
      if (activeCategoryTab !== 'all' && !ex.categories.some((c) => c.id === activeCategoryTab)) {
        return false;
      }
      const haystack = [
        ex.name,
        ex.nameMr,
        ex.shortCode,
        ex.about,
        ex.aboutMr,
        ...ex.categories.map((c) => `${c.title} ${c.titleMr} ${c.badge}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
    return filtered;
  }, [examSearchQuery, activeCategoryTab]);

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setHeroGlow({ x, y });
  };

  const handleSelectQuizOption = (idx) => {
    setQuizAnswer(idx);
    if (idx === 1) {
      setShowAnswerPopup(true);
    }
  };

  const toggleCardExpand = (cardId) => {
    setExpandedCards((prev) => ({
      ...prev,
      [cardId]: !prev[cardId],
    }));
  };

  const cardSurface = darkMode
    ? 'bg-[#0E1913] text-[#F7FAF9] border-[#1E3328]'
    : 'bg-[#FFFFFF] text-[#0C1A12] border-[#CDD9D4]';

  const subSurface = darkMode
    ? 'bg-[#0A130E] text-[#F7FAF9] border-[#1E3328]'
    : 'bg-[#F7FAF9]/75 text-[#0C1A12] border-[#CDD9D4]';

  const mutedText = darkMode ? 'text-[#CDD9D4]' : 'text-[#5B6B63]';
  const accentText = darkMode ? 'text-[#16B364]' : 'text-[#0A7E46]';

  const renderCategoryIcon = (iconName, className = 'w-5 h-5') => {
    const IconComponent = CATEGORY_ICONS[iconName] || BookOpen;
    return <IconComponent className={className} />;
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? 'khadi-dark-bg text-[#F7FAF9]' : 'khadi-weave-bg text-[#0C1A12]'
      }`}
    >
      {/* 1) Sticky Navigation Bar */}
      <Navbar
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        navVisible={navVisible}
        setNavVisible={setNavVisible}
        activeRoute="home"
        onNavigateHome={(sectionId) => {
          if (sectionId) {
            const el = document.getElementById(sectionId);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }}
        onNavigateNews={onNavigateNews}
        onOpenLogin={() => setDemoLoginOpen(true)}
        onOpenRegister={openRegistration}
      />

      {/* 2) Large Khadi-Themed Latest News & Current Affairs Carousel */}
      <NewsCarousel
        lang={lang}
        darkMode={darkMode}
        onSelectArticle={onSelectNewsArticle}
        onViewAllNews={onNavigateNews}
        initialArticles={cachedNewsArticles}
        onArticlesLoaded={onNewsArticlesLoaded}
      />

      {/* 3) Institutional Hero Banner */}
      <section id="home" className="khadi-container pt-3 pb-4">
        <div
          onMouseMove={handleHeroMouseMove}
          className="relative rounded-3xl border border-[#16B364]/60 px-6 sm:px-10 py-10 sm:py-12 text-[#FFFFFF] overflow-hidden shadow-md"
          style={{
            backgroundColor: '#0C1A12',
            backgroundImage: `radial-gradient(circle at ${heroGlow.x}% ${heroGlow.y}%, rgba(214, 143, 79, 0.35), transparent 44%), linear-gradient(135deg, #07120C 0%, #0C1A12 48%, #0E1913 100%)`,
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/4 w-72 h-72 rounded-full bg-[#16B364]/20 blur-3xl animate-soft-float"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-1/4 w-80 h-80 rounded-full bg-[#0A7E46]/25 blur-3xl animate-soft-float"
          />

          <div className="relative z-10 grid lg:grid-cols-[1.15fr_0.85fr] gap-10 xl:gap-14 items-center">
            <div className="max-w-xl text-left space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#16B364]/20 border border-[#16B364]/60 text-[#86EFAC] text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.heroBadge}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-[#FFFFFF]">
                {t.heroTitle}
              </h1>

              <p className="text-sm sm:text-base text-[#F7FAF9]/90 max-w-xl leading-relaxed">
                {t.heroSubtitle}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openRegistration('')}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#16B364] to-[#16B364] hover:brightness-110 text-[#07120C] font-extrabold text-sm shadow-lg shadow-black/20 flex items-center gap-2 transition transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                >
                  <span>{t.startFree}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href="#courses"
                  className="px-5 py-3 rounded-2xl bg-[#FFFFFF]/12 hover:bg-[#FFFFFF]/22 border border-[#CDD9D4]/50 text-[#FFFFFF] font-semibold text-sm transition"
                >
                  {t.exploreExams}
                </a>

                <button
                  type="button"
                  onClick={onNavigateNews}
                  className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#0A7E46]/70 to-[#16B364]/70 hover:brightness-110 border border-[#6EE7B7]/45 text-[#FFFFFF] font-semibold text-sm inline-flex items-center gap-2 transition"
                >
                  <Newspaper className="w-4 h-4 text-[#6EE7B7]" />
                  <span>{t.readNewsBtn}</span>
                </button>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row sm:flex-wrap gap-x-5 gap-y-1.5">
                <span className="text-xs text-[#F7FAF9]/80 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#16B364] shrink-0" />
                  {t.trustFree}
                </span>
                <span className="text-xs text-[#F7FAF9]/80 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#16B364] shrink-0" />
                  {t.trustBilingual}
                </span>
                <span className="text-xs text-[#F7FAF9]/80 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#16B364] shrink-0" />
                  {t.trustUpdated}
                </span>
              </div>
            </div>

            {/* Live platform preview card — landearly-style floating card */}
            <div className="relative hidden lg:block">
              <div className="rounded-3xl bg-[#FFFFFF] text-[#0C1A12] shadow-2xl p-5 pb-10 space-y-4 rotate-1 transition hover:rotate-0">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0A7E46]">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16B364] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0A7E46]" />
                    </span>
                    {t.previewLive}
                  </div>
                  <BookMarked className="w-4 h-4 text-[#CDD9D4]" />
                </div>

                <div className="rounded-2xl border border-[#CDD9D4] p-3.5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0A7E46] to-[#0E1913] flex items-center justify-center shrink-0">
                    <Landmark className="w-5 h-5 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-serif font-bold text-sm truncate">{t.previewExamName}</div>
                    <div className="text-[11px] text-[#5B6B63]">{t.previewExamStage}</div>
                  </div>
                  <div className="shrink-0 w-9 h-9 rounded-full border-2 border-[#16B364] flex items-center justify-center text-[11px] font-extrabold text-[#0A7E46]">
                    92
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  {[t.previewCheck1, t.previewCheck2, t.previewCheck3].map((label, i) => (
                    <div key={i} className="flex items-center gap-2 text-[12px] font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#0A7E46] shrink-0" />
                      <span>{label}</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-2 text-[12px] font-medium text-[#5B6B63]">
                    <span className="w-4 h-4 rounded-full border-2 border-[#CDD9D4] shrink-0" />
                    <span>{t.previewCheck4}</span>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-5 rounded-2xl bg-[#16B364] text-[#07120C] px-4 py-3 shadow-lg font-extrabold text-xs -rotate-2">
                <div className="text-lg leading-none">{totalExamsCovered}+</div>
                <div className="text-[10px] font-bold mt-0.5">{t.previewStatChip}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4) About Section — 3 Rounded Institutional Pillars */}
      <section id="about" className="khadi-container py-14 sm:py-20">
        <div className="mb-9">
          <span className={`text-xs font-extrabold uppercase tracking-wider ${accentText}`}>
            {t.aboutEyebrow}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1">{t.aboutTitle}</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          <div
            className={`rounded-3xl border overflow-hidden flex flex-col shadow-sm transition hover:-translate-y-1 hover:shadow-md ${cardSurface}`}
          >
            <div className="h-32 bg-gradient-to-r from-[#0A7E46] via-[#0C8F50] to-[#07120C] flex items-center justify-center border-b border-[#CDD9D4]/40">
              <svg viewBox="0 0 220 100" className="w-44 h-24" aria-hidden="true">
                <circle cx="110" cy="50" r="34" fill="none" stroke="rgba(255,248,233,0.22)" strokeWidth="7" />
                <circle
                  cx="110"
                  cy="50"
                  r="34"
                  fill="none"
                  stroke="#16B364"
                  strokeWidth="7"
                  strokeDasharray="192 220"
                  strokeLinecap="round"
                  transform="rotate(-90 110 50)"
                />
                <text x="110" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
                  90%
                </text>
              </svg>
            </div>
            <div className="p-5 sm:p-6 space-y-2 flex-1">
              <h3 className="font-serif text-lg font-bold flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#0A7E46] dark:text-[#16B364]" />
                <span>{t.watchTitle}</span>
              </h3>
              <p className={`text-xs sm:text-[13px] leading-relaxed font-medium ${mutedText}`}>
                {t.watchDesc}
              </p>
            </div>
          </div>

          <div
            className={`rounded-3xl border overflow-hidden flex flex-col shadow-sm transition hover:-translate-y-1 hover:shadow-md ${cardSurface}`}
          >
            <div className="h-32 bg-gradient-to-r from-[#0E1913] via-[#1E3328] to-[#0E1913] flex items-center justify-center border-b border-[#CDD9D4]/40">
              <svg viewBox="0 0 220 100" className="w-44 h-24" aria-hidden="true">
                <rect
                  x="45"
                  y="18"
                  width="130"
                  height="64"
                  rx="12"
                  fill="rgba(255,248,233,0.12)"
                  stroke="#16B364"
                  strokeWidth="2"
                />
                <polygon points="100,36 100,64 128,50" fill="#16B364" />
              </svg>
            </div>
            <div className="p-5 sm:p-6 space-y-2 flex-1">
              <h3 className="font-serif text-lg font-bold flex items-center gap-2">
                <Video className="w-4 h-4 text-[#16B364]" />
                <span>{t.lecturesTitle}</span>
              </h3>
              <p className={`text-xs sm:text-[13px] leading-relaxed font-medium ${mutedText}`}>
                {t.lecturesDesc}
              </p>
            </div>
          </div>

          <div
            className={`rounded-3xl border overflow-hidden flex flex-col shadow-sm transition hover:-translate-y-1 hover:shadow-md ${cardSurface}`}
          >
            <div className="h-32 bg-gradient-to-r from-[#0A7E46] via-[#0A7E46] to-[#07120C] flex items-center justify-center border-b border-[#CDD9D4]/40">
              <svg viewBox="0 0 220 100" className="w-44 h-24" aria-hidden="true">
                <rect x="52" y="20" width="50" height="60" rx="8" fill="#FFFFFF" />
                <rect x="118" y="20" width="50" height="60" rx="8" fill="#F7FAF9" />
                <line x1="62" y1="36" x2="92" y2="36" stroke="#0C1A12" strokeWidth="3" strokeLinecap="round" />
                <line x1="128" y1="36" x2="158" y2="36" stroke="#0A7E46" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
            <div className="p-5 sm:p-6 space-y-2 flex-1">
              <h3 className="font-serif text-lg font-bold flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#0A7E46] dark:text-[#16B364]" />
                <span>{t.notesTitle}</span>
              </h3>
              <p className={`text-xs sm:text-[13px] leading-relaxed font-medium ${mutedText}`}>
                {t.notesDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5) Expanded 11 Examination Categories Section */}
      <section id="courses" className="khadi-container py-14 sm:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="space-y-1 max-w-3xl">
            <span className={`text-xs font-extrabold uppercase tracking-wider ${accentText}`}>
              {t.coursesEyebrow}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">{t.coursesTitle}</h2>
            <p className={`text-sm font-medium ${mutedText}`}>{t.coursesDesc}</p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-96 relative shrink-0">
            <Search className="w-4 h-4 text-[#0A7E46] dark:text-[#16B364] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={examSearchQuery}
              onChange={(e) => setExamSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className={`w-full pl-10 pr-16 py-2.5 rounded-2xl border text-xs font-semibold outline-none transition focus:border-[#16B364] focus:ring-2 focus:ring-[#16B364]/25 ${
                darkMode
                  ? 'bg-[#0E1913] text-[#F7FAF9] border-[#1E3328] placeholder:text-[#CDD9D4]/50'
                  : 'bg-[#FFFFFF] text-[#0C1A12] border-[#CDD9D4] placeholder:text-[#5B6B63]/70'
              }`}
            />
            {examSearchQuery && (
              <button
                type="button"
                onClick={() => setExamSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#F7FAF9] text-[#0C1A12] border border-[#CDD9D4] hover:bg-[#16B364]"
              >
                {t.clearSearch}
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs (All 11 + Individual Tabs) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-5 khadi-scrollbar">
          <button
            type="button"
            onClick={() => setActiveCategoryTab('all')}
            className={`px-3.5 py-2 rounded-full text-xs font-bold border whitespace-nowrap transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16B364] ${
              activeCategoryTab === 'all'
                ? 'bg-gradient-to-r from-[#0A7E46] to-[#0E1913] text-[#FFFFFF] border-transparent shadow-sm'
                : `${cardSurface} hover:border-[#16B364]`
            }`}
          >
            {t.allCategoriesTab}
          </button>

          {EXAM_CARDS_DATA.map((cat) => {
            const isSelected = activeCategoryTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryTab(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border whitespace-nowrap transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16B364] ${
                  isSelected
                    ? `bg-gradient-to-r ${categoryGradient(cat.badge)} text-white border-transparent shadow-sm`
                    : `${cardSurface} hover:border-[#16B364]`
                }`}
              >
                {renderCategoryIcon(cat.iconName, 'w-3.5 h-3.5 shrink-0')}
                <span>{lang === 'en' ? cat.title : cat.badgeMr}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                    isSelected
                      ? 'bg-white/25 text-white'
                      : 'bg-[#F7FAF9] dark:bg-[#0A130E] text-[#0A7E46] dark:text-[#16B364]'
                  }`}
                >
                  {cat.exams.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mode A: Search Results Grid (Deduplicated canonical records) */}
        {examSearchQuery.trim() ? (
          searchMatchedExams.length === 0 ? (
            <div className={`rounded-3xl border p-8 text-center space-y-3 ${cardSurface}`}>
              <p className="font-serif text-lg font-bold">{t.noExamMatches}</p>
              <button
                type="button"
                onClick={() => {
                  setExamSearchQuery('');
                  setActiveCategoryTab('all');
                }}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-[#0A7E46] to-[#0E1913] text-[#FFFFFF] text-xs font-bold shadow-sm"
              >
                {t.resetFilters}
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {searchMatchedExams.map((ex) => {
                const isShared = ex.categories.length > 1;
                return (
                  <div
                    key={ex.id}
                    className={`rounded-3xl border p-5 flex flex-col justify-between space-y-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${cardSurface}`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {ex.categories.map((c) => (
                          <span
                            key={c.id}
                            className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#F7FAF9] dark:bg-[#0A130E] text-[#0C1A12] dark:text-[#16B364] border border-[#CDD9D4] dark:border-[#1E3328]"
                          >
                            {renderCategoryIcon(c.iconName, 'w-3 h-3')}
                            <span>{lang === 'en' ? c.badge : c.badgeMr}</span>
                          </span>
                        ))}
                        {isShared && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#16B364]/20 text-[#0A7E46] dark:text-[#6EE7B7]">
                            {t.sharedExamBadge}
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-lg font-bold leading-snug">
                        {lang === 'en' ? ex.name : ex.nameMr}
                      </h3>

                      <p className={`text-xs leading-relaxed ${mutedText}`}>
                        {lang === 'en' ? ex.about : ex.aboutMr}
                      </p>

                      <div className={`text-[11px] font-semibold space-y-1 pt-1 ${mutedText}`}>
                        <div>
                          <strong className="text-[#0C1A12] dark:text-[#FFFFFF]">
                            {t.eligibilityLbl}:
                          </strong>{' '}
                          {lang === 'en' ? ex.eligibility : ex.eligibilityMr}
                        </div>
                        <div>
                          <strong className="text-[#0C1A12] dark:text-[#FFFFFF]">{t.ageLbl}:</strong>{' '}
                          {lang === 'en' ? ex.ageGroup : ex.ageGroupMr}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenExamFromSearch(ex)}
                      className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-[#0A7E46] to-[#0E1913] hover:brightness-110 text-[#FFFFFF] shadow-sm text-xs font-bold flex items-center justify-center gap-1.5 transition"
                    >
                      <span>{t.viewDetailsBtn}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#16B364]" />
                    </button>
                  </div>
                );
              })}
            </div>
          )
        ) : selectedCategoryGroup ? (
          /* Mode B: Focused Single Category View showing all individual examinations */
          <div className="space-y-5">
            <div
              className={`rounded-3xl border p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 ${cardSurface}`}
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${categoryGradient(selectedCategoryGroup.badge)} text-white shadow-sm flex items-center justify-center shrink-0`}
                >
                  {renderCategoryIcon(selectedCategoryGroup.iconName, 'w-6 h-6')}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#16B364]/20 text-[#0C1A12] dark:text-[#6EE7B7] border border-[#16B364]/50">
                      {lang === 'en' ? selectedCategoryGroup.badge : selectedCategoryGroup.badgeMr}
                    </span>
                    <span className={`text-xs font-bold ${mutedText}`}>
                      {selectedCategoryGroup.exams.length} {t.examsUnderLbl}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold">
                    {lang === 'en' ? selectedCategoryGroup.title : selectedCategoryGroup.titleMr}
                  </h3>
                  <p className={`text-xs sm:text-sm ${mutedText}`}>
                    {lang === 'en' ? selectedCategoryGroup.summary : selectedCategoryGroup.summaryMr}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveCategoryTab('all')}
                  className={`px-4 py-2 rounded-full text-xs font-bold border transition ${
                    darkMode
                      ? 'border-[#1E3328] hover:bg-[#0C1A12]'
                      : 'border-[#CDD9D4] bg-[#F7FAF9] hover:bg-[#CDD9D4]/50'
                  }`}
                >
                  {t.viewAllCategoriesBtn}
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenExplorePopup(selectedCategoryGroup)}
                  className="px-4 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-[#0A7E46] to-[#0E1913] hover:brightness-110 text-[#FFFFFF] shadow-sm inline-flex items-center gap-1.5"
                >
                  <span>{t.exploreBtn}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#16B364]" />
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {selectedCategoryGroup.exams.map((ex) => {
                const cats = getCategoriesForExam(ex.id);
                const otherCats = cats.filter((c) => c.id !== selectedCategoryGroup.id);
                return (
                  <div
                    key={ex.id}
                    className={`rounded-3xl border p-5 flex flex-col justify-between space-y-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${cardSurface}`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#F7FAF9] dark:bg-[#0A130E] text-[#0C1A12] dark:text-[#16B364] border border-[#CDD9D4] dark:border-[#1E3328]">
                          {ex.shortCode}
                        </span>
                        {otherCats.length > 0 && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#16B364]/20 text-[#0A7E46] dark:text-[#6EE7B7]">
                            <Link2 className="w-3 h-3" />
                            <span>
                              {t.alsoListedUnder}{' '}
                              {otherCats.map((c) => (lang === 'en' ? c.title : c.badgeMr)).join(', ')}
                            </span>
                          </span>
                        )}
                      </div>

                      <h4 className="font-serif text-lg font-bold leading-snug">
                        {lang === 'en' ? ex.name : ex.nameMr}
                      </h4>

                      <p className={`text-xs leading-relaxed ${mutedText}`}>
                        {lang === 'en' ? ex.about : ex.aboutMr}
                      </p>

                      <div className={`p-3 rounded-2xl border text-[11px] space-y-1 ${subSurface}`}>
                        <div>
                          <strong>{t.eligibilityLbl}:</strong>{' '}
                          {lang === 'en' ? ex.eligibility : ex.eligibilityMr}
                        </div>
                        <div>
                          <strong>{t.ageLbl}:</strong> {lang === 'en' ? ex.ageGroup : ex.ageGroupMr}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenExplorePopup(selectedCategoryGroup, ex.id)}
                      className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-[#0A7E46] to-[#0E1913] hover:brightness-110 text-[#FFFFFF] shadow-sm text-xs font-bold flex items-center justify-center gap-1.5 transition"
                    >
                      <span>{t.viewDetailsBtn}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#16B364]" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Mode C: Default Grid showing all 11 Categories cleanly organized */
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {EXAM_CARDS_DATA.map((grp) => {
              const isExpanded = Boolean(expandedCards[grp.id]);
              const maxChips = 5;
              const visibleChips = isExpanded ? grp.exams : grp.exams.slice(0, maxChips);
              const hasOverflow = grp.exams.length > maxChips;

              return (
                <div
                  key={grp.id}
                  className={`rounded-3xl border p-5 sm:p-6 flex flex-col justify-between space-y-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md ${cardSurface}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-9 h-9 rounded-xl bg-gradient-to-br ${categoryGradient(grp.badge)} text-white shadow-sm flex items-center justify-center shrink-0`}
                        >
                          {renderCategoryIcon(grp.iconName, 'w-4 h-4')}
                        </div>
                        <span
                          className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full text-white shadow-sm bg-gradient-to-r ${categoryGradient(grp.badge)}`}
                        >
                          {lang === 'en' ? grp.badge : grp.badgeMr}
                        </span>
                      </div>
                      <span className={`text-[11px] font-bold ${mutedText}`}>
                        {grp.exams.length} {t.examsUnderLbl}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-bold leading-snug">
                      {lang === 'en' ? grp.title : grp.titleMr}
                    </h3>

                    <p className={`text-xs leading-relaxed font-medium ${mutedText}`}>
                      {lang === 'en' ? grp.summary : grp.summaryMr}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {visibleChips.map((ex) => (
                        <button
                          key={ex.id}
                          type="button"
                          onClick={() => handleOpenExplorePopup(grp, ex.id)}
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-xl border text-left transition hover:border-[#16B364] ${
                            darkMode
                              ? 'bg-[#0A130E] text-[#F7FAF9] border-[#1E3328] hover:bg-[#0C1A12]'
                              : 'bg-[#F7FAF9]/85 text-[#0C1A12] border-[#CDD9D4] hover:bg-[#16B364]/25'
                          }`}
                        >
                          {lang === 'en' ? ex.name : ex.nameMr}
                        </button>
                      ))}

                      {hasOverflow && (
                        <button
                          type="button"
                          onClick={() => toggleCardExpand(grp.id)}
                          className="text-[11px] font-extrabold px-2.5 py-1 rounded-xl border border-[#16B364] text-[#0A7E46] dark:text-[#16B364] hover:bg-[#16B364]/15 transition"
                        >
                          {isExpanded
                            ? t.showLessExamsInCard
                            : `+${grp.exams.length - maxChips} ${t.showAllExamsInCard}`}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleOpenExplorePopup(grp)}
                      className="flex-1 py-2.5 rounded-2xl bg-gradient-to-r from-[#0A7E46] to-[#0E1913] hover:brightness-110 text-[#FFFFFF] shadow-sm text-xs font-bold flex items-center justify-center gap-1.5 transition"
                    >
                      <span>{t.exploreBtn}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#16B364]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveCategoryTab(grp.id)}
                      title={t.showAllExamsInCard}
                      className={`px-3.5 py-2.5 rounded-2xl border text-xs font-bold transition ${
                        darkMode
                          ? 'border-[#1E3328] hover:border-[#16B364]'
                          : 'border-[#CDD9D4] bg-[#F7FAF9]/70 hover:border-[#0C1A12]'
                      }`}
                    >
                      {t.showAllExamsInCard}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Explore Popup Modal with Left Sidebar + Examination Details */}
      {exploreGroup && activeExamInSidebar && (
        <div
          onClick={() => setExploreGroup(null)}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-w-4xl w-full rounded-3xl border-2 border-[#16B364] overflow-hidden shadow-2xl my-auto max-h-[92vh] flex flex-col ${cardSurface}`}
          >
            <div
              className={`px-6 py-4 bg-gradient-to-r ${categoryGradient(exploreGroup.badge)} text-[#FFFFFF] flex items-center justify-between gap-3 shrink-0`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#16B364]">
                    {lang === 'en' ? exploreGroup.title : exploreGroup.titleMr}
                  </span>
                  {sharedCategoriesForActiveExam.length > 1 && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#16B364]/20 text-[#86EFAC] border border-[#16B364]/45">
                      <Link2 className="w-3 h-3" />
                      <span>{t.sharedExamBadge}</span>
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#FFFFFF] truncate">
                  {lang === 'en' ? activeExamInSidebar.name : activeExamInSidebar.nameMr}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setExploreGroup(null)}
                aria-label={t.closePopup}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#FFFFFF] shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-12 overflow-y-auto flex-1">
              <aside
                className={`md:col-span-4 border-b md:border-b-0 md:border-r p-4 space-y-2 ${
                  darkMode ? 'bg-[#0A130E] border-[#1E3328]' : 'bg-[#F7FAF9]/70 border-[#CDD9D4]'
                }`}
              >
                <div className={`text-[11px] font-extrabold uppercase tracking-wider px-2 ${accentText}`}>
                  {t.examsUnderLbl} ({exploreGroup.exams.length})
                </div>
                <div className="space-y-1.5">
                  {exploreGroup.exams.map((ex) => {
                    const active = ex.id === activeExamInSidebar.id;
                    return (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => setSelectedExamId(ex.id)}
                        className={`w-full text-left px-3 py-2.5 rounded-2xl text-xs font-bold transition ${
                          active
                            ? `bg-gradient-to-r ${categoryGradient(exploreGroup.badge)} text-[#FFFFFF] shadow-sm`
                            : 'hover:bg-[#0C1A12]/10 dark:hover:bg-[#0C1A12]'
                        }`}
                      >
                        {lang === 'en' ? ex.name : ex.nameMr}
                      </button>
                    );
                  })}
                </div>
              </aside>

              <div className="md:col-span-8 p-5 space-y-3 text-xs">
                {sharedCategoriesForActiveExam.length > 1 && (
                  <div className="flex flex-wrap items-center gap-2 pb-1">
                    <span className={`text-[11px] font-bold ${mutedText}`}>{t.alsoListedUnder}</span>
                    {sharedCategoriesForActiveExam.map((cat) => {
                      const group = EXAM_CARDS_DATA.find((g) => g.id === cat.id);
                      const isCurrent = cat.id === exploreGroup.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            if (group) handleOpenExplorePopup(group, activeExamInSidebar.id);
                          }}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${
                            isCurrent
                              ? 'bg-[#16B364] text-[#07120C] border-[#16B364]'
                              : 'border-[#CDD9D4] hover:border-[#16B364]'
                          }`}
                        >
                          {lang === 'en' ? cat.title : cat.titleMr}
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className={`p-3.5 rounded-2xl border ${subSurface}`}>
                  <div className={`font-extrabold flex items-center gap-1.5 mb-1 ${accentText}`}>
                    <Info className="w-4 h-4 text-[#16B364]" /> {t.aboutExamLbl}
                  </div>
                  <p className="leading-relaxed font-medium">
                    {lang === 'en' ? activeExamInSidebar.about : activeExamInSidebar.aboutMr}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className={`p-3.5 rounded-2xl border ${subSurface}`}>
                    <div className={`font-extrabold flex items-center gap-1.5 mb-1 ${accentText}`}>
                      <GraduationCap className="w-4 h-4 text-[#16B364]" /> {t.eligibilityLbl}
                    </div>
                    <p className="leading-relaxed font-medium">
                      {lang === 'en'
                        ? activeExamInSidebar.eligibility
                        : activeExamInSidebar.eligibilityMr}
                    </p>
                  </div>

                  <div className={`p-3.5 rounded-2xl border ${subSurface}`}>
                    <div className="font-extrabold flex items-center gap-1.5 mb-1 text-[#0A7E46] dark:text-[#16B364]">
                      <Calendar className="w-4 h-4" /> {t.ageLbl}
                    </div>
                    <p className="leading-relaxed font-medium">
                      {lang === 'en' ? activeExamInSidebar.ageGroup : activeExamInSidebar.ageGroupMr}
                    </p>
                  </div>
                </div>

                <div className={`p-3.5 rounded-2xl border ${subSurface}`}>
                  <div className="font-extrabold flex items-center gap-1.5 mb-1 text-[#0A7E46] dark:text-[#86EFAC]">
                    <Layers className="w-4 h-4" /> {t.stagesLbl}
                  </div>
                  <p className="leading-relaxed font-medium">
                    {lang === 'en' ? activeExamInSidebar.stages : activeExamInSidebar.stagesMr}
                  </p>
                </div>

                <div className={`p-3.5 rounded-2xl border ${subSurface}`}>
                  <div className={`font-extrabold flex items-center gap-1.5 mb-1 ${accentText}`}>
                    <BookMarked className="w-4 h-4 text-[#16B364]" /> {t.syllabusLbl}
                  </div>
                  <p className="leading-relaxed font-medium">
                    {lang === 'en' ? activeExamInSidebar.syllabus : activeExamInSidebar.syllabusMr}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                  {activeExamInSidebar.officialUrl ? (
                    <a
                      href={activeExamInSidebar.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0A7E46] dark:text-[#16B364] hover:underline"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{t.officialSiteLbl}</span>
                    </a>
                  ) : (
                    <span />
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setExploreGroup(null)}
                      className="px-4 py-2 rounded-2xl border border-[#CDD9D4] dark:border-[#1E3328] text-xs font-bold"
                    >
                      {t.closePopup}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const chosen = activeExamInSidebar.name;
                        setExploreGroup(null);
                        openRegistration(chosen);
                      }}
                      className="px-4 py-2 rounded-2xl bg-gradient-to-r from-[#0A7E46] to-[#0E1913] hover:brightness-110 text-[#FFFFFF] shadow-sm text-xs font-bold flex items-center gap-1"
                    >
                      <span>{t.registerForExam}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#16B364]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6) Digital Books & Question Banks */}
      <section id="library" className="khadi-container py-14 sm:py-20">
        <div className="mb-9">
          <span className={`text-xs font-extrabold uppercase tracking-wider ${accentText}`}>
            {t.libraryEyebrow}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1">{t.libraryTitle}</h2>
          <p className={`text-sm font-medium ${mutedText}`}>{t.libraryDesc}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DIGITAL_BOOKS.map((book) => (
            <div
              key={book.id}
              className={`rounded-3xl border-l-8 border-l-[#16B364] border overflow-hidden flex flex-col justify-between shadow-sm transition hover:-translate-y-1 hover:shadow-md ${cardSurface}`}
            >
              <div className={`bg-gradient-to-br ${book.spineColor} text-[#FFFFFF] p-6 space-y-2`}>
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                  <span className={book.accent}>
                    {lang === 'en' ? book.edition : book.editionMr}
                  </span>
                  <BookOpen className="w-4 h-4 text-[#FFFFFF]/90" />
                </div>
                <h3 className="font-serif text-base font-bold text-[#FFFFFF] leading-snug">
                  {lang === 'en' ? book.title : book.titleMr}
                </h3>
              </div>

              <div className="p-4 flex items-center justify-between gap-2 border-t border-[#CDD9D4]/60 dark:border-[#1E3328]">
                <span className={`text-[11px] font-bold ${mutedText}`}>
                  {lang === 'en' ? 'E-Book + QB' : 'ई-बुक व प्रश्नसंच'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setActiveBookQb(book);
                    setQbTab('yearly');
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#0A7E46] to-[#0E1913] hover:brightness-110 text-[#FFFFFF] shadow-sm text-xs font-bold flex items-center gap-1 transition"
                >
                  <ScrollText className="w-3.5 h-3.5 text-[#16B364]" />
                  <span>{t.qbOptionsBtn}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Book QB Options Modal */}
      {activeBookQb && (
        <div
          onClick={() => setActiveBookQb(null)}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-w-lg w-full rounded-3xl border-2 border-[#16B364] p-6 space-y-4 shadow-2xl ${cardSurface}`}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#CDD9D4] dark:border-[#1E3328] pb-3">
              <div>
                <h3 className="font-serif text-lg font-bold">
                  {lang === 'en' ? activeBookQb.title : activeBookQb.titleMr}
                </h3>
                <p className={`text-xs font-medium ${mutedText}`}>
                  {lang === 'en' ? activeBookQb.edition : activeBookQb.editionMr}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveBookQb(null)}
                className="p-2 rounded-full border border-[#CDD9D4] dark:border-[#1E3328]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setQbTab('yearly')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border ${
                  qbTab === 'yearly'
                    ? 'bg-gradient-to-r from-[#0A7E46] to-[#0E1913] text-[#FFFFFF] border-transparent shadow-sm'
                    : 'border-[#CDD9D4] dark:border-[#1E3328]'
                }`}
              >
                {t.yearlyPapers}
              </button>
              <button
                type="button"
                onClick={() => setQbTab('pyqs')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border ${
                  qbTab === 'pyqs'
                    ? 'bg-gradient-to-r from-[#0A7E46] to-[#0E1913] text-[#FFFFFF] border-transparent shadow-sm'
                    : 'border-[#CDD9D4] dark:border-[#1E3328]'
                }`}
              >
                {t.allPyqs}
              </button>
              <button
                type="button"
                onClick={() => setQbTab('ebooks')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border ${
                  qbTab === 'ebooks'
                    ? 'bg-gradient-to-r from-[#0A7E46] to-[#0E1913] text-[#FFFFFF] border-transparent shadow-sm'
                    : 'border-[#CDD9D4] dark:border-[#1E3328]'
                }`}
              >
                {t.ebooksLbl}
              </button>
            </div>

            <ul className="space-y-2 text-xs">
              {(qbTab === 'yearly'
                ? activeBookQb.yearlyPapers
                : qbTab === 'pyqs'
                  ? activeBookQb.allPyqs
                  : activeBookQb.ebooks
              ).map((entry) => (
                <li
                  key={entry}
                  className={`p-3.5 rounded-2xl border flex items-center justify-between gap-2 font-bold ${subSurface}`}
                >
                  <span className="flex items-center gap-2">
                    <BookmarkCheck className="w-4 h-4 text-[#0A7E46] dark:text-[#16B364] shrink-0" />
                    {entry}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const bookName = activeBookQb.title;
                      setActiveBookQb(null);
                      openRegistration(bookName);
                    }}
                    className="font-extrabold text-[#0A7E46] dark:text-[#16B364] hover:underline shrink-0"
                  >
                    {t.register} →
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* 7) Quick Exam Apply & Test Series Side-by-Side + Notification Centre */}
      <section id="apply-test" className="khadi-container py-14 sm:py-20 space-y-6">
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          <div className={`h-full rounded-3xl border p-6 flex flex-col justify-between space-y-4 shadow-sm ${cardSurface}`}>
            <div className="space-y-3">
              <h3 className="font-serif text-lg font-bold flex items-center gap-2 border-b border-[#CDD9D4] dark:border-[#1E3328] pb-3">
                <ExternalLink className="w-5 h-5 text-[#16B364]" />
                <span>{t.quickApplyTitle}</span>
              </h3>

              <div className="flex flex-col space-y-2.5">
                {[
                  {
                    name: 'UPSC Online Application',
                    nameMr: 'UPSC ऑनलाईन अर्ज पोर्टल',
                    sub: 'upsconline.nic.in',
                    url: 'https://upsconline.nic.in',
                  },
                  {
                    name: 'MPSC Online Application',
                    nameMr: 'MPSC ऑनलाईन अर्ज पोर्टल',
                    sub: 'mpsconline.gov.in',
                    url: 'https://mpsconline.gov.in',
                  },
                  {
                    name: 'SSC Official Portal',
                    nameMr: 'SSC अधिकृत पोर्टल',
                    sub: 'ssc.gov.in',
                    url: 'https://ssc.gov.in',
                  },
                  {
                    name: 'IBPS Banking Portal',
                    nameMr: 'IBPS बँकिंग पोर्टल',
                    sub: 'ibps.in',
                    url: 'https://www.ibps.in',
                  },
                ].map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center justify-between p-3.5 rounded-2xl border hover:border-[#16B364] transition ${subSurface}`}
                  >
                    <div>
                      <div className="text-xs font-extrabold">{lang === 'en' ? link.name : link.nameMr}</div>
                      <div className={`text-[11px] font-medium ${mutedText}`}>{link.sub}</div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#16B364]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div
            id="test-series"
            className={`h-full rounded-3xl border p-6 flex flex-col justify-between space-y-4 shadow-sm ${cardSurface}`}
          >
            <div className="space-y-3">
              <h3 className="font-serif text-lg font-bold flex items-center gap-2 border-b border-[#CDD9D4] dark:border-[#1E3328] pb-3 text-[#0A7E46] dark:text-[#16B364]">
                <CheckCircle2 className="w-5 h-5" />
                <span>{t.testSeriesTitle}</span>
              </h3>

              <p className="text-xs sm:text-[13px] font-bold leading-relaxed">{t.quizQuestion}</p>

              <div className="flex flex-col space-y-2">
                {[
                  lang === 'en' ? 'Article 312' : 'कलम ३१२',
                  lang === 'en' ? 'Article 315' : 'कलम ३१५',
                  lang === 'en' ? 'Article 320' : 'कलम ३२०',
                  lang === 'en' ? 'Article 324' : 'कलम ३२४',
                ].map((opt, idx) => {
                  const isCorrect = idx === 1;
                  const isPicked = quizAnswer === idx;
                  let btnClass = `${subSurface} hover:border-[#0A7E46]`;
                  if (quizAnswer !== null) {
                    if (isCorrect) {
                      btnClass = 'bg-[#0A7E46] text-[#FFFFFF] border-[#0A7E46]';
                    } else if (isPicked) {
                      btnClass = 'bg-[#991B1B] text-[#FFFFFF] border-[#991B1B]';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelectQuizOption(idx)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-2xl border text-xs font-bold transition ${btnClass}`}
                    >
                      {String.fromCharCode(65 + idx)}. {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => openRegistration('Mock Test Series')}
              className="w-full py-2.5 rounded-2xl bg-[#0A7E46] hover:bg-[#0C8F50] text-[#FFFFFF] text-xs font-bold transition"
            >
              {t.startMockBtn}
            </button>
          </div>
        </div>

        {/* Bordered Notification Centre Card */}
        <div id="notifications" className={`rounded-3xl border p-6 space-y-4 shadow-sm ${cardSurface}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#CDD9D4] dark:border-[#1E3328] pb-3">
            <h3 className="font-serif text-lg font-bold flex items-center gap-2">
              <Bell className="w-5 h-5 text-[#16B364]" />
              <span>{t.notifTitle}</span>
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onNavigateNews}
                className="text-xs font-bold text-[#0A7E46] dark:text-[#16B364] hover:underline inline-flex items-center gap-1"
              >
                <Newspaper className="w-3.5 h-3.5" />
                <span>{t.viewNewsPageLink}</span>
              </button>
              <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#16B364] text-[#07120C]">
                {t.liveBadge}
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                tag: 'MPSC',
                text: 'MPSC Rajyaseva & Group B/C Combined Schedule & Syllabus Circular',
                textMr: 'MPSC राज्यसेवा व गट-ब/क संयुक्त वेळापत्रक व अभ्यासक्रम सूचना',
              },
              {
                tag: 'UPSC',
                text: 'UPSC CSE / CDS / NDA / CAPF Examination Calendar & DAF Guidelines',
                textMr: 'UPSC नागरी सेवा / CDS / NDA / CAPF परीक्षा वेळापत्रक व सूचना',
              },
              {
                tag: 'GOVT / PSU',
                text: 'SSC, Banking (IBPS/SBI/RBI), Insurance, Railways & PSU Recruitment Bulletins',
                textMr: 'SSC, बँकिंग (IBPS/SBI/RBI), विमा, रेल्वे व PSU भरती अद्यतने',
              },
            ].map((item) => (
              <div
                key={item.tag}
                className={`p-4 rounded-2xl border space-y-2 ${
                  darkMode
                    ? 'bg-[#0A130E] border-[#1E3328]'
                    : 'bg-[#F7FAF9]/90 border-[#CDD9D4]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span
                    className={`font-extrabold px-2.5 py-0.5 rounded-full text-white shadow-sm bg-gradient-to-r ${categoryGradient(item.tag)}`}
                  >
                    {item.tag}
                  </span>
                  <span className={`font-bold ${mutedText}`}>{t.liveBadge}</span>
                </div>
                <p className="text-xs font-bold leading-relaxed">
                  {lang === 'en' ? item.text : item.textMr}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Correct Answer Popup Modal */}
      {showAnswerPopup && (
        <div
          onClick={() => setShowAnswerPopup(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-w-sm w-full rounded-3xl border-2 border-[#0A7E46] p-6 text-center space-y-4 shadow-2xl ${cardSurface}`}
          >
            <div className="w-12 h-12 rounded-full bg-[#0A7E46]/15 text-[#0A7E46] dark:text-[#16B364] mx-auto flex items-center justify-center">
              <Award className="w-7 h-7" />
            </div>
            <h4 className="font-serif text-lg font-bold">{t.correctTitle}</h4>
            <p className={`text-xs leading-relaxed font-medium ${mutedText}`}>{t.correctDesc}</p>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAnswerPopup(false)}
                className="flex-1 py-2 rounded-2xl border border-[#CDD9D4] dark:border-[#1E3328] text-xs font-bold"
              >
                {t.closePopup}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAnswerPopup(false);
                  openRegistration('Current Affairs Test Series');
                }}
                className="flex-1 py-2 rounded-2xl bg-[#0A7E46] hover:bg-[#0C8F50] text-[#FFFFFF] text-xs font-bold"
              >
                {t.practiceMore}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Demo Login Modal */}
      {demoLoginOpen && (
        <div
          onClick={() => setDemoLoginOpen(false)}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-sm rounded-3xl border-2 border-[#16B364] p-6 space-y-4 shadow-2xl ${cardSurface}`}
          >
            <div className="flex items-center justify-between border-b border-[#CDD9D4] dark:border-[#1E3328] pb-3">
              <div className="flex items-center gap-2">
                <LogIn className="w-5 h-5 text-[#16B364]" />
                <div>
                  <h2 className="font-serif text-base font-bold">{t.demoLoginTitle}</h2>
                  <p className={`text-[11px] ${mutedText}`}>{t.demoLoginSub}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDemoLoginOpen(false)}
                className="p-1.5 rounded-full border border-[#CDD9D4] dark:border-[#1E3328]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-2.5 text-xs">
              <button
                type="button"
                onClick={() => triggerDemoRole('student')}
                className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-[#0A7E46] to-[#0E1913] hover:brightness-110 text-[#FFFFFF] shadow-sm font-bold flex items-center justify-between transition"
              >
                <span className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#16B364]" />
                  <span>{t.demoStudentBtn}</span>
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => triggerDemoRole('teacher')}
                className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-[#0A7E46] to-[#16B364] hover:brightness-110 text-[#FFFFFF] shadow-sm font-bold flex items-center justify-between transition"
              >
                <span className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-[#86EFAC]" />
                  <span>{t.demoTeacherBtn}</span>
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => triggerDemoRole('admin')}
                className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-[#0A7E46] to-[#0A7E46] hover:brightness-110 text-[#FFFFFF] shadow-sm font-bold flex items-center justify-between transition"
              >
                <span className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <span>{t.demoAdminBtn}</span>
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Linked Registration Form Modal */}
      <StudentRegistrationForm
        isOpen={registerOpen}
        onClose={() => setRegisterOpen(false)}
        preselectedExam={preselectedExam}
        darkMode={darkMode}
        onRegisterSuccess={(record) => {
          setRegisterOpen(false);
          onRegisterSuccess(record);
        }}
      />

      {/* Institutional Khadi Footer */}
      <footer className="bg-[#07120C] text-[#F7FAF9] border-t-4 border-[#16B364] mt-10">
        <div className="khadi-container py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="space-y-1 text-center md:text-left">
            <div className="font-serif font-bold text-sm text-[#FFFFFF] flex items-center justify-center md:justify-start gap-2">
              <BookOpen className="w-4 h-4 text-[#16B364]" />
              <span>{t.footerBrand}</span>
            </div>
            <p className="text-[#CDD9D4]">{t.footerTagline}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 font-semibold text-[#F7FAF9]">
            <button
              type="button"
              onClick={onNavigateNews}
              className="hover:text-[#16B364] transition"
            >
              {t.news}
            </button>
            <a href="#about" className="hover:text-[#16B364] transition">
              {t.about}
            </a>
            <a href="#courses" className="hover:text-[#16B364] transition">
              {t.courses}
            </a>
            <a href="#library" className="hover:text-[#16B364] transition">
              {t.library}
            </a>
            <a href="#test-series" className="hover:text-[#16B364] transition">
              {t.testSeries}
            </a>
          </div>

          <div className="text-[#CDD9D4]">{t.footerCopy}</div>
        </div>
      </footer>
    </div>
  );
}

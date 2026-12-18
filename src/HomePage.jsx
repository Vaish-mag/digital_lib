import React, { useState } from 'react';
import {
  BookOpen,
  Bell,
  Video,
  FileText,
  Clock,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  GraduationCap,
  Layers,
  Calendar,
  ExternalLink,
  CheckCircle2,
  Globe,
  Sun,
  Moon,
  ShieldCheck,
  Sparkles,
  BookMarked,
  Eye,
  EyeOff,
  X,
  Award,
  BookmarkCheck,
  ScrollText,
  Info,
  LogIn,
  UserCheck,
  Shield,
} from 'lucide-react';
import StudentRegistrationForm from './StudentRegistrationForm';

const UI_TEXT = {
  en: {
    home: 'Home',
    about: 'About',
    courses: 'Courses',
    library: 'Library',
    testSeries: 'Test Series',
    login: 'Login',
    register: 'Register',
    hideNav: 'Hide Nav',
    showNav: 'Show Nav',
    heroBadge: 'CENTRAL & MAHARASHTRA GOVT EXAM PORTAL',
    heroTitle: 'Digital Library & LMS for Central & Maharashtra Exams',
    heroSubtitle:
      'Structured preparation for UPSC, SSC, MPSC, Banking, Railways, Defence, and Teaching exams with NCERT & Balbharati archives, question banks, live notifications, and current affairs test series.',
    startFree: 'Start Learning Free',
    exploreExams: 'Explore Exams',
    interactiveHint: 'Move your cursor across the banner to interact with the light wave',
    aboutEyebrow: 'STUDY ECOSYSTEM',
    aboutTitle: 'Three Pillars of Exam Preparation',
    watchTitle: '90% Watch-Time Milestone',
    watchDesc:
      'Automated lecture tracking helps aspirants complete at least 90% of video modules for steady syllabus coverage and completion milestones.',
    lecturesTitle: 'Online Lectures',
    lecturesDesc:
      'Topic-wise video classes in English and Marathi tailored to Central and Maharashtra State exam patterns.',
    notesTitle: 'Notes & Question Banks (QB)',
    notesDesc:
      'Concise PDF notes, NCERT & Balbharati book mappings, and previous year question banks organized by stage.',
    coursesEyebrow: 'EXAMINATION CARDS',
    coursesTitle: 'Courses & Competitive Exams',
    coursesDesc:
      'Click Explore on any exam card (UPSC, SSC, MPSC, Banking, Railways, Defence, Teaching) to open its exam sidebar popup.',
    exploreBtn: 'Explore',
    prevSlide: 'Prev',
    nextSlide: 'Next',
    examsUnderLbl: 'Exams Under',
    aboutExamLbl: 'What This Exam Is About',
    eligibilityLbl: 'Eligibility',
    ageLbl: 'Age Group',
    stagesLbl: 'Selection Stages',
    syllabusLbl: 'Syllabus',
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
    liveBadge: 'LIVE',
    correctTitle: 'Correct Answer!',
    correctDesc:
      'Article 315 of the Constitution of India provides for Public Service Commissions for the Union and for each State.',
    practiceMore: 'Practice More',
    footerBrand: 'EduBharat Digital Library & LMS',
    footerTagline: 'Central & Maharashtra State Competitive Exam Portal • Study-Focused Repository',
    footerCopy: '© 2026 Digital Library Portal • English & मराठी',
    demoLoginTitle: 'Demo Login',
    demoLoginSub: 'Choose a demo role to continue (temporary for testing)',
    demoStudentBtn: 'Demo Student Login',
    demoTeacherBtn: 'Demo Teacher Login',
    demoAdminBtn: 'Demo Admin Login',
  },
  mr: {
    home: 'मुख्यपृष्ठ',
    about: 'माहिती',
    courses: 'अभ्यासक्रम व परीक्षा',
    library: 'ग्रंथालय',
    testSeries: 'चाचणी मालिका',
    login: 'लॉगिन',
    register: 'नोंदणी',
    hideNav: 'लपवा',
    showNav: 'नेव्हरबार दाखवा',
    heroBadge: 'केंद्रीय व महाराष्ट्र शासकीय परीक्षा पोर्टल',
    heroTitle: 'केंद्रीय व महाराष्ट्र परीक्षांसाठी डिजिटल ग्रंथालय आणि LMS',
    heroSubtitle:
      'UPSC, SSC, MPSC, बँकिंग, रेल्वे, संरक्षण आणि शिक्षक भरतीसाठी NCERT व बालभारती पुस्तके, प्रश्नसंच, थेट सूचना आणि चालू घडामोडी सराव चाचण्या.',
    startFree: 'मोफत शिकायला सुरुवात करा',
    exploreExams: 'परीक्षा पहा',
    interactiveHint: 'पार्श्वभूमीवरील प्रकाश तरंग अनुभवण्यासाठी कर्सर फिरवा',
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
    coursesEyebrow: 'परीक्षा कार्ड्स',
    coursesTitle: 'अभ्यासक्रम व स्पर्धा परीक्षा',
    coursesDesc:
      'UPSC, SSC, MPSC, बँकिंग, रेल्वे, संरक्षण किंवा शिक्षक कार्डवरील Explore वर क्लिक करून त्याखालील परीक्षा पहा.',
    exploreBtn: 'Explore',
    prevSlide: 'मागे',
    nextSlide: 'पुढे',
    examsUnderLbl: 'अंतर्गत परीक्षा',
    aboutExamLbl: 'ही परीक्षा कशासाठी आहे',
    eligibilityLbl: 'शैक्षणिक पात्रता',
    ageLbl: 'वयोमर्यादा',
    stagesLbl: 'निवड टप्पे',
    syllabusLbl: 'अभ्यासक्रम',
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
    liveBadge: 'थेट',
    correctTitle: 'बरोबर उत्तर!',
    correctDesc:
      'भारतीय संविधानाच्या कलम ३१५ नुसार केंद्रीय व राज्य लोकसेवा आयोगाची स्थापना केली जाते.',
    practiceMore: 'अधिक सराव करा',
    footerBrand: 'एज्युभारत डिजिटल ग्रंथालय व LMS',
    footerTagline: 'केंद्रीय व महाराष्ट्र राज्य स्पर्धा परीक्षा पोर्टल • अभ्यास केंद्रित व्यासपीठ',
    footerCopy: '© २०२६ डिजिटल ग्रंथालय पोर्टल • English व मराठी',
    demoLoginTitle: 'डेमो लॉगिन',
    demoLoginSub: 'तात्पुरत्या चाचणीसाठी डेमो भूमिका निवडा',
    demoStudentBtn: 'डेमो विद्यार्थी लॉगिन',
    demoTeacherBtn: 'डेमो शिक्षक लॉगिन',
    demoAdminBtn: 'डेमो प्रशासक लॉगिन',
  },
};

const EXAM_CARDS_DATA = [
  {
    id: 'upsc-card',
    badge: 'UPSC',
    badgeMr: 'UPSC',
    title: 'UPSC Examinations',
    titleMr: 'UPSC परीक्षा गट',
    summary:
      'Union Public Service Commission exams for IAS, IPS, IFS, Central Group A/B engineering services, and CAPF commandants.',
    summaryMr:
      'केंद्रीय लोकसेवा आयोगाच्या IAS, IPS, IFS, अभियांत्रिकी व CAPF अधिकारी पदांसाठी परीक्षा.',
    exams: [
      {
        id: 'upsc-cse',
        name: 'UPSC Civil Services (CSE)',
        nameMr: 'UPSC नागरी सेवा (CSE)',
        about:
          'National recruitment examination for IAS, IPS, IFS, and Group A/B central civil services.',
        aboutMr: 'IAS, IPS, IFS आणि केंद्रीय गट-अ/ब नागरी सेवांसाठी राष्ट्रीय स्पर्धा परीक्षा.',
        eligibility: "Bachelor's degree in any discipline",
        eligibilityMr: 'कोणत्याही शाखेतील पदवी',
        ageGroup: '21 – 32 Years (Relaxation as per rules)',
        ageGroupMr: '२१ – ३२ वर्षे (नियमांनुसार सवलत)',
        stages: '1. Prelims (400M) → 2. Mains (1750M) → 3. Interview (275M)',
        stagesMr: '१. पूर्व (४०० गुण) → २. मुख्य (१७५० गुण) → ३. मुलाखत (२७५ गुण)',
        syllabus:
          'Prelims: GS Paper-I (Polity, History, Geography, Economy, Environment, Science, Current Affairs) & CSAT (33% qualifying). Mains: Essay, GS I–IV & Optional.',
        syllabusMr:
          'पूर्व: सामान्य अध्ययन-I (राज्यघटना, इतिहास, भूगोल, अर्थव्यवस्था, पर्यावरण, विज्ञान, चालू घडामोडी) व CSAT. मुख्य: निबंध, GS I–IV व वैकल्पिक विषय.',
      },
      {
        id: 'upsc-ifos',
        name: 'UPSC Indian Forest Service (IFoS)',
        nameMr: 'UPSC भारतीय वन सेवा (IFoS)',
        about:
          'All-India service exam for forest conservation, wildlife management, and forestry administration.',
        aboutMr: 'वन संवर्धन, वन्यजीव व्यवस्थापन व वन प्रशासनासाठी अखिल भारतीय सेवा परीक्षा.',
        eligibility: "Bachelor's in Science, Forestry, Agriculture or Engg.",
        eligibilityMr: 'विज्ञान, वनीकरण, कृषी किंवा अभियांत्रिकी पदवी',
        ageGroup: '21 – 32 Years',
        ageGroupMr: '२१ – ३२ वर्षे',
        stages: '1. CSE Prelims → 2. IFoS Mains (1400M) → 3. Interview (300M)',
        stagesMr: '१. CSE पूर्व → २. IFoS मुख्य (१४०० गुण) → ३. मुलाखत (३०० गुण)',
        syllabus:
          'Joint Prelims with CSE + Mains Descriptive: English (300M), General Knowledge (300M), and two Optional papers from Science, Forestry, Agriculture, Maths, or Engineering.',
        syllabusMr:
          'CSE सह संयुक्त पूर्व + मुख्य: इंग्रजी (३००), सामान्य ज्ञान (३००) आणि विज्ञान, वनीकरण, कृषी, गणित किंवा अभियांत्रिकीचे दोन वैकल्पिक विषय.',
      },
      {
        id: 'upsc-ese',
        name: 'UPSC Engineering Services (ESE)',
        nameMr: 'UPSC अभियांत्रिकी सेवा (ESE)',
        about:
          'Recruitment for engineering officers in Railways, CPWD, Defence, and Central technical departments.',
        aboutMr: 'रेल्वे, CPWD, संरक्षण व केंद्रीय तांत्रिक विभागातील अभियंता पदांसाठी परीक्षा.',
        eligibility: 'B.E. / B.Tech (Civil, Mech, Elec, E&T)',
        eligibilityMr: 'B.E. / B.Tech (स्थापत्य, यांत्रिक, विद्युत, इलेक्ट्रॉनिक्स)',
        ageGroup: '21 – 30 Years',
        ageGroupMr: '२१ – ३० वर्षे',
        stages: '1. Prelims (500M) → 2. Mains (600M) → 3. Interview (200M)',
        stagesMr: '१. पूर्व (५०० गुण) → २. मुख्य (६०० गुण) → ३. मुलाखत (२०० गुण)',
        syllabus:
          'GS & Engineering Aptitude (Current Affairs, Ethics, Quality, ICT, Environment, Project Mgmt) + Core Branch Technical Papers.',
        syllabusMr:
          'सामान्य अध्ययन व अभियांत्रिकी अभियोग्यता + संबंधित अभियांत्रिकी शाखेचे तांत्रिक पेपर.',
      },
      {
        id: 'upsc-capf',
        name: 'UPSC CAPF (Assistant Commandant)',
        nameMr: 'UPSC CAPF (सहाय्यक कमांडंट)',
        about:
          'Officer entry exam for BSF, CRPF, CISF, ITBP, and SSB Central Armed Police Forces.',
        aboutMr: 'BSF, CRPF, CISF, ITBP आणि SSB केंद्रीय सशस्त्र पोलीस दलात अधिकारी पदासाठी परीक्षा.',
        eligibility: "Bachelor's degree in any discipline",
        eligibilityMr: 'कोणत्याही शाखेतील पदवी',
        ageGroup: '20 – 25 Years',
        ageGroupMr: '२० – २५ वर्षे',
        stages: '1. Written (450M) → 2. PET/PST & Medical → 3. Interview (150M)',
        stagesMr: '१. लेखी (४५० गुण) → २. शारीरिक व वैद्यकीय → ३. मुलाखत (१५० गुण)',
        syllabus:
          'Paper-I (Objective): General Ability & Intelligence. Paper-II (Descriptive): Essay, Precis Writing, Comprehension & Grammar.',
        syllabusMr:
          'पेपर-I (वस्तुनिष्ठ): सामान्य क्षमता व बुद्धिमत्ता. पेपर-II (वर्णनात्मक): निबंध, सारांश लेखन, आकलन व व्याकरण.',
      },
    ],
  },
  {
    id: 'ssc-card',
    badge: 'SSC',
    badgeMr: 'SSC',
    title: 'SSC Examinations',
    titleMr: 'SSC परीक्षा गट',
    summary:
      'Staff Selection Commission exams for central ministries, tax/audit departments, secretariat offices, and MTS roles.',
    summaryMr:
      'केंद्रीय मंत्रालये, कर/लेखापरीक्षा विभाग, सचिवालय व MTS पदांसाठी कर्मचारी निवड आयोगाच्या परीक्षा.',
    exams: [
      {
        id: 'ssc-cgl',
        name: 'SSC CGL (Graduate Level)',
        nameMr: 'SSC CGL (पदवी स्तर)',
        about: 'Graduate-level exam for ASO, Income Tax/GST Inspector, Auditor, and Accountant posts.',
        aboutMr: 'ASO, आयकर/GST निरीक्षक, लेखापरीक्षक आणि लेखापाल पदांसाठी पदवी स्तर परीक्षा.',
        eligibility: "Bachelor's degree in any discipline",
        eligibilityMr: 'कोणत्याही शाखेतील पदवी',
        ageGroup: '18 – 32 Years (Post-specific)',
        ageGroupMr: '१८ – ३२ वर्षे (पदानुसार)',
        stages: '1. Tier-I CBT (200M) → 2. Tier-II CBT (390M) + DEST Typing',
        stagesMr: '१. टप्पा-१ CBT (२०० गुण) → २. टप्पा-२ CBT (३९० गुण) व टायपिंग',
        syllabus:
          'General Intelligence & Reasoning, General Awareness, Quantitative Aptitude, English Comprehension & Computer Knowledge.',
        syllabusMr:
          'तर्क व बुद्धिमत्ता, सामान्य जागरूकता, संख्यात्मक अभियोग्यता, इंग्रजी आकलन व संगणक ज्ञान.',
      },
      {
        id: 'ssc-chsl',
        name: 'SSC CHSL (10+2 Level)',
        nameMr: 'SSC CHSL (१२वी स्तर)',
        about: '10+2 level exam for Lower Division Clerk (LDC), JSA, and Data Entry Operator (DEO).',
        aboutMr: 'LDC, JSA आणि डेटा एन्ट्री ऑपरेटर पदांसाठी १२वी स्तर परीक्षा.',
        eligibility: 'Class 12 (10+2) Pass',
        eligibilityMr: '१२वी (१०+२) उत्तीर्ण',
        ageGroup: '18 – 27 Years',
        ageGroupMr: '१८ – २७ वर्षे',
        stages: '1. Tier-I CBT (200M) → 2. Tier-II CBT (360M) + Skill/Typing',
        stagesMr: '१. टप्पा-१ CBT (२०० गुण) → २. टप्पा-२ CBT (३६० गुण) व कौशल्य चाचणी',
        syllabus:
          'English Language, General Intelligence, Quantitative Aptitude, General Awareness & Typing/Data Entry Skill Test.',
        syllabusMr:
          'इंग्रजी भाषा, सामान्य बुद्धिमत्ता, संख्यात्मक अभियोग्यता, सामान्य जागरूकता व टायपिंग चाचणी.',
      },
      {
        id: 'ssc-mts',
        name: 'SSC MTS & Havaldar',
        nameMr: 'SSC MTS व हवालदार',
        about: 'Matriculation-level recruitment for Multi-Tasking Staff and CBIC/CBN Havaldar.',
        aboutMr: 'मल्टी-टास्किंग स्टाफ व हवालदार पदांसाठी १०वी स्तर भरती परीक्षा.',
        eligibility: 'Class 10 (Matriculation) Pass',
        eligibilityMr: '१०वी उत्तीर्ण',
        ageGroup: '18 – 25 / 27 Years',
        ageGroupMr: '१८ – २५ / २७ वर्षे',
        stages: '1. CBT Session I & II (270M) → 2. PET/PST (Havaldar)',
        stagesMr: '१. CBT सत्र १ व २ (२७० गुण) → २. शारीरिक चाचणी (हवालदार)',
        syllabus:
          'Session-I: Numerical Ability & Reasoning (Qualifying). Session-II: General Awareness & English Language (Merit).',
        syllabusMr:
          'सत्र-१: संख्यात्मक क्षमता व तर्क (पात्रता). सत्र-२: सामान्य जागरूकता व इंग्रजी भाषा (गुणवत्ता).',
      },
    ],
  },
  {
    id: 'mpsc-card',
    badge: 'MPSC & MH',
    badgeMr: 'MPSC व महाराष्ट्र',
    title: 'MPSC & Maharashtra Exams',
    titleMr: 'MPSC व महाराष्ट्र परीक्षा',
    summary:
      'Maharashtra state civil services, Group B/C combined exams, Talathi revenue recruitment, and Police Bharti.',
    summaryMr:
      'महाराष्ट्र राज्यसेवा, गट-ब/क संयुक्त परीक्षा, तलाठी भरती आणि पोलीस शिपाई भरती परीक्षा.',
    exams: [
      {
        id: 'mpsc-rajyaseva',
        name: 'MPSC Rajyaseva (Group A & B)',
        nameMr: 'MPSC राज्यसेवा (गट-अ व गट-ब)',
        about: 'State administrative service exam for Deputy Collector, DySP, Tehsildar, and BDO.',
        aboutMr: 'उपजिल्हाधिकारी, उपअधीक्षक पोलीस, तहसीलदार व BDO पदांसाठी राज्यसेवा परीक्षा.',
        eligibility: "Bachelor's degree + Marathi proficiency",
        eligibilityMr: 'पदवी + मराठी भाषेचे ज्ञान',
        ageGroup: '19 – 38 Years (Open) | Up to 43 Yrs (Reserved)',
        ageGroupMr: '१९ – ३८ वर्षे (खुला) | ४३ वर्षांपर्यंत (राखीव)',
        stages: '1. Prelims (400M) → 2. Mains (1750M) → 3. Interview (275M)',
        stagesMr: '१. पूर्व (४०० गुण) → २. मुख्य (१७५० गुण) → ३. मुलाखत (२७५ गुण)',
        syllabus:
          'Prelims: GS (Current Events, History of India & Maharashtra, Geography, Polity, Economy, Environment, Science) & CSAT. Mains: Marathi & English, Essay, GS I–IV & Optional.',
        syllabusMr:
          'पूर्व: चालू घडामोडी, भारत व महाराष्ट्राचा इतिहास, भूगोल, राज्यघटना, अर्थव्यवस्था, पर्यावरण, विज्ञान व CSAT. मुख्य: मराठी-इंग्रजी, निबंध, GS I–IV व वैकल्पिक विषय.',
      },
      {
        id: 'mpsc-group-b',
        name: 'MPSC Group B Combined',
        nameMr: 'MPSC गट-ब संयुक्त परीक्षा',
        about: 'Combined exam for Mantralaya ASO, State Tax Inspector (STI), and Police Sub-Inspector (PSI).',
        aboutMr: 'मंत्रालय ASO, राज्यकर निरीक्षक (STI) आणि पोलीस उपनिरीक्षक (PSI) संयुक्त परीक्षा.',
        eligibility: "Bachelor's degree + Marathi proficiency",
        eligibilityMr: 'पदवी + मराठी भाषेचे ज्ञान',
        ageGroup: '18/19 – 38 Years (PSI: 19–31 Yrs)',
        ageGroupMr: '१८/१९ – ३८ वर्षे (PSI: १९–३१ वर्षे)',
        stages: '1. Prelims (100M) → 2. Mains (400M) → 3. Physical/Interview (PSI)',
        stagesMr: '१. पूर्व (१०० गुण) → २. मुख्य (४०० गुण) → ३. मैदानी/मुलाखत (PSI)',
        syllabus:
          'Current Affairs, Citizen Rights, History & Geography of Maharashtra, Economy, General Science & Mental Ability.',
        syllabusMr:
          'चालू घडामोडी, नागरी हक्क, महाराष्ट्राचा इतिहास व भूगोल, अर्थव्यवस्था, सामान्य विज्ञान व बुद्धिमत्ता चाचणी.',
      },
      {
        id: 'maha-talathi',
        name: 'Maharashtra Talathi Bharti',
        nameMr: 'महाराष्ट्र तलाठी भरती',
        about: 'Revenue administration recruitment for village-level land records and revenue duties.',
        aboutMr: 'महसूल व जमीन अभिलेख कामकाजासाठी तलाठी भरती परीक्षा.',
        eligibility: "Bachelor's degree + MS-CIT + Marathi + MH Domicile",
        eligibilityMr: 'पदवी + MS-CIT + मराठी ज्ञान + महाराष्ट्र अधिवास',
        ageGroup: '18 – 38 Years (Open) | Up to 43 Yrs (Reserved)',
        ageGroupMr: '१८ – ३८ वर्षे (खुला) | ४३ वर्षांपर्यंत (राखीव)',
        stages: '1. Single-Stage Online CBT (200M) → 2. Document Verification',
        stagesMr: '१. ऑनलाईन परीक्षा (२०० गुण) → २. कागदपत्र पडताळणी',
        syllabus:
          'Marathi (50M), English (50M), General Knowledge (50M), Intellectual Test & Basic Maths (50M).',
        syllabusMr:
          'मराठी (५०), इंग्रजी (५०), सामान्य ज्ञान (५०), बौद्धिक चाचणी व अंकगणित (५०).',
      },
      {
        id: 'maha-police',
        name: 'Maharashtra Police Constable Bharti',
        nameMr: 'महाराष्ट्र पोलीस शिपाई भरती',
        about: 'State police force recruitment for Police Constable, SRPF, Driver, and Jail Constable.',
        aboutMr: 'पोलीस शिपाई, SRPF, चालक आणि कारागृह शिपाई पदांसाठी भरती.',
        eligibility: 'Class 12 (10+2) Pass + Marathi proficiency',
        eligibilityMr: '१२वी उत्तीर्ण + मराठी भाषेचे ज्ञान',
        ageGroup: '18 – 28 Years (Open) | Up to 33 Yrs (Reserved)',
        ageGroupMr: '१८ – २८ वर्षे (खुला) | ३३ वर्षांपर्यंत (राखीव)',
        stages: '1. Physical Test (50M) → 2. Written Exam (100M)',
        stagesMr: '१. शारीरिक चाचणी (५० गुण) → २. लेखी परीक्षा (१०० गुण)',
        syllabus:
          'Marathi (25M), General Knowledge (25M), Maths (25M), Intelligence Test (25M) + Physical Run & Shot Put.',
        syllabusMr:
          'मराठी (२५), सामान्य ज्ञान (२५), गणित (२५), बुद्धिमत्ता चाचणी (२५) व मैदानी चाचणी.',
      },
    ],
  },
  {
    id: 'banking-card',
    badge: 'BANKING',
    badgeMr: 'बँकिंग',
    title: 'Banking & RBI Exams',
    titleMr: 'बँकिंग व RBI परीक्षा',
    summary:
      'Public sector bank PO/Clerk exams, State Bank of India officers/associates, and Reserve Bank of India posts.',
    summaryMr:
      'सार्वजनिक बँका, SBI अधिकारी/असोसिएट आणि रिझर्व्ह बँक ऑफ इंडिया (RBI) परीक्षा.',
    exams: [
      {
        id: 'ibps-po',
        name: 'IBPS PO & Specialist Officer',
        nameMr: 'IBPS PO व विशेष अधिकारी',
        about: 'Officer recruitment across participating public sector banks in India.',
        aboutMr: 'सहभागी सार्वजनिक बँकांमध्ये प्रोबेशनरी ऑफिसर व विशेष अधिकारी भरती.',
        eligibility: "Bachelor's degree (Stream degree for SO)",
        eligibilityMr: 'पदवी (SO साठी संबंधित शाखेची पदवी)',
        ageGroup: '20 – 30 Years',
        ageGroupMr: '२० – ३० वर्षे',
        stages: '1. Prelims (100M) → 2. Mains (225M) → 3. Interview (100M)',
        stagesMr: '१. पूर्व (१०० गुण) → २. मुख्य (२२५ गुण) → ३. मुलाखत (१०० गुण)',
        syllabus:
          'English Language, Quantitative Aptitude & DI, Reasoning & Computer Aptitude, Banking & Economy Awareness.',
        syllabusMr:
          'इंग्रजी भाषा, संख्यात्मक अभियोग्यता व DI, तर्क व संगणक ज्ञान, बँकिंग व अर्थव्यवस्था जागरूकता.',
      },
      {
        id: 'sbi-po-clerk',
        name: 'SBI PO & Junior Associate',
        nameMr: 'SBI PO व ज्युनियर असोसिएट',
        about: 'State Bank of India officer and customer support associate examinations.',
        aboutMr: 'स्टेट बँक ऑफ इंडिया (SBI) अधिकारी व ज्युनियर असोसिएट परीक्षा.',
        eligibility: "Bachelor's degree (+ Marathi LPT for MH Clerk)",
        eligibilityMr: 'पदवी (महाराष्ट्रासाठी मराठी भाषा चाचणी)',
        ageGroup: '21 – 30 Years (PO) | 20 – 28 Years (Clerk)',
        ageGroupMr: '२१ – ३० वर्षे (PO) | २० – २८ वर्षे (क्लार्क)',
        stages: '1. Prelims (100M) → 2. Mains (200/250M) → 3. Interview / LPT',
        stagesMr: '१. पूर्व (१०० गुण) → २. मुख्य (२००/२५० गुण) → ३. मुलाखत / LPT',
        syllabus:
          'Reading Comprehension, Data Interpretation, Seating & Puzzles, Financial & Banking Awareness.',
        syllabusMr:
          'उतारा आकलन, डेटा इंटरप्रिटेशन, बैठक व्यवस्था व कोडी, आर्थिक व बँकिंग जागरूकता.',
      },
      {
        id: 'rbi-grade-b',
        name: 'RBI Grade B & RBI Assistant',
        nameMr: 'RBI ग्रेड-ब व असिस्टंट',
        about: 'Central banking policy, supervision, and operations roles at the Reserve Bank of India.',
        aboutMr: 'रिझर्व्ह बँक ऑफ इंडिया मधील अधिकारी ग्रेड-ब व असिस्टंट पदांसाठी परीक्षा.',
        eligibility: "Bachelor's (60% for Grade B; 50% for Assistant)",
        eligibilityMr: 'पदवी (ग्रेड-ब ६०%; असिस्टंट ५०%)',
        ageGroup: '21 – 30 Years (Grade B) | 20 – 28 Years (Assistant)',
        ageGroupMr: '२१ – ३० वर्षे (ग्रेड-ब) | २० – २८ वर्षे (असिस्टंट)',
        stages: '1. Phase-I CBT → 2. Phase-II CBT + Descriptive → 3. Interview',
        stagesMr: '१. टप्पा-१ CBT → २. टप्पा-२ CBT व वर्णनात्मक → ३. मुलाखत',
        syllabus:
          'Economic & Social Issues (ESI), Finance & Management, English Writing, Quant, Reasoning & GA.',
        syllabusMr:
          'आर्थिक व सामाजिक प्रश्न (ESI), वित्त व व्यवस्थापन, इंग्रजी लेखन, गणित, तर्क व सामान्य ज्ञान.',
      },
    ],
  },
  {
    id: 'rrb-card',
    badge: 'RAILWAYS',
    badgeMr: 'रेल्वे (RRB)',
    title: 'Railway Recruitment (RRB)',
    titleMr: 'रेल्वे भरती मंडळ (RRB)',
    summary:
      'Indian Railways recruitment for NTPC traffic/clerical posts, Loco Pilot & Technicians, and Junior Engineers.',
    summaryMr:
      'भारतीय रेल्वेतील NTPC, सहाय्यक लोको पायलट (ALP), तंत्रज्ञ आणि कनिष्ठ अभियंता (JE) परीक्षा.',
    exams: [
      {
        id: 'rrb-ntpc',
        name: 'RRB NTPC (Graduate & 10+2)',
        nameMr: 'RRB NTPC (पदवी व १२वी)',
        about: 'Non-Technical Popular Categories for Station Master, Goods Train Manager, and Clerks.',
        aboutMr: 'स्टेशन मास्टर, गुड्स ट्रेन मॅनेजर आणि क्लार्क पदांसाठी RRB NTPC परीक्षा.',
        eligibility: "Bachelor's degree or Class 12 Pass",
        eligibilityMr: 'पदवी किंवा १२वी उत्तीर्ण',
        ageGroup: '18 – 33/36 Years',
        ageGroupMr: '१८ – ३३/३६ वर्षे',
        stages: '1. CBT-1 (100M) → 2. CBT-2 (120M) → 3. CBAT / Typing',
        stagesMr: '१. CBT-१ (१०० गुण) → २. CBT-२ (१२० गुण) → ३. CBAT / टायपिंग',
        syllabus: 'General Awareness, Mathematics, General Intelligence & Reasoning.',
        syllabusMr: 'सामान्य जागरूकता, गणित, सामान्य बुद्धिमत्ता व तर्क.',
      },
      {
        id: 'rrb-alp-tech',
        name: 'RRB ALP & Technician',
        nameMr: 'RRB ALP व तंत्रज्ञ (Technician)',
        about: 'Technical running and maintenance roles for Assistant Loco Pilots and Technicians.',
        aboutMr: 'सहाय्यक लोको पायलट व तंत्रज्ञ पदांसाठी रेल्वे तांत्रिक भरती.',
        eligibility: 'Class 10 + ITI / Diploma / B.E. / B.Sc.',
        eligibilityMr: '१०वी + ITI / डिप्लोमा / B.E. / B.Sc.',
        ageGroup: '18 – 30/33 Years',
        ageGroupMr: '१८ – ३०/३३ वर्षे',
        stages: '1. CBT-1 (75M) → 2. CBT-2 (175M) → 3. CBAT & DV',
        stagesMr: '१. CBT-१ (७५ गुण) → २. CBT-२ (१७५ गुण) → ३. CBAT व पडताळणी',
        syllabus: 'Maths, Reasoning, General Science, General Awareness & Relevant Trade Test.',
        syllabusMr: 'गणित, तर्क, सामान्य विज्ञान, सामान्य जागरूकता व संबंधित ट्रेड चाचणी.',
      },
      {
        id: 'rrb-je',
        name: 'RRB Junior Engineer (JE)',
        nameMr: 'RRB कनिष्ठ अभियंता (JE)',
        about: 'Engineering diploma and degree entry for Civil, Mechanical, Electrical, and IT JE posts.',
        aboutMr: 'स्थापत्य, यांत्रिक, विद्युत व IT कनिष्ठ अभियंता पदांसाठी परीक्षा.',
        eligibility: '3-Yr Engineering Diploma or B.E./B.Tech',
        eligibilityMr: '३ वर्षे अभियांत्रिकी डिप्लोमा किंवा B.E./B.Tech',
        ageGroup: '18 – 33/36 Years',
        ageGroupMr: '१८ – ३३/३६ वर्षे',
        stages: '1. CBT-1 (100M) → 2. CBT-2 Technical (150M) → 3. DV & Medical',
        stagesMr: '१. CBT-१ (१०० गुण) → २. CBT-२ तांत्रिक (१५० गुण) → ३. पडताळणी',
        syllabus:
          'Maths, Reasoning, General Awareness, Physics/Chemistry, Computers, Environment & Core Engineering.',
        syllabusMr:
          'गणित, तर्क, सामान्य जागरूकता, भौतिकशास्त्र/रसायनशास्त्र, संगणक, पर्यावरण व तांत्रिक विषय.',
      },
    ],
  },
  {
    id: 'defence-card',
    badge: 'DEFENCE',
    badgeMr: 'संरक्षण',
    title: 'Defence & Armed Forces',
    titleMr: 'संरक्षण व सशस्त्र सेना',
    summary:
      'Officer and defence entry pathways through UPSC NDA, UPSC CDS, AFCAT, and armed forces schemes.',
    summaryMr:
      'UPSC NDA, UPSC CDS, AFCAT आणि सशस्त्र दलातील अधिकारी प्रवेश परीक्षा.',
    exams: [
      {
        id: 'upsc-nda',
        name: 'UPSC NDA & Naval Academy',
        nameMr: 'UPSC NDA व नौदल अकादमी',
        about: '10+2 officer cadet entry into National Defence Academy (Army, Navy, Air Force) and NA.',
        aboutMr: 'राष्ट्रीय संरक्षण प्रबोधिनी (भूदल, नौदल, वायुदल) व नौदल अकादमीत अधिकारी प्रवेश.',
        eligibility: 'Class 12 Pass (PCM for Air Force & Navy)',
        eligibilityMr: '१२वी उत्तीर्ण (वायुदल व नौदलासाठी PCM)',
        ageGroup: '16.5 – 19.5 Years',
        ageGroupMr: '१६.५ – १९.५ वर्षे',
        stages: '1. Written Exam (900M) → 2. 5-Day SSB Interview (900M)',
        stagesMr: '१. लेखी परीक्षा (९०० गुण) → २. ५ दिवसीय SSB मुलाखत (९०० गुण)',
        syllabus:
          'Mathematics (Algebra, Trigonometry, Calculus, Vectors, Statistics) & General Ability Test (English, Science, History, Geography, Current Events).',
        syllabusMr:
          'गणित (बीजगणित, त्रिकोणमिती, कलन, सदिश, सांख्यिकी) व सामान्य क्षमता चाचणी.',
      },
      {
        id: 'upsc-cds',
        name: 'UPSC CDS',
        nameMr: 'UPSC CDS (संयुक्त संरक्षण सेवा)',
        about: 'Graduate officer entry into IMA, Indian Naval Academy, Air Force Academy, and OTA.',
        aboutMr: 'IMA, नौदल अकादमी, वायुदल अकादमी व OTA मध्ये पदवीधर अधिकारी प्रवेश.',
        eligibility: "Bachelor's degree (PCM for INA/AFA)",
        eligibilityMr: 'पदवी (INA/AFA साठी १२वीत भौतिकशास्त्र व गणित)',
        ageGroup: '19 – 24/25 Years',
        ageGroupMr: '१९ – २४/२५ वर्षे',
        stages: '1. Written Exam (300M/200M) → 2. 5-Day SSB Interview',
        stagesMr: '१. लेखी परीक्षा (३००/२०० गुण) → २. ५ दिवसीय SSB मुलाखत',
        syllabus: 'English, General Knowledge & Elementary Mathematics.',
        syllabusMr: 'इंग्रजी, सामान्य ज्ञान व मूलभूत गणित.',
      },
      {
        id: 'afcat',
        name: 'AFCAT & Agnipath Scheme',
        nameMr: 'AFCAT व अग्निपथ योजना',
        about: 'Indian Air Force flying/technical/ground duty officers and armed forces Agniveer entry.',
        aboutMr: 'भारतीय वायुदल अधिकारी व सैन्यदलातील अग्निवीर भरती प्रक्रिया.',
        eligibility: '10+2 / Graduation / B.E. (Scheme-specific)',
        eligibilityMr: '१२वी / पदवी / अभियांत्रिकी (योजनेनुसार)',
        ageGroup: '17.5 – 26 Years (Entry-specific)',
        ageGroupMr: '१७.५ – २६ वर्षे (प्रवेशानुसार)',
        stages: '1. Online CBT → 2. AFSB / Physical Fitness & Medical',
        stagesMr: '१. ऑनलाईन परीक्षा → २. AFSB / शारीरिक चाचणी व वैद्यकीय',
        syllabus:
          'General Awareness, Verbal Ability in English, Numerical Ability, Reasoning & Military Aptitude.',
        syllabusMr:
          'सामान्य जागरूकता, इंग्रजी क्षमता, संख्यात्मक क्षमता, तर्क व लष्करी अभियोग्यता.',
      },
    ],
  },
  {
    id: 'teaching-card',
    badge: 'TEACHING & GATE',
    badgeMr: 'शिक्षक व GATE',
    title: 'Teaching, SET/NET & GATE',
    titleMr: 'शिक्षक पात्रता, SET/NET व GATE',
    summary:
      'MAHA-TET & TAIT teacher eligibility/recruitment, UGC NET & MH-SET lectureship, and GATE/PSU exams.',
    summaryMr:
      'MAHA-TET व TAIT शिक्षक परीक्षा, UGC NET व MH-SET प्राध्यापक पात्रता आणि GATE/PSU परीक्षा.',
    exams: [
      {
        id: 'maha-tet-tait',
        name: 'MAHA-TET & MAHA TAIT',
        nameMr: 'MAHA-TET व MAHA TAIT',
        about: 'Teacher Eligibility Test (TET) and Aptitude & Intelligence Test (TAIT) for Maharashtra schools.',
        aboutMr: 'महाराष्ट्रातील शाळांसाठी शिक्षक पात्रता (TET) आणि अभियोग्यता व बुद्धिमत्ता चाचणी (TAIT).',
        eligibility: '10+2 / Graduation + D.El.Ed / B.Ed',
        eligibilityMr: '१२वी / पदवी + D.El.Ed / B.Ed',
        ageGroup: '18 – 38 Years (Open) | Up to 43 Yrs (Reserved)',
        ageGroupMr: '१८ – ३८ वर्षे (खुला) | ४३ वर्षांपर्यंत (राखीव)',
        stages: '1. MAHA-TET Qualifying (150M) → 2. MAHA TAIT Merit CBT (200M)',
        stagesMr: '१. MAHA-TET पात्रता (१५० गुण) → २. MAHA TAIT गुणवत्ता परीक्षा (२०० गुण)',
        syllabus:
          'Child Development & Pedagogy, Marathi & English, Maths/EVS or Science/Social Studies & Teaching Aptitude.',
        syllabusMr:
          'बालमानसशास्त्र व अध्यापनशास्त्र, मराठी व इंग्रजी, गणित/परिसर किंवा विज्ञान/सामाजिक शास्त्र व अभियोग्यता.',
      },
      {
        id: 'ugc-mh-set',
        name: 'UGC NET & MH-SET',
        nameMr: 'UGC NET व MH-SET',
        about: 'Eligibility test for Assistant Professor and Junior Research Fellowship (JRF) in universities/colleges.',
        aboutMr: 'विद्यापीठ व महाविद्यालयात सहाय्यक प्राध्यापक व JRF पात्रतेसाठी परीक्षा.',
        eligibility: "Master's degree with 55% (50% Reserved)",
        eligibilityMr: 'पदव्युत्तर पदवी ५५% गुणांसह (राखीव ५०%)',
        ageGroup: 'No Upper Age for Asst. Prof. (JRF: 30 Yrs)',
        ageGroupMr: 'सहाय्यक प्राध्यापकासाठी कमाल वयोमर्यादा नाही (JRF: ३० वर्षे)',
        stages: '1. Two-Paper Exam (300M, No Negative Marking)',
        stagesMr: '१. दोन पेपर परीक्षा (३०० गुण, निगेटिव्ह गुण नाहीत)',
        syllabus:
          'Paper-I: Teaching & Research Aptitude, Reasoning, ICT, Environment. Paper-II: Subject-Specific.',
        syllabusMr:
          'पेपर-१: अध्यापन व संशोधन अभियोग्यता, तर्क, ICT, पर्यावरण. पेपर-२: संबंधित विषय.',
      },
      {
        id: 'gate-psu',
        name: 'GATE & PSU / Scientist Recruitment',
        nameMr: 'GATE व PSU / शास्त्रज्ञ भरती',
        about: 'Graduate Aptitude Test in Engineering for M.Tech/research and PSU executive/scientist recruitment.',
        aboutMr: 'पदव्युत्तर अभियांत्रिकी प्रवेश व PSU अधिकारी / शास्त्रज्ञ भरतीसाठी GATE परीक्षा.',
        eligibility: 'B.E. / B.Tech / M.Sc. (3rd/Final Yr eligible)',
        eligibilityMr: 'B.E. / B.Tech / M.Sc. (तिसरे/अंतिम वर्ष पात्र)',
        ageGroup: 'Up to 26 – 30 Years (PSU-specific)',
        ageGroupMr: '२६ – ३० वर्षांपर्यंत (संस्थेनुसार)',
        stages: '1. GATE CBT (100M) → 2. PSU GD / Interview',
        stagesMr: '१. GATE परीक्षा (१०० गुण) → २. PSU गटचर्चा / मुलाखत',
        syllabus:
          'General Aptitude, Engineering Mathematics & Core Engineering / Science Discipline.',
        syllabusMr:
          'सामान्य अभियोग्यता, अभियांत्रिकी गणित व मुख्य तांत्रिक विषय.',
      },
    ],
  },
];

const DIGITAL_BOOKS = [
  {
    id: 'bk-polity',
    title: 'Indian Polity & NCERT Civics',
    titleMr: 'भारतीय राज्यघटना व NCERT नागरिकशास्त्र',
    edition: 'NCERT Std 6–12 + Reference',
    editionMr: 'NCERT इ. ६ ते १२ + संदर्भ',
    spineColor: 'from-blue-900 to-indigo-950',
    accent: 'text-amber-300',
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
    spineColor: 'from-amber-800 to-stone-900',
    accent: 'text-amber-200',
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
    spineColor: 'from-emerald-900 to-teal-950',
    accent: 'text-emerald-300',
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
    spineColor: 'from-purple-900 to-slate-950',
    accent: 'text-purple-200',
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
}) {
  const t = UI_TEXT[lang] || UI_TEXT.en;

  const [navVisible, setNavVisible] = useState(true);
  const [heroGlow, setHeroGlow] = useState({ x: 50, y: 45 });

  const [demoLoginOpen, setDemoLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [preselectedExam, setPreselectedExam] = useState('');

  const [cardStartIdx, setCardStartIdx] = useState(0);
  const [exploreGroup, setExploreGroup] = useState(null);
  const [selectedExamId, setSelectedExamId] = useState(null);

  const [activeBookQb, setActiveBookQb] = useState(null);
  const [qbTab, setQbTab] = useState('yearly');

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

  const visibleExamCards = Array.from({ length: Math.min(3, EXAM_CARDS_DATA.length) }, (_, i) => {
    return EXAM_CARDS_DATA[(cardStartIdx + i) % EXAM_CARDS_DATA.length];
  });

  const handleOpenExplorePopup = (group) => {
    setExploreGroup(group);
    setSelectedExamId(group.exams[0]?.id || null);
  };

  const activeExamInSidebar =
    exploreGroup?.exams?.find((ex) => ex.id === selectedExamId) || exploreGroup?.exams?.[0] || null;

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

  const outerStyle = darkMode
    ? { backgroundColor: '#020617', color: '#f8fafc' }
    : { backgroundColor: '#f1f5f9', color: '#0f172a' };

  const cardStyle = darkMode
    ? { backgroundColor: '#0f172a', color: '#f8fafc', borderColor: '#334155' }
    : { backgroundColor: '#ffffff', color: '#0f172a', borderColor: '#cbd5e1' };

  const subBoxStyle = darkMode
    ? { backgroundColor: '#1e293b', color: '#f1f5f9', borderColor: '#475569' }
    : { backgroundColor: '#f8fafc', color: '#0f172a', borderColor: '#cbd5e1' };

  const dividerColor = darkMode ? '#334155' : '#cbd5e1';
  const subTextColor = darkMode ? '#cbd5e1' : '#334155';
  const headingAccent = darkMode ? '#fbbf24' : '#1e3a8a';

  return (
    <div style={outerStyle} className="min-h-screen transition-colors duration-300">
      <style>{`
        @keyframes softFloat {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-12px) scale(1.03); }
        }
        .animate-soft-float {
          animation: softFloat 7s ease-in-out infinite;
        }
      `}</style>

      {/* Show Navbar Button when Hidden */}
      {!navVisible && (
        <button
          type="button"
          onClick={() => setNavVisible(true)}
          className="fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-blue-900 hover:bg-blue-800 text-amber-300 text-xs font-bold shadow-xl border border-amber-400/50 backdrop-blur-md transition"
        >
          <Eye className="w-4 h-4" />
          <span>{t.showNav}</span>
        </button>
      )}

      {/* 1) Curved Translucent Navbar */}
      {navVisible && (
        <header className="sticky top-3 z-40 mx-auto max-w-7xl px-3 sm:px-5">
          <div
            style={
              darkMode
                ? { backgroundColor: 'rgba(15, 23, 42, 0.95)', color: '#f8fafc', borderColor: '#334155' }
                : { backgroundColor: 'rgba(255, 255, 255, 0.97)', color: '#0f172a', borderColor: '#cbd5e1' }
            }
            className="rounded-full border-2 px-4 sm:px-6 h-16 flex items-center justify-between gap-2 backdrop-blur-md shadow-md"
          >
            <a href="#home" className="flex items-center gap-2 shrink-0">
              <div className="w-9 h-9 rounded-full bg-blue-900 text-amber-400 flex items-center justify-center border border-amber-400/70">
                <BookOpen className="w-4 h-4" />
              </div>
              <span style={{ color: headingAccent }} className="hidden md:inline font-extrabold text-sm">
                {t.footerBrand}
              </span>
            </a>

            <nav className="hidden lg:flex items-center gap-4 text-xs font-bold">
              <a href="#home" className="px-2.5 py-1 rounded-full hover:bg-blue-900/10">
                {t.home}
              </a>
              <a href="#about" className="px-2.5 py-1 rounded-full hover:bg-blue-900/10">
                {t.about}
              </a>
              <a href="#courses" className="px-2.5 py-1 rounded-full hover:bg-blue-900/10">
                {t.courses}
              </a>
              <a href="#library" className="px-2.5 py-1 rounded-full hover:bg-blue-900/10">
                {t.library}
              </a>
              <a href="#apply-test" className="px-2.5 py-1 rounded-full hover:bg-blue-900/10">
                {t.testSeries}
              </a>
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setLang(lang === 'en' ? 'mr' : 'en')}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-extrabold bg-amber-500 hover:bg-amber-400 text-slate-950 transition"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'मराठी' : 'ENG'}</span>
              </button>

              <a
                href="#notifications"
                aria-label={t.notifTitle}
                style={{ borderColor: dividerColor }}
                className="relative p-2 rounded-full border hover:bg-blue-900/10"
              >
                <Bell style={{ color: headingAccent }} className="w-3.5 h-3.5" />
                <span className="w-2 h-2 rounded-full bg-rose-600 absolute top-1 right-1" />
              </a>

              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Toggle Theme"
                style={{ borderColor: dividerColor }}
                className="p-2 rounded-full border hover:bg-blue-900/10"
              >
                {darkMode ? (
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                ) : (
                  <Moon className="w-3.5 h-3.5 text-slate-800" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setDemoLoginOpen(true)}
                style={{ color: headingAccent, borderColor: headingAccent }}
                className="hidden sm:inline-flex px-3 py-1 rounded-full text-xs font-extrabold border-2 hover:bg-blue-900/10"
              >
                {t.login}
              </button>

              <button
                type="button"
                onClick={() => openRegistration('')}
                className="px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-blue-900 text-white hover:bg-blue-800"
              >
                {t.register}
              </button>

              <button
                type="button"
                onClick={() => setNavVisible(false)}
                style={{ borderColor: dividerColor }}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border hover:bg-rose-500/15 hover:text-rose-700 transition"
                title={t.hideNav}
              >
                <EyeOff className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{t.hideNav}</span>
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Demo Login Modal */}
      {demoLoginOpen && (
        <div
          onClick={() => setDemoLoginOpen(false)}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={cardStyle}
            className="w-full max-w-sm rounded-3xl border-2 p-6 space-y-4 shadow-2xl"
          >
            <div
              style={{ borderColor: dividerColor }}
              className="flex items-center justify-between border-b pb-3"
            >
              <div className="flex items-center gap-2">
                <LogIn style={{ color: headingAccent }} className="w-5 h-5" />
                <div>
                  <h2 className="text-base font-extrabold">{t.demoLoginTitle}</h2>
                  <p style={{ color: subTextColor }} className="text-[11px]">
                    {t.demoLoginSub}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDemoLoginOpen(false)}
                style={{ borderColor: dividerColor }}
                className="p-1.5 rounded-full border"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-2.5 text-xs">
              <button
                type="button"
                onClick={() => triggerDemoRole('student')}
                className="w-full py-2.5 px-4 rounded-2xl bg-blue-900 hover:bg-blue-800 text-white font-bold flex items-center justify-between transition"
              >
                <span className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-amber-300" />
                  <span>{t.demoStudentBtn}</span>
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => triggerDemoRole('teacher')}
                className="w-full py-2.5 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold flex items-center justify-between transition"
              >
                <span className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-200" />
                  <span>{t.demoTeacherBtn}</span>
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => triggerDemoRole('admin')}
                className="w-full py-2.5 px-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold flex items-center justify-between transition"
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

      {/* 1st Section: Clean Interactive Animated Hero */}
      <section
        id="home"
        onMouseMove={handleHeroMouseMove}
        className="relative -mt-16 pt-28 pb-16 px-4 text-white border-b-4 border-amber-500 overflow-hidden"
        style={{
          backgroundColor: '#0f172a',
          backgroundImage: `radial-gradient(circle at ${heroGlow.x}% ${heroGlow.y}%, rgba(251, 191, 36, 0.24), transparent 44%), linear-gradient(135deg, #172554 0%, #1e3a8a 55%, #1e1b4b 100%)`,
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/4 w-72 h-72 rounded-full bg-amber-400/15 blur-3xl animate-soft-float"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/4 w-80 h-80 rounded-full bg-sky-400/15 blur-3xl animate-soft-float"
        />

        <div className="relative z-10 max-w-5xl mx-auto text-left space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.heroBadge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight max-w-4xl text-white">
            {t.heroTitle}
          </h1>

          <p className="text-sm sm:text-base text-blue-100 max-w-3xl leading-relaxed">
            {t.heroSubtitle}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openRegistration('')}
              className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-500/25 flex items-center gap-2 transition transform hover:-translate-y-0.5"
            >
              <span>{t.startFree}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href="#courses"
              className="px-5 py-3 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/35 text-white font-semibold text-sm transition"
            >
              {t.exploreExams}
            </a>
          </div>

          <p className="text-[11px] text-amber-200 pt-1 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>{t.interactiveHint}</span>
          </p>
        </div>
      </section>

      {/* 2) About Section — 3 Rounded Cards */}
      <section id="about" className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-7">
          <span style={{ color: headingAccent }} className="text-xs font-extrabold uppercase tracking-wider">
            {t.aboutEyebrow}
          </span>
          <h2 className="text-2xl font-extrabold mt-1">{t.aboutTitle}</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div style={cardStyle} className="rounded-3xl border-2 overflow-hidden flex flex-col shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="h-36 bg-gradient-to-r from-emerald-900 via-teal-800 to-emerald-950 flex items-center justify-center">
              <svg viewBox="0 0 220 100" className="w-48 h-24" aria-hidden="true">
                <circle cx="110" cy="50" r="34" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="7" />
                <circle
                  cx="110"
                  cy="50"
                  r="34"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="7"
                  strokeDasharray="192 220"
                  strokeLinecap="round"
                  transform="rotate(-90 110 50)"
                />
                <text x="110" y="56" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">
                  90%
                </text>
              </svg>
            </div>
            <div className="p-6 space-y-2 flex-1">
              <h3 className="text-base font-extrabold flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-700" />
                <span>{t.watchTitle}</span>
              </h3>
              <p style={{ color: subTextColor }} className="text-xs leading-relaxed font-medium">
                {t.watchDesc}
              </p>
            </div>
          </div>

          <div style={cardStyle} className="rounded-3xl border-2 overflow-hidden flex flex-col shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="h-36 bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-900 flex items-center justify-center">
              <svg viewBox="0 0 220 100" className="w-48 h-24" aria-hidden="true">
                <rect
                  x="45"
                  y="18"
                  width="130"
                  height="64"
                  rx="12"
                  fill="rgba(255,255,255,0.12)"
                  stroke="#fbbf24"
                  strokeWidth="2"
                />
                <polygon points="100,36 100,64 128,50" fill="#fbbf24" />
              </svg>
            </div>
            <div className="p-6 space-y-2 flex-1">
              <h3 className="text-base font-extrabold flex items-center gap-2">
                <Video style={{ color: headingAccent }} className="w-4 h-4" />
                <span>{t.lecturesTitle}</span>
              </h3>
              <p style={{ color: subTextColor }} className="text-xs leading-relaxed font-medium">
                {t.lecturesDesc}
              </p>
            </div>
          </div>

          <div style={cardStyle} className="rounded-3xl border-2 overflow-hidden flex flex-col shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="h-36 bg-gradient-to-r from-amber-900 via-orange-900 to-amber-950 flex items-center justify-center">
              <svg viewBox="0 0 220 100" className="w-48 h-24" aria-hidden="true">
                <rect x="52" y="20" width="50" height="60" rx="8" fill="#fef3c7" />
                <rect x="118" y="20" width="50" height="60" rx="8" fill="#fde68a" />
                <line x1="62" y1="36" x2="92" y2="36" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
                <line x1="128" y1="36" x2="158" y2="36" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
            <div className="p-6 space-y-2 flex-1">
              <h3 className="text-base font-extrabold flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-700" />
                <span>{t.notesTitle}</span>
              </h3>
              <p style={{ color: subTextColor }} className="text-xs leading-relaxed font-medium">
                {t.notesDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3) Single Courses & Exams Section */}
      <section id="courses" className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span style={{ color: headingAccent }} className="text-xs font-extrabold uppercase tracking-wider">
              {t.coursesEyebrow}
            </span>
            <h2 className="text-2xl font-extrabold mt-1">{t.coursesTitle}</h2>
            <p style={{ color: subTextColor }} className="text-sm font-medium">
              {t.coursesDesc}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setCardStartIdx((prev) => (prev - 1 + EXAM_CARDS_DATA.length) % EXAM_CARDS_DATA.length)
              }
              className="px-3.5 py-2 rounded-2xl text-xs font-bold flex items-center gap-1 bg-blue-900 hover:bg-blue-800 text-white transition"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{t.prevSlide}</span>
            </button>
            <button
              type="button"
              onClick={() => setCardStartIdx((prev) => (prev + 1) % EXAM_CARDS_DATA.length)}
              className="px-3.5 py-2 rounded-2xl text-xs font-bold flex items-center gap-1 bg-blue-900 hover:bg-blue-800 text-white transition"
            >
              <span>{t.nextSlide}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleExamCards.map((grp) => (
            <div
              key={grp.id}
              style={cardStyle}
              className="rounded-3xl border-2 p-6 flex flex-col justify-between space-y-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-amber-100 text-amber-950 border border-amber-300">
                    {lang === 'en' ? grp.badge : grp.badgeMr}
                  </span>
                  <span style={{ color: subTextColor }} className="text-[11px] font-bold">
                    {grp.exams.length} {t.examsUnderLbl}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold leading-snug">
                  {lang === 'en' ? grp.title : grp.titleMr}
                </h3>

                <p style={{ color: subTextColor }} className="text-xs leading-relaxed font-medium">
                  {lang === 'en' ? grp.summary : grp.summaryMr}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {grp.exams.map((ex) => (
                    <span
                      key={ex.id}
                      style={
                        darkMode
                          ? { backgroundColor: '#1e293b', color: '#e2e8f0', border: '1px solid #475569' }
                          : { backgroundColor: '#eff6ff', color: '#1e3a8a', border: '1px solid #bfdbfe' }
                      }
                      className="text-[11px] font-bold px-2.5 py-1 rounded-xl"
                    >
                      {lang === 'en' ? ex.name : ex.nameMr}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleOpenExplorePopup(grp)}
                className="w-full py-2.5 rounded-2xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition"
              >
                <span>{t.exploreBtn}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {EXAM_CARDS_DATA.map((grp, idx) => (
            <button
              key={grp.id}
              type="button"
              onClick={() => handleOpenExplorePopup(grp)}
              style={idx === cardStartIdx ? undefined : cardStyle}
              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border-2 transition ${
                idx === cardStartIdx
                  ? 'bg-amber-500 text-slate-950 border-amber-500'
                  : 'hover:border-blue-800'
              }`}
            >
              {lang === 'en' ? grp.badge : grp.badgeMr}
            </button>
          ))}
        </div>
      </section>

      {/* Popup Modal with Sidebar + Small Exam Content Box */}
      {exploreGroup && activeExamInSidebar && (
        <div
          onClick={() => setExploreGroup(null)}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={cardStyle}
            className="max-w-3xl w-full rounded-3xl border-2 border-amber-500 overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-4 bg-blue-950 text-white flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                  {lang === 'en' ? exploreGroup.title : exploreGroup.titleMr}
                </span>
                <h3 className="text-lg font-extrabold text-white">
                  {lang === 'en' ? activeExamInSidebar.name : activeExamInSidebar.nameMr}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setExploreGroup(null)}
                className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-12">
              <aside
                style={{
                  backgroundColor: darkMode ? '#0f172a' : '#f1f5f9',
                  borderColor: dividerColor,
                }}
                className="md:col-span-4 border-b md:border-b-0 md:border-r p-4 space-y-2"
              >
                <div style={{ color: headingAccent }} className="text-[11px] font-extrabold uppercase tracking-wider px-2">
                  {t.examsUnderLbl}
                </div>
                {exploreGroup.exams.map((ex) => {
                  const active = ex.id === activeExamInSidebar.id;
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => setSelectedExamId(ex.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-2xl text-xs font-bold transition ${
                        active ? 'bg-blue-900 text-white shadow-xs' : 'hover:bg-blue-900/10'
                      }`}
                    >
                      {lang === 'en' ? ex.name : ex.nameMr}
                    </button>
                  );
                })}
              </aside>

              <div className="md:col-span-8 p-5 space-y-3 text-xs">
                <div style={subBoxStyle} className="p-3.5 rounded-2xl border">
                  <div style={{ color: headingAccent }} className="font-extrabold flex items-center gap-1.5 mb-1">
                    <Info className="w-4 h-4" /> {t.aboutExamLbl}
                  </div>
                  <p className="leading-relaxed font-medium">
                    {lang === 'en' ? activeExamInSidebar.about : activeExamInSidebar.aboutMr}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div style={subBoxStyle} className="p-3.5 rounded-2xl border">
                    <div style={{ color: headingAccent }} className="font-extrabold flex items-center gap-1.5 mb-1">
                      <GraduationCap className="w-4 h-4" /> {t.eligibilityLbl}
                    </div>
                    <p className="leading-relaxed font-medium">
                      {lang === 'en' ? activeExamInSidebar.eligibility : activeExamInSidebar.eligibilityMr}
                    </p>
                  </div>

                  <div style={subBoxStyle} className="p-3.5 rounded-2xl border">
                    <div
                      style={{ color: darkMode ? '#fbbf24' : '#b45309' }}
                      className="font-extrabold flex items-center gap-1.5 mb-1"
                    >
                      <Calendar className="w-4 h-4" /> {t.ageLbl}
                    </div>
                    <p className="leading-relaxed font-medium">
                      {lang === 'en' ? activeExamInSidebar.ageGroup : activeExamInSidebar.ageGroupMr}
                    </p>
                  </div>
                </div>

                <div style={subBoxStyle} className="p-3.5 rounded-2xl border">
                  <div
                    style={{ color: darkMode ? '#34d399' : '#047857' }}
                    className="font-extrabold flex items-center gap-1.5 mb-1"
                  >
                    <Layers className="w-4 h-4" /> {t.stagesLbl}
                  </div>
                  <p className="leading-relaxed font-medium">
                    {lang === 'en' ? activeExamInSidebar.stages : activeExamInSidebar.stagesMr}
                  </p>
                </div>

                <div style={subBoxStyle} className="p-3.5 rounded-2xl border">
                  <div style={{ color: headingAccent }} className="font-extrabold flex items-center gap-1.5 mb-1">
                    <BookMarked className="w-4 h-4" /> {t.syllabusLbl}
                  </div>
                  <p className="leading-relaxed font-medium">
                    {lang === 'en' ? activeExamInSidebar.syllabus : activeExamInSidebar.syllabusMr}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setExploreGroup(null)}
                    style={{ borderColor: dividerColor }}
                    className="px-4 py-2 rounded-2xl border-2 text-xs font-bold"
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
                    className="px-4 py-2 rounded-2xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1"
                  >
                    <span>{t.registerForExam}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4) Digital Books & Question Banks */}
      <section id="library" className="max-w-7xl mx-auto px-4 py-10">
        <div className="mb-7">
          <span style={{ color: headingAccent }} className="text-xs font-extrabold uppercase tracking-wider">
            {t.libraryEyebrow}
          </span>
          <h2 className="text-2xl font-extrabold mt-1">{t.libraryTitle}</h2>
          <p style={{ color: subTextColor }} className="text-sm font-medium">
            {t.libraryDesc}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DIGITAL_BOOKS.map((book) => (
            <div
              key={book.id}
              style={cardStyle}
              className="rounded-3xl border-l-8 border-l-amber-500 border-2 overflow-hidden flex flex-col justify-between shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className={`bg-gradient-to-br ${book.spineColor} text-white p-6 space-y-2`}>
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                  <span className={book.accent}>
                    {lang === 'en' ? book.edition : book.editionMr}
                  </span>
                  <BookOpen className="w-4 h-4 text-white/90" />
                </div>
                <h3 className="text-base font-extrabold text-white leading-snug">
                  {lang === 'en' ? book.title : book.titleMr}
                </h3>
              </div>

              <div
                style={{ borderColor: dividerColor }}
                className="p-4 flex items-center justify-between gap-2 border-t"
              >
                <span style={{ color: subTextColor }} className="text-[11px] font-bold">
                  {lang === 'en' ? 'E-Book + QB' : 'ई-बुक व प्रश्नसंच'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setActiveBookQb(book);
                    setQbTab('yearly');
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1 transition"
                >
                  <ScrollText className="w-3.5 h-3.5" />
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
            style={cardStyle}
            className="max-w-lg w-full rounded-3xl border-2 p-6 space-y-4 shadow-2xl"
          >
            <div
              style={{ borderColor: dividerColor }}
              className="flex items-start justify-between gap-3 border-b pb-3"
            >
              <div>
                <h3 className="text-lg font-extrabold">
                  {lang === 'en' ? activeBookQb.title : activeBookQb.titleMr}
                </h3>
                <p style={{ color: subTextColor }} className="text-xs font-medium">
                  {lang === 'en' ? activeBookQb.edition : activeBookQb.editionMr}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveBookQb(null)}
                style={{ borderColor: dividerColor }}
                className="p-2 rounded-full border"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setQbTab('yearly')}
                style={{ borderColor: qbTab === 'yearly' ? '#1e3a8a' : dividerColor }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border-2 ${
                  qbTab === 'yearly' ? 'bg-blue-900 text-white' : ''
                }`}
              >
                {t.yearlyPapers}
              </button>
              <button
                type="button"
                onClick={() => setQbTab('pyqs')}
                style={{ borderColor: qbTab === 'pyqs' ? '#1e3a8a' : dividerColor }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border-2 ${
                  qbTab === 'pyqs' ? 'bg-blue-900 text-white' : ''
                }`}
              >
                {t.allPyqs}
              </button>
              <button
                type="button"
                onClick={() => setQbTab('ebooks')}
                style={{ borderColor: qbTab === 'ebooks' ? '#1e3a8a' : dividerColor }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border-2 ${
                  qbTab === 'ebooks' ? 'bg-blue-900 text-white' : ''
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
                  style={subBoxStyle}
                  className="p-3.5 rounded-2xl border flex items-center justify-between gap-2 font-bold"
                >
                  <span className="flex items-center gap-2">
                    <BookmarkCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                    {entry}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const bookName = activeBookQb.title;
                      setActiveBookQb(null);
                      openRegistration(bookName);
                    }}
                    style={{ color: headingAccent }}
                    className="font-extrabold hover:underline shrink-0"
                  >
                    {t.register} →
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* 5) Quick Exam Apply & Test Series Side-by-Side + Bordered Notification Centre */}
      <section id="apply-test" className="max-w-7xl mx-auto px-4 py-10 space-y-6">
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          <div
            style={cardStyle}
            className="h-full rounded-3xl border-2 p-6 flex flex-col justify-between space-y-4 shadow-sm"
          >
            <div className="space-y-3">
              <h3
                style={{ color: headingAccent, borderColor: dividerColor }}
                className="text-lg font-extrabold flex items-center gap-2 border-b pb-3"
              >
                <ExternalLink className="w-5 h-5" />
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
                    style={subBoxStyle}
                    className="flex items-center justify-between p-3.5 rounded-2xl border hover:border-blue-700 transition"
                  >
                    <div>
                      <div className="text-xs font-extrabold">{lang === 'en' ? link.name : link.nameMr}</div>
                      <div style={{ color: subTextColor }} className="text-[11px] font-medium">
                        {link.sub}
                      </div>
                    </div>
                    <ExternalLink style={{ color: headingAccent }} className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div
            id="test-series"
            style={cardStyle}
            className="h-full rounded-3xl border-2 p-6 flex flex-col justify-between space-y-4 shadow-sm"
          >
            <div className="space-y-3">
              <h3
                style={{ color: darkMode ? '#34d399' : '#047857', borderColor: dividerColor }}
                className="text-lg font-extrabold flex items-center gap-2 border-b pb-3"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>{t.testSeriesTitle}</span>
              </h3>

              <p className="text-xs font-extrabold leading-relaxed">{t.quizQuestion}</p>

              <div className="flex flex-col space-y-2">
                {[
                  lang === 'en' ? 'Article 312' : 'कलम ३१२',
                  lang === 'en' ? 'Article 315' : 'कलम ३१५',
                  lang === 'en' ? 'Article 320' : 'कलम ३२०',
                  lang === 'en' ? 'Article 324' : 'कलम ३२४',
                ].map((opt, idx) => {
                  const isCorrect = idx === 1;
                  const isPicked = quizAnswer === idx;
                  let customStyle = subBoxStyle;
                  let btnClass = 'hover:border-emerald-600';
                  if (quizAnswer !== null) {
                    if (isCorrect) {
                      customStyle = undefined;
                      btnClass = 'bg-emerald-600 text-white border-emerald-600';
                    } else if (isPicked) {
                      customStyle = undefined;
                      btnClass = 'bg-rose-600 text-white border-rose-600';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelectQuizOption(idx)}
                      style={customStyle}
                      className={`w-full text-left px-3.5 py-2.5 rounded-2xl border-2 text-xs font-extrabold transition ${btnClass}`}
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
              className="w-full py-2.5 rounded-2xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-extrabold transition"
            >
              {t.startMockBtn}
            </button>
          </div>
        </div>

        {/* Bordered Notification Centre Card */}
        <div
          id="notifications"
          style={cardStyle}
          className="rounded-3xl border-2 p-6 space-y-4 shadow-sm"
        >
          <div
            style={{ borderColor: dividerColor }}
            className="flex items-center justify-between border-b pb-3"
          >
            <h3 style={{ color: headingAccent }} className="text-lg font-extrabold flex items-center gap-2">
              <Bell className="w-5 h-5 text-amber-600" />
              <span>{t.notifTitle}</span>
            </h3>
            <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950">
              {t.liveBadge}
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                tag: 'MPSC',
                date: '11 Dec 2026',
                text: 'MPSC Rajyaseva & Group B/C Combined Schedule & Syllabus Circular',
                textMr: 'MPSC राज्यसेवा व गट-ब/क संयुक्त वेळापत्रक व अभ्यासक्रम सूचना',
              },
              {
                tag: 'UPSC',
                date: '09 Dec 2026',
                text: 'UPSC CSE / IFoS Examination & DAF Guidelines Update',
                textMr: 'UPSC नागरी सेवा / वन सेवा परीक्षा व अर्ज मार्गदर्शक सूचना',
              },
              {
                tag: 'MAHA',
                date: '07 Dec 2026',
                text: 'Maharashtra Police Bharti & Talathi District Recruitment Notices',
                textMr: 'महाराष्ट्र पोलीस शिपाई भरती व तलाठी जिल्हा निहाय प्रसिद्धीपत्रके',
              },
            ].map((item) => (
              <div
                key={item.tag}
                style={{
                  backgroundColor: darkMode ? '#1e293b' : '#fef3c7',
                  borderColor: darkMode ? '#475569' : '#f59e0b',
                }}
                className="p-4 rounded-2xl border space-y-2"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-extrabold px-2.5 py-0.5 rounded-full bg-blue-900 text-amber-300">
                    {item.tag}
                  </span>
                  <span style={{ color: subTextColor }} className="font-bold">
                    {item.date}
                  </span>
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
            style={cardStyle}
            className="max-w-sm w-full rounded-3xl border-2 border-emerald-600 p-6 text-center space-y-4 shadow-2xl"
          >
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center">
              <Award className="w-7 h-7" />
            </div>
            <h4
              style={{ color: darkMode ? '#34d399' : '#047857' }}
              className="text-lg font-extrabold"
            >
              {t.correctTitle}
            </h4>
            <p style={{ color: subTextColor }} className="text-xs leading-relaxed font-medium">
              {t.correctDesc}
            </p>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAnswerPopup(false)}
                style={{ borderColor: dividerColor }}
                className="flex-1 py-2 rounded-2xl border-2 text-xs font-bold"
              >
                {t.closePopup}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAnswerPopup(false);
                  openRegistration('Current Affairs Test Series');
                }}
                className="flex-1 py-2 rounded-2xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold"
              >
                {t.practiceMore}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Clean Study-Oriented Footer */}
      <footer className="bg-slate-950 text-slate-200 border-t-4 border-amber-500 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="space-y-1 text-center md:text-left">
            <div className="font-extrabold text-sm text-white flex items-center justify-center md:justify-start gap-2">
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span>{t.footerBrand}</span>
            </div>
            <p className="text-slate-300">{t.footerTagline}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 font-semibold text-slate-200">
            <a href="#about" className="hover:text-amber-400">
              {t.about}
            </a>
            <a href="#courses" className="hover:text-amber-400">
              {t.courses}
            </a>
            <a href="#library" className="hover:text-amber-400">
              {t.library}
            </a>
            <a href="#test-series" className="hover:text-amber-400">
              {t.testSeries}
            </a>
          </div>

          <div className="text-slate-300">{t.footerCopy}</div>
        </div>
      </footer>
    </div>
  );
}
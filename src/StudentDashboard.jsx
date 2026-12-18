import React, { useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Newspaper,
  BookMarked,
  Library,
  FileQuestion,
  CalendarCheck,
  Award,
  Sun,
  Moon,
  Globe,
  LogOut,
  FileText,
  PlayCircle,
  X,
  ExternalLink,
} from 'lucide-react';

const LABELS = {
  en: {
    portalTag: 'Student Portal',
    welcome: 'Welcome',
    studentIdPrefix: 'Student ID',
    logout: 'Logout',
    subtitle: 'Central & Maharashtra Exam Preparation • Synchronized Library & LMS',
    certificatesBtn: 'Certificates',
    navDashboard: 'My One Dashboard',
    navCourses: 'My Courses',
    navCurrentAffairs: 'Current Affairs',
    navEbooks: 'E-Books',
    navLibrary: 'Digital Library',
    navQuestionBanks: 'Question Banks',
    navAttendance: 'Attendance',
    statEbooks: 'E-Books Available',
    statQbs: 'Question Banks',
    statVideos: 'Video & YT Lessons',
    statCerts: 'Certificates Earned',
    recentEbooksTitle: 'Recent E-Books & Multi-File Sets',
    filesAttached: 'files attached',
    openBtn: 'Open',
    caCertTitle: 'Current Affairs & Certificates',
    viewCertsInCa: 'View Certificates in Current Affairs',
    lecturesTitle: 'Uploaded Lectures & YouTube Links',
    watchBtn: 'Watch',
    caTabAffairs: 'Current Affairs Updates',
    caTabCerts: 'Certificates',
    myCertsHeading: 'My Certificates (Current Affairs Section)',
    noCertsMsg: 'No certificates generated yet.',
    certIdPrefix: 'ID',
    issuedTo: 'Issued to',
    viewCertBtn: 'View Certificate',
    attachedFiles: 'Attached Files',
    viewFileBtn: 'Read',
    qbHeading: 'Question Banks',
    filesCount: 'files',
    attendanceHeading: 'Attendance Record',
    presentWord: 'Present',
    absentWord: 'Absent',
    noLiveFileMsg:
      'Sample starter item without a live browser file. Upload a PDF from the Admin dashboard to read it here.',
    closeBtn: 'Close',
    certOfCompletion: 'Certificate of Completion',
    awardedToPrefix: 'Awarded to',
    onDateWord: 'on',
    certIdFull: 'Certificate ID',
    caItems: [
      {
        id: 'ca-1',
        date: '11 Dec 2026',
        tag: 'National & Polity',
        title: 'Union & State Commission Annual Governance & Digital Reforms Briefing',
        summary: 'Key constitutional & administrative updates relevant for UPSC CSE and MPSC Rajyaseva.',
      },
      {
        id: 'ca-2',
        date: '09 Dec 2026',
        tag: 'Maharashtra',
        title: 'Maharashtra Infrastructure, Water Conservation & District Policy Digest',
        summary: 'Important state-specific schemes, budget highlights, and regional developments.',
      },
      {
        id: 'ca-3',
        date: '07 Dec 2026',
        tag: 'Economy & Science',
        title: 'RBI Monetary Policy, Green Energy & Space Mission Monthly Roundup',
        summary: 'Concise factual notes for Prelims MCQs and Mains answer enrichment.',
      },
    ],
    freeResourcesHeading: 'Free Official Resources',
    freeResourcesSub: 'Items marked "PDF" open the document directly; others go to the official portal (opens in a new tab)',
    resourceGroups: [
      {
        category: 'NCERT & Core Study Material',
        links: [
          {
            name: 'NCERT Class 10 Polity — Ch.1 Power-Sharing',
            previewUrl: 'https://ncert.nic.in/textbook/pdf/jess401.pdf',
          },
          {
            name: 'NCERT Class 10 Economics — Ch.1 Development',
            previewUrl: 'https://ncert.nic.in/textbook/pdf/jess201.pdf',
          },
          {
            name: 'NCERT Class 10 History — Ch.1 Nationalism in Europe',
            previewUrl: 'https://ncert.nic.in/textbook/pdf/jess301.pdf',
          },
          { name: 'NCERT Textbooks (All Classes & Subjects)', url: 'https://ncert.nic.in/textbook.php' },
          { name: 'National Digital Library of India', url: 'https://ndl.iitkgp.ac.in/' },
        ],
      },
      {
        category: 'Current Affairs & Govt. Publications',
        links: [
          {
            name: 'Economic Survey — Full Report',
            previewUrl: 'https://www.indiabudget.gov.in/economicsurvey/doc/echapter.pdf',
          },
          { name: 'PIB — Press Information Bureau', url: 'https://pib.gov.in/' },
          { name: 'Yojana Magazine', url: 'https://yojana.gov.in/' },
          { name: 'Kurukshetra Magazine', url: 'https://kurukshetra.gov.in/' },
        ],
      },
      {
        category: 'UPSC / Civil Services',
        links: [
          {
            name: 'UPSC CSE Prelims 2025 — GS Paper I (PYQ)',
            previewUrl:
              'https://www.upsc.gov.in/uploads/2026/07/QP-CSP-25-GENERAL-STUDIES-PAPER-I-26052025.pdf',
          },
          { name: 'UPSC Official (Syllabus & All Papers)', url: 'https://upsc.gov.in/' },
          { name: 'India Code (Constitution & Laws)', url: 'https://www.indiacode.nic.in/' },
          { name: 'PRS Legislative Research', url: 'https://prsindia.org/' },
        ],
      },
      {
        category: 'MPSC / Maharashtra State Services',
        links: [{ name: 'MPSC Official Site', url: 'https://mpsc.gov.in/' }],
      },
      {
        category: 'SSC, Banking & Railways',
        links: [
          { name: 'SSC Official (Previous Papers)', url: 'https://ssc.nic.in/' },
          { name: 'IBPS (Banking)', url: 'https://www.ibps.in/' },
          { name: 'RBI Recruitment', url: 'https://opportunities.rbi.org.in/' },
          { name: 'RRB (Railways)', url: 'https://www.rrbapply.gov.in/' },
        ],
      },
    ],
  },
  mr: {
    portalTag: 'विद्यार्थी पोर्टल',
    welcome: 'स्वागत आहे',
    studentIdPrefix: 'विद्यार्थी आयडी',
    logout: 'लॉगआउट',
    subtitle: 'केंद्रीय व महाराष्ट्र परीक्षा तयारी • डिजिटल ग्रंथालय व LMS',
    certificatesBtn: 'प्रमाणपत्रे',
    navDashboard: 'माझा डॅशबोर्ड',
    navCourses: 'माझे अभ्यासक्रम',
    navCurrentAffairs: 'चालू घडामोडी',
    navEbooks: 'ई-पुस्तके',
    navLibrary: 'डिजिटल ग्रंथालय',
    navQuestionBanks: 'प्रश्नसंच',
    navAttendance: 'उपस्थिती नोंद',
    statEbooks: 'उपलब्ध ई-पुस्तके',
    statQbs: 'प्रश्नसंच',
    statVideos: 'व्हिडिओ व YT वर्ग',
    statCerts: 'मिळालेली प्रमाणपत्रे',
    recentEbooksTitle: 'अलीकडील ई-पुस्तके व संच',
    filesAttached: 'फाईल जोडल्या',
    openBtn: 'उघडा',
    caCertTitle: 'चालू घडामोडी व प्रमाणपत्रे',
    viewCertsInCa: 'चालू घडामोडी विभागातील प्रमाणपत्रे पहा',
    lecturesTitle: 'अपलोड केलेली व्याख्याने व YouTube लिंक',
    watchBtn: 'पहा',
    caTabAffairs: 'चालू घडामोडी अपडेट्स',
    caTabCerts: 'प्रमाणपत्रे',
    myCertsHeading: 'माझी प्रमाणपत्रे (चालू घडामोडी विभाग)',
    noCertsMsg: 'अजून कोणतेही प्रमाणपत्र तयार केलेले नाही.',
    certIdPrefix: 'क्रमांक',
    issuedTo: 'नाव',
    viewCertBtn: 'प्रमाणपत्र पहा',
    attachedFiles: 'जोडलेल्या फाईल्स',
    viewFileBtn: 'वाचा',
    qbHeading: 'प्रश्नसंच (Question Banks)',
    filesCount: 'फाईल',
    attendanceHeading: 'उपस्थिती अहवाल',
    presentWord: 'हजर',
    absentWord: 'गैरहजर',
    noLiveFileMsg:
      'ही नमुना फाईल आहे. येथे वाचण्यासाठी प्रशासक (Admin) डॅशबोर्डवरून PDF अपलोड करा.',
    closeBtn: 'बंद करा',
    certOfCompletion: 'पूर्णता प्रमाणपत्र',
    awardedToPrefix: 'प्रदान केलेले',
    onDateWord: 'दिनांक',
    certIdFull: 'प्रमाणपत्र क्रमांक',
    caItems: [
      {
        id: 'ca-1',
        date: '११ डिसेंबर २०२६',
        tag: 'राष्ट्रीय व राज्यघटना',
        title: 'केंद्रीय व राज्य आयोग प्रशासन व डिजिटल सुधारणा आढावा',
        summary: 'UPSC CSE आणि MPSC राज्यसेवा परीक्षेसाठी महत्त्वाच्या घटनात्मक व प्रशासकीय घडामोडी.',
      },
      {
        id: 'ca-2',
        date: '०९ डिसेंबर २०२६',
        tag: 'महाराष्ट्र',
        title: 'महाराष्ट्र पायाभूत सुविधा, जलसंधारण व जिल्हा धोरण संक्षेप',
        summary: 'राज्यातील महत्त्वाच्या योजना, अर्थसंकल्पीय मुद्दे आणि प्रादेशिक घडामोडी.',
      },
      {
        id: 'ca-3',
        date: '०७ डिसेंबर २०२६',
        tag: 'अर्थव्यवस्था व विज्ञान',
        title: 'RBI पतधोरण, हरित ऊर्जा व अवकाश मोहीम मासिक आढावा',
        summary: 'पूर्व व मुख्य परीक्षेसाठी उपयुक्त संक्षिप्त तथ्यात्मक नोट्स.',
      },
    ],
    freeResourcesHeading: 'मोफत अधिकृत संसाधने',
    freeResourcesSub: '"PDF" असलेल्या वस्तू थेट उघडतात; इतर अधिकृत संकेतस्थळावर जातात (नवीन टॅबमध्ये)',
    resourceGroups: [
      {
        category: 'NCERT व मुख्य अभ्यास साहित्य',
        links: [
          {
            name: 'NCERT इयत्ता १० राज्यशास्त्र — प्रकरण १ सत्तेची वाटणी',
            previewUrl: 'https://ncert.nic.in/textbook/pdf/jess401.pdf',
          },
          {
            name: 'NCERT इयत्ता १० अर्थशास्त्र — प्रकरण १ विकास',
            previewUrl: 'https://ncert.nic.in/textbook/pdf/jess201.pdf',
          },
          {
            name: 'NCERT इयत्ता १० इतिहास — प्रकरण १ राष्ट्रवाद',
            previewUrl: 'https://ncert.nic.in/textbook/pdf/jess301.pdf',
          },
          { name: 'NCERT पाठ्यपुस्तके (सर्व इयत्ता व विषय)', url: 'https://ncert.nic.in/textbook.php' },
          { name: 'राष्ट्रीय डिजिटल ग्रंथालय (NDLI)', url: 'https://ndl.iitkgp.ac.in/' },
        ],
      },
      {
        category: 'चालू घडामोडी व सरकारी प्रकाशने',
        links: [
          {
            name: 'आर्थिक पाहणी अहवाल — संपूर्ण अहवाल',
            previewUrl: 'https://www.indiabudget.gov.in/economicsurvey/doc/echapter.pdf',
          },
          { name: 'PIB — प्रेस माहिती ब्यूरो', url: 'https://pib.gov.in/' },
          { name: 'योजना मासिक', url: 'https://yojana.gov.in/' },
          { name: 'कुरुक्षेत्र मासिक', url: 'https://kurukshetra.gov.in/' },
        ],
      },
      {
        category: 'UPSC / नागरी सेवा',
        links: [
          {
            name: 'UPSC CSE पूर्व २०२५ — GS पेपर १ (मागील प्रश्नपत्रिका)',
            previewUrl:
              'https://www.upsc.gov.in/uploads/2026/07/QP-CSP-25-GENERAL-STUDIES-PAPER-I-26052025.pdf',
          },
          { name: 'UPSC अधिकृत संकेतस्थळ (अभ्यासक्रम व सर्व पेपर)', url: 'https://upsc.gov.in/' },
          { name: 'India Code (राज्यघटना व कायदे)', url: 'https://www.indiacode.nic.in/' },
          { name: 'PRS Legislative Research', url: 'https://prsindia.org/' },
        ],
      },
      {
        category: 'MPSC / महाराष्ट्र राज्यसेवा',
        links: [{ name: 'MPSC अधिकृत संकेतस्थळ', url: 'https://mpsc.gov.in/' }],
      },
      {
        category: 'SSC, बँकिंग व रेल्वे',
        links: [
          { name: 'SSC अधिकृत संकेतस्थळ (मागील प्रश्नपत्रिका)', url: 'https://ssc.nic.in/' },
          { name: 'IBPS (बँकिंग)', url: 'https://www.ibps.in/' },
          { name: 'RBI भरती', url: 'https://opportunities.rbi.org.in/' },
          { name: 'RRB (रेल्वे)', url: 'https://www.rrbapply.gov.in/' },
        ],
      },
    ],
  },
};

export default function StudentDashboard({
  user = { name: 'Aarav Kulkarni', id: 'STU101' },
  lang = 'en',
  setLang = () => {},
  darkMode = false,
  setDarkMode = () => {},
  ebooks = [],
  questionBanks = [],
  videos = [],
  attendanceRecords = [],
  certificates = [],
  onLogout = () => {},
}) {
  const t = LABELS[lang] || LABELS.en;

  const [activeNav, setActiveNav] = useState('dashboard');
  const [caSubTab, setCaSubTab] = useState('affairs');
  const [selectedBook, setSelectedBook] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);

  const navItems = [
    { id: 'dashboard', label: t.navDashboard, icon: LayoutDashboard },
    { id: 'courses', label: t.navCourses, icon: BookOpen },
    { id: 'current-affairs', label: t.navCurrentAffairs, icon: Newspaper },
    { id: 'ebooks', label: t.navEbooks, icon: BookMarked },
    { id: 'library', label: t.navLibrary, icon: Library },
    { id: 'question-banks', label: t.navQuestionBanks, icon: FileQuestion },
    { id: 'attendance', label: t.navAttendance, icon: CalendarCheck },
  ];

  const presentCount = attendanceRecords.filter((r) => r.status === 'Present').length;
  const attendancePct =
    attendanceRecords.length > 0
      ? Math.round((presentCount / attendanceRecords.length) * 100)
      : 100;

  const pageStyle = darkMode
    ? { backgroundColor: '#020617', color: '#f8fafc' }
    : { backgroundColor: '#f1f5f9', color: '#0f172a' };

  const panelStyle = darkMode
    ? { backgroundColor: '#0f172a', color: '#f8fafc', borderColor: '#334155' }
    : { backgroundColor: '#ffffff', color: '#0f172a', borderColor: '#cbd5e1' };

  const subStyle = darkMode
    ? { backgroundColor: '#1e293b', color: '#f1f5f9', borderColor: '#475569' }
    : { backgroundColor: '#f8fafc', color: '#0f172a', borderColor: '#cbd5e1' };

  const innerRowStyle = darkMode
    ? { backgroundColor: '#0f172a', color: '#f1f5f9', borderColor: '#475569' }
    : { backgroundColor: '#ffffff', color: '#0f172a', borderColor: '#cbd5e1' };

  const mutedText = darkMode ? '#cbd5e1' : '#334155';
  const accentText = darkMode ? '#fbbf24' : '#1e3a8a';
  const dividerColor = darkMode ? '#334155' : '#cbd5e1';

  const emeraldBadgeStyle = darkMode
    ? { backgroundColor: 'rgba(16, 185, 129, 0.2)', color: '#6ee7b7', border: '1px solid #059669' }
    : { backgroundColor: '#ecfdf5', color: '#065f46', border: '1px solid #6ee7b7' };

  const externalResourcesBlock = t.resourceGroups && (
    <div style={panelStyle} className="rounded-3xl border-2 p-5 sm:p-6 space-y-4 shadow-sm">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-blue-900 text-amber-300 flex items-center justify-center shrink-0">
          <ExternalLink className="w-4 h-4" />
        </div>
        <div>
          <h2 className="text-base font-extrabold">{t.freeResourcesHeading}</h2>
          <p style={{ color: mutedText }} className="text-[11px] font-semibold">
            {t.freeResourcesSub}
          </p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4 text-xs">
        {t.resourceGroups.map((group) => (
          <div key={group.category} style={subStyle} className="p-3.5 rounded-2xl border space-y-2">
            <h3
              style={{ color: accentText }}
              className="text-[11px] font-extrabold uppercase tracking-wide"
            >
              {group.category}
            </h3>
            <div className="space-y-1.5">
              {group.links.map((link) => (
                <a
                  key={link.previewUrl || link.url}
                  href={link.previewUrl || link.url}
                  target="_blank"
                  rel="noreferrer"
                  style={innerRowStyle}
                  className="flex items-center justify-between gap-2 p-2 rounded-xl border font-bold hover:border-blue-700 transition"
                >
                  <span className="truncate">{link.name}</span>
                  {link.previewUrl ? (
                    <span
                      style={{ backgroundColor: accentText, color: darkMode ? '#0f172a' : '#ffffff' }}
                      className="px-2 py-0.5 rounded-full text-[10px] shrink-0 flex items-center gap-1"
                    >
                      <FileText className="w-3 h-3" />
                      PDF
                    </span>
                  ) : (
                    <ExternalLink style={{ color: accentText }} className="w-3.5 h-3.5 shrink-0" />
                  )}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const openCurrentAffairsCertificates = () => {
    setActiveNav('current-affairs');
    setCaSubTab('certificates');
  };

  const isImageFile = (file) =>
    Boolean(file?.type?.startsWith('image/')) ||
    /\.(png|jpe?g|gif|webp)$/i.test(file?.name || '');

  const getCleanStudyEmbedUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('blob:') || url.toLowerCase().endsWith('.pdf')) {
      return url.includes('#') ? url : `${url}#toolbar=0&navpanes=0&scrollbar=1`;
    }
    return url;
  };

  return (
    <div style={pageStyle} className="min-h-screen flex flex-col transition-colors">
      {/* Top Navbar for Student Dashboard */}
      <header
        style={panelStyle}
        className="sticky top-0 z-30 border-b-2 px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 shadow-xs"
      >
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-2xl bg-blue-900 text-amber-300 flex items-center justify-center font-extrabold border border-amber-400/50">
            <BookOpen className="w-4 h-4" />
          </div>
          <span style={{ color: accentText }} className="text-sm font-extrabold">
            {t.portalTag}
          </span>
        </div>

        <nav className="hidden xl:flex items-center gap-1.5 text-xs">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveNav(item.id);
                  if (item.id === 'current-affairs') setCaSubTab('affairs');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-extrabold transition ${
                  isActive ? 'bg-blue-900 text-white' : 'hover:bg-blue-900/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0 text-xs">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'mr' : 'en')}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'मराठी' : 'ENG'}</span>
          </button>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            style={{ borderColor: darkMode ? '#475569' : '#94a3b8' }}
            className="p-2 rounded-xl border"
            title="Toggle Theme"
          >
            {darkMode ? (
              <Sun className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-slate-800" />
            )}
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t.logout}</span>
          </button>
        </div>
      </header>

      {/* Sidebar + Main Content Area */}
      <div className="flex-1 flex flex-col lg:flex-row">
        <aside
          style={panelStyle}
          className="w-full lg:w-72 border-b-2 lg:border-b-0 lg:border-r-2 p-4 flex flex-col justify-between shrink-0"
        >
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-white border border-amber-400/50 shadow-sm">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                {t.portalTag}
              </div>
              <div className="text-sm font-extrabold mt-1 text-white">{user.name}</div>
            </div>

            <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0 text-xs">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveNav(item.id);
                      if (item.id === 'current-affairs') setCaSubTab('affairs');
                    }}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl font-extrabold whitespace-nowrap transition ${
                      isActive
                        ? 'bg-blue-900 text-white shadow-xs'
                        : 'hover:bg-blue-900/10'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        <main className="flex-1 p-4 sm:p-7 space-y-6">
          {/* Welcome Card with Name & Student ID */}
          <div
            style={panelStyle}
            className="rounded-3xl border-2 p-5 flex flex-wrap items-center justify-between gap-4 shadow-sm"
          >
            <div className="space-y-1">
              <div
                style={{ color: accentText }}
                className="text-xs font-extrabold uppercase tracking-wider"
              >
                {t.welcome}
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold">{user.name}</h1>
              <p style={{ color: mutedText }} className="text-xs font-bold">
                {t.studentIdPrefix}: {user.id} • {t.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <button
                type="button"
                onClick={openCurrentAffairsCertificates}
                className="px-3.5 py-1.5 rounded-full bg-amber-500 text-slate-950 font-extrabold flex items-center gap-1.5"
              >
                <Award className="w-3.5 h-3.5" />
                <span>
                  {t.certificatesBtn} ({certificates.length})
                </span>
              </button>
            </div>
          </div>

          {activeNav === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  { label: t.statEbooks, val: ebooks.length, tab: 'ebooks' },
                  { label: t.statQbs, val: questionBanks.length, tab: 'question-banks' },
                  { label: t.statVideos, val: videos.length, tab: 'courses' },
                  { label: t.statCerts, val: certificates.length, tab: 'certificates' },
                ].map((stat) => (
                  <button
                    key={stat.label}
                    type="button"
                    onClick={() => {
                      if (stat.tab === 'certificates') openCurrentAffairsCertificates();
                      else setActiveNav(stat.tab);
                    }}
                    style={panelStyle}
                    className="rounded-3xl border-2 p-5 text-left hover:border-blue-700 transition shadow-sm"
                  >
                    <div style={{ color: mutedText }} className="text-xs font-extrabold">
                      {stat.label}
                    </div>
                    <div style={{ color: accentText }} className="text-2xl font-extrabold mt-1">
                      {stat.val}
                    </div>
                  </button>
                ))}
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div style={panelStyle} className="rounded-3xl border-2 p-5 space-y-3 shadow-sm">
                  <h2 className="text-base font-extrabold">{t.recentEbooksTitle}</h2>
                  {ebooks.map((bk) => (
                    <div
                      key={bk.id}
                      style={subStyle}
                      className="p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={bk.coverImage}
                          alt={bk.title}
                          className="w-12 h-14 object-cover rounded-xl shrink-0 border border-slate-400"
                        />
                        <div className="truncate">
                          <div className="font-extrabold truncate">{bk.title}</div>
                          <div style={{ color: mutedText }} className="font-medium">
                            {bk.files?.length || 0} {t.filesAttached}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedBook(bk);
                          setActiveNav('ebooks');
                        }}
                        className="px-3 py-1.5 rounded-xl bg-blue-900 text-white font-bold shrink-0"
                      >
                        {t.openBtn}
                      </button>
                    </div>
                  ))}
                </div>

                <div style={panelStyle} className="rounded-3xl border-2 p-5 space-y-3 shadow-sm">
                  <h2 className="text-base font-extrabold">{t.caCertTitle}</h2>
                  {t.caItems.slice(0, 2).map((ca) => (
                    <div key={ca.id} style={subStyle} className="p-3.5 rounded-2xl border text-xs space-y-1">
                      <div style={{ color: accentText }} className="flex justify-between font-extrabold">
                        <span>{ca.tag}</span>
                        <span>{ca.date}</span>
                      </div>
                      <div className="font-bold">{ca.title}</div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={openCurrentAffairsCertificates}
                    className="w-full py-2.5 rounded-2xl bg-amber-500 text-slate-950 font-extrabold text-xs"
                  >
                    {t.viewCertsInCa} ({certificates.length})
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeNav === 'courses' && (
            <div style={panelStyle} className="rounded-3xl border-2 p-6 space-y-4 shadow-sm">
              <h2 className="text-lg font-extrabold">{t.lecturesTitle}</h2>
              <div className="grid md:grid-cols-2 gap-4 text-xs">
                {videos.map((vid) => (
                  <div key={vid.id} style={subStyle} className="p-4 rounded-2xl border space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-900 text-amber-300 font-bold text-[11px]">
                        {vid.examTag || 'General'}
                      </span>
                      <span style={{ color: mutedText }} className="font-bold">
                        {vid.duration || 'Video'}
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold flex items-center gap-2">
                      <PlayCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>{vid.title}</span>
                    </h3>
                    <div className="pt-1 flex items-center justify-between gap-2">
                      <span style={{ color: mutedText }} className="truncate font-medium">
                        {vid.url}
                      </span>
                      <a
                        href={vid.url}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 rounded-xl bg-blue-900 text-white font-bold shrink-0"
                      >
                        {t.watchBtn}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeNav === 'current-affairs' && (
            <div className="space-y-5">
              <div className="flex flex-wrap gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setCaSubTab('affairs')}
                  style={caSubTab === 'affairs' ? undefined : panelStyle}
                  className={`px-4 py-2 rounded-2xl font-extrabold border-2 ${
                    caSubTab === 'affairs' ? 'bg-blue-900 text-white border-blue-900' : ''
                  }`}
                >
                  {t.caTabAffairs}
                </button>
                <button
                  type="button"
                  onClick={() => setCaSubTab('certificates')}
                  style={caSubTab === 'certificates' ? undefined : panelStyle}
                  className={`px-4 py-2 rounded-2xl font-extrabold border-2 flex items-center gap-1.5 ${
                    caSubTab === 'certificates' ? 'bg-amber-500 text-slate-950 border-amber-500' : ''
                  }`}
                >
                  <Award className="w-4 h-4" />
                  <span>
                    {t.caTabCerts} ({certificates.length})
                  </span>
                </button>
              </div>

              {caSubTab === 'affairs' ? (
                <div className="grid md:grid-cols-3 gap-4 text-xs">
                  {t.caItems.map((item) => (
                    <div key={item.id} style={panelStyle} className="rounded-3xl border-2 p-5 space-y-2 shadow-sm">
                      <div className="flex items-center justify-between font-bold">
                        <span className="px-2.5 py-0.5 rounded-full bg-blue-900 text-amber-300 text-[11px]">
                          {item.tag}
                        </span>
                        <span style={{ color: mutedText }}>{item.date}</span>
                      </div>
                      <h3 className="text-sm font-extrabold leading-snug">{item.title}</h3>
                      <p style={{ color: mutedText }} className="leading-relaxed font-medium">
                        {item.summary}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={panelStyle} className="rounded-3xl border-2 p-6 space-y-4 shadow-sm">
                  <h2 className="text-lg font-extrabold flex items-center gap-2">
                    <Award className="w-5 h-5 text-amber-600" />
                    <span>{t.myCertsHeading}</span>
                  </h2>

                  {certificates.length === 0 ? (
                    <p style={{ color: mutedText }} className="text-xs font-medium">
                      {t.noCertsMsg}
                    </p>
                  ) : (
                    <div className="grid md:grid-cols-2 gap-4 text-xs">
                      {certificates.map((cert) => (
                        <div
                          key={cert.id}
                          style={subStyle}
                          className="p-4 rounded-2xl border-2 border-amber-500 space-y-2"
                        >
                          <div className="flex items-center justify-between font-extrabold">
                            <span style={{ color: darkMode ? '#34d399' : '#047857' }}>
                              {t.certIdPrefix}: {cert.id}
                            </span>
                            <span style={{ color: mutedText }}>{cert.issueDate}</span>
                          </div>
                          <div className="text-sm font-extrabold">{cert.courseOrExam}</div>
                          <div style={{ color: mutedText }}>
                            {t.issuedTo}: <strong>{cert.studentName}</strong> ({cert.studentId})
                          </div>
                          {cert.remarks && <p style={{ color: mutedText }}>{cert.remarks}</p>}
                          <button
                            type="button"
                            onClick={() => setSelectedCert(cert)}
                            className="mt-1 px-3.5 py-1.5 rounded-xl bg-blue-900 text-white font-bold"
                          >
                            {t.viewCertBtn}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {(activeNav === 'ebooks' || activeNav === 'library') && (
            <div className="space-y-6">
              {externalResourcesBlock}
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 text-xs">
              {ebooks.map((book) => {
                const isSelected = selectedBook?.id === book.id;
                return (
                  <div
                    key={book.id}
                    style={panelStyle}
                    className={`rounded-3xl border-2 overflow-hidden flex flex-col justify-between shadow-sm ${
                      isSelected ? 'border-amber-500' : ''
                    }`}
                  >
                    <div>
                      <div className="h-44 bg-slate-900 relative overflow-hidden">
                        <img
                          src={book.coverImage}
                          alt={book.title}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-blue-950/95 text-amber-300 text-[10px] font-extrabold">
                          {book.category || 'E-Book'}
                        </span>
                      </div>

                      <div className="p-5 space-y-3">
                        <h3 className="text-base font-extrabold leading-snug">{book.title}</h3>

                        <div className="space-y-1.5">
                          <div style={{ color: mutedText }} className="font-extrabold">
                            {t.attachedFiles} ({book.files?.length || 0}):
                          </div>
                          {(book.files || []).map((file, idx) => (
                            <div
                              key={file.id || idx}
                              style={subStyle}
                              className="p-2.5 rounded-xl border flex items-center justify-between gap-2"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <FileText style={{ color: accentText }} className="w-4 h-4 shrink-0" />
                                <span className="font-bold truncate">{file.name}</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setPreviewFile({ ...file, bookTitle: book.title })}
                                className="px-2.5 py-1 rounded-lg bg-blue-900 text-white font-bold shrink-0"
                              >
                                {t.viewFileBtn}
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              </div>
            </div>
          )}

          {activeNav === 'question-banks' && (
            <div className="space-y-6">
              {externalResourcesBlock}
              <div style={panelStyle} className="rounded-3xl border-2 p-6 space-y-4 text-xs shadow-sm">
              <h2 className="text-lg font-extrabold">{t.qbHeading}</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {questionBanks.map((qb) => (
                  <div key={qb.id} style={subStyle} className="p-4 rounded-2xl border space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-700 text-white font-bold text-[11px]">
                        {qb.examTag || 'Question Bank'}
                      </span>
                      <span style={{ color: mutedText }} className="font-bold">
                        {qb.files?.length || 0} {t.filesCount}
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold">{qb.title}</h3>
                    <div className="space-y-1.5">
                      {(qb.files || []).map((f, i) => (
                        <div
                          key={f.id || i}
                          style={innerRowStyle}
                          className="p-2.5 rounded-xl border flex items-center justify-between gap-2"
                        >
                          <span className="truncate font-bold">{f.name}</span>
                          <div className="flex items-center gap-2 shrink-0">
                            <span style={{ color: mutedText }} className="font-semibold">
                              {f.size || 'PDF'}
                            </span>
                            {f.previewUrl && (
                              <button
                                type="button"
                                onClick={() => setPreviewFile({ ...f, bookTitle: qb.title })}
                                className="px-2.5 py-1 rounded-lg bg-blue-900 text-white font-bold"
                              >
                                {t.viewFileBtn}
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              </div>
            </div>
          )}

          {activeNav === 'attendance' && (
            <div style={panelStyle} className="rounded-3xl border-2 p-6 space-y-4 text-xs shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold">{t.attendanceHeading}</h2>
                <span style={emeraldBadgeStyle} className="px-3 py-1 rounded-full font-extrabold">
                  {presentCount} / {attendanceRecords.length} {t.presentWord} ({attendancePct}%)
                </span>
              </div>

              <div className="space-y-2">
                {attendanceRecords.map((rec) => (
                  <div
                    key={rec.id}
                    style={subStyle}
                    className="p-3.5 rounded-2xl border flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-extrabold">{rec.topic}</div>
                      <div style={{ color: mutedText }} className="font-medium">
                        {rec.batch} • {rec.date}
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full font-extrabold text-[11px] ${
                        rec.status === 'Present'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-rose-600 text-white'
                      }`}
                    >
                      {rec.status === 'Present' ? t.presentWord : t.absentWord}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Study Reader Modal (No Download Button or Raw Tab Export) */}
      {previewFile && (
        <div
          onClick={() => setPreviewFile(null)}
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={panelStyle}
            className="max-w-4xl w-full rounded-3xl border-2 p-5 sm:p-6 space-y-4 text-xs shadow-2xl"
          >
            <div
              style={{ borderColor: dividerColor }}
              className="flex items-center justify-between border-b pb-3"
            >
              <div>
                <h3 className="text-sm font-extrabold">{previewFile.name}</h3>
                <p style={{ color: mutedText }} className="font-medium">
                  {previewFile.bookTitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewFile(null)}
                style={{ borderColor: darkMode ? '#475569' : '#94a3b8' }}
                className="p-1.5 rounded-full border"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {previewFile.previewUrl ? (
              isImageFile(previewFile) ? (
                <div className="p-3 rounded-2xl border bg-slate-900/5 flex justify-center">
                  <img
                    src={previewFile.previewUrl}
                    alt={previewFile.name}
                    className="w-full max-h-[70vh] object-contain rounded-xl"
                  />
                </div>
              ) : (
                <div className="rounded-2xl border-2 overflow-hidden bg-slate-900">
                  <iframe
                    src={getCleanStudyEmbedUrl(previewFile.previewUrl)}
                    title={previewFile.name}
                    className="w-full h-[68vh] bg-white"
                  />
                </div>
              )
            ) : (
              <div style={subStyle} className="p-6 rounded-2xl border text-center font-semibold">
                {t.noLiveFileMsg}
              </div>
            )}

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => setPreviewFile(null)}
                className="px-5 py-2 rounded-2xl bg-blue-900 text-white font-bold"
              >
                {t.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Certificate Viewer Modal */}
      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={panelStyle}
            className="max-w-lg w-full rounded-3xl border-4 border-amber-500 p-6 space-y-4 text-center shadow-2xl"
          >
            <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-800 mx-auto flex items-center justify-center">
              <Award className="w-7 h-7" />
            </div>
            <div
              style={{ color: accentText }}
              className="text-[11px] font-extrabold uppercase tracking-widest"
            >
              {t.certOfCompletion}
            </div>
            <h3 className="text-xl font-extrabold">{selectedCert.courseOrExam}</h3>
            <p style={{ color: mutedText }} className="text-xs font-medium">
              {t.awardedToPrefix} <strong>{selectedCert.studentName}</strong> ({selectedCert.studentId}){' '}
              {t.onDateWord} <strong>{selectedCert.issueDate}</strong>
            </p>
            {selectedCert.remarks && (
              <p style={subStyle} className="p-3 rounded-2xl border text-xs font-medium">
                {selectedCert.remarks}
              </p>
            )}
            <div style={{ color: mutedText }} className="text-[11px] font-bold">
              {t.certIdFull}: {selectedCert.id}
            </div>
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              className="px-5 py-2 rounded-2xl bg-blue-900 text-white text-xs font-bold"
            >
              {t.closeBtn}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
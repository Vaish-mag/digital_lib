import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  GraduationCap,
  LogIn,
  Shield,
  UserCheck,
  X,
} from 'lucide-react';
import HomePage from './HomePage';
import NewsPage from './pages/NewsPage';
import NewsDetailPage from './pages/NewsDetailPage';
import StudentRegistrationForm from './StudentRegistrationForm';
import StudentDashboard from './StudentDashboard';
import TeacherDashboard from './TeacherDashboard';
import AdminDashboard from './AdminDashboard';
import { getCachedArticleFromSession } from './utils/newsApi';
import AccessibilityBar from './components/AccessibilityBar';

const INITIAL_BOOKS = [
  {
    id: 'bk-1',
    title: 'MPSC & UPSC Indian Polity Compendium',
    category: 'Polity & Constitution',
    coverImage:
      'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80',
    files: [
      { id: 'f-1', name: 'Part-I_Union_Executive_Notes.pdf', size: '2.4 MB', type: 'application/pdf' },
      { id: 'f-2', name: 'Part-II_Parliament_State_Legislature.pdf', size: '3.1 MB', type: 'application/pdf' },
      { id: 'f-3', name: 'Constitutional_Amendments_Chart.png', size: '820 KB', type: 'image/png' },
    ],
  },
];

const INITIAL_QBS = [
  {
    id: 'qb-1',
    title: 'MPSC & SSC Previous Year Question Bank (2018–2025)',
    examTag: 'MPSC / SSC',
    files: [
      { id: 'qf-1', name: 'Polity_History_PYQs_SetA.pdf', size: '1.9 MB' },
      { id: 'qf-2', name: 'Geography_Economy_PYQs_SetB.pdf', size: '2.2 MB' },
    ],
  },
];

const INITIAL_VIDEOS = [
  {
    id: 'vid-1',
    title: 'Fundamental Rights & Directive Principles (DPSP)',
    examTag: 'UPSC & MPSC',
    sourceType: 'youtube',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    duration: '42 mins',
  },
];

const INITIAL_ATTENDANCE = [
  { id: 'att-1', date: '2026-12-11', batch: 'MPSC Rajyaseva Batch A', topic: 'Indian Polity - Parliament', status: 'Present' },
  { id: 'att-2', date: '2026-12-10', batch: 'MPSC Rajyaseva Batch A', topic: 'Maharashtra Geography - Rivers', status: 'Present' },
  { id: 'att-3', date: '2026-12-09', batch: 'MPSC Rajyaseva Batch A', topic: 'Modern History - Reformers', status: 'Absent' },
];

const INITIAL_CERTIFICATES = [
  {
    id: 'CERT-2026-8841',
    studentName: 'Aarav Kulkarni',
    studentId: 'STU101',
    courseOrExam: 'MPSC Rajyaseva Foundation & Current Affairs',
    issueDate: '2026-12-11',
    remarks: 'Completed 90%+ syllabus milestones & mock assessments.',
  },
];

function parseRouteFromLocation() {
  if (typeof window === 'undefined') return { page: 'home', articleId: null };
  const path = window.location.pathname.toLowerCase();
  const params = new URLSearchParams(window.location.search);

  if (path === '/news/article' || path === '/news-detail' || path === '/news-detail.html') {
    return { page: 'news-detail', articleId: params.get('id') };
  }
  if (path === '/news' || path === '/news.html') {
    const idParam = params.get('article') || params.get('id');
    if (idParam) return { page: 'news-detail', articleId: idParam };
    return { page: 'news', articleId: null };
  }
  return { page: 'home', articleId: null };
}

export default function App() {
  const [lang, setLang] = useState('en');
  const [darkMode, setDarkMode] = useState(false);
  const [activeRole, setActiveRole] = useState(null); // null | 'student' | 'teacher' | 'admin'
  const [currentUser, setCurrentUser] = useState({
    name: 'Aarav Kulkarni',
    id: 'STU101',
    email: 'aarav.kulkarni@example.com',
    selectedExam: 'MPSC Rajyaseva (State Services)',
    registeredAt: '2026-10-01',
  });

  const [ebooks, setEbooks] = useState(INITIAL_BOOKS);
  const [questionBanks, setQuestionBanks] = useState(INITIAL_QBS);
  const [videos, setVideos] = useState(INITIAL_VIDEOS);
  const [attendanceRecords, setAttendanceRecords] = useState(INITIAL_ATTENDANCE);
  const [certificates, setCertificates] = useState(INITIAL_CERTIFICATES);

  // Public SPA navigation state ('home' | 'news' | 'news-detail')
  const [publicRoute, setPublicRoute] = useState(() => parseRouteFromLocation().page);
  const [selectedArticle, setSelectedArticle] = useState(() => {
    const { articleId } = parseRouteFromLocation();
    return articleId ? getCachedArticleFromSession(articleId) : null;
  });
  const [cachedNewsArticles, setCachedNewsArticles] = useState(null);

  // Shared modals across public views
  const [demoLoginOpen, setDemoLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [preselectedExam, setPreselectedExam] = useState('');

  useEffect(() => {
    const onPopState = () => {
      const next = parseRouteFromLocation();
      setPublicRoute(next.page);
      if (next.page === 'news-detail' && next.articleId) {
        setSelectedArticle((prev) =>
          prev && String(prev.id) === String(next.articleId)
            ? prev
            : getCachedArticleFromSession(next.articleId),
        );
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToHome = useCallback((sectionId = '') => {
    if (typeof window !== 'undefined') {
      const targetUrl = sectionId && sectionId !== 'home' ? `/#${sectionId}` : '/';
      window.history.pushState({}, '', targetUrl);
    }
    setPublicRoute('home');
    if (sectionId && sectionId !== 'home') {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigateToNews = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/news');
    }
    setPublicRoute('news');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToArticle = useCallback((article) => {
    if (!article) return;
    setSelectedArticle(article);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', `/news/article?id=${encodeURIComponent(article.id)}`);
    }
    setPublicRoute('news-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNewsArticlesLoaded = useCallback((payload) => {
    if (Array.isArray(payload?.results) && payload.results.length > 0) {
      setCachedNewsArticles(payload.results);
    }
  }, []);

  const handleDemoLogin = (role) => {
    if (role === 'student') {
      setCurrentUser({
        name: 'Aarav Kulkarni',
        id: 'STU101',
        email: 'aarav.kulkarni@example.com',
        selectedExam: 'MPSC Rajyaseva (State Services)',
        registeredAt: '2026-10-01',
      });
    } else if (role === 'teacher') {
      setCurrentUser({ name: 'Prof. Snehal Deshmukh', id: 'TCH201' });
    } else if (role === 'admin') {
      setCurrentUser({ name: 'Admin Desk', id: 'ADM301' });
    }
    setActiveRole(role);
  };

  const handleRegisterSuccess = (record) => {
    setCurrentUser({
      name: record.fullName || 'New Aspirant',
      id: record.id || 'STU102',
      email: record.email || '',
      selectedExam: record.selectedExam || '',
      registeredAt: new Date().toISOString().slice(0, 10),
    });
    setActiveRole('student');
  };

  const handleAddEbook = (newBook) => {
    setEbooks((prev) => [newBook, ...prev]);
  };

  const handleAddQuestionBank = (newQb) => {
    setQuestionBanks((prev) => [newQb, ...prev]);
  };

  const handleAddVideo = (newVideo) => {
    setVideos((prev) => [newVideo, ...prev]);
  };

  const handleGenerateCertificate = (cert) => {
    setCertificates((prev) => [cert, ...prev]);
  };

  const handleAddAttendance = (entry) => {
    setAttendanceRecords((prev) => [entry, ...prev]);
  };

  const handleLogout = () => setActiveRole(null);

  if (activeRole === 'student') {
    return (
      <>
      <AccessibilityBar lang={lang} />
      <StudentDashboard
        user={currentUser}
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        ebooks={ebooks}
        questionBanks={questionBanks}
        videos={videos}
        attendanceRecords={attendanceRecords}
        certificates={certificates}
        onLogout={handleLogout}
      />
      </>
    );
  }

  if (activeRole === 'teacher') {
    return (
      <>
      <AccessibilityBar lang={lang} />
      <TeacherDashboard
        user={currentUser}
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        videos={videos}
        questionBanks={questionBanks}
        attendanceRecords={attendanceRecords}
        onAddVideo={handleAddVideo}
        onAddQuestionBank={handleAddQuestionBank}
        onAddAttendance={handleAddAttendance}
        onLogout={handleLogout}
      />
      </>
    );
  }

  if (activeRole === 'admin') {
    return (
      <>
      <AccessibilityBar lang={lang} />
      <AdminDashboard
        user={currentUser}
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        ebooks={ebooks}
        questionBanks={questionBanks}
        videos={videos}
        certificates={certificates}
        onAddEbook={handleAddEbook}
        onAddQuestionBank={handleAddQuestionBank}
        onAddVideo={handleAddVideo}
        onGenerateCertificate={handleGenerateCertificate}
        onLogout={handleLogout}
      />
      </>
    );
  }

  const openRegistration = (examName = '') => {
    setPreselectedExam(examName);
    setRegisterOpen(true);
  };

  const sharedModalUi = (
    <>
      {demoLoginOpen && publicRoute !== 'home' && (
        <div
          onClick={() => setDemoLoginOpen(false)}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-sm rounded-3xl border-2 border-[#1A5FA8] p-6 space-y-4 shadow-2xl ${
              darkMode
                ? 'bg-[#10263F] text-[#FAF6EE]'
                : 'bg-[#FFFFFF] text-[#101C2C]'
            }`}
          >
            <div className="flex items-center justify-between border-b border-[#D9C69C] dark:border-[#1C3A52] pb-3">
              <div className="flex items-center gap-2">
                <LogIn className="w-5 h-5 text-[#1A5FA8]" />
                <div>
                  <h2 className="font-serif text-base font-bold">
                    {lang === 'hi' ? 'डेमो लॉगिन' : 'Demo Login'}
                  </h2>
                  <p className="text-[11px] opacity-75">
                    {lang === 'hi'
                      ? 'परीक्षण हेतु एक डेमो भूमिका चुनें'
                      : 'Choose a demo role to continue (temporary for testing)'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDemoLoginOpen(false)}
                className="p-1.5 rounded-full border border-[#D9C69C] dark:border-[#1C3A52]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-2.5 text-xs">
              <button
                type="button"
                onClick={() => {
                  setDemoLoginOpen(false);
                  handleDemoLogin('student');
                }}
                className="w-full py-2.5 px-4 rounded-2xl bg-[#101C2C] hover:bg-[#3D6350] text-[#FFFFFF] font-bold flex items-center justify-between transition"
              >
                <span className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#1A5FA8]" />
                  <span>{lang === 'hi' ? 'डेमो छात्र लॉगिन' : 'Demo Student Login'}</span>
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setDemoLoginOpen(false);
                  handleDemoLogin('teacher');
                }}
                className="w-full py-2.5 px-4 rounded-2xl bg-[#2F6B4C] hover:bg-[#3D6350] text-[#FFFFFF] font-bold flex items-center justify-between transition"
              >
                <span className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-[#7FD19A]" />
                  <span>{lang === 'hi' ? 'डेमो शिक्षक लॉगिन' : 'Demo Teacher Login'}</span>
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setDemoLoginOpen(false);
                  handleDemoLogin('admin');
                }}
                className="w-full py-2.5 px-4 rounded-2xl bg-[#081322] hover:bg-[#101C2C] text-[#1A5FA8] border border-[#1A5FA8]/50 font-bold flex items-center justify-between transition"
              >
                <span className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'डेमो प्रशासक लॉगिन' : 'Demo Admin Login'}</span>
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {publicRoute !== 'home' && (
        <StudentRegistrationForm
          isOpen={registerOpen}
          onClose={() => setRegisterOpen(false)}
          preselectedExam={preselectedExam}
          darkMode={darkMode}
          onRegisterSuccess={(record) => {
            setRegisterOpen(false);
            handleRegisterSuccess(record);
          }}
        />
      )}
    </>
  );

  if (publicRoute === 'news') {
    return (
      <>
        <NewsPage
          lang={lang}
          setLang={setLang}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onNavigateHome={navigateToHome}
          onSelectArticle={navigateToArticle}
          onOpenLogin={() => setDemoLoginOpen(true)}
          onOpenRegister={openRegistration}
          initialArticles={cachedNewsArticles}
          onArticlesLoaded={handleNewsArticlesLoaded}
        />
        {sharedModalUi}
      </>
    );
  }

  if (publicRoute === 'news-detail') {
    return (
      <>
        <NewsDetailPage
          article={selectedArticle}
          lang={lang}
          setLang={setLang}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onNavigateHome={navigateToHome}
          onNavigateNews={navigateToNews}
          onSelectArticle={navigateToArticle}
          onOpenLogin={() => setDemoLoginOpen(true)}
          onOpenRegister={openRegistration}
        />
        {sharedModalUi}
      </>
    );
  }

  return (
    <>
      <AccessibilityBar lang={lang} />
      <HomePage
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onDemoLogin={handleDemoLogin}
        onRegisterSuccess={handleRegisterSuccess}
        onNavigateNews={navigateToNews}
        onSelectNewsArticle={navigateToArticle}
        cachedNewsArticles={cachedNewsArticles}
        onNewsArticlesLoaded={handleNewsArticlesLoaded}
        demoLoginOpen={demoLoginOpen}
        setDemoLoginOpen={setDemoLoginOpen}
        registerOpen={registerOpen}
        setRegisterOpen={setRegisterOpen}
        preselectedExam={preselectedExam}
        setPreselectedExam={setPreselectedExam}
      />
    </>
  );
}

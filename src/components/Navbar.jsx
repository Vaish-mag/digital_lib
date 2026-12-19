import React, { useState } from 'react';
import {
  BookOpen,
  Bell,
  Globe,
  Sun,
  Moon,
  Eye,
  EyeOff,
  Menu,
  X,
  Newspaper,
} from 'lucide-react';

const NAV_LABELS = {
  en: {
    brand: 'EduBharat Digital Library & LMS',
    brandShort: 'EduBharat',
    home: 'Home',
    news: 'News',
    about: 'About',
    courses: 'Courses',
    library: 'Library',
    testSeries: 'Test Series',
    login: 'Login',
    register: 'Register',
    hideNav: 'Hide Nav',
    showNav: 'Show Nav',
    notifications: 'Notification Centre',
  },
  hi: {
    brand: 'एजुभारत डिजिटल पुस्तकालय एवं LMS',
    brandShort: 'एजुभारत',
    home: 'मुख्य पृष्ठ',
    news: 'समाचार',
    about: 'जानकारी',
    courses: 'पाठ्यक्रम व परीक्षा',
    library: 'पुस्तकालय',
    testSeries: 'टेस्ट सीरीज',
    login: 'लॉगिन',
    register: 'पंजीकरण',
    hideNav: 'छुपाएं',
    showNav: 'नेवबार दिखाएं',
    notifications: 'सूचना केंद्र',
  },
};

export default function Navbar({
  lang = 'en',
  setLang = () => {},
  darkMode = false,
  setDarkMode = () => {},
  navVisible = true,
  setNavVisible = () => {},
  activeRoute = 'home', // 'home' | 'news' | 'news-detail'
  onNavigateHome = () => {},
  onNavigateNews = () => {},
  onOpenLogin = () => {},
  onOpenRegister = () => {},
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = NAV_LABELS[lang] || NAV_LABELS.en;

  const handleSectionLink = (e, sectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (activeRoute !== 'home') {
      onNavigateHome(sectionId);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!navVisible) {
    return (
      <button
        type="button"
        onClick={() => setNavVisible(true)}
        className="fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#4F7861] to-[#10263F] hover:brightness-110 text-[#FFFFFF] text-xs font-bold shadow-xl backdrop-blur-md transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5C8A]"
      >
        <Eye className="w-4 h-4 text-[#2E5C8A]" />
        <span>{t.showNav}</span>
      </button>
    );
  }

  const headerBg = darkMode
    ? 'bg-[#10263F]/95 text-[#FAF6EE] border-[#1C3A52]'
    : 'bg-[#FFFFFF]/95 text-[#101C2C] border-[#E2D6BC]';

  const pillHover = darkMode
    ? 'hover:bg-[#101C2C] text-[#FAF6EE]'
    : 'hover:bg-[#FAF6EE] text-[#101C2C]';

  return (
    <header className="sticky top-2.5 z-40 khadi-container">
      <div
        className={`rounded-2xl lg:rounded-full border px-3.5 sm:px-5 h-16 flex items-center justify-between gap-2 backdrop-blur-md shadow-sm transition-colors ${headerBg}`}
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigateHome('home');
          }}
          className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5C8A] rounded-full pr-1"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4F7861] to-[#10263F] text-[#8CB4DE] flex items-center justify-center shadow-sm">
            <BookOpen className="w-4 h-4" />
          </div>
          <span className="hidden md:inline font-serif font-bold text-sm lg:text-[15px] tracking-tight">
            {t.brand}
          </span>
          <span className="md:hidden font-serif font-bold text-sm tracking-tight">
            {t.brandShort}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 text-xs font-semibold">
          <a
            href="#home"
            onClick={(e) => handleSectionLink(e, 'home')}
            className={`px-3 py-1.5 rounded-full transition ${
              activeRoute === 'home' ? 'bg-gradient-to-r from-[#4F7861] to-[#10263F] text-[#FFFFFF] shadow-sm' : pillHover
            }`}
          >
            {t.home}
          </a>
          <a
            href="/news"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onNavigateNews();
            }}
            className={`px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 transition ${
              activeRoute === 'news' || activeRoute === 'news-detail'
                ? 'bg-gradient-to-r from-[#4F7861] to-[#10263F] text-[#FFFFFF] shadow-sm'
                : pillHover
            }`}
          >
            <Newspaper className="w-3.5 h-3.5 text-[#2E5C8A]" />
            <span>{t.news}</span>
          </a>
          <a
            href="#about"
            onClick={(e) => handleSectionLink(e, 'about')}
            className={`px-3 py-1.5 rounded-full transition ${pillHover}`}
          >
            {t.about}
          </a>
          <a
            href="#courses"
            onClick={(e) => handleSectionLink(e, 'courses')}
            className={`px-3 py-1.5 rounded-full transition ${pillHover}`}
          >
            {t.courses}
          </a>
          <a
            href="#library"
            onClick={(e) => handleSectionLink(e, 'library')}
            className={`px-3 py-1.5 rounded-full transition ${pillHover}`}
          >
            {t.library}
          </a>
          <a
            href="#apply-test"
            onClick={(e) => handleSectionLink(e, 'apply-test')}
            className={`px-3 py-1.5 rounded-full transition ${pillHover}`}
          >
            {t.testSeries}
          </a>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-[#2E5C8A] to-[#2E5C8A] hover:brightness-110 text-[#081322] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#101C2C]"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'हिंदी' : 'ENG'}</span>
          </button>

          <a
            href="#notifications"
            onClick={(e) => handleSectionLink(e, 'notifications')}
            aria-label={t.notifications}
            className={`relative p-2 rounded-full border transition ${
              darkMode
                ? 'border-[#1C3A52] hover:bg-[#101C2C]'
                : 'border-[#E2D6BC] hover:bg-[#FAF6EE]'
            }`}
          >
            <Bell className="w-3.5 h-3.5 text-[#2E5C8A]" />
            <span className="w-2 h-2 rounded-full bg-[#B91C1C] absolute top-1 right-1" />
          </a>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle Theme"
            className={`p-2 rounded-full border transition ${
              darkMode
                ? 'border-[#1C3A52] hover:bg-[#101C2C]'
                : 'border-[#E2D6BC] hover:bg-[#FAF6EE]'
            }`}
          >
            {darkMode ? (
              <Sun className="w-3.5 h-3.5 text-[#2E5C8A]" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-[#101C2C]" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenLogin}
            className={`hidden sm:inline-flex px-3 py-1.5 rounded-full text-xs font-bold border transition ${
              darkMode
                ? 'border-[#2E5C8A] text-[#FAF6EE] hover:bg-[#101C2C]'
                : 'border-[#101C2C] text-[#101C2C] hover:bg-[#101C2C]/10'
            }`}
          >
            {t.login}
          </button>

          <button
            type="button"
            onClick={() => onOpenRegister('')}
            className="hidden sm:inline-flex px-3.5 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-[#4F7861] to-[#10263F] hover:brightness-110 text-[#FFFFFF] shadow-sm transition"
          >
            {t.register}
          </button>

          <button
            type="button"
            onClick={() => setNavVisible(false)}
            className={`hidden xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-semibold border transition ${
              darkMode
                ? 'border-[#1C3A52] hover:bg-[#101C2C]'
                : 'border-[#E2D6BC] hover:bg-[#FAF6EE]'
            }`}
            title={t.hideNav}
          >
            <EyeOff className="w-3.5 h-3.5" />
            <span>{t.hideNav}</span>
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            className={`lg:hidden p-2 rounded-full border transition ${
              darkMode
                ? 'border-[#1C3A52] hover:bg-[#101C2C]'
                : 'border-[#E2D6BC] hover:bg-[#FAF6EE]'
            }`}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden mt-2 rounded-2xl border p-4 shadow-lg space-y-3 ${
            darkMode
              ? 'bg-[#10263F] text-[#FAF6EE] border-[#1C3A52]'
              : 'bg-[#FFFFFF] text-[#101C2C] border-[#E2D6BC]'
          }`}
        >
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            <a
              href="#home"
              onClick={(e) => handleSectionLink(e, 'home')}
              className={`px-3 py-2 rounded-xl border ${
                activeRoute === 'home'
                  ? 'bg-gradient-to-r from-[#4F7861] to-[#10263F] text-[#FFFFFF] border-transparent'
                  : 'border-[#E2D6BC]/70'
              }`}
            >
              {t.home}
            </a>
            <a
              href="/news"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigateNews();
              }}
              className={`px-3 py-2 rounded-xl border flex items-center gap-1.5 ${
                activeRoute === 'news' || activeRoute === 'news-detail'
                  ? 'bg-gradient-to-r from-[#4F7861] to-[#10263F] text-[#FFFFFF] border-transparent'
                  : 'border-[#E2D6BC]/70'
              }`}
            >
              <Newspaper className="w-3.5 h-3.5 text-[#2E5C8A]" />
              <span>{t.news}</span>
            </a>
            <a
              href="#about"
              onClick={(e) => handleSectionLink(e, 'about')}
              className="px-3 py-2 rounded-xl border border-[#E2D6BC]/70"
            >
              {t.about}
            </a>
            <a
              href="#courses"
              onClick={(e) => handleSectionLink(e, 'courses')}
              className="px-3 py-2 rounded-xl border border-[#E2D6BC]/70"
            >
              {t.courses}
            </a>
            <a
              href="#library"
              onClick={(e) => handleSectionLink(e, 'library')}
              className="px-3 py-2 rounded-xl border border-[#E2D6BC]/70"
            >
              {t.library}
            </a>
            <a
              href="#apply-test"
              onClick={(e) => handleSectionLink(e, 'apply-test')}
              className="px-3 py-2 rounded-xl border border-[#E2D6BC]/70"
            >
              {t.testSeries}
            </a>
          </div>

          <div className="flex items-center gap-2 pt-1 border-t border-[#E2D6BC]/50 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLogin();
              }}
              className="flex-1 py-2 rounded-xl text-xs font-bold border border-[#101C2C]"
            >
              {t.login}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRegister('');
              }}
              className="flex-1 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#4F7861] to-[#10263F] text-[#FFFFFF]"
            >
              {t.register}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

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
  mr: {
    brand: 'एज्युभारत डिजिटल ग्रंथालय व LMS',
    brandShort: 'एज्युभारत',
    home: 'मुख्यपृष्ठ',
    news: 'बातम्या',
    about: 'माहिती',
    courses: 'अभ्यासक्रम व परीक्षा',
    library: 'ग्रंथालय',
    testSeries: 'चाचणी मालिका',
    login: 'लॉगिन',
    register: 'नोंदणी',
    hideNav: 'लपवा',
    showNav: 'नेव्हरबार दाखवा',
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
        className="fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#9c4a32] to-[#1f3a2e] hover:brightness-110 text-[#FFF8E9] text-xs font-bold shadow-xl backdrop-blur-md transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C69B42]"
      >
        <Eye className="w-4 h-4 text-[#C69B42]" />
        <span>{t.showNav}</span>
      </button>
    );
  }

  const headerBg = darkMode
    ? 'bg-[#251D10]/95 text-[#F6EBD5] border-[#4D412A]'
    : 'bg-[#FFF8E9]/95 text-[#3D3019] border-[#D9C8A5]';

  const pillHover = darkMode
    ? 'hover:bg-[#3D3019] text-[#F6EBD5]'
    : 'hover:bg-[#F6EBD5] text-[#3D3019]';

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
          className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C69B42] rounded-full pr-1"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#9c4a32] to-[#1f3a2e] text-[#f0d394] flex items-center justify-center shadow-sm">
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
              activeRoute === 'home' ? 'bg-gradient-to-r from-[#9c4a32] to-[#1f3a2e] text-[#FFF8E9] shadow-sm' : pillHover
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
                ? 'bg-gradient-to-r from-[#9c4a32] to-[#1f3a2e] text-[#FFF8E9] shadow-sm'
                : pillHover
            }`}
          >
            <Newspaper className="w-3.5 h-3.5 text-[#C69B42]" />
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
            onClick={() => setLang(lang === 'en' ? 'mr' : 'en')}
            className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-[#e5b94e] to-[#C69B42] hover:brightness-110 text-[#2A200F] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3D3019]"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'मराठी' : 'ENG'}</span>
          </button>

          <a
            href="#notifications"
            onClick={(e) => handleSectionLink(e, 'notifications')}
            aria-label={t.notifications}
            className={`relative p-2 rounded-full border transition ${
              darkMode
                ? 'border-[#4D412A] hover:bg-[#3D3019]'
                : 'border-[#D9C8A5] hover:bg-[#F6EBD5]'
            }`}
          >
            <Bell className="w-3.5 h-3.5 text-[#C69B42]" />
            <span className="w-2 h-2 rounded-full bg-[#B91C1C] absolute top-1 right-1" />
          </a>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle Theme"
            className={`p-2 rounded-full border transition ${
              darkMode
                ? 'border-[#4D412A] hover:bg-[#3D3019]'
                : 'border-[#D9C8A5] hover:bg-[#F6EBD5]'
            }`}
          >
            {darkMode ? (
              <Sun className="w-3.5 h-3.5 text-[#C69B42]" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-[#3D3019]" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenLogin}
            className={`hidden sm:inline-flex px-3 py-1.5 rounded-full text-xs font-bold border transition ${
              darkMode
                ? 'border-[#C69B42] text-[#F6EBD5] hover:bg-[#3D3019]'
                : 'border-[#3D3019] text-[#3D3019] hover:bg-[#3D3019]/10'
            }`}
          >
            {t.login}
          </button>

          <button
            type="button"
            onClick={() => onOpenRegister('')}
            className="hidden sm:inline-flex px-3.5 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-[#9c4a32] to-[#1f3a2e] hover:brightness-110 text-[#FFF8E9] shadow-sm transition"
          >
            {t.register}
          </button>

          <button
            type="button"
            onClick={() => setNavVisible(false)}
            className={`hidden xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-semibold border transition ${
              darkMode
                ? 'border-[#4D412A] hover:bg-[#3D3019]'
                : 'border-[#D9C8A5] hover:bg-[#F6EBD5]'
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
                ? 'border-[#4D412A] hover:bg-[#3D3019]'
                : 'border-[#D9C8A5] hover:bg-[#F6EBD5]'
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
              ? 'bg-[#251D10] text-[#F6EBD5] border-[#4D412A]'
              : 'bg-[#FFF8E9] text-[#3D3019] border-[#D9C8A5]'
          }`}
        >
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            <a
              href="#home"
              onClick={(e) => handleSectionLink(e, 'home')}
              className={`px-3 py-2 rounded-xl border ${
                activeRoute === 'home'
                  ? 'bg-gradient-to-r from-[#9c4a32] to-[#1f3a2e] text-[#FFF8E9] border-transparent'
                  : 'border-[#D9C8A5]/70'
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
                  ? 'bg-gradient-to-r from-[#9c4a32] to-[#1f3a2e] text-[#FFF8E9] border-transparent'
                  : 'border-[#D9C8A5]/70'
              }`}
            >
              <Newspaper className="w-3.5 h-3.5 text-[#C69B42]" />
              <span>{t.news}</span>
            </a>
            <a
              href="#about"
              onClick={(e) => handleSectionLink(e, 'about')}
              className="px-3 py-2 rounded-xl border border-[#D9C8A5]/70"
            >
              {t.about}
            </a>
            <a
              href="#courses"
              onClick={(e) => handleSectionLink(e, 'courses')}
              className="px-3 py-2 rounded-xl border border-[#D9C8A5]/70"
            >
              {t.courses}
            </a>
            <a
              href="#library"
              onClick={(e) => handleSectionLink(e, 'library')}
              className="px-3 py-2 rounded-xl border border-[#D9C8A5]/70"
            >
              {t.library}
            </a>
            <a
              href="#apply-test"
              onClick={(e) => handleSectionLink(e, 'apply-test')}
              className="px-3 py-2 rounded-xl border border-[#D9C8A5]/70"
            >
              {t.testSeries}
            </a>
          </div>

          <div className="flex items-center gap-2 pt-1 border-t border-[#D9C8A5]/50 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLogin();
              }}
              className="flex-1 py-2 rounded-xl text-xs font-bold border border-[#3D3019]"
            >
              {t.login}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRegister('');
              }}
              className="flex-1 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#9c4a32] to-[#1f3a2e] text-[#FFF8E9]"
            >
              {t.register}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

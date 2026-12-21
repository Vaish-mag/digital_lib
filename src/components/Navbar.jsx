import React, { useEffect, useState } from 'react';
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
    portalTagline: 'Student Preparation Portal',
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
    portalTagline: 'छात्र तैयारी पोर्टल',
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
  const [scrolled, setScrolled] = useState(false);
  const t = NAV_LABELS[lang] || NAV_LABELS.en;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
        className="fixed top-0 right-6 z-50 flex items-center gap-2 px-4 py-2.5 bg-[#101C2C] hover:bg-[#10263F] text-[#FAF6EE] text-[11px] font-bold uppercase tracking-[0.15em] shadow-xl transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A5FA8]"
      >
        <Eye className="w-3.5 h-3.5 text-[#8CB4DE]" />
        <span>{t.showNav}</span>
      </button>
    );
  }

  const navLinkBase = darkMode ? 'text-[#FAF6EE]' : 'text-[#101C2C]';
  const utilityBorder = darkMode ? 'border-[#1C3A52]' : 'border-[#D9C69C]';

  const navLinks = [
    { key: 'home', label: t.home, href: '#home', active: activeRoute === 'home', onClick: (e) => handleSectionLink(e, 'home') },
    {
      key: 'news',
      label: t.news,
      href: '/news',
      icon: Newspaper,
      active: activeRoute === 'news' || activeRoute === 'news-detail',
      onClick: (e) => {
        e.preventDefault();
        setMobileMenuOpen(false);
        onNavigateNews();
      },
    },
    { key: 'about', label: t.about, href: '#about', onClick: (e) => handleSectionLink(e, 'about') },
    { key: 'courses', label: t.courses, href: '#courses', onClick: (e) => handleSectionLink(e, 'courses') },
    { key: 'library', label: t.library, href: '#library', onClick: (e) => handleSectionLink(e, 'library') },
    { key: 'testSeries', label: t.testSeries, href: '#apply-test', onClick: (e) => handleSectionLink(e, 'apply-test') },
  ];

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-all duration-300 ${utilityBorder} ${
        darkMode ? 'bg-[#0B1D30]/95' : 'bg-[#FAF6EE]/95'
      }`}
    >
      {/* Thin utility strip */}
      <div className={`hidden md:block border-b ${utilityBorder}`}>
        <div className="editorial-container flex items-center justify-end h-7 text-[10px] font-bold uppercase tracking-[0.2em]">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="flex items-center gap-1.5 hover:text-[#1A5FA8] transition"
          >
            <Globe className="w-3 h-3" />
            <span>{lang === 'en' ? 'हिंदी' : 'ENGLISH'}</span>
          </button>
        </div>
      </div>

      {/* Main masthead row */}
      <div
        className={`editorial-container flex items-center justify-between gap-4 transition-all duration-300 ${
          scrolled ? 'h-16' : 'h-20'
        }`}
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigateHome('home');
          }}
          className="flex items-center gap-3 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A5FA8]"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2F6B4C] to-[#10263F] shadow-sm flex items-center justify-center shrink-0">
            <BookOpen className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="flex flex-col leading-none">
            <span className="hidden md:inline font-serif font-bold text-lg lg:text-xl tracking-tight">
              {t.brand}
            </span>
            <span className="md:hidden font-serif font-bold text-base tracking-tight">
              {t.brandShort}
            </span>
            <span className={`text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.16em] mt-1 ${darkMode ? 'text-[#8CB4DE]' : 'text-[#2F6B4C]'}`}>
              {t.portalTagline}
            </span>
          </span>
        </a>

        {/* Desktop Nav — underline-grow editorial links */}
        <nav className="hidden xl:flex items-center gap-5 2xl:gap-7 text-[13px] font-bold uppercase tracking-wide">
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              onClick={link.onClick}
              data-active={link.active ? 'true' : 'false'}
              className={`underline-grow inline-flex items-center gap-1.5 pb-0.5 transition ${
                link.active ? 'text-[#2F6B4C] dark:text-[#1A5FA8]' : `${navLinkBase} hover:text-[#2F6B4C] dark:hover:text-[#1A5FA8]`
              }`}
            >
              {link.icon ? <link.icon className="w-3.5 h-3.5" /> : null}
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        {/* Action cluster */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <a
            href="#notifications"
            onClick={(e) => handleSectionLink(e, 'notifications')}
            aria-label={t.notifications}
            className={`relative p-2 transition hover:text-[#1A5FA8] ${navLinkBase}`}
          >
            <Bell className="w-4 h-4" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#B91C1C] absolute top-1.5 right-1.5" />
          </a>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle Theme"
            className={`p-2 transition hover:text-[#1A5FA8] ${navLinkBase}`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <span className={`hidden sm:block w-px h-6 mx-1 ${darkMode ? 'bg-[#1C3A52]' : 'bg-[#D9C69C]'}`} />

          <button
            type="button"
            onClick={onOpenLogin}
            className={`hidden sm:inline-flex px-4 py-2 text-xs font-bold uppercase tracking-wide border transition ${
              darkMode
                ? 'border-[#FAF6EE] text-[#FAF6EE] hover:bg-[#FAF6EE] hover:text-[#101C2C]'
                : 'border-[#101C2C] text-[#101C2C] hover:bg-[#101C2C] hover:text-[#FAF6EE]'
            }`}
          >
            {t.login}
          </button>

          <button
            type="button"
            onClick={() => onOpenRegister('')}
            className="hidden sm:inline-flex px-4 py-2 text-xs font-bold uppercase tracking-wide bg-[#1A5FA8] hover:bg-[#101C2C] text-[#FFFFFF] transition"
          >
            {t.register}
          </button>

          <button
            type="button"
            onClick={() => setNavVisible(false)}
            className={`hidden xl:inline-flex items-center gap-1 ml-1 px-2 py-2 text-[10px] font-bold uppercase tracking-wide transition hover:text-[#1A5FA8] ${navLinkBase}`}
            title={t.hideNav}
          >
            <EyeOff className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            className={`xl:hidden p-2 border transition ${utilityBorder} ${navLinkBase}`}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer — full-width editorial list */}
      {mobileMenuOpen && (
        <div
          className={`xl:hidden border-t ${utilityBorder} ${
            darkMode ? 'bg-[#0B1D30] text-[#FAF6EE]' : 'bg-[#FAF6EE] text-[#101C2C]'
          }`}
        >
          <div className="editorial-container py-2">
            {navLinks.map((link, i) => (
              <a
                key={link.key}
                href={link.href}
                onClick={link.onClick}
                className={`flex items-center gap-2 py-3.5 text-base font-serif font-bold ${
                  i !== 0 ? `border-t ${utilityBorder}` : ''
                } ${link.active ? 'text-[#2F6B4C] dark:text-[#1A5FA8]' : ''}`}
              >
                {link.icon ? <link.icon className="w-4 h-4" /> : null}
                <span>{link.label}</span>
              </a>
            ))}

            <div className={`flex items-center gap-2 py-3 border-t ${utilityBorder} sm:hidden`}>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin();
                }}
                className="flex-1 py-2.5 text-xs font-bold uppercase tracking-wide border border-[#101C2C] dark:border-[#FAF6EE]"
              >
                {t.login}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRegister('');
                }}
                className="flex-1 py-2.5 text-xs font-bold uppercase tracking-wide bg-[#1A5FA8] text-[#FFFFFF]"
              >
                {t.register}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className={`md:hidden flex items-center gap-1.5 py-3 text-xs font-bold uppercase tracking-wide border-t ${utilityBorder}`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'हिंदी' : 'ENGLISH'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

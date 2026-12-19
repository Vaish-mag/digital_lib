import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Calendar,
  ExternalLink,
  Newspaper,
  ShieldCheck,
  User,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import {
  formatPublishedDate,
  getRelatedCachedArticles,
  isSafeHttpUrl,
  NEWS_CATEGORIES,
} from '../utils/newsApi';

const DETAIL_TEXT = {
  en: {
    backNews: 'Back to All News',
    backHome: 'Home',
    readOriginal: 'Read Original Article',
    publishedOn: 'Published on',
    sourceLabel: 'Publisher',
    authorLabel: 'Author / Desk',
    copyrightNote:
      'EduBharat displays verified headlines and editorial summaries for exam preparation. Click below to read the complete article on the original publisher’s website.',
    relatedHeading: 'More Current Affairs Bulletins',
    notFoundTitle: 'Article Details Not Found',
    notFoundDesc:
      'This article reference is no longer in the active session. Browse the latest current affairs newsroom to open fresh bulletins.',
    browseAll: 'Browse All News',
    noDesc:
      'Summary preview is not supplied by the feed for this item. Please visit the original publisher link below to read the full report.',
  },
  hi: {
    backNews: 'सभी समाचार पर वापस जाएं',
    backHome: 'मुख्य पृष्ठ',
    readOriginal: 'मूल समाचार पढ़ें (Read Original Article)',
    publishedOn: 'प्रकाशन तिथि',
    sourceLabel: 'प्रकाशक / स्रोत',
    authorLabel: 'लेखक / डेस्क',
    copyrightNote:
      'एजुभारत परीक्षा की तैयारी के लिए सत्यापित शीर्षक और संक्षिप्त सारांश दिखाता है। पूरा लेख मूल प्रकाशक की वेबसाइट पर पढ़ने के लिए नीचे दिए गए लिंक का उपयोग करें।',
    relatedHeading: 'अन्य करेंट अफेयर्स समाचार',
    notFoundTitle: 'समाचार उपलब्ध नहीं',
    notFoundDesc:
      'चुने गए समाचार का विवरण इस सत्र में उपलब्ध नहीं है। ताज़ा करेंट अफेयर्स देखने के लिए मुख्य समाचार विभाग में जाएं।',
    browseAll: 'सभी समाचार देखें',
    noDesc:
      'इस समाचार का संक्षिप्त सारांश फ़ीड में उपलब्ध नहीं है। पूरा समाचार पढ़ने के लिए नीचे दिए गए मूल प्रकाशक लिंक पर क्लिक करें।',
  },
};

export default function NewsDetailPage({
  article = null,
  lang = 'en',
  setLang = () => {},
  darkMode = false,
  setDarkMode = () => {},
  onNavigateHome = () => {},
  onNavigateNews = () => {},
  onSelectArticle = () => {},
  onOpenLogin = () => {},
  onOpenRegister = () => {},
}) {
  const t = DETAIL_TEXT[lang] || DETAIL_TEXT.en;
  const [navVisible, setNavVisible] = useState(true);
  const [imageBroken, setImageBroken] = useState(false);

  const relatedArticles = useMemo(() => {
    if (!article) return [];
    return getRelatedCachedArticles(article.id, article.examCategory, 3);
  }, [article]);

  const getCategoryLabel = (catId) => {
    const found = NEWS_CATEGORIES.find((c) => c.id === catId);
    if (!found) return catId || 'Current Affairs';
    return lang === 'hi' ? found.labelHi : found.label;
  };

  const cardSurface = darkMode
    ? 'bg-[#251D10] text-[#F6EBD5] border-[#4D412A]'
    : 'bg-[#FFF8E9] text-[#3D3019] border-[#D9C8A5]';

  const subSurface = darkMode
    ? 'bg-[#1B150B] text-[#F6EBD5] border-[#4D412A]'
    : 'bg-[#F6EBD5]/80 text-[#3D3019] border-[#D9C8A5]';

  const mutedText = darkMode ? 'text-[#D9C8A5]' : 'text-[#5D5137]';

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? 'khadi-dark-bg text-[#F6EBD5]' : 'khadi-weave-bg text-[#3D3019]'
      }`}
    >
      <Navbar
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        navVisible={navVisible}
        setNavVisible={setNavVisible}
        activeRoute="news-detail"
        onNavigateHome={onNavigateHome}
        onNavigateNews={onNavigateNews}
        onOpenLogin={onOpenLogin}
        onOpenRegister={onOpenRegister}
      />

      <main className="khadi-container py-6 sm:py-8 space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onNavigateNews}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-bold transition hover:border-[#C69B42] ${cardSurface}`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.backNews}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateHome('home')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-bold transition hover:border-[#C69B42] ${cardSurface}`}
          >
            <span>{t.backHome}</span>
          </button>
        </div>

        {!article ? (
          <div className={`rounded-3xl border p-8 sm:p-12 text-center space-y-4 ${cardSurface}`}>
            <Newspaper className="w-10 h-10 text-[#C69B42] mx-auto" />
            <h1 className="font-serif text-2xl font-bold">{t.notFoundTitle}</h1>
            <p className={`text-sm max-w-lg mx-auto ${mutedText}`}>{t.notFoundDesc}</p>
            <button
              type="button"
              onClick={onNavigateNews}
              className="px-6 py-2.5 rounded-full bg-[#3D3019] text-[#FFF8E9] text-xs font-bold"
            >
              {t.browseAll}
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <article className={`lg:col-span-8 rounded-3xl border overflow-hidden shadow-sm ${cardSurface}`}>
              {/* Hero Media */}
              <div className="relative aspect-[16/9] max-h-[420px] w-full bg-[#3D3019] overflow-hidden">
                {article.media?.image_url && !imageBroken ? (
                  <>
                    <img
                      src={article.media.image_url}
                      alt={article.title}
                      onError={() => setImageBroken(true)}
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#2A200F]/70 via-transparent to-transparent"
                    />
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#3D3019] to-[#66603A] text-[#FFF8E9]">
                    <Newspaper className="w-12 h-12 text-[#C69B42] mb-2" />
                    <span className="text-xs font-bold uppercase tracking-widest text-[#F3D79B]">
                      {getCategoryLabel(article.examCategory)}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="px-3 py-1 rounded-full bg-[#66603A] text-[#FFF8E9]">
                    {getCategoryLabel(article.examCategory)}
                  </span>
                  <span className="px-3 py-1 rounded-full border border-[#D9C8A5] dark:border-[#4D412A]">
                    {article.language === 'hi' ? 'हिंदी' : 'English'}
                  </span>
                </div>

                <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug">
                  {article.title}
                </h1>

                {/* Attribution Row */}
                <div className={`p-4 rounded-2xl border grid sm:grid-cols-3 gap-3 text-xs ${subSurface}`}>
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#C69B42] shrink-0" />
                    <div className="min-w-0">
                      <div className={`text-[10px] font-bold uppercase ${mutedText}`}>{t.sourceLabel}</div>
                      <div className="font-bold truncate">{article.source?.name || 'News Desk'}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#C69B42] shrink-0" />
                    <div className="min-w-0">
                      <div className={`text-[10px] font-bold uppercase ${mutedText}`}>{t.publishedOn}</div>
                      <div className="font-bold truncate">
                        {formatPublishedDate(article.published_at, lang) || 'Recent'}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-[#C69B42] shrink-0" />
                    <div className="min-w-0">
                      <div className={`text-[10px] font-bold uppercase ${mutedText}`}>{t.authorLabel}</div>
                      <div className="font-bold truncate">
                        {article.creator?.length ? article.creator.join(', ') : article.source?.name || 'Editorial Desk'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Available Summary */}
                <div className="space-y-3 text-sm sm:text-base leading-relaxed">
                  <p>{article.meta_description || t.noDesc}</p>
                </div>

                {/* Copyright attribution & Read Original Publisher CTA */}
                <div className={`p-4 rounded-2xl border space-y-3 ${subSurface}`}>
                  <div className="flex items-start gap-2 text-xs">
                    <ShieldCheck className="w-4 h-4 text-[#C69B42] shrink-0 mt-0.5" />
                    <p className={mutedText}>{t.copyrightNote}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {isSafeHttpUrl(article.url) && (
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3D3019] hover:bg-[#524123] text-[#FFF8E9] text-xs font-extrabold border border-[#C69B42]/70 shadow-sm transition"
                      >
                        <span>{t.readOriginal}</span>
                        <ExternalLink className="w-4 h-4 text-[#C69B42]" />
                      </a>
                    )}

                    {isSafeHttpUrl(article.source?.url) && (
                      <a
                        href={article.source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#66603A] dark:text-[#C69B42] hover:underline"
                      >
                        <span>{article.source?.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>

            {/* Sidebar: Related Current Affairs */}
            <aside className={`lg:col-span-4 rounded-3xl border p-5 sm:p-6 space-y-4 ${cardSurface}`}>
              <div className="flex items-center justify-between border-b border-[#D9C8A5] dark:border-[#4D412A] pb-3">
                <h2 className="font-serif text-lg font-bold">{t.relatedHeading}</h2>
                <button
                  type="button"
                  onClick={onNavigateNews}
                  className="text-xs font-bold text-[#66603A] dark:text-[#C69B42] hover:underline"
                >
                  {t.browseAll}
                </button>
              </div>

              {relatedArticles.length === 0 ? (
                <p className={`text-xs ${mutedText}`}>{t.notFoundDesc}</p>
              ) : (
                <div className="space-y-3">
                  {relatedArticles.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => {
                        setImageBroken(false);
                        onSelectArticle(rel);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`w-full text-left p-3.5 rounded-2xl border space-y-1.5 transition hover:border-[#C69B42] ${subSurface}`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-bold">
                        <span className="text-[#66603A] dark:text-[#C69B42]">
                          {getCategoryLabel(rel.examCategory)}
                        </span>
                        <span className={mutedText}>{formatPublishedDate(rel.published_at, lang)}</span>
                      </div>
                      <div className="font-serif text-sm font-bold leading-snug line-clamp-2">
                        {rel.title}
                      </div>
                      <div className={`text-[11px] font-semibold ${mutedText}`}>
                        {rel.source?.name}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}

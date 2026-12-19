import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Calendar,
  Filter,
  Globe,
  Loader2,
  Newspaper,
  RefreshCw,
  Search,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import {
  deduplicateClientArticles,
  fetchNewsFromBackend,
  formatPublishedDate,
  NEWS_CATEGORIES,
  NEWS_LANGUAGES,
} from '../utils/newsApi';

const NEWS_PAGE_TEXT = {
  en: {
    backHome: 'Back to Home',
    eyebrow: 'BILINGUAL CURRENT AFFAIRS DESK',
    title: 'Latest News & Current Affairs',
    subtitle:
      'Curated national, international, banking, economy, science & tech, defence, environment, education, and Maharashtra bulletins tailored for competitive exams.',
    searchPlaceholder: 'Search headlines, topics, policies, or press Enter for live search...',
    searchBtn: 'Search',
    clearBtn: 'Clear',
    featuredBadge: 'Featured Current Affairs',
    readMore: 'Read More',
    loadMore: 'Load More Bulletins',
    loadingMore: 'Loading more...',
    loadingInitial: 'Fetching curated exam current affairs...',
    noResults: 'No articles matched the active filters.',
    resetFilters: 'Reset Filters',
    refreshFeed: 'Refresh Feed',
    sourceTagLive: 'Live Feed',
    sourceTagCache: 'Cached Feed',
    sourceTagFallback: 'Reference Bulletins',
    noDesc: 'Open this bulletin to view source details and the original publisher article.',
    articlesShown: 'articles shown',
  },
  hi: {
    backHome: 'मुख्य पृष्ठ पर जाएं',
    eyebrow: 'द्विभाषी करेंट अफेयर्स डेस्क',
    title: 'ताज़ा समाचार व करेंट अफेयर्स',
    subtitle:
      'प्रतियोगी परीक्षाओं के लिए उपयोगी राष्ट्रीय, अंतरराष्ट्रीय, बैंकिंग, अर्थव्यवस्था, विज्ञान व प्रौद्योगिकी, रक्षा, पर्यावरण, शिक्षा और महाराष्ट्र से जुड़े अद्यतन समाचार।',
    searchPlaceholder: 'समाचार, विषय या कीवर्ड खोजें (लाइव खोज के लिए Enter दबाएं)...',
    searchBtn: 'खोजें',
    clearBtn: 'हटाएं',
    featuredBadge: 'प्रमुख करेंट अफेयर्स',
    readMore: 'आगे पढ़ें',
    loadMore: 'और समाचार देखें',
    loadingMore: 'और समाचार लोड हो रहे हैं...',
    loadingInitial: 'परीक्षा-उपयोगी करेंट अफेयर्स लोड हो रहे हैं...',
    noResults: 'चुने गए फिल्टर के अनुसार कोई समाचार नहीं मिला।',
    resetFilters: 'फिल्टर रीसेट करें',
    refreshFeed: 'ताज़ा करें',
    sourceTagLive: 'लाइव फ़ीड',
    sourceTagCache: 'कैश्ड फ़ीड',
    sourceTagFallback: 'संदर्भ बुलेटिन',
    noDesc: 'मूल समाचार व स्रोत जानकारी देखने के लिए आगे पढ़ें पर क्लिक करें।',
    articlesShown: 'समाचार उपलब्ध',
  },
};

export default function NewsPage({
  lang = 'en',
  setLang = () => {},
  darkMode = false,
  setDarkMode = () => {},
  onNavigateHome = () => {},
  onSelectArticle = () => {},
  onOpenLogin = () => {},
  onOpenRegister = () => {},
  initialArticles = null,
  onArticlesLoaded = () => {},
}) {
  const t = NEWS_PAGE_TEXT[lang] || NEWS_PAGE_TEXT.en;

  const [navVisible, setNavVisible] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [searchInput, setSearchInput] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');

  const [articles, setArticles] = useState(() =>
    Array.isArray(initialArticles) ? initialArticles : [],
  );
  const [nextPage, setNextPage] = useState(null);
  const [feedSource, setFeedSource] = useState('live');
  const [warningMsg, setWarningMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [brokenImages, setBrokenImages] = useState({});

  const loadNews = async ({
    category = selectedCategory,
    newsLang = selectedLanguage,
    q = submittedSearch,
    page = '',
    append = false,
    forceRefresh = false,
  } = {}) => {
    if (append) setLoadingMore(true);
    else setLoading(true);
    setErrorMsg('');

    try {
      const data = await fetchNewsFromBackend({
        category,
        lang: newsLang,
        q,
        page,
        size: 10,
        forceRefresh,
      });

      setFeedSource(data.source || 'live');
      setWarningMsg(data.warning || '');
      setNextPage(data.next_page || null);

      if (append) {
        setArticles((prev) => deduplicateClientArticles([...prev, ...(data.results || [])]));
      } else {
        const cleanList = deduplicateClientArticles(data.results || []);
        setArticles(cleanList);
        if (category === 'all' && newsLang === 'all' && !q) {
          onArticlesLoaded(data);
        }
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to load news right now.');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  // Load when category, language filter, or submitted backend search changes
  useEffect(() => {
    loadNews({
      category: selectedCategory,
      newsLang: selectedLanguage,
      q: submittedSearch,
      page: '',
      append: false,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, selectedLanguage, submittedSearch]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSubmittedSearch(searchInput.trim());
  };

  // Instant local filtering on already-fetched results while user types (without extra API calls!)
  const displayedArticles = useMemo(() => {
    const q = searchInput.trim().toLowerCase();
    return articles.filter((item) => {
      if (selectedLanguage !== 'all' && item.language !== selectedLanguage) return false;
      if (selectedCategory !== 'all' && item.examCategory !== selectedCategory) {
        // When backend returned articles specifically for selectedCategory, keep them unless mismatch
        if (item.examCategory && item.examCategory !== selectedCategory && submittedSearch === '') {
          // Keep articles fetched under that category query if category matches OR relax when backend matched query
          return true;
        }
      }
      if (!q) return true;
      const hay = `${item.title || ''} ${item.meta_description || ''} ${item.source?.name || ''} ${item.examCategoryLabel || ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [articles, searchInput, selectedLanguage, selectedCategory, submittedSearch]);

  const featuredArticle = displayedArticles[0] || null;
  const gridArticles = displayedArticles.slice(1);

  const getCategoryLabel = (catId) => {
    const found = NEWS_CATEGORIES.find((c) => c.id === catId);
    if (!found) return catId || 'National';
    return lang === 'hi' ? found.labelHi : found.label;
  };

  const cardSurface = darkMode
    ? 'bg-[#251D10] text-[#F6EBD5] border-[#4D412A]'
    : 'bg-[#FFF8E9] text-[#3D3019] border-[#D9C8A5]';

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
        activeRoute="news"
        onNavigateHome={onNavigateHome}
        onNavigateNews={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onOpenLogin={onOpenLogin}
        onOpenRegister={onOpenRegister}
      />

      <main className="khadi-container py-6 sm:py-8 space-y-6">
        {/* A. Page Header & Search */}
        <section className={`rounded-3xl border p-6 sm:p-8 shadow-sm space-y-5 ${cardSurface}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigateHome('home')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#D9C8A5] dark:border-[#4D412A] text-xs font-bold hover:border-[#C69B42] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t.backHome}</span>
            </button>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#F6EBD5] dark:bg-[#1B150B] border border-[#D9C8A5] dark:border-[#4D412A]">
                {feedSource === 'live'
                  ? t.sourceTagLive
                  : feedSource === 'cache'
                    ? t.sourceTagCache
                    : t.sourceTagFallback}
              </span>
              <button
                type="button"
                onClick={() =>
                  loadNews({
                    category: selectedCategory,
                    newsLang: selectedLanguage,
                    q: submittedSearch,
                    page: '',
                    append: false,
                    forceRefresh: true,
                  })
                }
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#3D3019] text-[#FFF8E9] hover:bg-[#524123] transition"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-[#C69B42] ${loading ? 'animate-spin' : ''}`} />
                <span>{t.refreshFeed}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-2 max-w-3xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#66603A] dark:text-[#C69B42]">
                <Newspaper className="w-4 h-4" />
                <span>{t.eyebrow}</span>
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">{t.title}</h1>
              <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>{t.subtitle}</p>
            </div>

            <form onSubmit={handleSearchSubmit} className="w-full lg:w-[440px] flex gap-2 shrink-0">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#66603A] dark:text-[#C69B42] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className={`w-full pl-10 pr-3 py-2.5 rounded-2xl border text-xs font-semibold outline-none focus:border-[#C69B42] ${
                    darkMode
                      ? 'bg-[#1B150B] text-[#F6EBD5] border-[#4D412A]'
                      : 'bg-[#F6EBD5]/60 text-[#3D3019] border-[#D9C8A5]'
                  }`}
                />
              </div>
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput('');
                    setSubmittedSearch('');
                  }}
                  className="px-3.5 py-2.5 rounded-2xl border border-[#D9C8A5] dark:border-[#4D412A] text-xs font-bold"
                >
                  {t.clearBtn}
                </button>
              )}
              <button
                type="submit"
                className="px-4 py-2.5 rounded-2xl bg-[#3D3019] hover:bg-[#524123] text-[#FFF8E9] text-xs font-bold shrink-0 transition"
              >
                {t.searchBtn}
              </button>
            </form>
          </div>

          {/* B. Category Filters & C. Language Filters */}
          <div className="pt-2 border-t border-[#D9C8A5]/60 dark:border-[#4D412A] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#66603A] dark:text-[#C69B42]">
                <Filter className="w-3.5 h-3.5" />
                <span>
                  {displayedArticles.length} {t.articlesShown}
                </span>
              </div>

              {/* Language Filter */}
              <div className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#C69B42]" />
                {NEWS_LANGUAGES.map((l) => {
                  const active = selectedLanguage === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setSelectedLanguage(l.id)}
                      className={`px-3 py-1 rounded-full text-xs font-bold border transition ${
                        active
                          ? 'bg-[#C69B42] text-[#2A200F] border-[#C69B42]'
                          : 'border-[#D9C8A5] dark:border-[#4D412A] hover:border-[#C69B42]'
                      }`}
                    >
                      {l.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 khadi-scrollbar">
              {NEWS_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border whitespace-nowrap transition ${
                      active
                        ? 'bg-[#3D3019] text-[#FFF8E9] border-[#3D3019]'
                        : 'border-[#D9C8A5] dark:border-[#4D412A] hover:border-[#C69B42]'
                    }`}
                  >
                    {lang === 'hi' ? cat.labelHi : cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {warningMsg && (
            <div className="p-3 rounded-2xl border border-[#C69B42]/60 bg-[#C69B42]/15 text-xs font-semibold">
              {warningMsg}
            </div>
          )}
          {errorMsg && (
            <div className="p-3 rounded-2xl border border-rose-500/50 bg-rose-500/10 text-xs font-semibold text-rose-700 dark:text-rose-300">
              {errorMsg}
            </div>
          )}
        </section>

        {/* Loading State */}
        {loading ? (
          <div className={`rounded-3xl border p-10 text-center space-y-3 ${cardSurface}`}>
            <Loader2 className="w-8 h-8 text-[#C69B42] animate-spin mx-auto" />
            <p className="text-sm font-bold">{t.loadingInitial}</p>
          </div>
        ) : displayedArticles.length === 0 ? (
          <div className={`rounded-3xl border p-10 text-center space-y-4 ${cardSurface}`}>
            <Newspaper className="w-10 h-10 text-[#C69B42] mx-auto" />
            <p className="font-serif text-lg font-bold">{t.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedLanguage('all');
                setSearchInput('');
                setSubmittedSearch('');
              }}
              className="px-5 py-2.5 rounded-full bg-[#3D3019] text-[#FFF8E9] text-xs font-bold"
            >
              {t.resetFilters}
            </button>
          </div>
        ) : (
          <>
            {/* D. Featured News Card */}
            {featuredArticle && (
              <article
                onClick={() => onSelectArticle(featuredArticle)}
                className={`rounded-3xl border shadow-sm overflow-hidden grid lg:grid-cols-12 cursor-pointer group transition hover:shadow-md ${cardSurface}`}
              >
                <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px] bg-[#3D3019] overflow-hidden">
                  {featuredArticle.media?.image_url && !brokenImages[featuredArticle.id] ? (
                    <>
                      <img
                        src={featuredArticle.media.image_url}
                        alt={featuredArticle.title}
                        loading="eager"
                        onError={() =>
                          setBrokenImages((prev) => ({
                            ...prev,
                            [featuredArticle.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#2A200F]/70 via-transparent to-transparent"
                      />
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#3D3019] to-[#66603A] text-[#FFF8E9]">
                      <Newspaper className="w-10 h-10 text-[#C69B42] mb-2" />
                      <span className="text-xs font-bold uppercase tracking-wider text-[#C69B42]">
                        {getCategoryLabel(featuredArticle.examCategory)}
                      </span>
                    </div>
                  )}

                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#C69B42] text-[#2A200F] text-[11px] font-extrabold shadow">
                    {t.featuredBadge}
                  </span>
                </div>

                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#66603A] text-[#FFF8E9]">
                        {getCategoryLabel(featuredArticle.examCategory)}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full border border-[#D9C8A5] dark:border-[#4D412A]">
                        {featuredArticle.language === 'hi' ? 'हिंदी' : 'English'}
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-snug group-hover:text-[#66603A] dark:group-hover:text-[#C69B42] transition-colors">
                      {featuredArticle.title}
                    </h2>

                    <p className={`text-sm leading-relaxed ${mutedText}`}>
                      {featuredArticle.meta_description || t.noDesc}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#D9C8A5]/60 dark:border-[#4D412A]">
                    <div className={`flex flex-wrap items-center gap-4 text-xs font-semibold ${mutedText}`}>
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-[#C69B42]" />
                        <span>{featuredArticle.source?.name || 'News Desk'}</span>
                      </span>
                      {featuredArticle.published_at && (
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#66603A] dark:text-[#C69B42]" />
                          <span>{formatPublishedDate(featuredArticle.published_at, lang)}</span>
                        </span>
                      )}
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#3D3019] text-[#FFF8E9] text-xs font-bold">
                      <span>{t.readMore}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#C69B42]" />
                    </span>
                  </div>
                </div>
              </article>
            )}

            {/* E. Responsive Grid of News Cards */}
            {gridArticles.length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {gridArticles.map((article) => {
                  const img = article.media?.image_url;
                  const validImg = Boolean(img) && !brokenImages[article.id];
                  return (
                    <article
                      key={article.id}
                      onClick={() => onSelectArticle(article)}
                      className={`rounded-3xl border overflow-hidden flex flex-col justify-between shadow-sm cursor-pointer group transition hover:-translate-y-1 hover:shadow-md ${cardSurface}`}
                    >
                      <div>
                        <div className="relative aspect-[16/9] bg-[#3D3019] overflow-hidden">
                          {validImg ? (
                            <img
                              src={img}
                              alt={article.title}
                              loading="lazy"
                              onError={() =>
                                setBrokenImages((prev) => ({
                                  ...prev,
                                  [article.id]: true,
                                }))
                              }
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#3D3019] to-[#66603A] text-[#FFF8E9]">
                              <Newspaper className="w-8 h-8 text-[#C69B42] mb-1.5" />
                              <span className="text-[11px] font-bold uppercase tracking-wider text-[#F3D79B]">
                                {getCategoryLabel(article.examCategory)}
                              </span>
                            </div>
                          )}
                          <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#2A200F]/85 text-[#FFF8E9] border border-[#C69B42]/50 text-[10px] font-bold">
                            {article.language === 'hi' ? 'हिंदी' : 'English'}
                          </span>
                        </div>

                        <div className="p-5 space-y-2.5">
                          <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#F6EBD5] dark:bg-[#1B150B] border border-[#D9C8A5] dark:border-[#4D412A] text-[#66603A] dark:text-[#C69B42]">
                              {getCategoryLabel(article.examCategory)}
                            </span>
                            {article.published_at && (
                              <span className={mutedText}>
                                {formatPublishedDate(article.published_at, lang)}
                              </span>
                            )}
                          </div>

                          <h3 className="font-serif text-lg font-bold leading-snug line-clamp-3 group-hover:text-[#66603A] dark:group-hover:text-[#C69B42] transition-colors">
                            {article.title}
                          </h3>

                          <p className={`text-xs leading-relaxed line-clamp-3 ${mutedText}`}>
                            {article.meta_description || t.noDesc}
                          </p>
                        </div>
                      </div>

                      <div className="px-5 py-3.5 border-t border-[#D9C8A5]/60 dark:border-[#4D412A] flex items-center justify-between gap-2 text-xs">
                        <span className={`font-semibold truncate ${mutedText}`}>
                          {article.source?.name || 'News Desk'}
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-[#3D3019] dark:text-[#C69B42] shrink-0">
                          <span>{t.readMore}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* F. Load More via next_page Cursor */}
            {nextPage && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  disabled={loadingMore}
                  onClick={() =>
                    loadNews({
                      category: selectedCategory,
                      newsLang: selectedLanguage,
                      q: submittedSearch,
                      page: nextPage,
                      append: true,
                    })
                  }
                  className="px-6 py-3 rounded-full bg-[#3D3019] hover:bg-[#524123] disabled:opacity-60 text-[#FFF8E9] text-xs font-extrabold border border-[#C69B42]/60 inline-flex items-center gap-2 shadow-sm transition"
                >
                  {loadingMore ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[#C69B42]" />
                      <span>{t.loadingMore}</span>
                    </>
                  ) : (
                    <>
                      <span>{t.loadMore}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#C69B42]" />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

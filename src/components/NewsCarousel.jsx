import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Newspaper,
  Calendar,
  ArrowUpRight,
  Building2,
  Sparkles,
} from 'lucide-react';
import {
  fetchNewsFromBackend,
  formatPublishedDate,
  NEWS_CATEGORIES,
} from '../utils/newsApi';

const CAROUSEL_TEXT = {
  en: {
    label: 'Latest News & Current Affairs',
    subBadge: 'Exam-Focused Bilingual Digest',
    viewAll: 'View All News',
    readBrief: 'Read Article Summary',
    loading: 'Curating latest exam-relevant current affairs...',
    prev: 'Previous news slide',
    next: 'Next news slide',
    fallbackNote: 'Reference Current Affairs Bulletin',
    noDesc: 'Click to read headline details, source summary, and verified publisher link.',
  },
  mr: {
    label: 'ताज्या बातम्या व चालू घडामोडी',
    subBadge: 'स्पर्धा परीक्षा विशेष द्विभाषिक संक्षेप',
    viewAll: 'सर्व बातम्या पहा',
    readBrief: 'सविस्तर सारांश वाचा',
    loading: 'परीक्षाभिमुख चालू घडामोडी लोड होत आहेत...',
    prev: 'मागील बातमी',
    next: 'पुढील बातमी',
    fallbackNote: 'संदर्भ चालू घडामोडी बुलेटिन',
    noDesc: 'मूळ बातमीचा सारांश व संदर्भ लिंक पाहण्यासाठी येथे क्लिक करा.',
  },
};

export default function NewsCarousel({
  lang = 'en',
  darkMode = false,
  onSelectArticle = () => {},
  onViewAllNews = () => {},
  initialArticles = null,
  onArticlesLoaded = () => {},
}) {
  const t = CAROUSEL_TEXT[lang] || CAROUSEL_TEXT.en;
  const [articles, setArticles] = useState(() =>
    Array.isArray(initialArticles) ? initialArticles : [],
  );
  const [loading, setLoading] = useState(!Array.isArray(initialArticles));
  const [sourceMode, setSourceMode] = useState('live');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [brokenImages, setBrokenImages] = useState({});
  const touchStartXRef = useRef(null);

  useEffect(() => {
    let active = true;

    async function loadCarouselNews() {
      if (Array.isArray(initialArticles) && initialArticles.length > 0) {
        setArticles(initialArticles);
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const data = await fetchNewsFromBackend({ category: 'all', lang: 'all', size: 10 });
        if (!active) return;
        const valid = (data.results || []).filter((item) => item && item.title && item.url);
        setArticles(valid);
        setSourceMode(data.source || 'live');
        onArticlesLoaded(data);
      } catch {
        if (!active) return;
        setArticles([]);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCarouselNews();
    return () => {
      active = false;
    };
  }, [initialArticles, onArticlesLoaded]);

  // Prioritize active UI language first while retaining bilingual coverage
  const slides = useMemo(() => {
    const valid = articles.filter((a) => a && a.title && a.url);
    if (valid.length === 0) return [];
    const preferred = valid.filter((a) => a.language === lang);
    const others = valid.filter((a) => a.language !== lang);
    return [...preferred, ...others].slice(0, 8);
  }, [articles, lang]);

  useEffect(() => {
    if (activeIndex >= slides.length && slides.length > 0) {
      setActiveIndex(0);
    }
  }, [slides.length, activeIndex]);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  const goPrev = (e) => {
    e?.stopPropagation();
    if (slides.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = (e) => {
    e?.stopPropagation();
    if (slides.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches?.[0]?.clientX ?? null;
    if (endX === null) return;
    const diff = touchStartXRef.current - endX;
    touchStartXRef.current = null;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  const getCategoryLabel = (catId) => {
    const found = NEWS_CATEGORIES.find((c) => c.id === catId);
    if (!found) return catId || 'Current Affairs';
    return lang === 'mr' ? found.labelMr : found.label;
  };

  const activeSlide = slides[activeIndex] || null;

  const surfaceClass = darkMode
    ? 'bg-[#251D10] text-[#F6EBD5] border-[#4D412A]'
    : 'bg-[#FFF8E9] text-[#3D3019] border-[#D9C8A5]';

  const mutedTextClass = darkMode ? 'text-[#D9C8A5]' : 'text-[#5D5137]';

  if (loading && slides.length === 0) {
    return (
      <section aria-label={t.label} className="khadi-container pt-4 pb-2">
        <div
          className={`rounded-3xl border shadow-sm overflow-hidden min-h-[280px] md:h-[340px] flex flex-col justify-center p-6 sm:p-8 ${surfaceClass}`}
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#66603A]">
            <Newspaper className="w-4 h-4 text-[#C69B42] animate-pulse" />
            <span>{t.loading}</span>
          </div>
          <div className="mt-4 grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-3">
              <div className="h-4 w-36 rounded-full bg-[#D9C8A5]/45 animate-pulse" />
              <div className="h-8 w-full rounded-xl bg-[#D9C8A5]/45 animate-pulse" />
              <div className="h-8 w-4/5 rounded-xl bg-[#D9C8A5]/35 animate-pulse" />
              <div className="h-4 w-2/3 rounded-lg bg-[#D9C8A5]/35 animate-pulse" />
            </div>
            <div className="md:col-span-5 h-44 md:h-60 rounded-2xl bg-[#D9C8A5]/40 animate-pulse" />
          </div>
        </div>
      </section>
    );
  }

  if (!activeSlide) {
    return null;
  }

  const imageUrl = activeSlide.media?.image_url;
  const hasValidImage = Boolean(imageUrl) && !brokenImages[activeSlide.id];

  return (
    <section aria-label={t.label} className="khadi-container pt-4 pb-2">
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`rounded-3xl border shadow-md overflow-hidden transition-colors ${surfaceClass}`}
      >
        {/* Top Strip */}
        <div
          className={`px-4 sm:px-6 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 ${
            darkMode ? 'border-[#4D412A] bg-[#1E170C]' : 'border-[#D9C8A5] bg-[#F6EBD5]/75'
          }`}
        >
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#3D3019] text-[#C69B42] text-[11px] font-bold tracking-wide uppercase">
              <Sparkles className="w-3 h-3" />
              <span>{t.label}</span>
            </span>
            <span className={`hidden sm:inline text-xs font-medium ${mutedTextClass}`}>
              {t.subBadge}
            </span>
            {sourceMode === 'fallback' && (
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border border-[#C69B42]/60 text-[#66603A] dark:text-[#C69B42]">
                {t.fallbackNote}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onViewAllNews}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#C69B42] hover:bg-[#B58932] text-[#2A200F] text-xs font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3D3019]"
            >
              <span>{t.viewAll}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Main Two-Column Clickable Slide (300-380px on desktop) */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => onSelectArticle(activeSlide)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectArticle(activeSlide);
            }
          }}
          className="relative grid grid-cols-1 md:grid-cols-12 md:h-[320px] lg:h-[348px] cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C69B42]"
        >
          {/* Left Column: Text Details */}
          <div className="md:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-4 relative z-10">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                <span className="px-2.5 py-0.5 rounded-full bg-[#66603A] text-[#FFF8E9]">
                  {getCategoryLabel(activeSlide.examCategory)}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full border ${
                    darkMode
                      ? 'border-[#C69B42]/50 text-[#C69B42]'
                      : 'border-[#D9C8A5] bg-[#F6EBD5] text-[#3D3019]'
                  }`}
                >
                  {activeSlide.language === 'mr' ? 'मराठी' : 'English'}
                </span>
              </div>

              <h2 className="font-serif text-xl sm:text-2xl lg:text-[27px] font-bold leading-snug line-clamp-3 group-hover:text-[#66603A] dark:group-hover:text-[#C69B42] transition-colors">
                {activeSlide.title}
              </h2>

              <p className={`text-xs sm:text-sm leading-relaxed line-clamp-3 ${mutedTextClass}`}>
                {activeSlide.meta_description || t.noDesc}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#D9C8A5]/60 dark:border-[#4D412A]">
              <div className={`flex flex-wrap items-center gap-3 text-xs font-semibold ${mutedTextClass}`}>
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#C69B42]" />
                  <span>{activeSlide.source?.name || 'News Desk'}</span>
                </span>
                {activeSlide.published_at && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#66603A] dark:text-[#C69B42]" />
                    <span>{formatPublishedDate(activeSlide.published_at, lang)}</span>
                  </span>
                )}
              </div>

              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#3D3019] dark:text-[#C69B42] group-hover:translate-x-0.5 transition-transform">
                <span>{t.readBrief}</span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Right Column: Image with Olive/Brown Overlay & Graceful Fallback */}
          <div className="md:col-span-5 relative h-52 sm:h-60 md:h-full overflow-hidden bg-[#3D3019]">
            {hasValidImage ? (
              <>
                <img
                  src={imageUrl}
                  alt={activeSlide.title}
                  loading={activeIndex === 0 ? 'eager' : 'lazy'}
                  fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
                  onError={() =>
                    setBrokenImages((prev) => ({
                      ...prev,
                      [activeSlide.id]: true,
                    }))
                  }
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#3D3019]/85 via-[#66603A]/35 to-[#3D3019]/20"
                />
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#3D3019] via-[#544A28] to-[#66603A] text-[#FFF8E9]">
                <div className="w-14 h-14 rounded-2xl border border-[#C69B42]/70 bg-[#2A200F]/60 flex items-center justify-center mb-3">
                  <Newspaper className="w-7 h-7 text-[#C69B42]" />
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#C69B42]">
                  {getCategoryLabel(activeSlide.examCategory)}
                </div>
                <div className="font-serif text-sm font-semibold mt-1 text-[#F6EBD5] line-clamp-2 max-w-xs">
                  {activeSlide.source?.name || 'EduBharat Current Affairs'}
                </div>
              </div>
            )}

            {/* Overlay Source Pill on Image */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
              <span className="px-2.5 py-1 rounded-full bg-[#2A200F]/85 text-[#FFF8E9] border border-[#C69B42]/50 text-[11px] font-semibold truncate max-w-[75%]">
                {activeSlide.source?.name || 'EduBharat Desk'}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#C69B42] text-[#2A200F] text-[10px] font-extrabold">
                {activeIndex + 1} / {slides.length}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Controls: Prev / Pagination Dots / Next */}
        {slides.length > 1 && (
          <div
            className={`px-4 sm:px-6 py-2.5 border-t flex items-center justify-between gap-3 ${
              darkMode ? 'border-[#4D412A] bg-[#1E170C]' : 'border-[#D9C8A5] bg-[#F6EBD5]/55'
            }`}
          >
            <div className="flex items-center gap-1.5 flex-wrap">
              {slides.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Slide ${idx + 1}: ${slide.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIndex(idx);
                    }}
                    className={`h-2 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C69B42] ${
                      isActive
                        ? 'w-7 bg-[#3D3019] dark:bg-[#C69B42]'
                        : 'w-2 bg-[#D9C8A5] hover:bg-[#66603A]'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label={t.prev}
                className={`p-1.5 rounded-full border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C69B42] ${
                  darkMode
                    ? 'border-[#4D412A] hover:bg-[#3D3019] text-[#F6EBD5]'
                    : 'border-[#D9C8A5] bg-[#FFF8E9] hover:bg-[#3D3019] hover:text-[#FFF8E9] text-[#3D3019]'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={t.next}
                className={`p-1.5 rounded-full border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C69B42] ${
                  darkMode
                    ? 'border-[#4D412A] hover:bg-[#3D3019] text-[#F6EBD5]'
                    : 'border-[#D9C8A5] bg-[#FFF8E9] hover:bg-[#3D3019] hover:text-[#FFF8E9] text-[#3D3019]'
                }`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

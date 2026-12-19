// Shared client-side news utilities, category config, and lightweight session cache
// Calls only our secure backend endpoint `/api/news` (never NewsData directly).

export const NEWS_CATEGORIES = [
  { id: 'all', label: 'All', labelHi: 'सभी' },
  { id: 'national', label: 'National', labelHi: 'राष्ट्रीय' },
  { id: 'international', label: 'International', labelHi: 'अंतरराष्ट्रीय' },
  { id: 'economy', label: 'Economy', labelHi: 'अर्थव्यवस्था' },
  { id: 'banking', label: 'Banking', labelHi: 'बैंकिंग' },
  { id: 'science-tech', label: 'Science & Technology', labelHi: 'विज्ञान व प्रौद्योगिकी' },
  { id: 'defence', label: 'Defence', labelHi: 'रक्षा' },
  { id: 'environment', label: 'Environment', labelHi: 'पर्यावरण' },
  { id: 'maharashtra', label: 'Maharashtra', labelHi: 'महाराष्ट्र' },
  { id: 'education', label: 'Education', labelHi: 'शिक्षा' },
];

export const NEWS_LANGUAGES = [
  { id: 'all', label: 'All Languages', short: 'All' },
  { id: 'en', label: 'English', short: 'EN' },
  { id: 'hi', label: 'हिंदी', short: 'हिंदी' },
];

const CLIENT_CACHE_TTL_MS = 5 * 60 * 1000;
const clientCache = new Map();
const SESSION_ARTICLES_KEY = 'edubharat_news_articles_v1';

export function isSafeHttpUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function formatPublishedDate(isoString, uiLang = 'en') {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  try {
    return new Intl.DateTimeFormat(uiLang === 'hi' ? 'hi-IN' : 'en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

export function deduplicateClientArticles(list = []) {
  const seenIds = new Set();
  const seenUrls = new Set();
  const seenTitles = new Set();
  const out = [];

  for (const item of list) {
    if (!item || !item.title || !isSafeHttpUrl(item.url)) continue;
    const idKey = String(item.id || '');
    const urlKey = item.url.split('?')[0].replace(/\/+$/, '').toLowerCase();
    const titleKey = item.title.toLowerCase().trim();

    if ((idKey && seenIds.has(idKey)) || seenUrls.has(urlKey) || seenTitles.has(titleKey)) {
      continue;
    }
    if (idKey) seenIds.add(idKey);
    seenUrls.add(urlKey);
    seenTitles.add(titleKey);
    out.push(item);
  }
  return out;
}

export function cacheArticlesInSession(articles = []) {
  if (typeof window === 'undefined' || !Array.isArray(articles) || articles.length === 0) return;
  try {
    const existingRaw = window.sessionStorage.getItem(SESSION_ARTICLES_KEY);
    const existing = existingRaw ? JSON.parse(existingRaw) : [];
    const merged = deduplicateClientArticles([...articles, ...existing]).slice(0, 80);
    window.sessionStorage.setItem(SESSION_ARTICLES_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function getCachedArticleFromSession(articleId) {
  if (typeof window === 'undefined' || !articleId) return null;
  try {
    const existingRaw = window.sessionStorage.getItem(SESSION_ARTICLES_KEY);
    if (!existingRaw) return null;
    const list = JSON.parse(existingRaw);
    if (!Array.isArray(list)) return null;
    return list.find((a) => String(a.id) === String(articleId)) || null;
  } catch {
    return null;
  }
}

export function getRelatedCachedArticles(excludeId, category, limit = 3) {
  if (typeof window === 'undefined') return [];
  try {
    const existingRaw = window.sessionStorage.getItem(SESSION_ARTICLES_KEY);
    if (!existingRaw) return [];
    const list = JSON.parse(existingRaw);
    if (!Array.isArray(list)) return [];
    const filtered = list.filter((a) => String(a.id) !== String(excludeId));
    const sameCat = filtered.filter((a) => a.examCategory === category);
    const others = filtered.filter((a) => a.examCategory !== category);
    return [...sameCat, ...others].slice(0, limit);
  } catch {
    return [];
  }
}

export async function fetchNewsFromBackend({
  category = 'all',
  lang = 'all',
  q = '',
  page = '',
  size = 10,
  forceRefresh = false,
} = {}) {
  const params = new URLSearchParams();
  params.set('category', category || 'all');
  params.set('lang', lang || 'all');
  if (q && q.trim()) params.set('q', q.trim());
  if (page && page.trim()) params.set('page', page.trim());
  params.set('size', String(size || 10));

  const queryString = params.toString();
  const now = Date.now();
  const existing = clientCache.get(queryString);

  if (!forceRefresh && existing && now - existing.timestamp < CLIENT_CACHE_TTL_MS) {
    return existing.data;
  }

  const response = await fetch(`/api/news?${queryString}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`News endpoint responded with status ${response.status}`);
  }

  const data = await response.json();
  const validResults = deduplicateClientArticles(data?.results || []);
  const normalizedPayload = {
    status: data?.status || 'ok',
    source: data?.source || 'live',
    warning: data?.warning || '',
    results: validResults,
    next_page: data?.next_page || null,
    total_results: Number(data?.total_results ?? validResults.length),
    cached_at: data?.cached_at || new Date().toISOString(),
  };

  cacheArticlesInSession(validResults);
  clientCache.set(queryString, { timestamp: now, data: normalizedPayload });

  return normalizedPayload;
}

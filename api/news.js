import { NewsDataApiClient, NewsdataError } from 'newsdata-nodejs-client';

const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes fresh cache
const STALE_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours stale fallback window
const MAX_QUERY_LEN = 100;

const responseCache = new Map();

const EXCLUDED_NEWS_CATEGORIES = ['entertainment', 'lifestyle', 'food', 'tourism'];

const JUNK_TITLE_PATTERNS = [
  /\b(bollywood|celebrity|gossip|horoscope|astrology|zodiac|bigg boss|box office|trailer|actress|actor|wedding photos|fashion week|viral video|meme|ipl fantasy|dream11|betting|promo code|sponsored)\b/i,
  /(राशिफल|मनोरंजन|बॉलीवुड|फिल्म समीक्षा|धारावाहिक|अभिनेता|अभिनेत्री|बिग बॉस|शादी समारोह|वायरल वीडियो)/i,
];

export const CATEGORY_MAP = {
  all: {
    label: 'All',
    params: {
      country: 'in',
      exclude_category: EXCLUDED_NEWS_CATEGORIES,
    },
  },
  national: {
    label: 'National',
    params: {
      country: 'in',
      category: ['politics', 'domestic', 'top'],
    },
  },
  international: {
    label: 'International',
    params: {
      country: 'in',
      category: 'world',
    },
  },
  economy: {
    label: 'Economy',
    params: {
      country: 'in',
      category: 'business',
    },
  },
  banking: {
    label: 'Banking',
    params: {
      country: 'in',
      category: 'business',
      defaultQ: 'RBI OR banking OR finance OR SEBI OR NABARD',
    },
  },
  'science-tech': {
    label: 'Science & Technology',
    params: {
      country: 'in',
      category: ['science', 'technology'],
    },
  },
  defence: {
    label: 'Defence',
    params: {
      country: 'in',
      exclude_category: ['entertainment', 'lifestyle', 'food', 'tourism'],
      defaultQ: 'defence OR Indian Army OR Navy OR Air Force OR DRDO',
    },
  },
  environment: {
    label: 'Environment',
    params: {
      country: 'in',
      category: 'environment',
    },
  },
  maharashtra: {
    label: 'Maharashtra',
    params: {
      country: 'in',
      exclude_category: ['entertainment', 'lifestyle', 'food', 'tourism'],
      defaultQ: 'Maharashtra OR Mumbai OR Pune OR MPSC',
    },
  },
  education: {
    label: 'Education',
    params: {
      country: 'in',
      category: 'education',
    },
  },
};

function sanitizeHttpUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function normalizeLanguage(langValue) {
  const s = String(langValue || '').trim().toLowerCase();
  if (s === 'hi' || s === 'hindi') return 'hi';
  if (s === 'en' || s === 'english') return 'en';
  return s || 'en';
}

function inferExamCategory(rawCategories = [], title = '', description = '', requestedCat = 'all') {
  if (requestedCat && requestedCat !== 'all' && CATEGORY_MAP[requestedCat]) {
    return requestedCat;
  }
  const text = `${title} ${description}`.toLowerCase();
  const cats = (Array.isArray(rawCategories) ? rawCategories : [rawCategories])
    .filter(Boolean)
    .map((c) => String(c).toLowerCase());

  if (/\b(maharashtra|mumbai|pune|nagpur|nashik|mpsc|sahyadri|vidarbha|konkan|महाराष्ट्र|मुंबई|पुणे)\b/i.test(text)) {
    return 'maharashtra';
  }
  if (/\b(rbi|bank|banking|sebi|nabard|repo rate|monetary policy|sbi|ibps|बैंक|रिज़र्व बैंक|मौद्रिक नीति)\b/i.test(text)) {
    return 'banking';
  }
  if (/\b(defence|army|navy|air force|drdo|missile|tejas|iaf|cds|nda|सेना|रक्षा|नौसेना|वायुसेना)\b/i.test(text)) {
    return 'defence';
  }
  if (cats.includes('environment') || /\b(climate|forest|biodiversity|wildlife|carbon|renewable|पर्यावरण|जलवायु)\b/i.test(text)) {
    return 'environment';
  }
  if (cats.includes('science') || cats.includes('technology') || /\b(isro|space|satellite|ai|quantum|research|अंतरिक्ष|विज्ञान|प्रौद्योगिकी)\b/i.test(text)) {
    return 'science-tech';
  }
  if (cats.includes('education') || /\b(upsc|ssc|exam|ugc|ncert|university|scholarship|परीक्षा|शिक्षा|विश्वविद्यालय)\b/i.test(text)) {
    return 'education';
  }
  if (cats.includes('business') || /\b(economy|gdp|inflation|budget|gst|export|fiscal|अर्थव्यवस्था|जीडीपी|बजट)\b/i.test(text)) {
    return 'economy';
  }
  if (cats.includes('world') || /\b(un|g20|brics|bilateral|summit|foreign|treaty|अंतरराष्ट्रीय|विदेश)\b/i.test(text)) {
    return 'international';
  }
  return 'national';
}

function isIrrelevantOrJunk(article, userQuery) {
  if (userQuery) return false;
  const cats = (Array.isArray(article.category) ? article.category : [article.category])
    .filter(Boolean)
    .map((c) => String(c).toLowerCase());
  if (cats.length > 0 && cats.every((c) => EXCLUDED_NEWS_CATEGORIES.includes(c))) {
    return true;
  }
  const combined = `${article.title || ''} ${article.meta_description || ''}`;
  return JUNK_TITLE_PATTERNS.some((rx) => rx.test(combined));
}

function makeStableId(urlStr) {
  let hash = 2166136261;
  for (let i = 0; i < urlStr.length; i += 1) {
    hash ^= urlStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `news-${(hash >>> 0).toString(36)}`;
}

function normalizeArticle(raw, requestedCat = 'all') {
  const validUrl = sanitizeHttpUrl(raw?.url || raw?.link);
  const title = typeof raw?.title === 'string' ? raw.title.trim() : '';
  if (!validUrl || !title) return null;

  const rawDesc = raw?.meta_description || raw?.description || '';
  const metaDescription = typeof rawDesc === 'string' ? rawDesc.replace(/\s+/g, ' ').trim() : '';
  const rawImage = raw?.media?.image_url || raw?.image_url || null;
  const imageUrl = sanitizeHttpUrl(rawImage);

  const rawCategories = Array.isArray(raw?.category)
    ? raw.category.filter(Boolean)
    : raw?.category
      ? [raw.category]
      : [];

  const sourceName =
    raw?.source?.name ||
    raw?.source_name ||
    raw?.source_id ||
    (() => {
      try {
        return new URL(validUrl).hostname.replace(/^www\./, '');
      } catch {
        return 'News Desk';
      }
    })();

  const sourceUrl = sanitizeHttpUrl(raw?.source?.url || raw?.source_url) || new URL(validUrl).origin;
  const sourceIcon = sanitizeHttpUrl(raw?.source?.icon_url || raw?.source_icon);
  const examCategory = inferExamCategory(rawCategories, title, metaDescription, requestedCat);

  return {
    id: String(raw?.id || raw?.article_id || makeStableId(validUrl)),
    title,
    meta_description: metaDescription,
    url: validUrl,
    published_at: raw?.published_at || raw?.pubDate || new Date().toISOString(),
    language: normalizeLanguage(raw?.language),
    category: rawCategories,
    examCategory,
    examCategoryLabel: CATEGORY_MAP[examCategory]?.label || 'National',
    creator: Array.isArray(raw?.creator)
      ? raw.creator.filter(Boolean)
      : raw?.creator
        ? [String(raw.creator)]
        : [],
    media: {
      image_url: imageUrl,
    },
    source: {
      name: String(sourceName),
      url: sourceUrl,
      icon_url: sourceIcon,
    },
  };
}

export function deduplicateArticles(articles) {
  const seenUrls = new Set();
  const seenTitles = new Set();
  const seenIds = new Set();
  const unique = [];

  for (const item of articles) {
    const safeUrl = sanitizeHttpUrl(item?.url);
    if (!item || !safeUrl || !item.title) continue;
    const urlKey = safeUrl.split('?')[0].replace(/\/+$/, '').toLowerCase();
    const titleKey = item.title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    const idKey = String(item.id);

    if (seenIds.has(idKey) || seenUrls.has(urlKey) || (titleKey && seenTitles.has(titleKey))) {
      continue;
    }
    seenIds.add(idKey);
    seenUrls.add(urlKey);
    if (titleKey) seenTitles.add(titleKey);
    unique.push({ ...item, url: safeUrl });
  }

  return unique;
}

function getDynamicFallbackArticles({ category = 'all', lang = 'all', q = '' }) {
  const now = Date.now();
  const hoursAgo = (h) => new Date(now - h * 3600 * 1000).toISOString();

  const pool = [
    {
      id: 'fb-upsc-polity-1',
      title: 'Constitutional Governance & Digital Public Infrastructure Updates for Civil Services Aspirants',
      meta_description:
        'Overview of recent administrative reforms, e-governance milestones, and Parliamentary committee highlights relevant to UPSC CSE and State PSC preparation.',
      url: 'https://www.pib.gov.in/',
      published_at: hoursAgo(2),
      language: 'en',
      category: ['politics', 'top'],
      examCategory: 'national',
      examCategoryLabel: 'National',
      creator: ['EduBharat Current Affairs Desk'],
      media: {
        image_url:
          'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80',
      },
      source: { name: 'PIB India Reference', url: 'https://www.pib.gov.in/', icon_url: null },
    },
    {
      id: 'fb-maharashtra-hi-1',
      title: 'महाराष्ट्र सरकार की प्रशासनिक सुधार, जल संरक्षण एवं अवसंरचना परियोजनाओं की समीक्षा',
      meta_description:
        'MPSC राज्यसेवा और समूह-ब/क परीक्षाओं के लिए उपयोगी महाराष्ट्र के महत्वपूर्ण नीतिगत निर्णय, जिला-स्तरीय विकास परियोजनाएं और कृषि पहलें।',
      url: 'https://maharashtratimes.com/',
      published_at: hoursAgo(4),
      language: 'hi',
      category: ['domestic', 'politics'],
      examCategory: 'maharashtra',
      examCategoryLabel: 'Maharashtra',
      creator: ['एजुभारत करेंट अफेयर्स विभाग'],
      media: {
        image_url:
          'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=900&q=80',
      },
      source: { name: 'Maharashtra Samachar Desk', url: 'https://maharashtratimes.com/', icon_url: null },
    },
    {
      id: 'fb-rbi-banking-1',
      title: 'RBI Monetary Policy Review: Liquidity Management, Repo Stance & Banking Sector Resilience',
      meta_description:
        'Key banking and macroeconomic indicators including inflation outlook, UPI international expansion, and financial inclusion updates for IBPS, SBI, and RBI exams.',
      url: 'https://www.rbi.org.in/',
      published_at: hoursAgo(6),
      language: 'en',
      category: ['business'],
      examCategory: 'banking',
      examCategoryLabel: 'Banking',
      creator: ['Economic Briefing Desk'],
      media: {
        image_url:
          'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=80',
      },
      source: { name: 'Reserve Bank Bulletin', url: 'https://www.rbi.org.in/', icon_url: null },
    },
    {
      id: 'fb-isro-sci-1',
      title: 'ISRO Advances Next-Generation Satellite Launch & Deep Space Telemetry Capabilities',
      meta_description:
        'Scientific and technological milestones in indigenous propulsion, earth observation payloads, and semiconductor research missions.',
      url: 'https://www.isro.gov.in/',
      published_at: hoursAgo(9),
      language: 'en',
      category: ['science', 'technology'],
      examCategory: 'science-tech',
      examCategoryLabel: 'Science & Technology',
      creator: ['Science & Tech Desk'],
      media: {
        image_url:
          'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=900&q=80',
      },
      source: { name: 'ISRO Updates', url: 'https://www.isro.gov.in/', icon_url: null },
    },
    {
      id: 'fb-defence-1',
      title: 'Indigenous Defence Modernisation: Joint Exercises, Naval Fleet & DRDO R&D Milestones',
      meta_description:
        'Important defence current affairs covering tri-service preparedness, domestic defence manufacturing corridors, and strategic partnerships for NDA, CDS, and AFCAT.',
      url: 'https://www.mod.gov.in/',
      published_at: hoursAgo(12),
      language: 'en',
      category: ['politics'],
      examCategory: 'defence',
      examCategoryLabel: 'Defence',
      creator: ['Defence Affairs Desk'],
      media: {
        image_url:
          'https://images.unsplash.com/photo-1580752300992-559f8e0734e0?auto=format&fit=crop&w=900&q=80',
      },
      source: { name: 'Ministry of Defence Portal', url: 'https://www.mod.gov.in/', icon_url: null },
    },
    {
      id: 'fb-env-hi-1',
      title: 'जलवायु परिवर्तन, हरित ऊर्जा और जैव विविधता संरक्षण पर राष्ट्रीय एवं राज्यस्तरीय पहलें',
      meta_description:
        'सौर ऊर्जा परियोजनाएं, पश्चिमी घाट संवेदनशील क्षेत्र और वन संरक्षण नीतियों से जुड़ी परीक्षोपयोगी करेंट अफेयर्स जानकारी।',
      url: 'https://moef.gov.in/',
      published_at: hoursAgo(15),
      language: 'hi',
      category: ['environment'],
      examCategory: 'environment',
      examCategoryLabel: 'Environment',
      creator: ['पर्यावरण एवं विज्ञान प्रकोष्ठ'],
      media: {
        image_url:
          'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=80',
      },
      source: { name: 'Environment Briefings', url: 'https://moef.gov.in/', icon_url: null },
    },
    {
      id: 'fb-economy-1',
      title: 'India Macroeconomic Outlook: Fiscal Consolidation, Manufacturing PMI & Infrastructure Capex',
      meta_description:
        'Summary of quarterly growth indicators, GST revenue trends, and public infrastructure spending relevant to UPSC, SSC CGL, and RBI Grade B.',
      url: 'https://www.indiabudget.gov.in/',
      published_at: hoursAgo(18),
      language: 'en',
      category: ['business'],
      examCategory: 'economy',
      examCategoryLabel: 'Economy',
      creator: ['Macro Policy Desk'],
      media: {
        image_url:
          'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=900&q=80',
      },
      source: { name: 'Economic Survey Portal', url: 'https://www.indiabudget.gov.in/', icon_url: null },
    },
    {
      id: 'fb-intl-1',
      title: 'India & Global Multilateral Summits: Strategic Trade Corridors and Diplomatic Agreements',
      meta_description:
        'International relations roundup covering bilateral partnerships, G20/BRICS initiatives, and Indo-Pacific maritime cooperation.',
      url: 'https://www.mea.gov.in/',
      published_at: hoursAgo(21),
      language: 'en',
      category: ['world'],
      examCategory: 'international',
      examCategoryLabel: 'International',
      creator: ['International Desk'],
      media: {
        image_url:
          'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=900&q=80',
      },
      source: { name: 'MEA Briefings', url: 'https://www.mea.gov.in/', icon_url: null },
    },
    {
      id: 'fb-edu-hi-1',
      title: 'राष्ट्रीय शिक्षा नीति (NEP) का क्रियान्वयन और प्रतियोगी परीक्षा कार्यक्रम में सुधार',
      meta_description:
        'उच्च शिक्षा, डिजिटल पुस्तकालय पहलों और केंद्र-राज्य परीक्षा प्रणाली में पारदर्शी सुधारों की विस्तृत जानकारी।',
      url: 'https://www.education.gov.in/',
      published_at: hoursAgo(24),
      language: 'hi',
      category: ['education'],
      examCategory: 'education',
      examCategoryLabel: 'Education',
      creator: ['शिक्षा एवं परीक्षा प्रकोष्ठ'],
      media: {
        image_url:
          'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80',
      },
      source: { name: 'Ministry of Education', url: 'https://www.education.gov.in/', icon_url: null },
    },
    {
      id: 'fb-national-hi-1',
      title: 'संवैधानिक प्रशासन, संसद की कार्यवाही और राष्ट्रीय विकास योजनाओं की मासिक समीक्षा',
      meta_description:
        'UPSC एवं राज्य PSC मुख्य और प्रारंभिक परीक्षाओं के लिए महत्वपूर्ण केंद्रीय विधायी सुधार और प्रशासनिक निर्णय।',
      url: 'https://www.pib.gov.in/',
      published_at: hoursAgo(26),
      language: 'hi',
      category: ['politics', 'top'],
      examCategory: 'national',
      examCategoryLabel: 'National',
      creator: ['राष्ट्रीय मामले प्रकोष्ठ'],
      media: {
        image_url:
          'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80',
      },
      source: { name: 'PIB Hindi Reference', url: 'https://www.pib.gov.in/', icon_url: null },
    },
    {
      id: 'fb-banking-hi-1',
      title: 'रिज़र्व बैंक की मौद्रिक नीति, डिजिटल भुगतान और वित्तीय समावेशन में नए चरण',
      meta_description:
        'IBPS, SBI और RBI परीक्षाओं के लिए रेपो दर, मुद्रास्फीति नियंत्रण और बैंकिंग सुधारों से जुड़ी संक्षिप्त जानकारी।',
      url: 'https://www.rbi.org.in/',
      published_at: hoursAgo(28),
      language: 'hi',
      category: ['business'],
      examCategory: 'banking',
      examCategoryLabel: 'Banking',
      creator: ['अर्थव्यवस्था एवं बैंकिंग प्रकोष्ठ'],
      media: {
        image_url:
          'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=80',
      },
      source: { name: 'RBI Bulletin Reference', url: 'https://www.rbi.org.in/', icon_url: null },
    },
    {
      id: 'fb-sci-hi-1',
      title: 'ISRO उपग्रह प्रक्षेपण मिशन और स्वदेशी विज्ञान-प्रौद्योगिकी प्रगति',
      meta_description:
        'अंतरिक्ष अनुसंधान, कृत्रिम बुद्धिमत्ता (AI) और हरित प्रौद्योगिकी क्षेत्र में प्रमुख उपलब्धियां।',
      url: 'https://www.isro.gov.in/',
      published_at: hoursAgo(30),
      language: 'hi',
      category: ['science', 'technology'],
      examCategory: 'science-tech',
      examCategoryLabel: 'Science & Technology',
      creator: ['विज्ञान प्रकोष्ठ'],
      media: {
        image_url:
          'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=900&q=80',
      },
      source: { name: 'ISRO Hindi Digest', url: 'https://www.isro.gov.in/', icon_url: null },
    },
  ];

  return pool.filter((item) => {
    if (lang !== 'all' && item.language !== lang) return false;
    if (category !== 'all' && item.examCategory !== category) return false;
    if (q) {
      const needle = q.toLowerCase();
      const hay = `${item.title} ${item.meta_description} ${item.examCategoryLabel}`.toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  });
}

export function buildNewsParams({ category, lang, q, page, size }) {
  const catConfig = CATEGORY_MAP[category] || CATEGORY_MAP.all;
  const params = {
    ...catConfig.params,
    remove_duplicate: true,
    size: Math.min(10, Math.max(1, Number(size) || 10)),
  };

  const cleanDefaultQ = params.defaultQ;
  delete params.defaultQ;

  if (lang === 'en' || lang === 'hi') {
    params.language = lang;
  } else {
    params.language = ['en', 'hi'];
  }

  const trimmedQ = (q || '').trim();
  if (trimmedQ) {
    params.q = trimmedQ.slice(0, MAX_QUERY_LEN);
  } else if (cleanDefaultQ) {
    params.q = cleanDefaultQ.slice(0, MAX_QUERY_LEN);
  }

  if (page && typeof page === 'string' && page.trim()) {
    params.page = page.trim();
  }

  return params;
}

export async function fetchExamNews({
  category = 'all',
  lang = 'all',
  q = '',
  page = '',
  size = 10,
  apiKey = process.env.NEWSDATA_API_KEY,
} = {}) {
  const normalizedCat = CATEGORY_MAP[category] ? category : 'all';
  const normalizedLang = lang === 'en' || lang === 'hi' ? lang : 'all';
  const normalizedQ = String(q || '').trim().slice(0, MAX_QUERY_LEN);
  const normalizedPage = String(page || '').trim();
  const normalizedSize = Math.min(10, Math.max(1, Number(size) || 10));

  const cacheKey = `${normalizedCat}|${normalizedLang}|${normalizedQ.toLowerCase()}|${normalizedPage}|${normalizedSize}`;
  const now = Date.now();
  const cached = responseCache.get(cacheKey);

  if (cached && now - cached.timestamp < CACHE_TTL_MS) {
    return {
      ...cached.payload,
      source: 'cache',
      cached_at: new Date(cached.timestamp).toISOString(),
    };
  }

  if (!apiKey || !String(apiKey).trim()) {
    const fallbackItems = getDynamicFallbackArticles({
      category: normalizedCat,
      lang: normalizedLang,
      q: normalizedQ,
    });
    return {
      status: 'ok',
      source: 'fallback',
      warning: 'NEWSDATA_API_KEY is not configured on the server; showing curated reference bulletins.',
      results: fallbackItems,
      next_page: null,
      total_results: fallbackItems.length,
      cached_at: new Date(now).toISOString(),
    };
  }

  try {
    const client = new NewsDataApiClient(String(apiKey).trim(), {
      timeout: 8500,
      maxRetries: 2,
      retryBackoff: 700,
      retryBackoffMax: 1800,
    });

    const requestParams = buildNewsParams({
      category: normalizedCat,
      lang: normalizedLang,
      q: normalizedQ,
      page: normalizedPage,
      size: normalizedSize,
    });

    let response = await client.news(requestParams);
    let rawResults = Array.isArray(response?.results) ? response.results : [];

    // If bilingual/topic query yields zero results on a narrow filter, retry cleanly with broader Indian exam scope
    if (rawResults.length === 0 && !normalizedPage && (requestParams.q || requestParams.category)) {
      const relaxedParams = {
        country: 'in',
        language: requestParams.language,
        remove_duplicate: true,
        size: normalizedSize,
      };
      if (normalizedQ) {
        relaxedParams.q = normalizedQ;
      } else if (requestParams.category) {
        relaxedParams.category = requestParams.category;
      }
      response = await client.news(relaxedParams);
      rawResults = Array.isArray(response?.results) ? response.results : [];
    }

    const normalized = rawResults
      .filter((raw) => !isIrrelevantOrJunk(raw, normalizedQ))
      .map((raw) => normalizeArticle(raw, normalizedCat))
      .filter(Boolean);

    const results = deduplicateArticles(normalized);

    const payload = {
      status: 'ok',
      source: 'live',
      results,
      next_page: response?.next_page || null,
      total_results: Number(response?.total_results ?? results.length),
      cached_at: new Date(now).toISOString(),
    };

    responseCache.set(cacheKey, {
      timestamp: now,
      payload,
    });

    return payload;
  } catch (error) {
    if (error instanceof NewsdataError) {
      console.error('[EduBharat News API Error]', error.name, error.message);
    } else {
      console.error('[EduBharat News Unexpected Error]', error?.message || error);
    }

    // Serve stale cached payload if still inside stale window
    if (cached && now - cached.timestamp < STALE_TTL_MS) {
      return {
        ...cached.payload,
        source: 'cache',
        warning: 'Showing recently cached bulletins while live feed recovers.',
        cached_at: new Date(cached.timestamp).toISOString(),
      };
    }

    const fallbackItems = getDynamicFallbackArticles({
      category: normalizedCat,
      lang: normalizedLang,
      q: normalizedQ,
    });

    return {
      status: 'ok',
      source: 'fallback',
      warning:
        error?.statusCode === 429
          ? 'NewsData rate limit reached; showing curated exam-relevant fallback bulletins.'
          : 'Live news feed is temporarily unavailable; showing curated exam-relevant fallback bulletins.',
      results: fallbackItems,
      next_page: null,
      total_results: fallbackItems.length,
      cached_at: new Date(now).toISOString(),
    };
  }
}

export default async function handler(req, res) {
  if (req.method && req.method !== 'GET') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ status: 'error', message: 'Method Not Allowed' }));
    return;
  }

  try {
    const queryObj =
      req.query ||
      Object.fromEntries(new URL(req.url || '/api/news', 'http://localhost').searchParams.entries());

    const payload = await fetchExamNews({
      category: queryObj.category,
      lang: queryObj.lang,
      q: queryObj.q,
      page: queryObj.page,
      size: queryObj.size,
      apiKey: process.env.NEWSDATA_API_KEY,
    });

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader(
      'Cache-Control',
      payload.source === 'fallback'
        ? 'no-store'
        : 'public, s-maxage=600, stale-while-revalidate=1800',
    );
    res.end(JSON.stringify(payload));
  } catch (err) {
    console.error('[EduBharat /api/news Fatal]', err?.message || err);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(
      JSON.stringify({
        status: 'error',
        message: 'Unable to fetch news right now.',
        results: [],
        next_page: null,
      }),
    );
  }
}

// EduBharat AI Study Companion — mock Q&A service.
//
// This is a frontend-only prototype: predefined questions are matched by
// keyword overlap and answered from a static knowledge base. No external AI
// API is called and no API key is required.
//
// FUTURE API INTEGRATION: to swap in a real AI backend, replace the body of
// `getAssistantReply` with a call to your API (e.g. `fetch('/api/ai-assistant', ...)`)
// that returns `{ text }`, and keep the function async and the same signature —
// AIStudyAssistant.jsx already awaits this function and never touches the
// knowledge base directly, so no UI changes are needed.

const KNOWLEDGE_BASE = [
  {
    id: 'rights-vs-dpsp',
    keywords: ['fundamental rights', 'directive principles', 'dpsp', 'rights', 'principles'],
    question: 'What is the difference between Fundamental Rights and Directive Principles?',
    answer:
      'Fundamental Rights (Part III of the Constitution) are justiciable — a citizen can approach courts if they are violated. Directive Principles of State Policy (Part IV) are guidelines for governance that are not enforceable in court, but are considered "fundamental in the governance of the country" and guide law-making.',
  },
  {
    id: 'preamble',
    keywords: ['preamble', 'constitution preamble', 'we the people'],
    question: 'Explain the Preamble of the Indian Constitution.',
    answer:
      'The Preamble declares India to be a Sovereign, Socialist, Secular, Democratic Republic, and lists its objectives: Justice (social, economic, political), Liberty (of thought, expression, belief, faith, worship), Equality (of status and opportunity), and Fraternity (assuring dignity of the individual and unity of the nation). It was adopted on 26 November 1949 and came into force on 26 January 1950.',
  },
  {
    id: 'lok-vs-rajya',
    keywords: ['lok sabha', 'rajya sabha', 'difference between lok', 'parliament houses'],
    question: 'What is the difference between Lok Sabha and Rajya Sabha?',
    answer:
      'The Lok Sabha (House of the People) is the lower house, directly elected by citizens for a 5-year term, and is where the government is formed — it alone can pass Money Bills. The Rajya Sabha (Council of States) is the upper house, a permanent body (never fully dissolved) whose members are elected by state legislatures, with one-third retiring every two years.',
  },
  {
    id: 'rbi-role',
    keywords: ['reserve bank', 'rbi', 'central bank', 'role of rbi'],
    question: 'Explain the role of the Reserve Bank of India.',
    answer:
      "The RBI is India's central bank. It regulates the issue of currency, manages monetary policy (repo rate, CRR, SLR) to control inflation and liquidity, supervises banks and NBFCs, manages foreign exchange reserves, and acts as banker to the government and to commercial banks.",
  },
  {
    id: 'gdp-vs-gnp',
    keywords: ['gdp', 'gnp', 'difference between gdp'],
    question: 'What is the difference between GDP and GNP?',
    answer:
      "GDP (Gross Domestic Product) measures the value of all goods and services produced within a country's borders, regardless of who produces them. GNP (Gross National Product) measures output produced by a country's citizens and companies, regardless of location — so GNP = GDP + net income earned by residents abroad − income earned by foreigners domestically.",
  },
  {
    id: 'parliament-structure',
    keywords: ['structure of parliament', 'indian parliament', 'president parliament', 'bicameral'],
    question: 'Explain the basic structure of the Indian Parliament.',
    answer:
      'The Indian Parliament is bicameral, consisting of the President, the Lok Sabha (lower house) and the Rajya Sabha (upper house). A bill must usually be passed by both houses (except Money Bills) and receive the President\'s assent to become law. Parliament also oversees the executive through questions, debates and committees.',
  },
  {
    id: 'national-movement',
    keywords: ['national movement', 'independence movement', 'freedom struggle', 'significance'],
    question: 'What is the significance of the Indian National Movement?',
    answer:
      "The Indian National Movement (c. 1885–1947) united a diverse population against colonial rule, pioneered mass mobilisation methods like non-cooperation, civil disobedience and the Quit India movement, and shaped India's constitutional and democratic values. It directly led to independence in 1947 and influenced anti-colonial movements worldwide.",
  },
];

export const SUGGESTED_QUESTIONS = KNOWLEDGE_BASE.map((item) => item.question);

export const FALLBACK_REPLY =
  "I couldn't find a suitable answer to that question in my current knowledge base. A more advanced AI assistant will be integrated here soon.";

const GREETING_REPLY =
  "Hello! I'm your EduBharat AI Study Companion. Ask me a question from your syllabus, or tap one of the suggestions below to get started.";

function normalize(text) {
  return text.toLowerCase().replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function scoreMatch(userText, entry) {
  const normalized = normalize(userText);
  let score = 0;
  entry.keywords.forEach((kw) => {
    if (normalized.includes(normalize(kw))) score += kw.split(' ').length;
  });
  return score;
}

/**
 * Returns a mock assistant reply for the given user message.
 * Kept async so a real API call can replace the body later without
 * changing any caller.
 */
export async function getAssistantReply(userText) {
  const trimmed = (userText || '').trim();
  if (!trimmed) return FALLBACK_REPLY;

  if (/^(hi|hello|hey|namaste)\b/i.test(trimmed)) {
    return GREETING_REPLY;
  }

  let best = null;
  let bestScore = 0;
  KNOWLEDGE_BASE.forEach((entry) => {
    const score = scoreMatch(trimmed, entry);
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  });

  if (best && bestScore > 0) {
    return best.answer;
  }

  return FALLBACK_REPLY;
}

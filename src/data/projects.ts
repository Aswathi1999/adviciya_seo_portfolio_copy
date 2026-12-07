/** A run of text; `b` renders it bold. */
export type Seg = { t: string; b?: boolean };
export type AnswerBlock = { type: "p"; segs: Seg[] } | { type: "ul"; items: Seg[][] };
/** An AI-assistant answer to the project keyword, transcribed verbatim from a screenshot Adviciya supplied. */
export type AiAnswer = { assistant: string; thinking: string; blocks: AnswerBlock[] };

/** A Google results page, transcribed from a real screenshot Adviciya supplied and animated as if searched live. */
export type GoogleSerp = {
  tabs: string[];
  activeTab: string;
  result: { site: string; url: string; favicon?: string; title: string; snippet: string };
  sitelinks: { title: string; snippet: string }[];
  moreFrom?: string;
  panel?: {
    photos?: string;
    title: string;
    rating: string;
    reviews: string;
    kind: string;
    actions: string[];
    address: string;
    phone: string;
    hours: { status: string; detail: string };
  };
};

import type { EngineGallery } from "./replays";
import { toraGallery } from "./toraReplays";
import { vilvexGallery } from "./vilvexReplays";
import { saraGallery } from "./saraReplays";
import { adviciyaGallery } from "./adviciyaReplays";
export type { EngineGallery };

/** A real search result capture for one engine. Never reuse one engine's capture for another. */
export type PlatformResult = { keyword: string; screenshot: string; alt: string; capturedOn?: string };

export type PlatformId = "google" | "bing" | "yahoo" | "search-console" | "ai-answer" | "serp" | "gmb" | "chatgpt" | "gemini" | "grok";


/** One tab in the results experience. Built only from assets that exist. */
export type ResultTab = {
  id: PlatformId;
  label: string;
  /** Who produced the result, shown under the capture. */
  source: string;
  kind: "screenshot" | "ai" | "gallery";
  keyword: string;
  gallery?: EngineGallery;
  screenshot?: string;
  alt?: string;
  capturedOn?: string;
};

export type Project = {
  id: number;
  /** kept in the data but not shown on the site until its search results are added */
  hidden?: boolean;
  slug: string;
  name: string;
  category: string;
  domain: string;
  /** Live website. */
  url?: string;
  description: string;
  /** SEO disciplines delivered, shown as tags in the project view. */
  tags?: string[];
  /**
   * The exact Google keyword typed into the search bar. When omitted, the project's domain is typed instead.
   * Add this (and set evidence: "serp") once the real keyword + Google result screenshot are supplied.
   */
  searchQuery?: string;
  /** Real screenshot (unaltered). Leave undefined until supplied. */
  screenshot?: string;
  screenshotAlt?: string;
  /** What the screenshot shows: a Google results page, or a Google Search Console performance report. */
  evidence?: "serp" | "search-console";
  /** Animated Google results page (transcribed from the supplied screenshot). */
  serp?: GoogleSerp;
  /** Chat-style answer, animated as if asked live. When set, the project view opens on it. */
  aiAnswer?: AiAnswer;
  /** Real captures from other engines. Add `bing` / `yahoo` here once supplied and their tabs appear automatically. */
  platforms?: Partial<Record<"google" | "bing" | "yahoo", PlatformResult>>;
  /** Real multi-query captures per engine (Google, Maps, ChatGPT, Gemini, Grok). Each becomes an animated tab. */
  gallery?: EngineGallery[];
  /** Optional card image. Falls back to a typographic search plate. */
  cover?: string;
  /** ISO date the screenshot was captured, shown in the caption when supplied. */
  capturedOn?: string;
  featured?: boolean;
  /** Sample entry: remove once real project details + screenshot are supplied. */
  placeholder?: boolean;
};

/** Text shown in the typing animation. */
export const typedText = (p: Project) => p.searchQuery ?? p.domain;

const ENGINE_LABEL = { google: "Google", bing: "Bing", yahoo: "Yahoo" } as const;

/** The result tabs a project really has, in display order. Empty when nothing has been supplied. */
export function getResultTabs(p: Project): ResultTab[] {
  const tabs: ResultTab[] = [];
  const google = p.platforms?.google ?? (p.evidence === "serp" && p.screenshot ? { keyword: typedText(p), screenshot: p.screenshot, alt: p.screenshotAlt ?? `Google results for ${p.name}`, capturedOn: p.capturedOn } : undefined);
  const fromPlatform = (id: "google" | "bing" | "yahoo", r: PlatformResult): ResultTab => ({
    id, label: ENGINE_LABEL[id], source: `${ENGINE_LABEL[id]} search results`, kind: "screenshot", ...r,
  });
  if (p.gallery) {
    // replayed engine pages first; a project that also has a Search Console capture keeps it as the last tab
    tabs.push(...p.gallery.map((g) => ({ id: g.id as PlatformId, label: g.label, source: g.source, kind: "gallery" as const, keyword: g.shots[0].query, gallery: g })));
    if (p.evidence === "search-console" && p.screenshot) {
      tabs.push({ id: "search-console", label: "Search Console", source: "Google Search Console performance report", kind: "screenshot", keyword: typedText(p), screenshot: p.screenshot, alt: p.screenshotAlt ?? `Search Console for ${p.name}`, capturedOn: p.capturedOn });
    }
    return tabs;
  }
  if (google) tabs.push({ ...fromPlatform("google", google), label: p.gallery ? "Brand search" : "Google" });
  if (p.platforms?.bing) tabs.push(fromPlatform("bing", p.platforms.bing));
  if (p.platforms?.yahoo) tabs.push(fromPlatform("yahoo", p.platforms.yahoo));
  if (p.evidence === "search-console" && p.screenshot) {
    tabs.push({ id: "search-console", label: "Search Console", source: "Google Search Console performance report", kind: "screenshot", keyword: typedText(p), screenshot: p.screenshot, alt: p.screenshotAlt ?? `Search Console for ${p.name}`, capturedOn: p.capturedOn });
  }
  if (p.aiAnswer) tabs.push({ id: "ai-answer", label: p.aiAnswer.assistant, source: `${p.aiAnswer.assistant} answer`, kind: "ai", keyword: typedText(p) });
  return tabs;
}

/**
 * ADD A PROJECT: append an object here. Cards, the detail view and navigation are generated from this list.
 * Screenshots go in /public/images/projects/.
 * Imported from portfolio.adviciya.com ("SEO + AEO" category). Screenshots are the Search Console captures
 * uploaded there; none has a confirmed target keyword yet.
 */
const allProjects: Project[] = [
  {
    id: 1,
    hidden: true,
    slug: "ezhimala-ayurveda",
    cover: "/images/projects/ezhimala-ayurveda-banner.jpg",
    name: "Ezhimala Ayurveda",
    category: "Healthcare / Wellness",
    domain: "ezhimalaayurvedawellness.com",
    url: "https://www.ezhimalaayurvedawellness.com/",
    description: "Healthcare local SEO with booking optimization and Google Ads for patient acquisition.",
    tags: ["Local SEO","GMB","Google Ads"],
    screenshot: "/images/projects/ezhimala-ayurveda-search-console.png",
    screenshotAlt: "Google Search Console performance screenshot for Ezhimala Ayurveda",
    evidence: "search-console",
  },
  {
    id: 2,
    hidden: true,
    slug: "texel-dubai",
    cover: "/images/projects/texel-dubai-banner.png",
    name: "Texel Dubai",
    category: "International",
    domain: "texeldxb.com",
    url: "https://texeldxb.com/",
    description: "Multi-region SEO strategy with 150% visibility increase and LinkedIn advertising.",
    tags: ["SEO","International","LinkedIn Ads"],
    screenshot: "/images/projects/texel-dubai-search-console.jpeg",
    screenshotAlt: "Google Search Console performance screenshot for Texel Dubai",
    evidence: "search-console",
  },
  {
    id: 3,
    hidden: true,
    slug: "lappsco",
    cover: "/images/projects/lappsco-banner.jpg",
    name: "Lappsco",
    category: "Local Services",
    domain: "lappsco.com",
    url: "https://www.lappsco.com/",
    description: "Local SEO dominance with map-pack presence and Google Business optimization.",
    tags: ["SEO","Local SEO","GMB","GEO"],
    screenshot: "/images/projects/lappsco-search-console.jpeg",
    screenshotAlt: "Google Search Console performance screenshot for Lappsco",
    evidence: "search-console",
  },
  {
    id: 4,
    hidden: true,
    slug: "darlsco",
    cover: "/images/projects/darlsco-banner.jpg",
    name: "Darlsco",
    category: "General",
    domain: "darlsco.com",
    url: "https://www.darlsco.com/",
    description: "Technical SEO optimization with 3x organic traffic and Google Ads campaign management.",
    tags: ["SEO","AEO","Google Ads","GMB"],
    screenshot: "/images/projects/darlsco-search-console.jpeg",
    screenshotAlt: "Google Search Console performance screenshot for Darlsco",
    evidence: "search-console",
  },
  {
    id: 5,
    hidden: true,
    slug: "monospear-technologies",
    cover: "/images/projects/monospear-technologies-banner.png",
    name: "Monospear Technologies",
    category: "B2B Technology",
    domain: "monospear.com",
    url: "https://monospear.com/",
    description: "B2B digital strategy with 180% lead growth through SEO and LinkedIn campaigns.",
    tags: ["SEO","AEO","LinkedIn Ads"],
    screenshot: "/images/projects/monospear-technologies-search-console.jpeg",
    screenshotAlt: "Google Search Console performance screenshot for Monospear Technologies",
    evidence: "search-console",
  },
  {
    id: 6,
    slug: "tora-bullion",
    cover: "/images/projects/tora-bullion-banner.png",
    name: "Tora Bullion",
    category: "Premium / Luxury",
    domain: "torabullion.com",
    url: "https://torabullion.com/",
    description: "Premium brand positioning with answer-engine optimization and PPC campaigns.",
    tags: ["SEO","AEO","Google Ads"],
    searchQuery: "tora bullion",
    screenshot: "/images/projects/tora-bullion-google-result.png",
    screenshotAlt: "Google search results for the query \"tora bullion\", showing the Tora Bullion website listing with sitelinks and the Google Business Profile panel",
    evidence: "serp",
    capturedOn: "2026-12-02",
    serp: {
      tabs: ["AI Mode", "All", "Shopping", "Images", "Videos", "News", "Maps", "More", "Tools"],
      activeTab: "All",
      result: {
        site: "Tora Bullion",
        url: "https://www.torabullion.com",
        favicon: "/images/projects/tora-bullion-favicon.png",
        title: "Tora Bullion: Gold & Silver Bullion in Dubai & Abu Dhabi",
        snippet: "Tora Bullion provides 24K investment-grade gold bullion in Dubai with internationally accepted standards and follows all the compliance requirements of the UAE ...",
      },
      sitelinks: [
        { title: "Live Gold Price in the UAE", snippet: "Tora Bullion offers certified gold bars and coins at live spot ..." },
        { title: "Shop Gold & Silver Bullion", snippet: "Browse Tora Bullion's certified gold and silver bars and coins ..." },
        { title: "Contact", snippet: "Established in 2016 in Dubai. Certified gold & silver bullion ..." },
        { title: "About", snippet: "Meet Tora Bullion, a DET-licensed gold and silver dealer at Dubai's ..." },
        { title: "Gold & Silver Buyback Policy", snippet: "Tora Bullion buyback policy — sell your gold and silver bullion ..." },
      ],
      moreFrom: "More results from torabullion.com »",
      panel: {
        photos: "/images/projects/tora-bullion-panel-photos.png",
        title: "Tora Bullion Jewellery Co. LLC",
        rating: "4.8",
        reviews: "316 Google reviews",
        kind: "Gold dealer in Dubai, United Arab Emirates",
        actions: ["Website", "Directions", "Save", "Share", "Call"],
        address: "Shop. 10 - 9a St Gold Souq - near Women's Museum - Al Daghaya - Deira - Dubai - United Arab Emirates",
        phone: "+971 54 289 1916",
        hours: { status: "Open", detail: "Closes 9 PM" },
      },
    },
    gallery: toraGallery,
    aiAnswer: {
      assistant: "Claude",
      thinking: "Identifying what \"tora bullion\" refers to.",
      blocks: [
        { type: "p", segs: [{ t: "Did you mean " }, { t: "tola bullion", b: true }, { t: "? A tola is the traditional South Asian unit for gold and silver, and it’s still common in India, Pakistan, Nepal and the Gulf." }] },
        { type: "ul", items: [
          [{ t: "1 tola = " }, { t: "11.6638 grams", b: true }, { t: ", or about 0.375 troy ounces." }],
          [{ t: "10-tola bars", b: true }, { t: " (about 116.64 g) are the most popular size, especially in the Gulf and South Asia. Bars of 1 and 5 tola are also common." }],
          [{ t: "Bars from refiners like PAMP, Valcambi, Emirates Gold and MMTC-PAMP usually come in " }, { t: "999 or 999.9 fine gold", b: true }, { t: "." }],
          [{ t: "To price one, multiply the current price per gram of 24K gold by 11.6638 for each tola, then add the dealer’s making charge. In India, add 3% GST on gold as well." }],
        ] },
        { type: "p", segs: [{ t: "Web search isn’t turned on for your account, so I can’t look up today’s rates. Your organization’s admin can enable it in admin settings." }] },
        { type: "p", segs: [{ t: "If you meant a company or shop called “Tora Bullion,” I don’t know of one, so tell me a bit more. Or tell me what you need, like a conversion, a price calculation or a comparison of bar sizes." }] },
      ],
    },
    featured: true,
  },
  {
    id: 7,
    slug: "sara",
    cover: "/images/projects/sara-banner.webp",
    name: "Sara",
    category: "Regional / Local",
    domain: "sara.sa",
    url: "https://www.sara.sa/",
    description: "Regional SEO dominance with localized content and generative engine optimization.",
    tags: ["SEO","Local SEO","GEO"],
    gallery: saraGallery,
  },
  {
    id: 8,
    hidden: true,
    slug: "aquamaris-ship-supply-llc",
    cover: "/images/projects/aquamaris-ship-supply-llc-banner.jpg",
    name: "Aquamaris Ship Supply LLC",
    category: "Maritime / B2B",
    domain: "aquamaristrading.com",
    url: "https://aquamaristrading.com/",
    description: "Maritime B2B lead generation with targeted SEO, local optimization, and paid ads.",
    tags: ["SEO","AEO","Google Ads","GMB"],
    screenshot: "/images/projects/aquamaris-ship-supply-llc-search-console.png",
    screenshotAlt: "Google Search Console performance screenshot for Aquamaris Ship Supply LLC",
    evidence: "search-console",
  },
  {
    id: 9,
    hidden: true,
    slug: "pixzent",
    cover: "/images/projects/pixzent-banner.webp",
    name: "Pixzent",
    category: "Creative / Agency",
    domain: "pixzent.com",
    url: "https://pixzent.com/",
    description: "Creative agency growth with content-driven SEO and professional network advertising.",
    tags: ["SEO","Content Marketing","LinkedIn Ads"],
    screenshot: "/images/projects/pixzent-search-console.png",
    screenshotAlt: "Google Search Console performance screenshot for Pixzent",
    evidence: "search-console",
  },
  {
    id: 10,
    slug: "vilvex-cables",
    cover: "/images/projects/vilvex-cables-banner.webp",
    name: "Vilvex Cables",
    category: "Manufacturing",
    domain: "vilvex.com",
    url: "https://vilvex.com/",
    description: "Manufacturing SEO with voice search optimization and generative engine presence.",
    tags: ["SEO","AEO","GEO"],
    gallery: vilvexGallery,
  },
  {
    id: 11,
    hidden: true,
    slug: "reviuai",
    cover: "/images/projects/reviuai-banner.png",
    name: "ReviuAI",
    category: "AI Software",
    domain: "reviuai.com",
    url: "https://reviuai.com/",
    description: "AI-powered platform for managing and optimizing customer reviews to boost online reputation.",
    tags: ["SEO","AEO","Review Management","AI Automation"],
    screenshot: "/images/projects/reviuai-search-console.jpeg",
    screenshotAlt: "Google Search Console performance screenshot for ReviuAI",
    evidence: "search-console",
  },
  {
    id: 12,
    hidden: true,
    slug: "bhm-healthcare-solutions",
    cover: "/images/projects/bhm-healthcare-solutions-banner.jpg",
    name: "BHM Healthcare Solutions",
    category: "Healthcare Consulting",
    domain: "bhmpc.com",
    url: "https://bhmpc.com/",
    description: "Independent review organization providing medical review, and healthcare consulting for payers and providers.",
    tags: ["Healthcare Consulting","Medical Review"],
  },
  {
    id: 13,
    slug: "adviciya",
    cover: "/images/projects/adviciya-cover-v2.webp",
    name: "Adviciya",
    category: "Digital Agency",
    domain: "adviciya.com",
    url: "https://www.adviciya.com/",
    description: "Search and answer-engine visibility for Adviciya, shown in Google results and Claude answers.",
    tags: ["SEO","AEO","GEO"],
    gallery: adviciyaGallery,
  },
];

/** Projects shown on the site (hidden ones stay in `allProjects` until their search results are ready). */
export const projects: Project[] = allProjects.filter((p) => !p.hidden);

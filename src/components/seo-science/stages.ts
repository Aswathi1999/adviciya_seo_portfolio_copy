export type StageId = "crawl" | "index" | "keywords" | "growth";

export type Stage = {
  id: StageId;
  n: string;
  name: string;
  verb: string;
  /** One-line summary, used in the stage rail. */
  short: string;
  body: string;
  points: string[];
  /** How this stage hands over to the next. */
  leadsTo?: string;
};

/**
 * The four connected SEO processes. Descriptions stay at the level of what the work is:
 * no figures, no ranking promises.
 */
export const STAGES: Stage[] = [
  {
    id: "crawl",
    n: "01",
    name: "Crawling",
    verb: "Discover",
    short: "Search engines find pages by following links.",
    body: "Search engines discover websites by following links and exploring their pages. A site that is easy to follow is a site that can be found.",
    points: ["Internal links search engines can follow", "Clean site architecture and XML sitemaps", "Crawl errors and blocked pages resolved"],
    leadsTo: "Discovered pages move on to be understood: Indexing.",
  },
  {
    id: "index",
    n: "02",
    name: "Indexing",
    verb: "Understand",
    short: "Pages are analysed and organised.",
    body: "Search engines analyze and organize content so that relevant pages can be considered for search results. Clear structure and metadata help each page be understood.",
    points: ["Titles, descriptions and headings that describe each page", "Canonical tags and structured data", "Pages worth indexing kept in, duplicates kept out"],
    leadsTo: "Understood pages are matched to what people search for: Keyword strategy.",
  },
  {
    id: "keywords",
    n: "03",
    name: "Keyword strategy",
    verb: "Connect",
    short: "Search intent is matched to the right pages.",
    body: "We connect search intent with relevant keywords and useful website content, so every page has a clear job and a clear audience.",
    points: ["Search intent researched before content is written", "Keywords grouped by topic and mapped to pages", "One clear purpose for every page"],
    leadsTo: "Mapped pages are improved over time: Organic growth.",
  },
  {
    id: "growth",
    n: "04",
    name: "Organic growth",
    verb: "Evolve",
    short: "Continuous optimisation builds visibility.",
    body: "Through continuous optimization, technical improvements, and relevant content, we work toward stronger organic search visibility.",
    points: ["Technical fixes that keep the site healthy", "Content that answers real questions", "Ongoing measurement and refinement"],
  },
];

export const GROWTH_NOTE = "Results depend on competition, content and time. SEO has no guaranteed rankings.";

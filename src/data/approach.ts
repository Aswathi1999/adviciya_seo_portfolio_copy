export type CapabilityIcon = "technical" | "onpage" | "offpage" | "keywords" | "content" | "local" | "strategy";
export type Capability = { id: string; title: string; description: string; icon: CapabilityIcon };

export const capabilities: Capability[] = [
  { id: "technical", title: "Technical SEO", icon: "technical", description: "Crawlability, site speed, indexing and structured data: the foundation search engines read first." },
  { id: "onpage", title: "On-Page SEO", icon: "onpage", description: "Titles, headings, internal links and page structure shaped around how people actually search." },
  { id: "offpage", title: "Off-Page SEO", icon: "offpage", description: "Earned authority through relevant, high-quality links and brand mentions." },
  { id: "keywords", title: "Keyword Research", icon: "keywords", description: "Intent-mapped keyword sets that connect real demand to the pages that should win it." },
  { id: "content", title: "Content Optimization", icon: "content", description: "Content built and refined to answer the query better than what already ranks." },
  { id: "local", title: "Local SEO", icon: "local", description: "Map-pack visibility, profile optimisation and location signals for neighbourhood-level discovery." },
  { id: "strategy", title: "SEO Strategy", icon: "strategy", description: "A prioritised roadmap tying search visibility to the outcomes your business cares about." },
];

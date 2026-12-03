/**
 * Illustrative demonstration content for the "How it works" section.
 * Fictional ".example" sites, generic keywords: none of it is a client result or a ranking.
 * Real project screenshots live in the Work section.
 */
export type DemoRow = { site: string; crumb: string; title: string; hot?: boolean };
export type DemoPlatform = {
  id: "google" | "bing" | "yahoo";
  label: string;
  keyword: string;
  host: string;
  rows: DemoRow[];
};

export const DEMO: DemoPlatform[] = [
  {
    id: "google",
    label: "Google",
    keyword: "best seo company in kochi",
    host: "search.demo / web",
    rows: [
      { site: "kochiseo.example", crumb: "services", title: "Kochi SEO Agency: local, technical and content SEO that ranks", hot: true },
      { site: "keralamarketing.example", crumb: "guides", title: "How to choose an SEO company in Kochi: a simple checklist" },
      { site: "seotoolkit.example", crumb: "compare", title: "Top SEO companies in Kochi, compared side by side" },
    ],
  },
  {
    id: "bing",
    label: "Bing",
    keyword: "best seo software for agencies",
    host: "search.demo / web",
    rows: [
      { site: "rankforge.example", crumb: "platform", title: "RankForge: all-in-one SEO software for growing agencies", hot: true },
      { site: "seotoolkit.example", crumb: "compare", title: "The best SEO software in 2026, compared side by side" },
      { site: "searchlab.example", crumb: "guides", title: "How to choose an SEO platform: a simple checklist" },
    ],
  },
  {
    id: "yahoo",
    label: "Yahoo",
    keyword: "technical seo audit tool",
    host: "search.demo / web",
    rows: [
      { site: "rankforge.example", crumb: "site-audit", title: "Run a technical SEO audit and fix issues in one dashboard", hot: true },
      { site: "crawlkit.example", crumb: "audit", title: "Site crawler: find broken links, speed and indexing issues" },
      { site: "seotoolkit.example", crumb: "reviews", title: "Best technical SEO audit tools, reviewed" },
    ],
  },
];

export type Phase = "search" | "results" | "platforms";

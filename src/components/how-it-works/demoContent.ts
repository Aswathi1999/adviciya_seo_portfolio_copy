/**
 * Demonstration content for the "How it works" section, using Adviciya-related searches.
 * Queries and listing titles come from the Adviciya Google captures in public/Adviciya/serp; the platform tabs are illustrative.
 */
export type DemoRow = { site: string; crumb: string; title: string; hot?: boolean; logo?: string; snip?: string };
export type DemoPlatform = {
  id: "google" | "claude";
  label: string;
  keyword: string;
  host: string;
  rows: DemoRow[];
};

export const DEMO: DemoPlatform[] = [
  {
    id: "google",
    label: "Google",
    keyword: "AEO GEO service kochi",
    host: "search.demo / web",
    rows: [
      { site: "Adviciya", logo: "/images/projects/adviciya/serp/a1-fav0.png", crumb: "www.adviciya.com › Services", title: "Generative Engine Optimization (GEO) & AEO Services ...", snip: "AEO, GEO and AI search optimisation from Infopark Kochi. We find where ChatGPT, Gemini and Perplexity mention you, then fix what keeps you out.", hot: true },
      { site: "thealgohive.in", logo: "/images/projects/adviciya/serp/a1-fav1.png", crumb: "thealgohive.in › ai-search-optimisation", title: "AEO & GEO Services in Kochi & India | AlgoHive", snip: "AlgoHive LLP provides AEO and GEO services from i by Infopark, Kochi, Kerala, India, for businesses in Kochi, Kerala, India and international markets. Write to ... Read more" },
    ],
  },
  {
    id: "claude",
    label: "Claude",
    keyword: "AEO GEO service kochi",
    host: "claude.ai",
    rows: [
      { site: "Brahmanet IT Solutions", crumb: "Kakkanad", title: "Brahmanet IT Solutions", snip: "Brahmanet IT Solutions is in Kakkanad. It lists separate AEO and GEO services and works with clients in the US, UK and Middle East." },
      { site: "Adviciya", logo: "/images/projects/adviciya/serp/a1-fav0.png", crumb: "Infopark", title: "Adviciya", snip: "Adviciya is at Infopark and offers AEO, GEO and AIO.", hot: true },
      { site: "Brahmaa Infotek", crumb: "Kakkanad", title: "Brahmaa Infotek", snip: "Brahmaa Infotek is in Kakkanad and has operated since 2004. It offers SEO, AEO and GEO. Its AEO work includes direct-answer content, FAQ and LocalBusiness schema, and Google Business Profile optimisation." },
    ],
  },
];

export type Phase = "search" | "results" | "platforms";

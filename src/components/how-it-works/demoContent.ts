/**
 * Demonstration content for the "How it works" section, using Adviciya-related searches.
 * Queries and listing titles come from the Adviciya Google captures in public/Adviciya/serp; the platform tabs are illustrative.
 */
export type DemoRow = { site: string; crumb: string; title: string; hot?: boolean; logo?: string; snip?: string };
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
    keyword: "digital transformation company Kerala",
    host: "search.demo / web",
    rows: [
      { site: "Adviciya", logo: "/images/projects/adviciya/serp/a3-fav0.png", crumb: "www.adviciya.com", title: "Adviciya: Digital Transformation Company in Kochi, Kerala", snip: "Digital transformation company at Infopark Kochi with a Dubai presence: software, QA testing, Odoo, SEO, AEO/GEO and performance marketing.", hot: true },
      { site: "Sortlist", logo: "/images/projects/adviciya/serp/a3-fav1.png", crumb: "www.sortlist.com › Digital Transformation › India", title: "The 10 Best Digital Transformation Agencies in Kerala", snip: "All Digital Transformation Agencies in Kerala ; OREXIS Digital · Imagination will take us every where ; Innovatio · Google Business Profile Promotion in Kerala ; WX ... Read more" },
    ],
  },
  {
    id: "bing",
    label: "Bing",
    keyword: "AEO GEO service kochi",
    host: "search.demo / web",
    rows: [
      { site: "Adviciya", logo: "/images/projects/adviciya/serp/a1-fav0.png", crumb: "www.adviciya.com › Services", title: "Generative Engine Optimization (GEO) & AEO Services ...", snip: "AEO, GEO and AI search optimisation from Infopark Kochi. We find where ChatGPT, Gemini and Perplexity mention you, then fix what keeps you out.", hot: true },
      { site: "thealgohive.in", logo: "/images/projects/adviciya/serp/a1-fav1.png", crumb: "thealgohive.in › ai-search-optimisation", title: "AEO & GEO Services in Kochi & India | AlgoHive", snip: "AlgoHive LLP provides AEO and GEO services from i by Infopark, Kochi, Kerala, India, for businesses in Kochi, Kerala, India and international markets. Write to ... Read more" },
    ],
  },
  {
    id: "yahoo",
    label: "Yahoo",
    keyword: "amazon ads service kochi",
    host: "search.demo / web",
    rows: [
      { site: "Adviciya", logo: "/images/projects/adviciya/serp/a2-fav0.png", crumb: "www.adviciya.com › Services", title: "Amazon Ads & PPC Management Agency in India", snip: "Amazon Ads and PPC management agency in India: ads management, listing optimisation and seller support to grow your sales, from our team in Kochi.", hot: true },
      { site: "Artallur Technologies", logo: "/images/projects/adviciya/serp/a2-fav1.png", crumb: "atil.ltd › Agencies › Amazon Ads", title: "Amazon Ads Agency in Kochi", snip: "ATIL runs Amazon Ads for 63 brands across 17 industries — including Kochi. Software handles 2,400+ daily bid adjustments. Engineers and marketers sit in the ... Read more" },
    ],
  },
];

export type Phase = "search" | "results" | "platforms";

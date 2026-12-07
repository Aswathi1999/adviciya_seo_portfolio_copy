/**
 * Google Search result pages for Adviciya (adviciya.com), transcribed from the six light-mode captures in
 * public/Adviciya/serp. Same measurement method as replay-serp.ts / sara-serp.ts: every number is a pixel measurement taken from
 * the capture itself (shots 1-5 share one zoom, shot 6 was taken at a smaller one), text is exactly what the capture shows
 * (including "from i by Infopark" in the AlgoHive snippet). The captures are cropped on the right, so the clear / mic / lens
 * icons are off-canvas. Snippet markup: **bold**, __underlined link__.
 */
import type { Rect } from "@/data/replay-serp";
import type { SerpPageShotX } from "@/components/projects/replay/SerpReplay";

const D = "/images/projects/adviciya/serp/";
const RULE = "#d2d2d2";

type T = SerpPageShotX["t"];
/** shots 1-5 (zoom 1.32 of the standard page) */
const big = (o: Partial<T> = {}): T => ({ titleSans: true, siteSans: true, textDx: 59, siteFs: 21, urlFs: 17.9, titleFs: 33.1, snipFs: 21, pitch: 33, site: 13, url: 41, title: 89.7, snip: 127, dotsDy: 25, ...o });
/** shot 6 */
const small = (o: Partial<T> = {}): T => ({ titleSans: true, siteSans: true, textDx: 48, siteFs: 17, urlFs: 14, titleFs: 26.4, snipFs: 16.8, pitch: 26.5, site: 11.3, url: 32.4, title: 70.3, snip: 100.8, dotsDy: 19, ...o });

const RM = "...  __Read more__";
const ADV_TITLE_HOME = "Adviciya: Digital Transformation Company in Kochi, Kerala";
const ADV_HOME_SNIP = ["**Digital transformation company at Infopark Kochi** with a Dubai presence: software, QA testing, Odoo,", "SEO, AEO/GEO and performance marketing."];

/** one result block: `top` is the top of the favicon circle, the kebab sits at `keb` (capture px of its top-left, 1 px margin already included in the crop) */
const res = (shot: number, n: number, favXY: [number, number, number], top: number, dotsX: number, dotsDy: number, r: { site: string; url: string; title: string; snip: string[]; hl?: boolean; titlePitch?: number }) => ({
  k: "res" as const, top, fav: `${D}a${shot}-fav${n}.png`, favRect: [favXY[0], favXY[1], favXY[2], favXY[2]] as Rect, dotsX, dotsDy,
  site: r.site, url: r.url, title: [r.title], snip: r.snip, hl: r.hl,
});

const OFF = (W: number) => ({ x: { src: `${D}x.png`, rect: [W + 20, 40, 17, 17] as Rect } });

const rawShots: SerpPageShotX[] = [
  /* 1 --------------------------------------------------------------- AEO GEO service kochi */
  {
    query: "AEO GEO service kochi", W: 1107, H: 643, hline: 105, hlineX: 0, box: [249, 12, 900, 77], hlK: 1.2, dots: [8, 21],
    logo: { src: `${D}a1-logo.png`, rect: [44, 29, 137, 43] },
    icons: OFF(1107), divider: { x: 1200, y1: 30, y2: 70 },
    q: { x: 280.5, base: 58.3, fs: 23.6 }, left: 45, favSize: 41, colRight: 1013,
    t: big({ url: 41.7, title: 90.5, snip: 127.5 }),
    statics: [
      { t: "img", src: `${D}a1-arc.png`, rect: [56, 106, 956, 10] },
      { t: "box", rect: [45, 146, 1062, 1], bg: RULE },
    ],
    blocks: [
      res(1, 0, [45, 209, 41], 209, 425, 25, { site: "Adviciya", url: "https://www.adviciya.com › Services", title: "Generative Engine Optimization (GEO) & AEO Services ...", hl: true, snip: ["**AEO, GEO and AI search optimisation from Infopark Kochi**. We find where ChatGPT, Gemini and", "Perplexity mention you, then fix what keeps you out."] }),
      res(1, 1, [45, 431, 41], 431, 496, 25, { site: "thealgohive.in", url: "https://thealgohive.in › ai-search-optimisation", title: "AEO & GEO Services in Kochi & India | AlgoHive", snip: ["AlgoHive LLP **provides AEO and GEO services** from i by Infopark, Kochi, Kerala, India, for businesses", `in Kochi, Kerala, India and international markets. Write to ${RM}`] }),
    ],
  },

  /* 2 --------------------------------------------------------------- amazon ads service kochi */
  {
    query: "amazon ads service kochi", W: 1107, H: 586, hline: 110, hlineX: 0, box: [226, 17, 900, 77], hlK: 1.2, dots: [8, 21],
    logo: { src: `${D}a2-logo.png`, rect: [21, 34, 137, 43] },
    edge: { src: `${D}a2-edge.png`, rect: [0, 0, 1107, 2] },
    icons: OFF(1107), divider: { x: 1200, y1: 30, y2: 70 },
    q: { x: 257.5, base: 63.5, fs: 24.4 }, left: 22, favSize: 41, colRight: 990,
    t: big({ site: 14, url: 42, title: 90.7, snip: 128, titleFs: 32.9 }),
    statics: [{ t: "box", rect: [22, 115, 1085, 1], bg: RULE }],
    blocks: [
      res(2, 0, [22, 177, 41], 177, 402, 26, { site: "Adviciya", url: "https://www.adviciya.com › Services", title: "Amazon Ads & PPC Management Agency in India", hl: true, snip: ["**Amazon Ads and PPC management agency in India**: ads management, listing optimisation and seller", "support to grow your sales, from our team in Kochi."] }),
      res(2, 1, [22, 399, 41], 399, 422, 26, { site: "Artallur Technologies", url: "https://atil.ltd › Agencies › Amazon Ads", title: "Amazon Ads Agency in Kochi", snip: ["ATIL runs **Amazon Ads** for 63 brands across 17 industries — including **Kochi**. Software handles 2,400+", `daily bid adjustments. Engineers and marketers sit in the ${RM}`] }),
    ],
  },

  /* 3 --------------------------------------------------------------- digital transformation company Kerala */
  {
    query: "digital transformation company Kerala", W: 1129, H: 615, hline: 110, hlineX: 0, box: [258, 17, 900, 77], hlK: 1.2, dots: [8, 21],
    logo: { src: `${D}a3-logo.png`, rect: [53, 34, 137, 43] },
    edge: { src: `${D}a3-edge.png`, rect: [0, 0, 1129, 2] },
    icons: OFF(1129), divider: { x: 1220, y1: 30, y2: 70 },
    q: { x: 289.5, base: 64.3, fs: 24.45 }, left: 54, favSize: 41, colRight: 1022,
    t: big(),
    statics: [{ t: "img", src: `${D}a3-arc.png`, rect: [274, 111, 540, 8] }],
    blocks: [
      res(3, 0, [54, 192, 41], 192, 349, 25, { site: "Adviciya", url: "https://www.adviciya.com", title: ADV_TITLE_HOME, hl: true, snip: ADV_HOME_SNIP }),
      res(3, 1, [54, 414, 41], 414, 581, 25, { site: "Sortlist", url: "https://www.sortlist.com › Digital Transformation › India", title: "The 10 Best Digital Transformation Agencies in Kerala", snip: ["**All Digital Transformation Agencies in Kerala** ; OREXIS Digital · Imagination will take us every where ;", `Innovatio · Google Business Profile Promotion in Kerala ; WX ${RM}`] }),
    ],
  },

  /* 4 --------------------------------------------------------------- digital transformation company Kochi */
  {
    query: "digital transformation company Kochi", W: 1116, H: 616, hline: 111, hlineX: 0, box: [259, 18, 900, 77], hlK: 1.2, dots: [8, 21],
    logo: { src: `${D}a4-logo.png`, rect: [54, 35, 137, 43] },
    edge: { src: `${D}a4-edge.png`, rect: [0, 0, 1116, 3] },
    icons: OFF(1116), divider: { x: 1210, y1: 30, y2: 70 },
    q: { x: 290.5, base: 65.3, fs: 24.85 }, left: 55, favSize: 41, colRight: 1023,
    t: big(),
    statics: [{ t: "box", rect: [55, 117, 978, 1], bg: RULE }],
    blocks: [
      res(4, 0, [55, 192, 41], 192, 350, 25, { site: "Adviciya", url: "https://www.adviciya.com", title: ADV_TITLE_HOME, hl: true, snip: ADV_HOME_SNIP }),
      res(4, 1, [55, 414, 41], 414, 595, 25, { site: "Mithila Stack", url: "https://www.mithilastack.com › best-rated-digital-transf...", title: "Best Rated Digital Transformation Software Company in ...", snip: ["**Mithila Stack is a go-to digital transformation software company** for clients in Kochi seeking AI,", `cloud, and full-stack delivery. Search for the best rated ${RM}`] }),
    ],
  },

  /* 5 --------------------------------------------------------------- fashion marketplace management services */
  {
    query: "fashion marketplace management services", W: 1096, H: 573, hline: 110, hlineX: 0, box: [250, 17, 900, 77], hlK: 1.2, dots: [8, 21],
    logo: { src: `${D}a5-logo.png`, rect: [45, 34, 137, 43] },
    edge: { src: `${D}a5-edge.png`, rect: [0, 0, 1096, 2] },
    icons: OFF(1096), divider: { x: 1200, y1: 30, y2: 70 },
    q: { x: 281.5, base: 64.7, fs: 23.5 }, left: 46, favSize: 41, colRight: 1014,
    t: big(),
    blocks: [
      res(5, 0, [46, 155, 41], 155, 584, 25, { site: "Adyogi", url: "https://www.adyogi.com › blog › 10-best-fashion-ecom...", title: "10 Best Fashion Ecommerce Marketing Agencies in India ...", snip: ["**Adyogi provides advanced ad management and automation** for ecommerce brands, marketplaces,", `and agencies. It helps fashion and apparel sellers scale digital ${RM}`] }),
      res(5, 1, [46, 377, 41], 377, 426, 25, { site: "Adviciya", url: "https://www.adviciya.com › Services", title: "Fashion Marketplace Management Services", hl: true, snip: ["Grow your fashion brand with Adviciya's marketplace management: **product listings, inventory,**", "**promotions, ads and performance optimisation**."] }),
    ],
  },

  /* 6 --------------------------------------------------------------- LLM Search Optimisation uae */
  {
    query: "LLM Search Optimisation uae", W: 1054, H: 483, hline: 86, hlineX: 0, box: [180, 12, 900, 62], hlK: 0.95, dots: [7, 17],
    logo: { src: `${D}a6-logo.png`, rect: [15, 25, 110, 35] },
    icons: OFF(1054), divider: { x: 1150, y1: 25, y2: 55 },
    q: { x: 206.5, base: 51, fs: 19.4 }, left: 204, favSize: 33, colRight: 972,
    t: small(),
    blocks: [
      res(6, 0, [204, 135, 33], 135, 645, 20, { site: "Semrush Agency Partners", url: "https://agencies.semrush.com › list › united-arab-emirates", title: "LLM optimization Agencies In United Arab Emirates", snip: ["**List of TOP 12 LLM optimization Agencies in United Arab Emirates** 2026. Discover the most skilled", "marketing agencies from our community to outsource your ..."] }),
      res(6, 1, [204, 313, 33], 313, 488, 20, { site: "Adviciya", url: "https://www.adviciya.com › Blogs", title: "LLM Search Optimisation in UAE: Get Recommended by AI", hl: true, snip: ["7 Oct 2026 — Through **LLM search optimisation AI tools** get to understand who you are, trust you, and", `make recommendations to the users. In this context, LLM ${RM}`] }),
    ],
  },
];

/**
 * The captures are cropped on the right (search box, clear icon) and sit at different horizontal offsets. Close the search box at the
 * right edge of the result column and centre the whole column in the frame, so every shot has equal side margins.
 */
export const adviciyaSerpShots: SerpPageShotX[] = rawShots.map((s) => {
  const [bx, by, , bh] = s.box;
  const m = (s.W - (s.colRight - s.left)) / 2;
  return {
    ...s,
    edge: undefined,
    statics: s.statics?.map((it) => (it.t === "box" && it.rect[3] === 1 ? { ...it, rect: [s.left, it.rect[1], s.colRight - s.left, 1] as typeof it.rect } : it)),
    dx: s.left > 150 ? 0 : m - s.left,
    box: [bx, by, s.colRight - bx, bh],
    icons: { ...s.icons, x: { ...s.icons.x, rect: [s.colRight - 56, by + (bh - 17) / 2, 17, 17] } },
  };
});

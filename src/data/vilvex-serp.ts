/**
 * Google Search result pages for Vilvex Cables, transcribed from the six dark-mode captures in public/Vilvex/SERP ranking.
 * Same measurement method as replay-serp.ts (pixel units of each capture, so the component lays every page out in
 * container-width units). Text is exactly what the capture shows. Snippet markup: **bold**, __underlined link__,
 * ^^blue link^^, ~~strikethrough~~.
 */
import type { Rect } from "@/data/replay-serp";
import type { SerpPageShotX } from "@/components/projects/replay/SerpReplay";

const D = "/images/projects/vilvex/serp/";
const VX_TITLE = "PVC-Insulated Wires and Cables With 28Years Of Experience ...";
const VX_SNIP_A = ["**VILVEX CABLES PVT. LTD**. AN ISO 9001/2008 COMPANY P.O.. Kuttur, Thrissur DT, Kerala – 680013,", "India. Ph : 0487 2212225, 0487 2218885. Mob: 8078052956 ...  __Read more__"];
const TRACO_SNIP = ["**TRACO CABLE COMPANY LIMITED (TRACO**) is one of the Public Sector Undertakings in the state of", "Kerala-South India and is an ISO 9001certified Company, established ...  __Read more__"];

type T = SerpPageShotX["t"];
/** all six captures share one zoom */
const t = (o: Partial<T> = {}): T => ({ titleSans: true, textDx: 53, siteFs: 18.8, urlFs: 17.6, titleFs: 30.2, snipFs: 18.9, pitch: 32, site: 15, url: 39.5, title: 82, snip: 117.3, dotsDy: 24, ...o });

const img = (i: number, name: string, rect: Rect) => ({ src: `${D}v${i}-${name}.png`, rect });
const STRIP = ["#44474e", "#4a4c53"];

export const vilvexSerpShots: SerpPageShotX[] = [
  /* 1 --------------------------------------------------------------- Cable Manufacturer in kerala */
  {
    query: "Cable Manufacturer in kerala", W: 1231, H: 631, hline: 0, box: [240, 21, 979, 70], dark: true, dots: [6, 18], hlK: 1.1,
    strips: [{ y: 0, h: 6, color: "#363840" }, { y: 6, h: 1, color: STRIP[0] }, { y: 7, h: 1, color: STRIP[1] }],
    logo: img(1, "logo", [54, 36, 125, 41]),
    icons: { x: img(1, "x", [995, 44, 23, 23]), mic: img(1, "mic", [1061, 41, 23, 29]), lens: img(1, "lens", [1112, 42, 28, 28]), search: img(1, "search", [1165, 42, 28, 28]) },
    divider: { x: 1038, y1: 34, y2: 77 },
    q: { x: 268, base: 64, fs: 21.6 }, left: 56, favSize: 38, colRight: 946,
    t: t(),
    blocks: [
      { k: "res", top: 144, fav: `${D}v1-fav0.png`, site: "Vilvex", url: "https://vilvex.com", dotsX: 275, title: [VX_TITLE], snip: VX_SNIP_A, hl: true },
      { k: "res", top: 349, fav: `${D}v1-fav1.png`, site: "TRACO CABLE", url: "https://www.tracocable.com", dotsX: 354, title: ["TRACO Cable Company"], snip: TRACO_SNIP },
      { k: "paa", head: "People also ask", headBase: 574.7, headFs: 27.1, qFs: 21.6, qs: ["Who are the top 5 cable manufacturers in India?"], qBase: 637.8, pitch: 66, chev: `${D}v1-chev.png`, chevRect: [888, 608, 48, 23], divs: [] },
    ],
  },

  /* 2 --------------------------------------------------------------- PVC Insulated FR-LSH Cables Manufacturer */
  {
    query: "PVC Insulated FR-LSH Cables Manufacturer", W: 994, H: 565, hline: 97, hlineX: 38, box: [223, 12, 800, 70], dark: true, dots: [6, 18], hlK: 1.1,
    logo: img(2, "logo", [37, 27, 125, 41]),
    icons: { x: img(2, "x", [978, 35, 16, 23]) },
    divider: { x: 1038, y1: 25, y2: 68 },
    q: { x: 252, base: 55, fs: 21.6 }, left: 39, favSize: 38, colRight: 929,
    t: t({ titleFs: 29.7, title: 81 }),
    blocks: [
      {
        k: "res", top: 152, fav: `${D}v2-fav0.png`, site: "Vilvex", url: "https://vilvex.com › fr-lsh-cables", dotsX: 369, title: ["PVC Insulated FR-LSH Cables Manufacturer Kerala, India"], hl: true,
        snip: ["Designed, to provide superior performance and durability, **made with 100% pure copper and insulated**", "**with double PVC insulation**. Our FR LSH cables are available ..."],
      },
      {
        k: "res", top: 358, fav: `${D}v2-fav1.png`, site: "Finolex Cables", url: "https://www.finolex.com › ProductPage › Prod › House-...", dotsX: 563, title: ["Flame Retardant Low Smoke (FRLSH)"],
        snip: ["**FR-LSH PVC flexible cables up to 1.1kv grade** as per IS:694:2010 Conductivity Min. Phone : +91-20-", "27506200 Customer Care : 1800-209-0166"],
      },
      { k: "res", top: 563, fav: `${D}v2-fav2.png`, favRect: [38, 562, 40, 3], site: "IndiaMART", url: "", dotsX: 700, title: [], snip: [] },
    ],
  },

  /* 3 --------------------------------------------------------------- CLASS 2 FR-LSH 2.5 SQMM */
  {
    query: "CLASS 2 FR-LSH 2.5 SQMM", W: 1105, H: 649, hline: 0, box: [238, 22, 979, 70], dark: true, dots: [6, 18], hlK: 1.1,
    strips: [{ y: 0, h: 7, color: "#363840" }, { y: 7, h: 1, color: STRIP[0] }, { y: 8, h: 1, color: STRIP[1] }],
    logo: img(3, "logo", [52, 37, 125, 41]),
    icons: { x: img(3, "x", [993, 45, 23, 23]), mic: img(3, "mic", [1059, 42, 23, 29]) },
    divider: { x: 1036, y1: 35, y2: 78 },
    q: { x: 266, base: 65, fs: 21.6 }, left: 54, favSize: 38, colRight: 944,
    t: t({ titleFs: 30.8, title: 83.5 }),
    blocks: [
      {
        k: "res", top: 158, fav: `${D}v3-fav0.png`, site: "Vilvex", url: "https://vilvex.com › Shop", dotsX: 330, title: ["CLASS 2 FR-LSH 2.5 SQMM | Cable Manufacturer in Kerala"], hl: true,
        snip: ["Vilvex **CLASS 2 FR-LSH 2.5 SQMM cable** offers reliable, flame-retardant, low smoke wiring—ideal for", "residential and commercial electrical applications."],
        lines: [{ t: "**₹45.98**", dy: 180 }], hlExtra: 30,
      },
      {
        k: "res", top: 393, fav: `${D}v3-fav1.png`, site: "Havells", url: "https://havells.com › life-guard-fr-lsh-2-5-sq-mm-cables", dotsX: 564, title: ["Life Guard FR-LSH 2.5 sq. mm Cables"],
        snip: ["**Havells FR-LSH flexible cables** are made from specially formulated insulation that restricts toxic gases", "and smoke providing protection for human safety. Havells ...  __Read more__"],
        lines: [{ t: "**₹5,034.00** · Free delivery over ₹750", dy: 180 }],
      },
      { k: "paa", head: "People also ask", headBase: 647.7, headFs: 27.1, qs: [], qBase: 0, pitch: 66, chev: `${D}v3-x.png`, chevRect: [0, 0, 0, 0], divs: [] },
    ],
  },

  /* 4 --------------------------------------------------------------- high-quality cable manufacturing company kerala */
  {
    query: "high-quality cable manufacturing company kerala", W: 1092, H: 649, hline: 0, box: [219, 18, 979, 70], dark: true, dots: [6, 18], hlK: 1.1,
    strips: [{ y: 0, h: 3, color: "#363840" }, { y: 3, h: 1, color: STRIP[0] }, { y: 4, h: 1, color: STRIP[1] }],
    logo: img(4, "logo", [33, 33, 125, 41]),
    icons: { x: img(4, "x", [974, 41, 23, 23]), mic: img(4, "mic", [1040, 38, 23, 29]) },
    divider: { x: 1017, y1: 31, y2: 74 },
    q: { x: 247, base: 61, fs: 21.6 }, left: 35, favSize: 38, colRight: 925,
    t: t({ titleFs: 29.7, title: 81 }),
    blocks: [
      {
        k: "res", top: 156, fav: `${D}v4-fav0.png`, site: "Vilvex", url: "https://vilvex.com", dotsX: 254, title: [VX_TITLE], hl: true,
        snip: ["**Vilvex is a leading provider of PVC-Insulated Wires and Cables** , serving the Indian market since", "1995. Our high-quality cables are manufactured. Kerala – ..."],
      },
      {
        k: "res", top: 361, fav: `${D}v4-fav1.png`, site: "TRACO CABLE", url: "https://www.tracocable.com", dotsX: 333, title: ["TRACO Cable Company"], snip: TRACO_SNIP,
        lines: [{ t: "Missing: ~~quality~~ | Show results with: ^^quality^^", dy: 182 }],
      },
      { k: "res", top: 599, fav: `${D}v4-fav2.png`, site: "Justdial", url: "https://www.justdial.com › ... › 154+ Listings", dotsX: 456, title: [], snip: [] },
    ],
  },

  /* 5 --------------------------------------------------------------- PVC Wire Manufacturer in kerala */
  {
    query: "PVC Wire Manufacturer in kerala", W: 1123, H: 648, hline: 0, box: [219, 7, 979, 70], dark: true, dots: [6, 18], hlK: 1.1,
    logo: img(5, "logo", [33, 22, 125, 41]),
    icons: { x: img(5, "x", [974, 30, 23, 23]), mic: img(5, "mic", [1040, 27, 23, 29]), lens: img(5, "lens", [1091, 28, 28, 28]) },
    divider: { x: 1017, y1: 20, y2: 63 },
    q: { x: 248, base: 50, fs: 21.6 }, left: 35, favSize: 38, colRight: 925,
    t: t({ titleFs: 29.7, title: 81 }),
    blocks: [
      { k: "res", top: 133, fav: `${D}v5-fav0.png`, site: "Vilvex", url: "https://vilvex.com", dotsX: 254, title: [VX_TITLE], snip: VX_SNIP_A, hl: true },
      {
        k: "res", top: 339, fav: `${D}v5-fav1.png`, site: "Justdial", url: "https://www.justdial.com › ... › 16+ Listings", dotsX: 446, title: ["Top Pvc Wire Manufacturers in Ernakulam near me"],
        snip: ["**PVC Wire Manufacturers in Ernakulam** ; Name, Traco Cable Company · Havells INDIA Ltd ; Address,", "Kochi, Panampilly Nagar, Ernakulam - 682036 ; Listed Categories.  __Read more__"],
      },
      {
        k: "res", top: 544, fav: `${D}v5-fav2.png`, site: "IndiaMART", url: "https://dir.indiamart.com › ... › PVC Wire", dotsX: 429, title: ["PVC Wire in Kochi, Kerala"], snip: [],
        thumb: { src: `${D}v5-sliver.png`, rect: [34, 641, 900, 7] },
      },
    ],
  },

  /* 6 --------------------------------------------------------------- polyvinyl chloride insulated wires kerala */
  {
    query: "polyvinyl chloride insulated wires kerala", W: 1240, H: 663, hline: 0, box: [234, 12, 979, 70], dark: true, dots: [6, 18], hlK: 1.1,
    logo: img(6, "logo", [48, 27, 125, 41]),
    icons: { x: img(6, "x", [989, 35, 23, 23]), mic: img(6, "mic", [1055, 32, 23, 29]), lens: img(6, "lens", [1106, 33, 28, 28]), search: img(6, "search", [1159, 33, 28, 28]) },
    divider: { x: 1032, y1: 25, y2: 68 },
    q: { x: 262, base: 55, fs: 21.6 }, left: 50, favSize: 38, colRight: 940,
    t: t({ titleFs: 30, title: 80.5 }),
    blocks: [
      {
        k: "res", top: 143, fav: `${D}v6-fav0.png`, site: "IndiaMART", url: "https://dir.indiamart.com › ... › PVC Wire", dotsX: 444, title: ["PVC Insulated Copper Wire in Ernakulam"],
        snip: ["**Pvc (insulated Material) Electrical Insulated Wire** · Length: 90 m · Core Material: Copper · Insulation:", "PVC (insulated material) · Color: Yellow, Red, Blue ...  __Read more__"],
        lines: [{ t: "Free delivery", dy: 180 }],
      },
      {
        k: "res", top: 378, fav: `${D}v6-fav1.png`, site: "Vilvex", url: "https://vilvex.com › Blog", dotsX: 320, title: ["PVC Insulated Wires for House Construction in Kerala"], hl: true,
        snip: ["16 Nov 2026 — **PVC general-purpose wires**: are insulated with Polyvinyl Chloride to restrict the entry of", "moisture and prevent physical cracks. They are ...  __Read more__"],
      },
      { k: "paa", head: "People also ask", headBase: 603.7, headFs: 27.1, qFs: 21.6, qs: ["Is PVC used for wire insulation?"], qBase: 665.8, pitch: 66, chev: `${D}v6-chev.png`, chevRect: [882, 636, 48, 27], divs: [] },
    ],
  },
];

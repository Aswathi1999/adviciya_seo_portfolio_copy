/**
 * Google Search result pages, transcribed from the six Tora Bullion captures. Every number is a pixel measurement taken
 * from the capture itself (each one has its own width and zoom), so the component can lay each page out in container-width
 * units and the proportions equal the screenshot. Text is exactly what the capture shows, including where it is cut off.
 * Markup in snippets: **bold**, __underlined link__.
 */
export type Rect = [x: number, y: number, w: number, h: number];

export type SerpResultBlock = {
  k: "res";
  /** y of the top of the favicon circle */
  top: number;
  fav: string;
  site: string;
  url: string;
  /** x of the vertical-dots glyph */
  dotsX: number;
  title: string[];
  visited?: boolean;
  /** extra distance between a wrapped title's lines */
  titlePitch?: number;
  /** shifts everything under the title (when the title wraps) */
  belowDy?: number;
  snip: string[];
  meta?: { pin: string; text: string };
  thumb?: { src: string; rect: Rect };
  /** extra picture inline in the first snippet line (phone emoji): src, rect */
  inline?: { src: string; rect: Rect };
  hl?: boolean;
};
export type SerpPaaBlock = { k: "paa"; head: string; headBase: number; qs: string[]; qBase: number; pitch: number; chev: string; chevRect: Rect; divs: number[] };
export type SerpRelBlock = { k: "rel"; head: string; headBase: number; dots: string; dotsRect: Rect; search: string; tiles: { rect: Rect; lines: { t: string; base: number }[] }[]; tileX: number; searchDx: number; searchDy: number };
export type SerpBlock = SerpResultBlock | SerpPaaBlock | SerpRelBlock;

export type SerpPageShot = {
  query: string;
  W: number;
  H: number;
  hline: number;
  box: Rect;
  logo: { src: string; rect: Rect };
  icons: { x: { src: string; rect: Rect }; mic: { src: string; rect: Rect }; lens: { src: string; rect: Rect } };
  divider: { x: number; y1: number; y2: number };
  edge?: { src: string; rect: Rect };
  q: { x: number; base: number; fs: number };
  /** result column: left edge of text, favicon size, right edge of the column */
  left: number;
  favSize: number;
  colRight: number;
  t: {
    siteFs: number; urlFs: number; titleFs: number; snipFs: number; pitch: number; metaFs?: number; titleSans?: boolean; textDx: number;
    site: number; url: number; title: number; snip: number; dotsDy: number;
  };
  blocks: SerpBlock[];
};

const D = "/images/projects/serp/";
const TORA_TITLE = "Tora Bullion: Gold & Silver Bullion in Dubai & Abu Dhabi";

type T = SerpPageShot["t"];
/** the capture's 1.25x-style profile (shots 1, 2, 3, 6) and the smaller one (shots 4, 5) */
const tBig = (o: Partial<T> = {}): T => ({ titleSans: true, textDx: 49.5, siteFs: 17.6, urlFs: 15, titleFs: 27.55, snipFs: 17.5, pitch: 28, site: 11, url: 35, title: 74, snip: 104.5, dotsDy: 21, ...o });
const tSmall = (o: Partial<T> = {}): T => ({ titleSans: true, textDx: 45.5, siteFs: 15.7, urlFs: 13.9, titleFs: 24.77, snipFs: 15.4, pitch: 24.7, site: 11, url: 33, title: 69, snip: 95, dotsDy: 19.5, metaFs: 15.4, ...o });

const icons = (i: number, r: { x: Rect; mic: Rect; lens: Rect }) => ({
  x: { src: `${D}s${i}-x.png`, rect: r.x },
  mic: { src: `${D}s${i}-mic.png`, rect: r.mic },
  lens: { src: `${D}s${i}-lens.png`, rect: r.lens },
});

export const serpShots: SerpPageShot[] = [
  /* 1 --------------------------------------------------------------- Bullion Dealer in Dubai */
  {
    query: "Bullion Dealer in Dubai", W: 1727, H: 845, hline: 86, box: [238, 9, 1076, 64],
    logo: { src: `${D}s0-logo.png`, rect: [66, 21, 117, 39] },
    icons: icons(0, { x: [1160, 31, 19, 19], mic: [1217, 26, 22, 28], lens: [1265, 28, 26, 26] }),
    divider: { x: 1197, y1: 26, y2: 55 }, edge: { src: `${D}s0-edge.png`, rect: [1722, 34, 5, 14] },
    q: { x: 264, base: 48.4, fs: 19.95 }, left: 263, favSize: 35, colRight: 1077,
    t: tBig({ titleSans: false, titleFs: 27.5, siteFs: 17.5, title: 71.8, site: 10.5, url: 33.3, snip: 103.5, snipFs: 17.55 }),
    blocks: [
      {
        k: "res", top: 118, fav: `${D}s0-fav0.png`, site: "Tora Bullion", url: "https://www.torabullion.com", dotsX: 524,
        title: [TORA_TITLE], visited: true, hl: true,
        snip: ["Tora Bullion **provides 24K investment-grade gold bullion in Dubai** with internationally accepted", "standards and follows all the compliance requirements of the UAE ...  __Read more__"],
      },
      {
        k: "paa", head: "People also ask", headBase: 322, qs: ["Where to buy bullion in Dubai?", "Who is the best bullion dealer?", "Is gold bullion cheaper in Dubai?", "Can I buy gold in the UAE and sell in India?"],
        qBase: 380.5, pitch: 66, chev: `${D}chev.png`, chevRect: [1033, 351, 45, 45], divs: [406, 472, 538],
      },
      {
        k: "rel", head: "Related searches", headBase: 685.6, dots: `${D}reldots.png`, dotsRect: [476, 669, 6, 17], search: `${D}search.png`, tileX: 20, searchDx: 0, searchDy: 0,
        tiles: [
          { rect: [263, 717, 400, 65], lines: [{ t: "**Best gold buyers** in Dubai", base: 758.3 }] },
          { rect: [678, 717, 400, 65], lines: [{ t: "**Online gold shopping**", base: 758.3 }] },
          { rect: [263, 792, 400, 81], lines: [{ t: "**Best** bullion **dealers** in Dubai", base: 840 }] },
          { rect: [678, 792, 400, 81], lines: [{ t: "Dubai **gold refinery wholesale**", base: 824.8 }, { t: "**buyers**", base: 854.8 }] },
        ],
      },
    ],
  },

  /* 2 --------------------------------------------------------------- silver bullion Dubai */
  {
    query: "silver bullion Dubai", W: 1511, H: 906, hline: 86, box: [238, 9, 1076, 64],
    logo: { src: `${D}s1-logo.png`, rect: [66, 21, 117, 39] },
    icons: icons(1, { x: [1160, 31, 19, 19], mic: [1217, 26, 22, 28], lens: [1265, 28, 26, 26] }),
    divider: { x: 1197, y1: 26, y2: 55 },
    q: { x: 264, base: 48, fs: 19.95 }, left: 263, favSize: 35, colRight: 1077,
    t: tBig({ title: 75.3, url: 35.3, snip: 104.2 }),
    blocks: [
      {
        k: "res", top: 120, fav: `${D}s1-fav0.png`, site: "Tora Bullion", url: "https://www.torabullion.com", dotsX: 524, title: [TORA_TITLE], hl: true,
        thumb: { src: `${D}s1-th0.png`, rect: [963, 123, 115, 115] },
        snip: ["**Buy certified gold & silver bars and coins in Dubai** and Abu Dhabi. DET-licensed", "since 2016, LBMA-certified purity, live spot pricing, easy buyback."],
      },
      {
        k: "res", top: 305, fav: `${D}s1-fav1.png`, site: "IBV Gold Dubai", url: "https://ibvgold.ae › Shop › Gold › Silver › Platinum", dotsX: 671, title: ["IBV Gold Dubai: Buy Gold, Silver & Platinum"],
        thumb: { src: `${D}s1-th1.png`, rect: [963, 308, 115, 115] },
        snip: ["**Buy gold, silver and platinum bullion from IBV Gold Dubai**. DMCC-registered", "dealer with secure storage and UAE-wide delivery."],
      },
      {
        k: "res", top: 490, fav: `${D}s1-fav2.png`, site: "CKS Gold", url: "https://cksgold.ae › product-category › silver-bars", dotsX: 667, title: ["Buy Silver Bars in Dubai | Top Quality Bars"],
        thumb: { src: `${D}s1-th2.png`, rect: [963, 493, 115, 115] },
        snip: ["**Buy silver bars in Dubai online with CKS Gold**. Get premium silver bars in multiple", "sizes at great prices. 100% purity guaranteed."],
      },
      {
        k: "res", top: 675, fav: `${D}s1-fav3.png`, site: "Live Price of Gold", url: "https://www.livepriceofgold.com › silver-price › dubai", dotsX: 687, title: ["Silver Price in Dubai"],
        snip: ["**Silver**/Gram, **Silver**/AED, High ; (999) **Silver**/gram, 5.43, 5.58 ; (958) Britannia/gram, 5.20, 5.35 ; (925)", "Sterling/gram, 5.02, 5.16 ; (916) 22K/gram, 4.97, 5.11 ...  __Read more__"],
      },
      {
        k: "res", top: 860, fav: `${D}s1-fav4.png`, site: "Mint Jewels", url: "https://mintjewels.ae › Store › Dubai", dotsX: 579, title: [],
        thumb: { src: `${D}s1-th3.png`, rect: [963, 863, 115, 43] },
        snip: [],
      },
    ],
  },

  /* 3 --------------------------------------------------------------- gold bullion dealers abu dhabi */
  {
    query: "gold bullion dealers abu dhabi", W: 1727, H: 896, hline: 84, box: [238, 7, 1076, 64],
    logo: { src: `${D}s2-logo.png`, rect: [66, 19, 117, 39] },
    icons: icons(2, { x: [1160, 29, 19, 19], mic: [1217, 24, 22, 28], lens: [1265, 26, 26, 26] }),
    divider: { x: 1197, y1: 24, y2: 53 }, edge: { src: `${D}s2-edge.png`, rect: [1722, 32, 5, 14] },
    q: { x: 264, base: 45, fs: 20.5 }, left: 263, favSize: 35, colRight: 1077,
    t: tBig({ siteFs: 17.75, title: 73.5, url: 34, snip: 104.5 }),
    blocks: [
      {
        k: "res", top: 126, fav: `${D}s2-fav0.png`, site: "Bullion.Directory", url: "https://bullion.directory › all › bullion-dealers-uae › ae-az", dotsX: 712, title: ["Gold Dealers Abu Dhabi"],
        thumb: { src: `${D}s2-th0.png`, rect: [963, 129, 115, 115] },
        snip: ["Category: **Abu Dhabi Bullion Dealers** / Gold Dealers · Int. Precious Metal Refiners ·", "Ajanta Jewellers · Al Jazira Jewellery · Abu Dhabi Gold Souk · Gold Bullion ...  __Read__", "__more__"],
      },
      {
        k: "res", top: 338, fav: `${D}s2-fav1.png`, site: "Tora Bullion", url: "https://www.torabullion.com", dotsX: 524, title: [TORA_TITLE], hl: true,
        thumb: { src: `${D}s2-th1.png`, rect: [962, 341, 116, 115] },
        snip: ["**Tora Bullion provides gold bullions ranging from 1 gram to 1 kilogram** with the", "highest purity products in our Dubai and Abu Dhabi outlets. 1g – 1kg:", "Available ...  __Read more__"],
      },
      {
        k: "res", top: 551, fav: `${D}s2-fav2.png`, site: "Mint Jewels", url: "https://mintjewels.ae › Store", dotsX: 527, title: ["Abu Dhabi"],
        thumb: { src: `${D}s2-th2.png`, rect: [963, 554, 115, 115] },
        snip: ["**Mint Jewels, Dubai** is leading gold buyers to sell gold for cash. Contact: 043967916."],
      },
      {
        k: "res", top: 713, fav: `${D}s2-fav3.png`, site: "Instagram · best_bullion", url: "1.2K+ followers", dotsX: 530, title: ["BEST BULLION @ ABUDHABI (@best_bullion) · Abu", "Dhabi"], titlePitch: 35, belowDy: 35,
        thumb: { src: `${D}s2-th3.png`, rect: [963, 715, 115, 116] },
        inline: { src: `${D}s2-phone.png`, rect: [581, 839, 20, 18] },
        snip: ["**Best Bullion 0569960137, 0569960138** ￼ 025556034. We sell Gold bars & coins at", "Wholesale price & We buy used and old gold at best market price. Follow.  __Read more__"],
      },
    ],
  },

  /* 4 --------------------------------------------------------------- buy gold bullion dubai */
  {
    query: "buy gold bullion dubai", W: 1582, H: 905, hline: 79, box: [293, 9, 968, 59],
    logo: { src: `${D}s3-logo.png`, rect: [138, 19, 108, 35] },
    icons: icons(3, { x: [1122, 30, 17, 17], mic: [1174, 25, 19, 26], lens: [1216, 26, 25, 25] }),
    divider: { x: 1156, y1: 25, y2: 51 },
    q: { x: 315.5, base: 45.3, fs: 18.55 }, left: 315, favSize: 32, colRight: 1048,
    t: tSmall({ textDx: 44, siteFs: 15.85, urlFs: 13.5, snipFs: 15.75, metaFs: 15.75, snip: 95.7 }),
    blocks: [
      {
        k: "res", top: 126, fav: `${D}s3-fav0.png`, site: "goldsouk.ae", url: "https://goldsouk.ae › bullion-dealers-in-dubai", dotsX: 651, title: ["Bullion Dealers in Dubai Verified Directory - Gold Souq"],
        snip: ["1 day ago — **Bullion dealers in Dubai**: verified listings, map, contact details and reviews from the Gold", "Souq directory."],
      },
      {
        k: "res", top: 292, fav: `${D}s3-fav1.png`, site: "Tora Bullion", url: "https://www.torabullion.com", dotsX: 550, title: [TORA_TITLE], hl: true,
        thumb: { src: `${D}s3-th0.png`, rect: [945, 296, 104, 104] },
        snip: ["**Buy** certified **gold** &amp; silver bars and coins in **Dubai** and Abu Dhabi. GOLDAED", "431.26/g. Tora **Bullion** provides 24K investment-grade **gold bullion** in **Dubai**"],
      },
      {
        k: "res", top: 459, fav: `${D}s3-fav2.png`, site: "Lumad Gold", url: "https://cashforgold.ae › buy-gold", dotsX: 578, title: ["Buy Gold Bullion Shop Online | Pamp Gold Bars Dubai"],
        thumb: { src: `${D}s3-th1.png`, rect: [945, 463, 104, 104] },
        snip: ["Looking to buy gold bullion in Dubai? **Get genuine PAMP gold bars with**", "**certification**. Safe online purchases at Lumad Gold with best prices and trusted ..."],
        meta: { pin: `${D}s3-pin1.png`, text: "Al Daghaya - Al Sabkha · Closed" },
      },
      {
        k: "res", top: 650, fav: `${D}s3-fav3.png`, site: "Emirates Gold", url: "https://emiratesgold.ae", dotsX: 522, title: ["Emirates Gold"],
        thumb: { src: `${D}s3-th2.png`, rect: [944, 653, 105, 105] },
        snip: ["**Emirates Gold also produces a wide range of gold bullion bars** which are refined", "up to 999.9, with the purities matching the demand from the market."],
        meta: { pin: `${D}s3-pin2.png`, text: "Al Thanyah Fifth - Jumeirah Lakes Towers · Closed" },
      },
      {
        k: "res", top: 841, fav: `${D}s3-fav4.png`, site: "emirae.pro", url: "https://emirae.pro › Gold › Gold shops", dotsX: 611, title: ["Gold bars and coins in the UAE - Emirae Pro"],
        snip: [],
      },
    ],
  },

  /* 5 --------------------------------------------------------------- buy silver bullion uae */
  {
    query: "buy silver bullion uae", W: 1552, H: 907, hline: 79, box: [277, 9, 968, 59],
    logo: { src: `${D}s4-logo.png`, rect: [122, 19, 108, 35] },
    icons: icons(4, { x: [1106, 30, 17, 17], mic: [1158, 25, 19, 26], lens: [1200, 26, 25, 25] }),
    divider: { x: 1140, y1: 25, y2: 51 },
    q: { x: 300, base: 44.7, fs: 18.25 }, left: 299, favSize: 32, colRight: 1032,
    t: tSmall({ urlFs: 13.5, title: 68.6, url: 32.3, snip: 96, snipFs: 15.8, metaFs: 15.8 }),
    blocks: [
      {
        k: "res", top: 118, fav: `${D}s4-fav0.png`, site: "Tora Bullion", url: "https://www.torabullion.com", dotsX: 534, title: [TORA_TITLE], hl: true,
        snip: ["**Buy** certified gold & **silver** bars and coins in Dubai and Abu Dhabi. DET-licensed since 2016, LBMA-", "certified purity, live spot pricing, easy buyback."],
      },
      {
        k: "res", top: 284, fav: `${D}s4-fav1.png`, site: "Ashoka Global", url: "https://www.ashokaglobal.ae › product-silver", dotsX: 634, title: ["Buy Silver Bullion Bars & Coins from Dubai"],
        snip: ["**Buy pure silver bars and coins ideal for global investment**. High-quality silver bullion with secure", "shipping, strong liquidity & trusted market support."],
      },
      {
        k: "res", top: 451, fav: `${D}s4-fav2.png`, site: "CKS Gold", url: "https://cksgold.ae › product-category › silver-bars", dotsX: 662, title: ["Buy Silver Bars in Dubai | Top Quality Bars"],
        snip: ["**Buy silver bars in Dubai online with CKS Gold**. Get premium silver bars in multiple sizes at great", "prices. 100% purity guaranteed. in Dubai and UAE."],
      },
      {
        k: "res", top: 617, fav: `${D}s4-fav3.png`, site: "IBV Gold Dubai", url: "https://ibvgold.ae › Shop › Gold › Silver › Platinum", dotsX: 666, title: ["IBV Gold Dubai: Buy Gold, Silver & Platinum"],
        snip: ["**Buy gold, silver and platinum bullion from IBV Gold Dubai**. DMCC-registered dealer with secure", "storage and UAE-wide delivery. Prices are in AED, across the UAE"],
      },
      {
        k: "res", top: 784, fav: `${D}s4-fav4.png`, site: "Mint Jewels", url: "https://mintjewels.ae › Store › Dubai", dotsX: 583, title: ["Buy Silver Dubai"],
        snip: ["Mint Jewels is 15-year-old gold & **silver** seller based in Dubai & Sharjah. We do Home Delivery & Cash", "On Delivery ✓ **Buy**-back option, anytime. Contact Tel: +971 ..."],
      },
    ],
  },

  /* 6 --------------------------------------------------------------- silver investment abudhabi */
  {
    query: "silver investment abudhabi", W: 1402, H: 910, hline: 88, box: [236, 11, 1076, 64],
    logo: { src: `${D}s5-logo.png`, rect: [64, 23, 117, 39] },
    icons: icons(5, { x: [1158, 33, 19, 19], mic: [1215, 28, 22, 28], lens: [1263, 30, 26, 26] }),
    divider: { x: 1195, y1: 28, y2: 57 },
    q: { x: 262, base: 48.5, fs: 20.5 }, left: 261, favSize: 35, colRight: 1076,
    t: tBig({ title: 73.5, site: 10.5, url: 35.2, snip: 104.5 }),
    blocks: [
      {
        k: "res", top: 132, fav: `${D}s5-fav0.png`, site: "Tora Bullion", url: "https://www.torabullion.com", dotsX: 522, title: [TORA_TITLE], hl: true,
        snip: ["**Buy certified gold & silver bars and coins in Dubai and Abu Dhabi**. DET-licensed since 2016, LBMA-", "certified purity, live spot pricing, easy buyback."],
      },
      {
        k: "res", top: 317, fav: `${D}s5-fav1.png`, site: "BricketX", url: "https://www.bricketx.com › Investment Packages", dotsX: 661, title: ["Silver: 2 Year Investment Plan, 16–19%"],
        snip: ["The BricketX **Silver** package is a 2-year asset-backed **investment** targeting 16–19% annual returns. It", "sits one level above Bronze -a longer commitment in exchange ...  __Read more__"],
      },
      {
        k: "res", top: 502, fav: `${D}s5-fav2.png`, site: "Dar Al Dahab", url: "https://daraldahab.com › Products", dotsX: 564, title: ["Investment Silver Bars UAE"],
        snip: ["**Explore investment silver bars from Dar Al Dahab in the UAE**. Sealed minted .999 silver bars for", "strategic holdings."],
      },
      {
        k: "res", top: 687, fav: `${D}s5-fav3.png`, site: "Mashreq", url: "https://www.mashreq.com › uae › gold › wealth-solutions", dotsX: 712, title: ["Gold & Silver Edge Account - Investment"],
        snip: ["**Your Gold/Silver Edge Investment Account** allows you the freedom to buy gold/silver online and", "convert gold/silver to cash at your convenience.  __Read more__"],
      },
      {
        k: "res", top: 872, fav: `${D}s5-fav4.png`, site: "Metals Radar", url: "https://metalsradar.com › Home › Silver Investment", dotsX: 678, title: [],
        snip: [],
      },
    ],
  },
];

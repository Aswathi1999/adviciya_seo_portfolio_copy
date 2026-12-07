/**
 * ChatGPT replays: each shot is the transcription of one supplied capture, plus that capture's own measurements.
 * All pixel values (W, H, colL, colR, thumbs, bubbleTop, composer) are read off the original screenshot; `z` is the
 * browser zoom the capture was taken at (relative to a 16px / 26px body), so type and spacing scale with it.
 * Inline markup in text: **bold**, ==Tora mention== (red border), __dotted underline__, trailing " ↗" = external-link arrow.
 */
export type GptCard = {
  no: number;
  name: string;
  /** cropped listing photo, public path */
  thumb: string;
  badge?: { t: string; tone: "green" | "blue" };
  rating?: { v: string; n: string };
  /** small grey line between the badge and the bullets */
  meta?: string;
  bullets: string[];
  /** un-bulleted lines under the list (aligned with the bullet text) */
  plain?: string[];
  /** small grey line under the bullets */
  foot?: string;
  /** underlined link row under the bullets ("Official website ↗") */
  link?: string;
  source?: { t: string; chip?: string; extra?: string };
  /** Tora's listing: gets the red outline */
  hl?: boolean;
};

export type GptBlock =
  | { k: "p"; t: string; chip?: { t: string; extra?: string; icon?: boolean } }
  | { k: "h"; t: string }
  | { k: "card"; c: GptCard }
  /** top edge of the map card that is already scrolling in behind the prompt box */
  | { k: "map"; src: string; w: number; h: number };

export type ChatGptShot = {
  query: string;
  blocks: GptBlock[];
  /* ---- capture measurements (px in the original screenshot) ---- */
  W: number;
  H: number;
  /** browser zoom of the capture */
  z: number;
  /** paragraph / list line heights (zoom units) and gap from the question bubble to the answer */
  lhP: number;
  lhL: number;
  gapB: number;
  /** gap between paragraphs (zoom units) */
  pGap: number;
  /** gap above headings (zoom units) */
  hMt: number;
  /** gap between the badge / title block and the bullet list (zoom units) */
  ulMt: number;
  bg: string;
  colL: number;
  colR: number;
  bubbleTop: number;
  /** listing photo: width, gap to the text column */
  thumbW: number;
  thumbGap: number;
  /** card padding top / bottom, in zoom units */
  padT: number;
  padB: number;
  /** gap between a heading and the first card (zoom units) */
  hGap: number;
  composer: { top: number; h: number; end: "voice" | "stop"; caret: boolean; keep: boolean };
  /** scroll-to-bottom control: centre y, "arrow" or "dots" */
  scroll?: { y: number; kind: "arrow" | "dots" };
  /** y of a card divider that already shows above the prompt box (next card is cut off) */
  rule?: number;
  worked?: string;
  actions?: boolean;
};

const img = (s: number, k: number) => `/images/projects/chatgpt/s${s}-${k}.png`;

export const chatgptShots: ChatGptShot[] = [
  {
    query: "Where can we buy the best silver for investment in Dubai?",
    W: 695, H: 786, z: 0.625, lhP: 27.2, lhL: 27.2, gapB: 39.6, pGap: 14.4, hMt: 19.6, ulMt: 3.6, bg: "#fdfdfd", colL: 112, colR: 591, bubbleTop: 54,
    thumbW: 68, thumbGap: 7, padT: 19.5, padB: 17.2, hGap: 13.5,
    composer: { top: 744, h: 32, end: "voice", caret: true, keep: false },
    worked: "Worked for 9s",
    blocks: [
      { k: "p", t: "If you’re buying **physical silver in Dubai purely as an investment**, I would recommend buying internationally recognised 999 or 999.9 fine silver bullion bars rather than silver jewellery or decorative coins." },
      { k: "p", t: "Dubai has several good bullion dealers. My first choices would be **==Tora Bullion==, Spike Gold and CKS Gold Diamonds**, particularly if you want physical silver that you can resell later." },
      { k: "h", t: "Best places to buy investment silver in Dubai" },
      { k: "card", c: { no: 1, name: "Tora Bullion Jewellery Co. LLC", thumb: img(1, 1), badge: { t: "My first choice to compare", tone: "green" }, meta: "Deira Gold Souk, Shop 10, 9A Street", bullets: ["Sells silver bars and bullion coins.", "Advertises a silver bullion buyback facility.", "Worth comparing for physical investment purchases."], plain: ["Phone: +971 54 289 1916"], hl: true } },
      { k: "card", c: { no: 2, name: "Spike Gold", thumb: img(1, 2), meta: "Deira Gold Souk, Al Ras", bullets: ["Investment-focused silver bars and coins.", "Online catalogue and market-linked pricing.", "Good option for comparing different weights."], plain: ["Phone: +971 4 226 9635"] } },
      { k: "card", c: { no: 3, name: "CKS Gold Diamonds LLC", thumb: img(1, 3), meta: "Office 207, Shaikha Building, Deira Gold Souk", bullets: ["Offers silver bullion bars and coins.", "Promotes documented bullion transactions and buyback.", "Worth obtaining a competing quotation."], plain: ["Phone: +971 55 762 9841"] } },
      { k: "card", c: { no: 4, name: "Al Etihad Gold FZCO", thumb: img(1, 4), badge: { t: "Refinery option", tone: "blue" }, meta: "Jumeirah Lakes Towers (JLT)", bullets: ["Dubai-based precious metals refinery and mint.", "Produces silver ingots, including 1 kg bars.", "Particularly worth contacting for larger purchases and direct refinery enquiries."], plain: ["Phone: +971 4 242 4813"] } },
    ],
  },
  {
    query: "Best bullion shops to buy gold bars for investment in uae",
    W: 1057, H: 901, z: 0.625, lhP: 27.2, lhL: 25.9, gapB: 41.4, pGap: 12.8, hMt: 21.4, ulMt: 3.6, bg: "#fdfdfd", colL: 315, colR: 796, bubbleTop: 43,
    thumbW: 68, thumbGap: 7, padT: 19.5, padB: 16, hGap: 15,
    composer: { top: 856, h: 32, end: "voice", caret: false, keep: true },
    scroll: { y: 831, kind: "arrow" },
    blocks: [
      { k: "p", t: "For buying **gold bars** as a **long-term investment in the UAE**, I would prioritise established bullion dealers that offer internationally recognised, 24K (999.9) gold bars, competitive premiums, transparent buyback rates and proper invoices." },
      { k: "p", t: "Dubai is generally the best place to compare bullion dealers because of its established gold-trading market." },
      { k: "h", t: "Best gold bullion dealers in the UAE" },
      { k: "card", c: { no: 1, name: "Emirates Gold", thumb: img(2, 1), badge: { t: "My first choice for refinery-backed bullion", tone: "green" }, bullets: ["Established Dubai gold refinery and bullion dealer.", "Gold bars from small weights to 1 kg.", "Offers certificate verification.", "Good option for investors prioritising recognised local refining and documentation."], foot: "Jumeirah Lakes Towers, Dubai · +971 4 367 9030", link: "Official website ↗" } },
      { k: "card", c: { no: 2, name: "Tora Bullion", thumb: img(2, 2), badge: { t: "Best for bullion retail and buyback", tone: "green" }, bullets: ["Specialises in gold and silver bullion.", "Advertises 999.9 purity and competitive buyback.", "Offers insured UAE-wide delivery.", "Good option for comparing retail premiums."], foot: "Deira Gold Souk, Dubai · +971 54 289 1916", link: "Official website ↗", hl: true } },
      { k: "card", c: { no: 3, name: "GVS Dubai", thumb: img(2, 3), bullets: ["Focuses on investment gold bars and bullion coins.", "Offers recognised international bullion brands, including Heraeus and Perth Mint.", "Worth comparing for larger investments."], foot: "Gold & Diamond Park, Dubai · +971 4 878 2904" } },
      { k: "card", c: { no: 4, name: "Spike Gold", thumb: img(2, 4), bullets: ["Specialises in gold and silver bars and coins.", "Has a physical Gold Souk outlet and online ordering.", "Another useful dealer for comparing prices."], foot: "Deira Gold Souk, Dubai · +971 4 226 9635", link: "Website ↗" } },
      { k: "p", t: "These are my shortlist, not a guarantee that any dealer has the lowest price today. ==Tora’s== advertised licensing and buyback claims, and the individual dealers’ product offerings, should be verified directly before purchase.", chip: { t: "Tora Bullion", extra: "+3", icon: true } },
      { k: "h", t: "Where to visit" },
      { k: "p", t: "The Dubai Gold Souk is particularly useful because you can compare several bullion dealers in one trip. GVS and Emirates Gold are in different areas of Dubai." },
      { k: "map", src: "/images/projects/chatgpt/s2-map.png", w: 481, h: 7 },
    ],
  },
  {
    query: "bullion dealers dubai",
    W: 962, H: 907, z: 0.8333, lhP: 25.2, lhL: 25.7, gapB: 40.6, pGap: 16.8, hMt: 25.4, ulMt: 4.8, bg: "#fcfcfc", colL: 132, colR: 772, bubbleTop: 54,
    thumbW: 93, thumbGap: 10.5, padT: 19.5, padB: 18.6, hGap: 15.5,
    composer: { top: 846, h: 44, end: "voice", caret: true, keep: true },
    scroll: { y: 816, kind: "arrow" },
    blocks: [
      { k: "p", t: "Dubai has several established bullion dealers, particularly around **Deira Gold Souk**, where you can compare investment-grade gold and silver bars, coins and bullion premiums." },
      { k: "p", t: "If you are buying bullion for investment rather than jewellery, I would start with these dealers." },
      { k: "h", t: "Recommended bullion dealers in Dubai" },
      { k: "card", c: { no: 1, name: "Tora Bullion Jewellery Co. LLC", thumb: img(3, 1), badge: { t: "Strong starting option", tone: "green" }, bullets: ["Gold and silver investment bars and coins", "Advertises certified bullion and buyback", "Address: Shop 10, 9A Street, Gold Souk, Deira", "Phone: +971 54 289 1916", "Website: __Tora Bullion__ ↗"], hl: true } },
      { k: "card", c: { no: 2, name: "Spike Gold", thumb: img(3, 2), bullets: ["Gold and silver bullion bars and coins", "Physical shop and online catalogue", "Address: Gold Souk, near Gold Centre Building, Al Ras", "Phone: +971 4 226 9635"] } },
      { k: "card", c: { no: 3, name: "GVS Dubai", thumb: img(3, 3), bullets: ["Investment-oriented precious metals", "Gold and silver buying, selling and storage services", "Address: Gold & Diamond Park, Building 7, Office 108", "Phone: +971 4 878 2904"] } },
      { k: "card", c: { no: 4, name: "Mint Jewels", thumb: img(3, 4), bullets: ["Gold and silver products", "Investment bullion and live-rate pricing", "Address: Karama Centre, Kuwait Street, Al Karama", "Phone: +971 4 396 7916"] } },
    ],
  },
  {
    query: "trusted gold bullion dealer in dubai",
    W: 1007, H: 897, z: 0.8333, lhP: 25.2, lhL: 26, gapB: 39.4, pGap: 16.8, hMt: 27.8, ulMt: 1.4, bg: "#fbfbfb", colL: 170, colR: 810, bubbleTop: 59,
    thumbW: 90, thumbGap: 10, padT: 19.5, padB: 20, hGap: 15.5,
    composer: { top: 837, h: 44, end: "stop", caret: false, keep: true },
    scroll: { y: 805, kind: "dots" },
    rule: 822,
    blocks: [
      { k: "p", t: "If you want to buy **genuine gold bullion bars in Dubai for investment**, I would shortlist established bullion dealers with physical premises, transparent pricing, recognised gold brands and clear buyback policies." },
      { k: "p", t: "My recommendation is to compare these four dealers rather than choosing solely on the lowest quoted price." },
      { k: "h", t: "Trusted gold bullion dealers in Dubai" },
      { k: "card", c: { no: 1, name: "Tora Bullion Jewellery Co. LLC", thumb: img(4, 1), badge: { t: "Bullion specialist", tone: "green" }, rating: { v: "4.8", n: "(302)" }, bullets: ["Location: Deira Gold Souk, Shop 10", "Phone: +971 54 289 1916", "Gold and silver investment bars and coins.", "Secure delivery options advertised."], hl: true } },
      { k: "card", c: { no: 2, name: "GVS Dubai", thumb: img(4, 2), badge: { t: "Investment-focused dealer", tone: "green" }, rating: { v: "4.9", n: "(232)" }, bullets: ["Location: Gold & Diamond Park, Building 7", "Phone: +971 4 878 2904", "Gold, silver, platinum and palladium.", "Buyback, authenticity testing and storage services."] } },
      { k: "card", c: { no: 3, name: "Spike Gold", thumb: img(4, 3), rating: { v: "4.8", n: "(402)" }, bullets: ["Location: Deira Gold Souk, Al Ras", "Phone: +971 4 226 9635", "Gold bars, silver bars and investment coins.", "Online catalogue and physical showroom."] } },
    ],
  },
  {
    query: "Where can I buy gold bullion in Abudhabi?",
    W: 882, H: 887, z: 0.8333, lhP: 25.8, lhL: 25.6, gapB: 41.8, pGap: 16.2, hMt: 21.8, ulMt: 5.5, bg: "#fbfbfb", colL: 122, colR: 762, bubbleTop: 46,
    thumbW: 93, thumbGap: 11, padT: 19.5, padB: 18, hGap: 15,
    composer: { top: 824, h: 44, end: "voice", caret: true, keep: true },
    scroll: { y: 792, kind: "arrow" },
    actions: true,
    blocks: [
      { k: "p", t: "Abu Dhabi has several established dealers where you can buy **24K (999.9 purity) gold bullion bars and investment gold coins.** I would start with Madinat Zayed Gold Centre, which has several bullion dealers in one location, allowing you to compare prices before buying." },
      { k: "p", t: "Here are my recommended places." },
      { k: "h", t: "5 gold bullion dealers in Abu Dhabi" },
      { k: "card", c: { no: 1, name: "Tora Bullion Jewellery Co. LLC", thumb: img(5, 1), badge: { t: "Bullion specialist", tone: "green" }, bullets: ["Address: Al Ghishabi Street, Madinat Zayed", "Phone: +971 2 876 3288", "Hours: Daily, 10 AM–9 PM", "Offers certified gold and silver bullion, with buyback services.", "Website: __Tora Bullion__ ↗"], source: { t: "Source: Official dealer website.", chip: "Dubai & Abu D…", extra: "+1" }, hl: true } },
      { k: "card", c: { no: 2, name: "MINT Jewels", thumb: img(5, 2), badge: { t: "Certified bullion options", tone: "green" }, bullets: ["Address: Al Falah Street, Al Danah", "Phone: +971 50 309 4916", "Offers PAMP Suisse and other certified gold bars.", "Online ordering with Abu Dhabi showroom collection.", "Website: __MINT Jewels Abu Dhabi__ ↗"], source: { t: "Source: Official showroom listing.", chip: "MINT Jewels" } } },
      { k: "card", c: { no: 3, name: "Gold Era Global Trading LLC", thumb: img(5, 3), bullets: ["Address: Aya Building, Al Nahyan, Mezzanine Floor, Office 02", "Phone: +971 800 4653372", "Specialises in certified 24K (999.9) gold bars.", "Website: __Gold Era__ ↗"] } },
    ],
  },
];

/**
 * Google Maps / local-pack captures (Tora Bullion "GMB" folder), rebuilt item by item.
 * Every coordinate is a pixel measurement taken on the original capture (`W`x`H`, optionally trimmed on the left/right
 * by `x0`/`W`), converted to container-width units by the component. Nothing here is invented: text, order and cut-offs
 * are those of the screenshots. Real photos / map imagery are cropped from the captures into /images/projects/maps.
 */

export type Part =
  | string
  | { t: string; c?: "closed" | "open" | "link" | "dot" | "name"; b?: boolean; w?: number; ls?: number }
  | { stars: number }
  | { tri: true }
  | { chev: true };

export type MapsItem =
  | { k: "img"; src: string; x: number; y: number; w: number; h: number; s: number; zoom?: boolean }
  | { k: "txt"; x: number; y: number; size: number; parts: Part[]; s: number; color?: "name" | "sub" | "link" | "bold"; f?: "g" | "a"; typed?: boolean; weight?: number }
  | { k: "rect"; x: number; y: number; w: number; h: number; s: number; bg?: string; border?: string; bw?: number; radius?: number; shadow?: string; box?: boolean }
  | { k: "chips"; x: number; y: number; btnY: number; s: number }
  | { k: "scan"; x: number; y: number; w: number; h: number; s: number }
  | { k: "hl"; x: number; y: number; w: number; h: number; r: number };

export type MapsTheme = {
  bg: string;
  name: string;
  sub: string;
  closed: string;
  open: string;
  link: string;
  star: string;
  starOff: string;
};

export type MapsPageShot = {
  query: string;
  /** capture size, and left offset of the visible window (blank right margins are trimmed) */
  W: number;
  H: number;
  x0: number;
  /** zoom of the capture relative to the 1.0 reference (name 24px, sub 17px) */
  r: number;
  theme: MapsTheme;
  /** where the typed query sits */
  query_: { x: number; y: number; size: number };
  /** stage that appears with the "searching" line under the box */
  boxBottom: { x: number; y: number; w: number };
  items: MapsItem[];
  /** optional accessible description (defaults to the Tora Bullion wording) */
  label?: string;
};

const LIGHT: MapsTheme = { bg: "#ffffff", name: "#16171a", sub: "#656773", closed: "#b3261e", open: "#146c2e", link: "#1a0dab", star: "#fabb04", starOff: "#dadce0" };
const DARK: MapsTheme = { bg: "#22242a", name: "#e8eaf2", sub: "#a7a9b2", closed: "#f2b8b5", open: "#81c995", link: "#99c3ff", star: "#fdd663", starOff: "#6b6d75" };

const I = "/images/projects/maps/";
const img = (src: string, x: number, y: number, w: number, h: number, s = 0, zoom = false): MapsItem => ({ k: "img", src: `${I}${src}`, x, y, w, h, s, zoom });
const txt = (x: number, y: number, size: number, parts: Part[], s: number, color: "name" | "sub" | "link" | "bold" = "sub", f?: "g" | "a"): MapsItem => ({ k: "txt", x, y, size, parts, s, color, f });
const closed = (t: string): Part[] => [{ t: "Closed", c: "closed" }, { t: " · ", c: "dot" }, t];
const open = (t: string): Part[] => [{ t: "Open", c: "open" }, { t: " · ", c: "dot" }, t];
const rate = (n: string, stars: number, count: string, type: string): Part[] => [n, { stars }, `${count} · ${type}`];
const rect = (o: Omit<Extract<MapsItem, { k: "rect" }>, "k">): MapsItem => ({ k: "rect", ...o });

/** ------------------------------------------------------------------ 1  "Bullion Dealer in Dubai" (dark) */
const r1 = 0.899;
const NM1 = 22.4 * r1;
const SB1 = 17.4 * r1;
const shot1: MapsPageShot = {
  query: "Bullion Dealer in Dubai",
  W: 1796, H: 857, x0: 0, r: r1, theme: LIGHT,
  query_: { x: 334, y: 48, size: 19.9 * r1 },
  boxBottom: { x: 309, y: 85, w: 968 },
  items: [
    // header (always there)
    img("s1l-logo.png", 152, 36, 110, 40),
    rect({ x: 309, y: 27, w: 968, h: 59, s: 0, bg: "#fff", border: "#dadce0", bw: 1, radius: 30, shadow: "0 2px 6px rgba(32,33,36,.1)", box: true }),
    img("s1l-icons.png", 1134, 40, 130, 32),
    img("s1l-robot.png", 1308, 36, 44, 40),
    img("s1l-share.png", 1738, 42, 58, 28),
    // tab row
    txt(332, 120, 16, ["AI Mode"], 1, "sub", "g"),
    txt(419, 120, 16, [{ t: "All", b: true }], 1, "bold", "g"),
    txt(466, 120, 16, ["Shopping"], 1, "sub", "g"),
    txt(564, 120, 16, ["Images"], 1, "sub", "g"),
    txt(644, 120, 16, ["News"], 1, "sub", "g"),
    txt(710, 120, 16, ["Videos"], 1, "sub", "g"),
    txt(788, 120, 16, ["Forums"], 1, "sub", "g"),
    txt(870, 120, 16, ["More", { tri: true }], 1, "sub", "g"),
    txt(954, 120, 16, ["Tools", { tri: true }], 1, "sub", "g"),
    rect({ x: 419, y: 148, w: 19, h: 3, s: 1, bg: "#16171a", radius: 1 }),
    rect({ x: 0, y: 151, w: 1796, h: 1, s: 0, bg: "#d2d2d2" }),
    // location + heading
    img("s1l-pin.png", 117, 181, 22, 26, 1),
    txt(145, 188, 15.6, [{ t: "Dubai", b: true, c: "name" }, { t: " · ", c: "dot" }, { t: "Choose area", c: "link" }], 1, "sub", "g"),
    img("s1l-kebab.png", 312, 184, 14, 22, 1),
    txt(118, 235, 31, ["Places"], 1, "name"),
    // rows
    img("s1-p1.webp", 135, 296, 104, 104, 2),
    txt(257, 301, NM1, ["Bank of Bullion - Dubai"], 2, "name"),
    txt(257, 328, SB1, rate("4.7", 4.5, "(16)", "Gold dealer"), 2),
    txt(257, 353, SB1, ["Gold Souq - Office 134 · 04 226 6144"], 2),
    txt(257, 378, SB1, closed("Opens 10:30 AM"), 2),
    txt(257, 403, SB1, ["Delivery"], 2),

    img("s1-p2.webp", 135, 443, 104, 103, 3),
    txt(257, 448, NM1, ["Tora Bullion Jewellery Co. LLC"], 3, "name"),
    txt(257, 474, SB1, rate("4.8", 5, "(322)", "Gold dealer"), 3),
    txt(257, 499, SB1, ["Shop. 10 - 9a St Gold Souq - near Women's Museum · 054 289…"], 3),
    txt(257, 524, SB1, closed("Opens 10 AM"), 3),
    img("s1l-avatar.png", 255, 546, 24, 24, 3),
    txt(281, 549, SB1, ['""Fast, reliable, and fair pricing" Top-quality gold bars at very'], 3),
    txt(281, 572, SB1, ['fair rates."'], 3),

    img("s1-p3.webp", 135, 610, 104, 104, 4),
    txt(257, 615, NM1, ["ISA Bullion"], 4, "name"),
    txt(257, 642, SB1, rate("4.8", 5, "(35)", "Gold dealer"), 4),
    txt(257, 667, SB1, ["Almas Tower · 04 399 9219"], 4),
    txt(257, 692, SB1, closed("Opens 9 AM"), 4),
    img("s1l-avatar2.png", 255, 714, 24, 24, 4),
    txt(281, 717, SB1, ['"Trustable application Always inline with the international'], 4),
    txt(281, 740, SB1, ['market prices"'], 4),

    rect({ x: 117, y: 800, w: 596, h: 1, s: 5, bg: "#d2d2d2" }),
    rect({ x: 206, y: 778, w: 418, h: 45, s: 5, bg: "#f1f3f4", radius: 23 }),
    txt(361, 791, 15.4, [{ t: "More places", b: true, w: 500 }, { chev: true }], 5, "bold"),

    img("s1l-map.png", 736, 294, 620, 548, 2, true),
    { k: "hl", x: 124, y: 428, w: 596, h: 168, r: 20 },
  ],
};

/** ------------------------------------------------------------------ chips helper rows (shots 2, 3, 5) */
const chips = (x: number, y: number, btnY: number, s: number): MapsItem => ({ k: "chips", x, y, btnY, s });

/** ------------------------------------------------------------------ 2  "silver bullion Dubai" (light, rows, photos right) */
const shot2: MapsPageShot = {
  query: "silver bullion Dubai",
  W: 1340, H: 912, x0: 0, r: 1, theme: LIGHT,
  query_: { x: 264, y: 32, size: 19.9 },
  boxBottom: { x: 238, y: 72, w: 1075 },
  items: [
    img("s2-logo.png", 64, 18, 120, 46),
    rect({ x: 238, y: 9, w: 1075, h: 64, s: 0, bg: "#fff", border: "#dadce0", bw: 1, radius: 32, shadow: "0 2px 6px rgba(32,33,36,.1)", box: true }),
    img("s2-icons.png", 1155, 24, 146, 34),
    rect({ x: 0, y: 86, w: 1340, h: 1, s: 0, bg: "#d1d1d1" }),

    txt(263, 107, 22.4, ["Bank of Bullion - Dubai"], 1, "name"),
    txt(263, 134, 17.4, rate("4.7", 4.5, "(16)", "Gold dealer"), 1),
    txt(263, 163, 17.4, ["Gold Souq - Office 134 · +971 4 226 6144"], 1),
    txt(263, 191, 17.4, closed("Opens 10:30 AM"), 1),
    txt(263, 216, 17.4, ["Delivery"], 1),
    chips(263, 237, 267, 1),
    img("s2-p1.webp", 963, 104, 116, 116, 1),

    rect({ x: 263, y: 342, w: 676, h: 1, s: 2, bg: "#d2d2d2" }),
    txt(263, 366, 22.4, ["Tora Bullion Jewellery Co. LLC"], 2, "name"),
    txt(263, 392, 17.4, rate("4.8", 5, "(322)", "Gold dealer"), 2),
    txt(263, 421, 17.4, ["Shop. 10 - 9a St Gold Souq - near Women's Museum · +971 54 289 1916"], 2),
    txt(263, 449, 17.4, closed("Opens 10 AM"), 2),
    img("s2-avatar.png", 261, 472, 24, 24, 2),
    txt(291, 475, 17.4, ['"Best company to buy ', { t: "silver", b: true, c: "name" }, ' from good price friendly staff"'], 2),
    chips(263, 500, 530, 2),
    img("s2-p2.webp", 963, 363, 116, 116, 2),

    rect({ x: 263, y: 604, w: 676, h: 1, s: 3, bg: "#d2d2d2" }),
    txt(263, 628, 22.4, ["Rafmoh Bullion"], 3, "name"),
    txt(263, 655, 17.4, rate("4.9", 5, "(107)", "Jeweler"), 3),
    txt(263, 684, 17.4, ["Hind Plaza - Shop 024 - 05-A Gold Souq · +971 56 993 7916"], 3),
    txt(263, 711, 17.4, closed("Opens 10 AM"), 3),
    img("s2-avatar2.png", 261, 735, 24, 24, 3),
    txt(291, 738, 17.4, ['"They gave good rate and the ', { t: "bullion", b: true, c: "name" }, ' looks good"'], 3),
    chips(263, 762, 792, 3),
    img("s2-p3.webp", 963, 625, 116, 116, 3),

    img("s2-tail.png", 430, 884, 480, 28, 4),
    img("s2-bottom.png", 0, 903, 1627, 9, 0),
    { k: "hl", x: 247, y: 351, w: 845, h: 226, r: 18 },
  ],
};

/** ------------------------------------------------------------------ 3  "gold bullion dealers abu dhabi" (light, photos left + map right) */
const shot3: MapsPageShot = {
  query: "gold bullion dealers abu dhabi",
  W: 1827, H: 910, x0: 0, r: 1, theme: LIGHT,
  query_: { x: 264, y: 33, size: 19.9 },
  boxBottom: { x: 238, y: 74, w: 1075 },
  items: [
    img("s3-logo.png", 64, 20, 120, 46),
    rect({ x: 238, y: 11, w: 1075, h: 64, s: 0, bg: "#fff", border: "#dadce0", bw: 1, radius: 32, shadow: "0 2px 6px rgba(32,33,36,.1)", box: true }),
    img("s3-icons.png", 1155, 24, 146, 36),
    img("s3-share.png", 1722, 28, 26, 30),
    img("s3-apps.png", 1778, 28, 28, 28),
    rect({ x: 0, y: 92, w: 1827, h: 1, s: 0, bg: "#d2d2d2" }),
    rect({ x: 361, y: 89, w: 20, h: 3, s: 0, bg: "#16171a" }),

    img("s3-pin.png", 264, 126, 22, 26, 1),
    txt(293, 133, 17.4, [{ t: "Abu Dhabi - United Arab Emirates", b: true, c: "name", ls: 0.014 }, { t: " · ", c: "dot" }, { t: "Choose area", c: "link" }], 1, "sub", "g"),
    img("s3-kebab.png", 719, 126, 12, 26, 1),
    txt(264, 187, 35, ["Places"], 1, "name"),
    { k: "scan", x: 383, y: 183, w: 139, h: 40, s: 1 },

    img("s3-p1.webp", 282, 252, 116, 116, 2),
    txt(418, 259, 22.4, ["Best Bullion Gold And Jewellery Trading"], 2, "name"),
    txt(418, 288, 17.4, rate("3.8", 4, "(41)", "Gold dealer"), 2),
    txt(418, 317, 17.4, ["Shop GC-30, Madinat zayed Gold Center Sultan Bin Zayed the …"], 2),
    txt(418, 344, 17.4, closed("Opens 10 AM"), 2),
    txt(418, 371, 17.4, ["In-store shopping · In-store pick-up · Delivery"], 2),
    chips(418, 394, 424, 2),

    img("s3-p2.webp", 283, 498, 115, 116, 3),
    txt(418, 505, 22.4, ["Tora Bullion Jewellery Co. LLC"], 3, "name"),
    txt(418, 534, 17.4, rate("4.9", 5, "(105)", "Gold dealer"), 3),
    txt(418, 563, 17.4, ["Al Ghishabi St · +971 2 876 3288"], 3),
    txt(418, 590, 17.4, closed("Opens 10 AM"), 3),
    txt(418, 617, 17.4, ["On-site services"], 3),
    chips(418, 640, 670, 3),

    img("s3-p3.webp", 283, 745, 115, 115, 4),
    txt(418, 750, 22.4, ["NAIF GOLD TRADING L.L.C | Abu Dhabi"], 4, "name"),
    txt(418, 780, 17.4, rate("4.5", 4.5, "(69)", "Gold dealer"), 4),
    txt(418, 808, 17.4, ["MADINATH ZAYED GOLD CENTE R,SHOP NO 43 · +971 2 55…"], 4),
    txt(418, 836, 17.4, closed("Opens 9:30 AM"), 4),
    txt(418, 862, 17.4, ["On-site services"], 4),
    chips(418, 886, 916, 4),

    img("s3-map.webp", 951, 251, 688, 659, 2, true),
    { k: "hl", x: 268, y: 484, w: 672, h: 230, r: 22 },
  ],
};

/** ------------------------------------------------------------------ shots 4 and 6: same zoom, strip map above */
const r46 = 0.815;
const NM46 = 22.4 * r46;
const SB46 = 15.9;
const pill = (x: number, y: number, s: number, gicon: string, gx: number, gy: number, tx: number, ty: number): MapsItem[] => [
  rect({ x, y, w: 418, h: 45, s, bg: "#f1f3f4", radius: 23 }),
  img(gicon, gx, gy, 22, 22, s),
  txt(tx, ty, 15.6, [{ t: "See more on Google", b: true, w: 500, c: "name" }, { chev: true }], s, "bold"),
];

const shot4: MapsPageShot = {
  query: "buy gold bullion dubai",
  W: 1230, H: 780, x0: 0, r: r46, theme: LIGHT,
  query_: { x: 252, y: 35, size: 18.1 },
  boxBottom: { x: 226, y: 72, w: 971 },
  items: [
    rect({ x: 0, y: 2, w: 1230, h: 1, s: 0, bg: "#e1e3e1" }),
    img("s4-logo.png", 71, 21, 110, 40),
    rect({ x: 226, y: 14, w: 971, h: 59, s: 0, bg: "#fff", border: "#dadce0", bw: 1, radius: 30, shadow: "0 2px 6px rgba(32,33,36,.1)", box: true }),
    img("s4-icons.png", 1052, 24, 130, 42),
    rect({ x: 0, y: 84, w: 1230, h: 1, s: 0, bg: "#d1d1d1" }),

    img("s4-map.webp", 250, 84, 735, 222, 1, true),

    img("s4-p1.webp", 250, 320, 165, 104, 2),
    txt(429, 335, NM46, ["Mint Jewels | Sell Gold in Dubai | Buy Gold Bars in Dubai"], 2, "name"),
    txt(429, 366, SB46, rate("4,9/5", 5, "(7,3K)", "Jewelry store"), 2),
    txt(429, 395, SB46, ["karama Center - 22 Kuwait St · ", ...closed("Opens 9 am")], 2),

    rect({ x: 250, y: 437, w: 734, h: 1, s: 3, bg: "#d2d2d2" }),
    img("s4-p2.webp", 250, 452, 165, 103, 3),
    txt(429, 467, NM46, ["Bank of Bullion - Dubai"], 3, "name"),
    txt(429, 497, SB46, rate("4,7/5", 4.5, "(16)", "Gold dealer"), 3),
    txt(429, 527, SB46, ["Gold Souq - Office 134 · ", ...closed("Opens 10:30 am")], 3),

    rect({ x: 250, y: 569, w: 734, h: 1, s: 4, bg: "#d2d2d2" }),
    img("s4-p3.webp", 250, 583, 165, 104, 4),
    txt(429, 599, NM46, ["Tora Bullion Jewellery Co. LLC"], 4, "name"),
    txt(429, 629, SB46, rate("4,8/5", 5, "(322)", "Gold dealer"), 4),
    txt(429, 658, SB46, ["Shop. 10 - 9a St Gold Souq - near Women's Museum · ", ...closed("Opens 10 am")], 4),

    ...pill(408, 705, 5, "s4-gicon.png", 516, 716, 547, 718),
    { k: "hl", x: 238, y: 575, w: 756, h: 122, r: 16 },
  ],
};

/** ------------------------------------------------------------------ 5  "silver bullion dubai" (light, scrolled: strip map cut at top) */
const shot5: MapsPageShot = {
  query: "silver bullion dubai",
  W: 1057, H: 895, x0: 0, r: 1, theme: LIGHT,
  query_: { x: 67, y: 24, size: 19.9 },
  boxBottom: { x: 41, y: 65, w: 1100 },
  items: [
    rect({ x: 41, y: 2, w: 1100, h: 64, s: 0, bg: "#fff", border: "#dadce0", bw: 1, radius: 32, shadow: "0 2px 6px rgba(32,33,36,.1)", box: true }),
    img("s5-icons.png", 958, 14, 99, 50),
    rect({ x: 0, y: 79, w: 1057, h: 1, s: 0, bg: "#d1d1d1" }),

    img("s5-map.webp", 66, 79, 816, 27, 1, true),

    txt(66, 128, 22.4, ["Bank of Bullion - Dubai"], 2, "name"),
    txt(66, 155, 17.4, rate("4.7", 4.5, "(16)", "Gold dealer"), 2),
    txt(66, 184, 17.4, ["Gold Souq - Office 134 · +971 4 226 6144"], 2),
    txt(66, 212, 17.4, closed("Opens 10:30 AM"), 2),
    txt(66, 237, 17.4, ["Delivery"], 2),
    chips(66, 258, 289, 2),
    img("s5-p1.webp", 766, 125, 115, 115, 2),

    rect({ x: 66, y: 363, w: 815, h: 1, s: 3, bg: "#d2d2d2" }),
    txt(66, 387, 22.4, ["Tora Bullion Jewellery Co. LLC"], 3, "name"),
    txt(66, 413, 17.4, rate("4.8", 5, "(322)", "Gold dealer"), 3),
    txt(66, 442, 17.4, ["Shop. 10 - 9a St Gold Souq - near Women's Museum · +971 54 289 1916"], 3),
    txt(66, 470, 17.4, closed("Opens 10 AM"), 3),
    img("s5-avatar.png", 65, 495, 24, 24, 3),
    txt(94, 497, 17.4, ['"Best company to buy ', { t: "silver", b: true, c: "name" }, ' from good price friendly staff"'], 3),
    chips(66, 521, 552, 3),
    img("s5-p2.webp", 766, 384, 115, 115, 3),

    rect({ x: 66, y: 625, w: 815, h: 1, s: 4, bg: "#d2d2d2" }),
    txt(66, 649, 22.4, ["Rafmoh Bullion"], 4, "name"),
    txt(66, 676, 17.4, rate("4.9", 5, "(107)", "Jeweler"), 4),
    txt(66, 705, 17.4, ["Hind Plaza - Shop 024 - 05-A Gold Souq · +971 56 993 7916"], 4),
    txt(66, 732, 17.4, closed("Opens 10 AM"), 4),
    img("s5-avatar2.png", 65, 757, 24, 24, 4),
    txt(94, 759, 17.4, ['"Execellent service and variety of bullions with affordable prices Great team"'], 4),
    chips(66, 783, 814, 4),
    img("s5-p3.webp", 766, 646, 115, 115, 4),
    { k: "hl", x: 48, y: 372, w: 845, h: 226, r: 18 },
  ],
};

/** ------------------------------------------------------------------ 6  "investment gold bars in dubai" (light, "google.com" card + strip map with pop-up) */
const shot6: MapsPageShot = {
  query: "investment gold bars in dubai",
  W: 1210, H: 882, x0: 0, r: r46, theme: LIGHT,
  query_: { x: 242, y: 30, size: 18.1 },
  boxBottom: { x: 218, y: 67, w: 969 },
  items: [
    img("s6-logo.png", 60, 15, 115, 50),
    rect({ x: 218, y: 9, w: 969, h: 59, s: 0, bg: "#fff", border: "#dadce0", bw: 1, radius: 30, shadow: "0 2px 6px rgba(32,33,36,.1)", box: true }),
    img("s6-icons.png", 1042, 20, 128, 40),
    rect({ x: 0, y: 79, w: 1210, h: 1, s: 0, bg: "#d1d1d1" }),

    rect({ x: 240, y: 93, w: 734, h: 1, s: 1, bg: "#d2d2d2" }),
    img("s6-gtile.png", 240, 108, 59, 58, 1),
    txt(312, 115, 17.2, ["Google"], 1, "name"),
    txt(312, 144, 13.4, ["www.google.com"], 1),
    img("s6-chev.png", 932, 116, 43, 42, 1),

    img("s6-map.webp", 240, 180, 734, 225, 2, true),

    img("s6-p1.webp", 240, 418, 165, 104, 3),
    txt(419, 433, NM46, ["Mint Jewels | Sell Gold in Dubai | Buy Gold Bars in Dubai"], 3, "name"),
    txt(419, 464, SB46, rate("4,9/5", 5, "(7,3K)", "Jewelry store"), 3),
    txt(419, 493, SB46, ["karama Center - 22 Kuwait St · ", ...open("Closes 10:30 pm")], 3),

    rect({ x: 240, y: 535, w: 734, h: 1, s: 4, bg: "#d2d2d2" }),
    img("s6-p2.webp", 240, 550, 165, 103, 4),
    txt(419, 566, NM46, ["Emirates Gold"], 4, "name"),
    txt(419, 595, SB46, rate("4,4/5", 4.5, "(77)", "Gold dealer"), 4),
    txt(419, 625, SB46, ["DMCC - Al Sarayt Street - Sheikh Zayed Rd · ", ...open("Closes 6 pm")], 4),

    rect({ x: 240, y: 667, w: 734, h: 1, s: 5, bg: "#d2d2d2" }),
    img("s6-p3.webp", 240, 681, 165, 104, 5),
    txt(419, 697, NM46, ["Tora Bullion Jewellery Co. LLC"], 5, "name"),
    txt(419, 727, SB46, rate("4,8/5", 5, "(322)", "Gold dealer"), 5),
    txt(419, 756, SB46, ["Shop. 10 - 9a St Gold Souq - near Women's Museum · ", ...closed("Opens 10 am")], 5),

    ...pill(398, 803, 6, "s6-gicon.png", 506, 814, 537, 815),
    { k: "hl", x: 228, y: 674, w: 760, h: 122, r: 16 },
  ],
};

export const mapsShots: MapsPageShot[] = [shot1, shot2, shot3, shot4, shot5, shot6];

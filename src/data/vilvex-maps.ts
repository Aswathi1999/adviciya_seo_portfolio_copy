/**
 * Google Maps / local results captures for Vilvex Cables ("Local rankings" folder), rebuilt item by item with the same
 * engine as the Tora Bullion maps replay (MapsPageReplay). Every coordinate is a pixel measurement taken on the original
 * capture (`W`x`H`). Shots 1-3 and 5 were dark-themed captures: they are shown on the light theme, exactly like the Tora
 * shot 1 (lightness-flipped icons / logo / map imagery, photos untouched). Nothing is invented: text, order and cut-offs
 * are those of the screenshots; the only addition is the brand highlight on Vilvex Cables.
 */
import type { MapsItem, MapsPageShot, MapsTheme, Part } from "./replay-maps";

const LIGHT: MapsTheme = { bg: "#ffffff", name: "#16171a", sub: "#656773", closed: "#b3261e", open: "#146c2e", link: "#1a0dab", star: "#fabb04", starOff: "#dadce0" };

const I = "/images/projects/vilvex/maps/";
const img = (src: string, x: number, y: number, w: number, h: number, s = 0, zoom = false): MapsItem => ({ k: "img", src: `${I}${src}`, x, y, w, h, s, zoom });
const txt = (x: number, y: number, size: number, parts: Part[], s: number, color: "name" | "sub" | "link" | "bold" = "sub", f?: "g" | "a"): MapsItem => ({ k: "txt", x, y, size, parts, s, color, f });
const rect = (o: Omit<Extract<MapsItem, { k: "rect" }>, "k">): MapsItem => ({ k: "rect", ...o });
const open = (t: string): Part[] => [{ t: "Open", c: "open" }, { t: " · ", c: "dot" }, t];
const rate = (n: string, stars: number, count: string, type: string): Part[] => [n, { stars }, `${count} · ${type}`];
const B = (t: string): Part => ({ t, b: true, c: "name" });
const BOX = { bg: "#fff", border: "#dadce0", bw: 1, shadow: "0 2px 6px rgba(32,33,36,.1)", box: true } as const;
const RULE = "#d2d2d2";
const PILL = "#f1f3f4";

/** circular Directions / Website action buttons */
const dirBtn = (src: string, x: number, y: number, lx: number, ly: number, size: number, s: number, label = "Directions"): MapsItem[] => [
  img(src, x, y, 61, 61, s),
  txt(lx, ly, size, [{ t: label, b: true, w: 500 }], s, "bold", "g"),
];

/** ------------------------------------------------------------------ 1  "Cable Manufacturer in kerala" */
const N1 = 24.8, S1 = 18.9, L1 = 17.3;
const shot1: MapsPageShot = {
  query: "Cable Manufacturer in kerala",
  label: 'Google local results for "Cable Manufacturer in kerala", with Vilvex Cables outlined',
  W: 1261, H: 771, x0: 0, r: 1, theme: LIGHT,
  query_: { x: 245, y: 41, size: 21.6 },
  boxBottom: { x: 217, y: 85, w: 979 },
  items: [
    img("v1-logo.png", 30, 26, 130, 48),
    rect({ x: 217, y: 16, w: 979, h: 70, s: 0, radius: 35, ...BOX }),
    img("v1-icons.png", 968, 30, 214, 40),
    txt(34, 101, 38, ["Places"], 1, "name"),

    txt(55, 176, N1, ["M K Cables"], 1, "name"),
    txt(55, 208, S1, rate("4.1", 4.1, "(11)", "Manufacturer"), 1),
    txt(55, 239, S1, ["Ooramana, Ramamangalam, Keralam · 095678 67913"], 1),
    txt(55, 268, S1, open("Closes 5:30 PM"), 1),
    ...dirBtn("v1-dir.png", 668, 187, 658, 263, L1, 1),

    txt(55, 352, N1, ["Vilvex Cables"], 2, "name"),
    txt(55, 383, S1, rate("4.9", 5, "(3.2K)", "Manufacturer"), 2),
    txt(55, 414, S1, ["Thrissur, Keralam · 0487 221 2225"], 2),
    txt(55, 444, S1, open("Closes 6 PM"), 2),
    txt(55, 473, S1, ["On-site services"], 2),
    ...dirBtn("v1-web.png", 555, 363, 551, 438, L1, 2, "Website"),
    ...dirBtn("v1-dir.png", 668, 363, 658, 438, L1, 2),

    txt(55, 527, N1, ["T- Star cables"], 3, "name"),
    txt(55, 559, S1, rate("4.6", 4.6, "(8)", "Manufacturer"), 3),
    txt(55, 590, S1, ["Angamaly, Keralam · 094478 71291"], 3),
    txt(55, 619, S1, open("Closes 5 PM"), 3),
    img("v4-avatar.png", 54, 646, 24, 24, 3),
    txt(84, 647, S1, ['"Good Cable company with good service"'], 3),
    ...dirBtn("v1-dir.png", 668, 538, 658, 614, L1, 3),

    rect({ x: 33, y: 723, w: 715, h: 1, s: 4, bg: RULE }),
    rect({ x: 140, y: 697, w: 501, h: 51, s: 4, bg: PILL, radius: 26 }),
    txt(327, 712, 18.4, [{ t: "More places", b: true, w: 500 }, { chev: true }], 4, "bold"),

    img("v1-map.png", 776, 167, 485, 604, 1, true),
    { k: "hl", x: 36, y: 332, w: 716, h: 176, r: 20 },
  ],
};

/** ------------------------------------------------------------------ 2  "high-quality cable manufacturing company kerala" */
const N2 = 24.4, S2 = 18.9, L2 = 19.2;
const shot2: MapsPageShot = {
  query: "high-quality cable manufacturing company kerala",
  label: 'Google local results for "high-quality cable manufacturing company kerala", with Vilvex Cables outlined',
  W: 1084, H: 717, x0: 0, r: 1, theme: LIGHT,
  query_: { x: 244, y: 36, size: 22 },
  boxBottom: { x: 216, y: 81, w: 890 },
  items: [
    img("v2-logo.png", 30, 26, 126, 42),
    rect({ x: 216, y: 12, w: 890, h: 70, s: 0, radius: 35, ...BOX }),
    img("v2-icons.png", 968, 28, 116, 44),

    txt(32, 118, N2, ["VMX HI CONNECTORS PVT LTD"], 1, "name"),
    txt(32, 147, S2, rate("4.8", 5, "(21)", "Manufacturer"), 1),
    txt(32, 178, S2, ["Kochi, Keralam"], 1),
    txt(32, 208, S2, open("Closes 5:30 PM"), 1),
    img("v4-avatar.png", 31, 235, 24, 24, 1),
    txt(63, 238, S2, ['"Quality .that is vmx."'], 1),
    ...dirBtn("v2-dir.png", 825, 139, 811, 214, L2, 1),

    rect({ x: 32, y: 282, w: 880, h: 1, s: 2, bg: RULE }),
    txt(32, 309, N2, ["Vilvex Cables"], 2, "name"),
    txt(32, 338, S2, rate("4.9", 5, "(3.2K)", "Manufacturer"), 2),
    txt(32, 369, S2, ["Thrissur, Keralam · 0487 221 2225"], 2),
    txt(32, 399, S2, open("Closes 6 PM"), 2),
    img("v4-avatar.png", 31, 426, 24, 24, 2),
    txt(63, 429, S2, ['"Very good ', B("manufacturing"), " of ", B("cables"), " and ", B("high quality cables"), '"'], 2),
    ...dirBtn("v2-web.png", 712, 330, 706, 404, L2, 2, "Website"),
    ...dirBtn("v2-dir.png", 825, 330, 811, 404, L2, 2),

    rect({ x: 32, y: 473, w: 880, h: 1, s: 3, bg: RULE }),
    txt(32, 500, N2, ["T- Star cables"], 3, "name"),
    txt(32, 528, S2, rate("4.6", 4.6, "(8)", "Manufacturer"), 3),
    txt(32, 560, S2, ["Angamaly, Keralam · 094478 71291"], 3),
    txt(32, 589, S2, open("Closes 5 PM"), 3),
    img("v4-avatar.png", 31, 617, 24, 24, 3),
    txt(63, 620, S2, ['"Good ', B("Cable company"), ' with good service"'], 3),
    ...dirBtn("v2-dir.png", 825, 521, 811, 595, L2, 3),

    rect({ x: 32, y: 713, w: 880, h: 1, s: 4, bg: RULE }),
    rect({ x: 221, y: 684, w: 501, h: 51, s: 4, bg: PILL, radius: 26 }),
    txt(406, 701, 18.4, [{ t: "More places", b: true, w: 500 }, { chev: true }], 4, "bold"),

    { k: "hl", x: 22, y: 290, w: 900, h: 176, r: 20 },
  ],
};

/** ------------------------------------------------------------------ 3  "PVC Wire Manufacturer in kerala" */
const N3 = 24.4, S3 = 18.9, L3 = 19.2;
const shot3: MapsPageShot = {
  query: "PVC Wire Manufacturer in kerala",
  label: 'Google local results for "PVC Wire Manufacturer in kerala", with Vilvex Cables outlined',
  W: 1203, H: 676, x0: 0, r: 1, theme: LIGHT,
  query_: { x: 254, y: 37, size: 21.8 },
  boxBottom: { x: 225, y: 82, w: 970 },
  items: [
    img("v3-logo.png", 39, 26, 126, 42),
    rect({ x: 225, y: 13, w: 970, h: 70, s: 0, radius: 35, ...BOX }),
    img("v3-icons.png", 970, 30, 215, 40),
    img("v3-strip.png", 41, 91, 881, 8, 1),

    txt(41, 124, N3, ["T- Star cables"], 1, "name"),
    txt(41, 152, S3, rate("4.6", 4.6, "(8)", "Manufacturer"), 1),
    txt(41, 184, S3, ["Angamaly, Keralam · 094478 71291"], 1),
    txt(41, 213, S3, open("Closes 5 PM"), 1),
    ...dirBtn("v3-dir.png", 834, 130, 820, 204, L3, 1),

    rect({ x: 41, y: 258, w: 880, h: 1, s: 2, bg: RULE }),
    txt(41, 284, N3, ["Vilvex Cables"], 2, "name"),
    txt(41, 313, S3, rate("4.9", 5, "(3.2K)", "Manufacturer"), 2),
    txt(41, 344, S3, ["Thrissur, Keralam · 0487 221 2225"], 2),
    txt(41, 374, S3, open("Closes 6 PM"), 2),
    txt(41, 402, S3, ["On-site services"], 2),
    ...dirBtn("v3-web.png", 721, 303, 715, 378, L3, 2, "Website"),
    ...dirBtn("v3-dir.png", 834, 303, 820, 378, L3, 2),

    rect({ x: 41, y: 444, w: 880, h: 1, s: 3, bg: RULE }),
    txt(41, 470, N3, ["Cherukara Cables ( Omni Cables )"], 3, "name"),
    txt(41, 500, S3, rate("5.0", 5, "(1)", "Manufacturer"), 3),
    txt(41, 531, S3, ["Keralam"], 3),
    txt(41, 561, S3, open("Closes 5 PM"), 3),
    ...dirBtn("v3-dir.png", 834, 477, 820, 551, L3, 3),

    rect({ x: 41, y: 654, w: 880, h: 1, s: 4, bg: RULE }),
    rect({ x: 230, y: 627, w: 501, h: 51, s: 4, bg: PILL, radius: 26 }),
    txt(415, 643, 18.4, [{ t: "More places", b: true, w: 500 }, { chev: true }], 4, "bold"),

    { k: "hl", x: 31, y: 266, w: 900, h: 172, r: 20 },
  ],
};

/** ------------------------------------------------------------------ 4  "Fire Resistance Cable Manufacturer Kerala" (light capture) */
const N4 = 24.4, S4 = 18.9, L4 = 18.6;
const shot4: MapsPageShot = {
  query: "Fire Resistance Cable Manufacturer Kerala",
  label: 'Google local results for "Fire Resistance Cable Manufacturer Kerala", with Vilvex Cables outlined',
  W: 922, H: 835, x0: 0, r: 1, theme: LIGHT,
  query_: { x: 263, y: 39, size: 21.9 },
  boxBottom: { x: 235, y: 84, w: 979 },
  items: [
    rect({ x: 0, y: 0, w: 922, h: 2, s: 0, bg: "#464a4f" }),
    img("v4-logo.png", 49, 30, 126, 42),
    rect({ x: 0, y: 85, w: 922, h: 14, s: 0, bg: "linear-gradient(#f2f2f2,#fdfdfd)" }),
    rect({ x: 235, y: 15, w: 979, h: 70, s: 0, radius: 35, ...BOX }),
    rect({ x: 0, y: 99, w: 922, h: 1, s: 0, bg: "#d1d1d1" }),

    rect({ x: 51, y: 102, w: 578, h: 1, s: 1, bg: RULE }),
    txt(51, 129, N4, ["TRACO HOUSING WIRES AND ..."], 1, "name"),
    txt(51, 157, S4, rate("4.7", 4.6, "(30)", "Cable company"), 1),
    txt(51, 189, S4, ["Kochi, Keralam · 085908 70007"], 1),
    txt(51, 218, S4, open("Closes 5:30 PM"), 1),
    img("v4-avatar.png", 50, 246, 24, 24, 1),
    txt(82, 247, S4, ['"Traco Cables offers good quality'], 1),
    txt(81, 278, S4, ["wires and cables at reasonable…"], 1),
    ...dirBtn("v4-web.png", 428, 165, 423, 239, L4, 1, "Website"),
    ...dirBtn("v4-dir.png", 541, 165, 530, 239, L4, 1),

    rect({ x: 51, y: 323, w: 578, h: 1, s: 2, bg: RULE }),
    txt(51, 348, N4, ["Traco Cable Company ("], 2, "name"),
    img("v4-glyph.png", 312, 345, 58, 30, 2),
    txt(51, 378, S4, rate("4.4", 4.4, "(33)", "Manufacturer"), 2),
    txt(51, 409, S4, ["Thiruvalla, Keralam · 0484 231 4847"], 2),
    txt(51, 439, S4, [{ t: "Open now", c: "open" }], 2),
    txt(51, 467, S4, ["On-site services"], 2),
    ...dirBtn("v4-web.png", 428, 368, 423, 443, L4, 2, "Website"),
    ...dirBtn("v4-dir.png", 541, 368, 530, 443, L4, 2),

    rect({ x: 51, y: 509, w: 578, h: 1, s: 3, bg: RULE }),
    txt(51, 536, N4, ["Vilvex Cables"], 3, "name"),
    txt(51, 564, S4, rate("4.9", 5, "(3.2K)", "Manufacturer"), 3),
    txt(51, 595, S4, ["Thrissur, Keralam · 0487 221 2225"], 3),
    txt(51, 625, S4, open("Closes 6 PM"), 3),
    txt(51, 653, S4, ["On-site services"], 3),
    ...dirBtn("v4-web.png", 428, 555, 423, 629, L4, 3, "Website"),
    ...dirBtn("v4-dir.png", 541, 555, 530, 629, L4, 3),

    rect({ x: 51, y: 695, w: 578, h: 1, s: 4, bg: RULE }),
    txt(51, 722, N4, ["COCHIN FIRE SYSTEMS - Fire ..."], 4, "name"),
    txt(51, 751, S4, rate("5.0", 5, "(210)", "Fire protection e…"), 4),
    txt(51, 782, S4, ["Kochi, Keralam · 090370 74467"], 4),
    txt(51, 812, S4, open("Closes 7 PM"), 4),
    ...dirBtn("v4-web.png", 428, 741, 423, 815, L4, 4, "Website"),
    ...dirBtn("v4-dir.png", 541, 741, 530, 815, L4, 4),

    img("v4-map.png", 656, 129, 266, 706, 1, true),
    { k: "hl", x: 40, y: 512, w: 600, h: 180, r: 20 },
  ],
};

/** ------------------------------------------------------------------ 5  "PVC Insulated FR-LSH Cables Manufacturer" (search results + Vilvex knowledge panel) */
const A = "a" as const;
const shot5: MapsPageShot = {
  query: "PVC Insulated FR-LSH Cables Manufacturer",
  label: 'Google results for "PVC Insulated FR-LSH Cables Manufacturer", with the Vilvex Cables business profile outlined',
  W: 1384, H: 835, x0: 0, r: 1, theme: LIGHT,
  query_: { x: 51, y: 28, size: 22 },
  boxBottom: { x: 23, y: 72, w: 978 },
  items: [
    rect({ x: 23, y: 3, w: 978, h: 70, s: 0, radius: 35, ...BOX }),
    img("v5-sicons.png", 777, 22, 205, 38),
    img("v5-ricons.png", 1225, 22, 140, 38),

    // organic results (cut at the left edge of the capture)
    txt(0, 156, 16.6, ["com › fr-lsh-cables"], 1, "sub", A),
    img("v5-kebab.png", 165, 153, 12, 23, 1),
    txt(0, 189, 28.5, ["ed FR-LSH Cables Manufacturer Kerala, India"], 1, "link", A),
    txt(0, 233, 18.9, ["le superior performance and durability, ", B("made with 100% pure copper and insulated")], 1, "sub", A),
    txt(0, 266, 18.9, [B("nsulation"), ". Our FR LSH cables are available ..."], 1, "sub", A),

    txt(0, 336, 18.9, [{ t: "es", c: "name" }], 2, "sub", A),
    txt(0, 362, 16.6, ["nolex.com › ProductPage › Prod › House-..."], 2, "sub", A),
    img("v5-kebab.png", 359, 359, 12, 23, 2),
    txt(0, 394, 28.5, ["dant Low Smoke (FRLSH)"], 2, "link", A),
    txt(0, 439, 18.9, [B("ble cables up to 1.1kv grade"), " as per IS:694:2010 Conductivity Min. Phone : +91-20-"], 2, "sub", A),
    txt(0, 471, 18.9, ["er Care : 1800-209-0166"], 2, "sub", A),

    txt(0, 567, 16.6, ["diamart.com › proddetail › fr-lsh-pvc-ins..."], 3, "sub", A),
    img("v5-kebab.png", 348, 564, 12, 23, 3),
    txt(4, 600, 28.5, ["Insulated Cable at ₹ 600/roll"], 3, "link", A),
    txt(0, 644, 18.9, [B("VC Insulated Cable"), ",Finolex. These cables are ideal for wiring of electrical control"], 3, "sub", A),
    txt(0, 676, 18.9, ["heds, buildings etc., where increased ..."], 3, "sub", A),

    txt(0, 748, 28.5, ["sk"], 4, "name", A),
    txt(0, 814, 22.4, ["nufacturers of PVC cable compound in India?"], 4, "name", A),
    img("v5-chev.png", 666, 796, 58, 39, 4),

    // business profile
    img("v5-photo.png", 820, 117, 250, 216, 1),
    img("v5-map.png", 1073, 117, 248, 216, 1, true),
    txt(820, 352, 27.8, ["Vilvex Cables"], 2, "name"),
    txt(820, 395, 18.9, ["4.9", { stars: 5 }, { t: "3,219 Google reviews", c: "link" }], 2, "sub", A),
    txt(821, 429, 18.9, ["Manufacturer in Thrissur, Keralam"], 2, "sub", A),

    rect({ x: 821, y: 526, w: 134, h: 49, s: 3, border: "#dadce0", bw: 1, radius: 25 }),
    img("v5-ic-globe.png", 839, 539, 25, 25, 3),
    txt(868, 542, 19.4, ["Website"], 3, "name", "g"),
    rect({ x: 965, y: 526, w: 153, h: 49, s: 3, border: "#dadce0", bw: 1, radius: 25 }),
    img("v5-ic-dir.png", 981, 539, 25, 25, 3),
    txt(1013, 542, 19.4, ["Directions"], 3, "name", "g"),
    rect({ x: 1127, y: 526, w: 108, h: 49, s: 3, border: "#dadce0", bw: 1, radius: 25 }),
    img("v5-ic-save.png", 1148, 537, 23, 27, 3),
    txt(1175, 542, 19.4, ["Save"], 3, "name", "g"),
    rect({ x: 821, y: 591, w: 116, h: 49, s: 3, border: "#dadce0", bw: 1, radius: 25 }),
    img("v5-ic-share.png", 839, 603, 24, 24, 3),
    txt(869, 607, 19.4, ["Share"], 3, "name", "g"),
    rect({ x: 945, y: 591, w: 98, h: 49, s: 3, border: "#dadce0", bw: 1, radius: 25 }),
    img("v5-ic-call.png", 962, 604, 23, 22, 3),
    txt(993, 607, 19.4, ["Call"], 3, "name", "g"),

    rect({ x: 821, y: 680, w: 503, h: 1, s: 4, bg: RULE }),
    txt(821, 731, 18.9, [B("Address:"), { t: " Chamakkad-Amala Rd, Kottekkad, Kuttoor,", c: "name" }], 4, "sub", A),
    txt(821, 761, 18.9, [{ t: "Thrissur, Keralam 680013", c: "name" }], 4, "sub", A),
    txt(822, 802, 18.9, [B("Phone:"), " ", { t: "0487 221 2225", c: "link" }], 4, "sub", A),

    { k: "hl", x: 808, y: 105, w: 530, h: 735, r: 20 },
  ],
};

export const vilvexMapsShots: MapsPageShot[] = [shot1, shot2, shot3, shot4, shot5];

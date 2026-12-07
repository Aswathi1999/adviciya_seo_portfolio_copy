/**
 * Google Search result pages for Sara Business Solutions (sara.sa), transcribed from the four light-mode captures in
 * public/sara rankings/serp. Same measurement method as replay-serp.ts / vilvex-serp.ts: every number is a pixel measurement
 * taken from the capture itself, text is exactly what the capture shows (including the Arabic title, set left to right
 * exactly as Chrome lays it out). Snippet markup: **bold**, __underlined link__, ^^blue link^^, ~~strikethrough~~.
 */
import type { Rect } from "@/data/replay-serp";
import type { SerpPageShotX } from "@/components/projects/replay/SerpReplay";

const D = "/images/projects/sara/serp/";
const img = (i: number, name: string, rect: Rect) => ({ src: `${D}s${i}-${name}.png`, rect });

type T = SerpPageShotX["t"];
const t = (o: Partial<T> = {}): T => ({ titleSans: true, textDx: 45, siteFs: 15.6, urlFs: 13.45, titleFs: 24.5, snipFs: 15.7, pitch: 25, site: 12.5, url: 33, title: 68, snip: 94.5, dotsDy: 20, ...o });

const TAB = "#70757a";
const CHIP = "#e9ebf0";
const BLUE = "#1a0dab";
const SARA_TITLE = "TAMM Services in Saudi Arabia | Vehicle & Govt Services | Sara";
const SARA_SNIP = ["**Professional TAMM services in Saudi Arabia** for vehicle registration, ownership transfer, and traffic", "services. Trusted support by Sara Business Solutions."];
const EJRAAT_TITLE = "إجراءات للخدمات التجارية - Tamm Platform";

export const saraSerpShots: SerpPageShotX[] = [
  /* 1 --------------------------------------------------------------- Tamm service provider in saudi arabia */
  {
    query: "Tamm service provider in saudi arabia", W: 1450, H: 911, hline: 80, hlineX: 0, box: [248, 10, 968, 59], hlK: 0.9, dots: [4, 14],
    logo: img(1, "logo", [94, 21, 105, 33]),
    icons: { x: img(1, "x", [1077, 31, 17, 17]), mic: img(1, "mic", [1129, 26, 20, 26]), lens: img(1, "lens", [1171, 27, 25, 25]) },
    divider: { x: 1111, y1: 26, y2: 52 },
    q: { x: 271, base: 45, fs: 18 }, left: 270, favSize: 32, colRight: 1003,
    t: t({ titleSans: false, titleFs: 24.75, site: 13.5, title: 69.3, snipFs: 15.75, snip: 95.5 }),
    blocks: [
      { k: "res", top: 122, fav: `${D}s1-fav0.png`, site: "sara.sa", url: "https://www.sara.sa › services › tamm-services-saudi-ara...", dotsX: 692, title: [SARA_TITLE], snip: SARA_SNIP, hl: true },
      {
        k: "paa", head: "People also ask", headBase: 307, headFs: 22.4, qFs: 18,
        qs: ["What is TAMM in Saudi Arabia?", "Which mobile service providers are available in Saudi Arabia?", "What are the top 5 companies in Saudi Arabia?", "Which mobile network is best in KSA?"],
        qBase: 359.5, pitch: 59.33, chev: `${D}s1-chev.png`, chevAlt: { 3: `${D}s1-chev3.png` }, chevRect: [962, 332, 43, 42], divs: [382, 442, 501],
      },
      {
        k: "res", top: 615, fav: `${D}s1-fav1.png`, site: "ejraatksa.com", url: "https://ejraatksa.com › tamm-platform", dotsX: 565, dotsDy: 21, siteDy: -2, urlDy: -2, belowDy: 0.5, title: [EJRAAT_TITLE],
        snip: ["We provide **integrated solutions for managing your establishment's vehicle fleet** through the", "“Tamm” Our services include: Issuing and renewing vehicle ..."],
      },
      {
        k: "res", top: 782, fav: `${D}s1-fav2.png`, site: "businesstrust.sa", url: "https://businesstrust.sa › Services", dotsX: 543, siteDy: -1.5, urlDy: -1.5, title: ["Logistics Support via Tamm in Saudi Arabia - Business Trust"],
        snip: ["**We manage registrations, renewals, ownership transfers, and vehicle administration** via Tamm,", "helping keep the fleet ready and reducing administrative disruption ...  __Read more__"],
      },
      { k: "free", items: [{ t: "img", src: `${D}s1-strip.png`, rect: [0, 910, 1450, 1] }] },
    ],
  },

  /* 2 --------------------------------------------------------------- bayzat ksa */
  {
    query: "bayzat ksa", W: 1047, H: 915, hline: 80, hlineX: 0, box: [228, 10, 900, 59], hlK: 0.9, dots: [4, 14],
    logo: img(2, "logo", [74, 21, 105, 33]),
    /* the capture is cut off before the clear / mic / lens icons; they sit off-canvas */
    icons: { x: img(1, "x", [1100, 31, 17, 17]) },
    divider: { x: 1100, y1: 26, y2: 52 },
    q: { x: 252, base: 45, fs: 18 }, left: 250, favSize: 32, colRight: 983,
    t: t({ titleSans: false, titleFs: 23.75, site: 12, title: 68.3, snipFs: 15.75, snip: 94.5, pitch: 25.5 }),
    blocks: [
      { k: "res", top: 126, fav: `${D}s2-fav0.png`, site: "sara.sa", url: "https://www.sara.sa › services › bayzat", dotsX: 552, title: ["BAYZAT HR & Payroll Platform in Saudi Arabia"], snip: ["Advanced **BAYZAT KSA HR & payroll software** for Saudi businesses. Digitalise HR operations with", "compliance, automation, and employee management solutions."], hl: true },
      {
        k: "res", top: 292, fav: `${D}s2-fav1.png`, site: "Instagram · bayzatme", url: "6,1K+ followers", dotsX: 475, dotsDy: 21, siteDy: -2.5, title: ["Bayzat (@bayzatme) · UAE and KSA ..."],
        snip: ["**The all-in-one HR, payroll, finance, insurance & benefits platform** for UAE & KSA 4,000+ companies", "• 250,000+ employees. ISO 27001 & SOC 2￼.  __Read more__"], inline: { src: `${D}s2-emoji.png`, rect: [560, 398, 16, 16] },
      },
      {
        k: "free",
        items: [
          { t: "text", x: 249.5, base: 483, fs: 22.9, text: "Images" },
          { t: "img", src: `${D}s2-card0.png`, rect: [250, 512, 230, 216] },
          { t: "img", src: `${D}s2-card1.png`, rect: [502, 512, 230, 216] },
          { t: "img", src: `${D}s2-card2.png`, rect: [754, 512, 230, 216] },
          { t: "text", x: 252, base: 752, fs: 15.12, text: "Bayzat (@bayzatme) · UAE an…" },
          { t: "text", x: 503.5, base: 752, fs: 15.12, text: "Bayzat vs Jisr: Which HR Soft…" },
          { t: "text", x: 755.5, base: 752, fs: 15.12, text: "Bayzat (@bayzatme) · UAE an…" },
          { t: "img", src: `${D}s2-src0.png`, rect: [251, 761, 20, 20] },
          { t: "img", src: `${D}s2-src1.png`, rect: [503, 761, 20, 20] },
          { t: "img", src: `${D}s2-src0.png`, rect: [755, 761, 20, 20] },
          { t: "text", x: 277.5, base: 775, fs: 13.72, text: "Instagram" },
          { t: "text", x: 529.5, base: 775, fs: 13.72, text: "Bayzat" },
          { t: "text", x: 781.5, base: 775, fs: 13.72, text: "Instagram" },
          { t: "img", src: `${D}s2-kebab.png`, rect: [469, 765, 4, 12] },
          { t: "img", src: `${D}s2-kebab.png`, rect: [721, 765, 4, 12] },
          { t: "img", src: `${D}s2-kebab.png`, rect: [973, 765, 4, 12] },
          { t: "box", rect: [250, 834, 158, 1], bg: "#d2d2d2" },
          { t: "box", rect: [826, 834, 158, 1], bg: "#d2d2d2" },
          { t: "box", rect: [408, 811, 418, 45], bg: "#f1f3f4", radius: 22.5 },
          { t: "text", x: 536.5, base: 838, fs: 16.3, text: "Show more images" },
          { t: "img", src: `${D}s2-chev.png`, rect: [685, 829, 12, 9] },
          { t: "img", src: `${D}s2-strip.png`, rect: [0, 910, 1047, 5] },
        ],
      },
    ],
  },

  /* 3 --------------------------------------------------------------- TAMM services for businesses saudi arabia */
  {
    query: "TAMM services for businesses saudi arabia", W: 1372, H: 906, hline: 79, hlineX: 0, box: [235, 9, 968, 59], hlK: 0.9, dots: [4, 14],
    logo: img(3, "logo", [81, 20, 105, 33]),
    icons: { x: img(3, "x", [1064, 30, 17, 17]), mic: img(3, "mic", [1116, 25, 20, 26]), lens: img(3, "lens", [1158, 26, 25, 25]) },
    divider: { x: 1098, y1: 25, y2: 51 },
    q: { x: 258, base: 44, fs: 18 }, left: 257, favSize: 32, colRight: 990,
    t: t({ titleFs: 24.7, snipFs: 15.78, title: 69.3, snip: 95.3 }),
    blocks: [
      { k: "free", items: [{ t: "box", rect: [257, 86, 1115, 1], bg: "#d2d2d2" }] },
      {
        k: "res", top: 133, fav: `${D}s3-fav0.png`, site: "tamm.com", url: "https://tamm.com › ...", dotsX: 455, title: ["Tamm: your store just got a factory"],
        snip: ["You build the brand, we run everything behind it: **printing, storing, packing and shipping under your**", "**name**, from inside Saudi Arabia. The backbone of your ...  __Read more__"],
      },
      { k: "res", top: 299, fav: `${D}s3-fav1.png`, site: "sara.sa", url: "https://www.sara.sa › services › tamm-services-saudi-ara...", dotsX: 679, title: [SARA_TITLE], snip: SARA_SNIP, hl: true },
      {
        k: "res", top: 466, fav: `${D}s3-fav2.png`, site: "ejraatksa.com", url: "https://ejraatksa.com › tamm-platform", dotsX: 552, title: [EJRAAT_TITLE],
        snip: ["Our services include: **Issuing and renewing vehicle registration licenses** (Istimara). Issuing and", "canceling vehicle driving authorizations (domestic and ...  __Read more__"],
      },
      {
        k: "paa", head: "People also ask", headBase: 651, headFs: 22.4, qFs: 18,
        qs: ["What is TAMM in Saudi Arabia?", "What are the best B2B portals in Saudi Arabia?", "How do I register a company with TAMM?", "What is SME in Saudi Arabia?"],
        qBase: 703.7, pitch: 59.33, chev: `${D}s3-chev.png`, chevRect: [949, 676, 43, 42], divs: [726, 786, 845],
      },
    ],
  },
/* 4 --------------------------------------------------------------- quality assurance and testing services saudi arabia */
  {
    query: "quality assurance and testing services saudi arabia", W: 1590, H: 867, hline: 144, hlineX: 0, box: [203, 18, 968, 59], hlK: 0.9, dots: [4, 14],
    logo: img(4, "logo", [49, 29, 105, 33]),
    icons: { x: img(4, "x", [1032, 39, 17, 17]), mic: img(4, "mic", [1084, 34, 20, 26]), lens: img(4, "lens", [1126, 35, 25, 25]) },
    divider: { x: 1066, y1: 34, y2: 60 },
    q: { x: 226, base: 53, fs: 18.4 }, left: 225, favSize: 32, colRight: 958,
    t: t({ titleFs: 24.8, site: 12, title: 69, snip: 95 }),
    blocks: [
      {
        k: "free",
        items: [
          /* tabs */
          ...([["AI Mode", 224.5], ["Images", 357.5], ["Videos", 438], ["Forums", 515.5], ["News", 597.5], ["Short videos", 664], ["More", 785.5], ["Tools", 870]] as [string, number][]).map(([text, x]) => ({ t: "text" as const, x, base: 126, fs: 16.2, text, color: TAB, fam: "gs" as const })),
          { t: "text", x: 312.5, base: 126, fs: 16.2, text: "All", fam: "gsm", w: 500 },
          { t: "img", src: `${D}s4-arrow.png`, rect: [830, 118, 10, 7] },
          { t: "img", src: `${D}s4-arrow.png`, rect: [916, 118, 10, 7] },
          { t: "box", rect: [313, 141, 19, 3], bg: "#16171a" },
          /* AI Overview */
          { t: "img", src: `${D}s4-spark.png`, rect: [225, 180, 27, 27] },
          { t: "text", x: 258.5, base: 199, fs: 16, text: "AI Overview", fam: "gsm", w: 500 },
          { t: "box", rect: [867, 227, 79, 22], bg: "#d3e3fd", radius: 6 },
          { t: "box", rect: [225, 254, 596, 22], bg: "#d3e3fd", radius: 6 },
          { t: "text", x: 224.5, base: 243.5, fs: 18.4, text: "Quality assurance (QA) and testing services in Saudi Arabia generally split into", fam: "gs" },
          { t: "text", x: 869.5, base: 243.5, fs: 18.3, text: "software", fam: "gsm", w: 500 },
          { t: "text", x: 227, base: 270.5, fs: 18.3, text: "QA/testing and industrial, construction, and lab testing (QA/QC & TIC)", fam: "gsm", w: 500 },
          { t: "text", x: 822, base: 270.5, fs: 18.3, text: ". Several", fam: "gs" },
          { t: "text", x: 224.5, base: 299.5, fs: 18.25, text: "providers serve each space across major hubs like Riyadh, Jeddah, and Dammam/Al", fam: "gs" },
          { t: "text", x: 224.5, base: 324.5, fs: 18.25, text: "Khobar.", fam: "gs" },
          { t: "box", rect: [292, 308, 125, 23], bg: CHIP, radius: 11.5 },
          { t: "img", src: `${D}s4-pf0.png`, rect: [294, 309, 22, 22] },
          { t: "text", x: 317, base: 324, fs: 13.4, text: "www.sara.sa +6", color: "#56595e", fam: "gs" },
          { t: "text", x: 224.5, base: 375.5, fs: 23, text: "Software QA & Testing Providers", fam: "gsm", w: 500 },
          { t: "box", rect: [227, 407, 6, 6], bg: "#16171a", radius: 3 },
          { t: "text", x: 249.5, base: 415.5, fs: 18.25, text: "UTrust", color: BLUE, fam: "gsm", w: 700 },
          { t: "box", rect: [250, 416, 58, 1], bg: BLUE },
          { t: "text", x: 309.5, base: 415.5, fs: 18.25, text: ":", fam: "gsm", w: 700 },
          { t: "text", x: 317.5, base: 415.5, fs: 18.25, text: "Based in Riyadh, offering end-to-end software testing (ISO 29119) including", fam: "gs" },
          { t: "text", x: 249.5, base: 441, fs: 18.25, text: "functional, API, mobile, and load testing.", fam: "gs" },
          { t: "box", rect: [582, 425, 161, 23], bg: CHIP, radius: 11.5 },
          { t: "img", src: `${D}s4-pf1.png`, rect: [583, 426, 22, 22] },
          { t: "text", x: 606, base: 441, fs: 13.5, text: "www.utrust.com.sa +1", color: "#56595e", fam: "gs" },
          { t: "box", rect: [227, 475, 6, 6], bg: "#16171a", radius: 3 },
          { t: "text", x: 249.5, base: 482.5, fs: 18.25, text: "Whetstonez", color: BLUE, fam: "gsm", w: 700 },
          { t: "box", rect: [250, 484, 105, 1], bg: BLUE },
          { t: "text", x: 355, base: 482.5, fs: 18.25, text: ":", fam: "gsm", w: 700 },
          { t: "text", x: 364, base: 482.5, fs: 18.25, text: "Operates out of Jeddah with manual and automated testing, API and", fam: "gs" },
          { t: "text", x: 249.5, base: 511.5, fs: 18.25, text: "performance testing, security checks, and Arabic/RTL layout validation.", fam: "gs" },
          { t: "fade", rect: [225, 446, 740, 86] },
          { t: "img", src: `${D}s4-pill2.png`, rect: [835, 484, 104, 30] },
          { t: "box", rect: [225, 532, 734, 56], border: "#a3c9ff", radius: 28 },
          { t: "text", x: 534.5, base: 565, fs: 16, text: "Show more", color: "#001d35", fam: "gs" },
          { t: "img", src: `${D}s4-showchev.png`, rect: [631, 555, 13, 9] },
          { t: "box", rect: [225, 611, 1238, 1], bg: "#d2d2d2" },
          /* source card */
          { t: "box", rect: [1044, 225, 419, 310], border: "#d2d2d2", radius: 28 },
          { t: "hl", rect: [1052, 242, 392, 127], radius: 12 },
          { t: "img", src: `${D}s4-cardfav0.png`, rect: [1062, 252, 22, 22] },
          { t: "text", x: 1088.5, base: 268, fs: 13.95, text: "www.sara.sa", color: "#0a0a0a", fam: "gs" },
          { t: "img", src: `${D}s4-kebab.png`, rect: [1431, 256, 4, 14] },
          { t: "text", x: 1062.5, base: 300, fs: 16.17, text: "Quality Assurance & Testing Services | Software", color: "#1f1f1f", fam: "gsm", w: 500 },
          { t: "text", x: 1062.5, base: 320, fs: 16.17, text: "QA | Sara", color: "#1f1f1f", fam: "gsm", w: 500 },
          { t: "text", x: 1062.5, base: 341.5, fs: 14.05, text: "# Quality Assurance & Testing Build Confidence in", color: "#56595e", fam: "gs" },
          { t: "text", x: 1062.5, base: 359.5, fs: 14.05, text: "Software Releases with Our QA & Testing Services in Sau…", color: "#56595e", fam: "gs" },
          { t: "box", rect: [1063, 378.6, 380, 1], bg: "#dcdfe5" },
          { t: "img", src: `${D}s4-cardfav1.png`, rect: [1062, 395, 22, 22] },
          { t: "text", x: 1088.5, base: 410, fs: 14.2, text: "Eastern Light Technologies (ELT)", color: "#0a0a0a", fam: "gs" },
          { t: "img", src: `${D}s4-kebab.png`, rect: [1431, 399, 4, 14] },
          { t: "text", x: 1062.5, base: 441, fs: 16.17, text: "Quality Assurance (QA) Services in", color: "#1f1f1f", fam: "gsm", w: 500 },
          { t: "text", x: 1062.5, base: 462, fs: 16.17, text: "KSA: Eastern Light Technologies (ELT)", color: "#1f1f1f", fam: "gsm", w: 500 },
          { t: "text", x: 1062.5, base: 483, fs: 14, text: "Eastern Light Technologies (ELT) provides", color: "#56595e", fam: "gs" },
          { t: "text", x: 1062.5, base: 501, fs: 14, text: "manual and automated Quality Assurance…", color: "#56595e", fam: "gs" },
          { t: "fade", rect: [1040, 446, 430, 90] },
          { t: "img", src: `${D}s4-thumb.png`, rect: [1367, 430, 76, 76] },
        ],
      },
      { k: "res", top: 658, fav: `${D}s4-fav0.png`, site: "sara.sa", url: "https://www.sara.sa › services › quality-assurance-testin...", dotsX: 641, title: ["Quality Assurance & Testing Services | Software QA | Sara"], snip: ["Ensure performance and security with **QA and testing services**. Manual and automated testing", "solutions by Sara Business Solutions."], hl: true },
      { k: "res", top: 824, fav: `${D}s4-fav1.png`, site: "Sortlist", url: "https://www.sortlist.com › qa-testing › saudi-arabia-sa", dotsX: 614, title: [], snip: [] },
    ],
  },
];

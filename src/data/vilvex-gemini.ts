import type { ChatBlock, ChatShot, GItem, GeminiLayout } from "./replays";

/* Transcribed from the Vilvex Cables Gemini captures (public/Vilvex/gemini). Wording is as shown on screen.
   Markers: **bold**, //italic//, __dotted underline__, ^? the small "?" mark, {{source chip}}, ==Vilvex highlight==. */

const p = (t: string): ChatBlock => ({ k: "p", t });
const h = (t: string): ChatBlock => ({ k: "h", t });
const tree = (...items: GItem[]): ChatBlock => ({ k: "tree", items });
const it = (t: string, sub?: GItem[], chip?: string): GItem => ({ t, sub, chip });

const shots: ChatShot[] = [
  {
    kind: "chat",
    query: "Cable Manufacturer in kerala",
    blocks: [
      p("Here are the major cable and wire manufacturers operating in Kerala, grouped by their primary specialization:"),
      h("1. Public Sector & Industrial Power Cables"),
      tree(
        it("**Traco Cable Company Limited** //(Public Sector Undertaking – Govt. of Kerala)//", [
          it("**Locations:** Manufacturing plants at **Irimpanam** (Ernakulam), **Thiruvalla** (Pathanamthitta), and **Pinarayi** (Kannur)."),
          it("**Specialization:** HT/LT power cables, __XLPE__^? insulated underground cables, aerial bunched cables, __ACSR__^? and AAC overhead conductors, control cables, and building wiring. Major supplier to KSEB, Indian Railways, and BSNL."),
        ], "tracocable.com + 1"),
        it("**M.K. Cables**", [
          it("**Location:** Aluva, Ernakulam."),
          it("**Specialization:** LT aerial bunched cables, ACSR conductors, XLPE armoured underground power cables, and weatherproof cables. {{IndiaMART}}"),
        ]),
      ),
      h("2. Domestic, Commercial & Building Wiring"),
      tree(
        it("**V-Guard Industries Ltd.**", [
          it("**Location:** Headquartered in Vennala, Kochi (Ernakulam), with pan-India manufacturing and distribution. {{vguard.in}}"),
          it("**Specialization:** Flame-retardant (__FR-LSH__^?) house wiring cables, multi-core industrial cables, and submersible pump cables."),
        ]),
        it("**==Vilvex Cables Pvt. Ltd.==**", [
          it("**Location:** Kuttur, Thrissur. {{Justdial}}"),
          it("**Specialization:** PVC-insulated pure copper wires, double-insulated flexible single-core cables, and FR-LSH domestic/commercial cables. {{==vilvex.com==}}"),
        ]),
      ),
    ],
  },
  {
    kind: "chat",
    query: "PVC Insulated FR-LSH Cables Manufacturer",
    blocks: [
      p("Leading manufacturers of **PVC Insulated FR-LSH (Flame Retardant, Low Smoke, Low Halogen)** cables in India—including prominent Kerala-based producers and national brands—supply IS 694–compliant wires for residential, commercial, and industrial applications. {{==Vilvex Cables==}}"),
      h("Kerala-Based Manufacturers"),
      tree(
        it("**V-Guard Industries Ltd.** (Headquartered in Kochi, Kerala): Manufactures multi-strand, triple-layer insulated FR-LSH flexible cables (such as the //Safegard// series) using 99.97% pure annealed copper. Widely available across Kerala for residential and commercial wiring."),
        it("**==Vilvex Cables==** (Thrissur, Kerala): Specializes in IS 694–certified single-core PVC insulated FR-LSH house wires (up to 1100V) using double PVC insulation and triple extrusion technology, catering directly to builders and bulk contractors in Kerala. {{==Vilvex Cables==}}"),
        it("**Traco Cable Company Ltd.** (Ernakulam, Kerala): A Kerala government undertaking producing a range of PVC insulated power and control cables alongside house wiring"),
      ),
    ],
  },
  {
    kind: "chat",
    query: "high-quality cable manufacturing company kerala",
    blocks: [
      p("Several established cable manufacturers and wire harness specialists operate across Kerala, catering to residential, industrial, utility, and OEM requirements:"),
      h("Major Power & Building Wire Manufacturers"),
      tree(
        it("**Traco Cable Company Ltd.** //(Ernakulam, Pathanamthitta, and Kannur)// — A state-owned enterprise operating since 1964 with ISO 9001:2015 certification. Its facilities in Irimpanam, Thiruvalla, and Pinarayi manufacture XLPE underground cables, LT/HT aerial bunched cables, control cables, bare overhead conductors (AAC/ACSR), and building wires for utilities like KSEB and Indian Railways. {{tracocable.com}}"),
        it("**V-Guard Industries Ltd.** //(Headquartered in Vennala, Kochi)// — One of India's leading electrical brands. While its wire and cable production plants operate outside the state, its corporate headquarters and primary distribution network are based in Kochi, supplying flame-retardant house wiring, multicore industrial cables, and solar DC cables. {{vguard.in}}"),
        it("**==Vilvex Cables Pvt. Ltd.==** //(Kuttur, Thrissur)// — An ISO-certified manufacturer with nearly three decades of experience producing PVC-insulated domestic wires, flexible multicore cables, and submersible pump cables. {{==Vilvex==}}"),
      ),
    ],
  },
  {
    kind: "chat",
    query: "PVC Wire Manufacturer in kerala",
    blocks: [
      p("Kerala has several established PVC wire and electrical cable manufacturers catering to residential building wiring, commercial projects, and industrial applications:"),
      {
        k: "table",
        cols: [200, 270, 273],
        head: ["Manufacturer", "Location(s)", "Key PVC Wire Products"],
        rows: [
          ["**Traco Cable Company Ltd.** //(Kerala Govt. Undertaking)//", "Corporate: Kochi\n\nPlants: Irimpanam (Ernakulam), Thiruvalla (Pathanamthitta), Pinarayi (Kannur)", "Building/house wiring PVC cables (Pinarayi unit), PVC control cables, power cables"],
          ["**==Vilvex Cables Pvt. Ltd.==**", "Kuttur, Thrissur", "Single-core PVC insulated house wiring cables (1.0 to 10.0 sq. mm), FR & FR-LSH wires"],
          ["**Asian Cable Industries**", "Kuriannoor / Vakathanam (Pathanamthitta / Kottayam)", "PVC house wiring cables (1.0 to 10.0 sq. mm), multi-core PVC cables"],
        ],
      },
    ],
  },
  {
    kind: "chat",
    query: "Pvc Wire Dealer in Kerala",
    blocks: [
      p("Finding a **PVC wire dealer or wholesale supplier in Kerala** depends on whether you are buying for residential/commercial wiring, sourcing bulk stock for an electrical shop, or looking for direct manufacturer supply. Major hubs across **Ernakulam / Kochi** and **Thrissur** serve much of central Kerala, alongside statewide brands and local manufacturers. {{Aajjo + 1}}"),
      h("Notable Suppliers & Manufacturers in Kerala"),
      tree(
        it("**Ernakulam / Kochi Hub (Close to Central Kerala):** High concentration of electrical wholesalers, distributors, and major brand branches—including **Traco Cable Company** (Irimpanam unit, plus branches/listings in Kochi), **Havells India**, **KDG Ventures**, **Archana Electricals**, **Aarjava Associates**, and **Dee Jay Cable Industries**. Commercial electrical pockets around Ernakulam (such as Padma Junction / Jew Street and Kakkanad) also host hardware and electrical dealers. {{Justdial + 1}}"),
        it("**Thrissur Hub & Direct Manufacturers: ==Vilvex Cables Pvt. Ltd.==** (Kuttur, Thrissur) manufactures copper PVC-insulated and FR-LSH house wires (1.0 to 10.0 sq mm) and accepts direct dealer and wholesale inquiries. Other suppliers in Thrissur list house wiring, flexible cables, and PVC-coated wires across major brands like Havells, Polycab, and Anchor. {{==Vilvex Cables== + 1}}"),
        it("**Statewide Brands: V-Guard Industries** (headquartered in Kochi) and **Traco Cable** (with units in Irimpanam, Thiruvalla, and Pinarayi) are prominent Kerala-rooted electrical names"),
      ),
    ],
  },
];

/** geometry of each capture (see GeminiLayout); none of the captures shows the prompt box, so it sits below the frame */
const layouts: GeminiLayout[] = [
  { W: 631, H: 735, z: 1.17, trim: 0.94, dy: -3.5, chipGap: 10, bubbleGap: 4, left: 50, right: 579, top: 26.5, photo: 0, promptX: 71 },
  { W: 1006, H: 673, z: 2.11, trim: 0.935, boldLs: -0.013, dy: -14.5, bubbleGap: 7, left: 47, right: 999, top: 12.5, photo: 0, promptX: 89 },
  { W: 885, H: 672, z: 1.75, trim: 0.947, dy: -13, treeTop: 0, left: 49, right: 837, top: 0, photo: 0, promptX: 82 },
  { W: 895, H: 735, z: 1.75, trim: 0.94, dy: -12, cellPad: 10.5, colGap: 16.2, bubbleGap: 10, left: 70, right: 868, top: 36, photo: 0, promptX: 108 },
  { W: 942, H: 714, z: 1.75, trim: 0.935, dy: -11, treeTop: 0.7, bubbleGap: 11, left: 85, right: 885, top: 20, photo: 0, promptX: 124 },
];
shots.forEach((s, i) => (s.layout = layouts[i]));

export const vilvexGeminiShots: ChatShot[] = shots;

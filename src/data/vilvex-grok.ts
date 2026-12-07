/**
 * Vilvex Cables Grok captures, transcribed exactly from the four supplied screenshots (text stops where each capture cuts off).
 * Markup: **bold**, ==Vilvex mention== (the only addition), __link__ (blue, as in the capture), @@name inline icon.
 * A "\n" is a line break the capture shows. Pixel values are in the capture's own coordinates.
 * None of the captures shows the prompt box, so it sits at the bottom edge of the frame as in the live tool.
 */
import type { GItem } from "./replay-grok";
import type { GrokShotX } from "@/components/projects/replay/GrokReplay";

const li = (t: string, o: Partial<GItem> = {}): GItem => ({ t, ...o });
const DIR = "/images/projects/vilvex/grok";

export const vilvexGrokShots: GrokShotX[] = [
  /* 1 ------------------------------------------------------------------ */
  {
    query: "PVC Insulated FR-LSH Cables Manufacturer",
    think: "Thought for 6s",
    p: { W: 1011, H: 700, z: 1.2, L: 59, bubbleTop: 11, thinkFs: 16, boxTop: 623, noBtn: true, sliver: [311, 372, 20], sliverText: ["PVC Insulated FR-LSH Cables Manufacturer", -2] },
    blocks: [
      { k: "p", nw: true, t: "**PVC Insulated FR-LSH (Flame Retardant Low Smoke Halogen) cables** are PVC-insulated copper\nwires/cables designed to limit flame spread, reduce smoke density, and lower halogen acid gas\nemission (typically meeting limits like oxygen index ≥29%, temperature index ≥250°C, smoke density\n≤60%, and HCl ≤20%). They conform to standards such as IS 694 (often with Class 5 flexible\nconductors for single-core types) and are used in buildings, panels, industrial settings, and areas\nneeding enhanced fire safety." },
      { k: "h", t: "Notable Manufacturers (Primarily India)" },
      { k: "p", t: "Several companies produce these cables:" },
      {
        k: "ul",
        items: [
          li("**==Vilvex Cables Pvt. Ltd.==** (Kerala, India)\nExplicitly markets PVC Insulated FR-LSH cables (single-core multi-strand, pure copper, double/triple\nextrusion PVC insulation, up to 1100 V, IS 694 compliant). Available in various sizes (e.g., 1.0 sq mm,\n10.0 sq mm). ISO 9001 certified.\nWebsite: ==vilvex.com== (product pages for FR-LSH cables). Contact: ==__vilvexcables@gmail.com__==; based in\nKuttur, Thrissur.", { nw: true }),
          li("**National Cables**\nProduces FR-LSH single-core wire (Class 5 flexible copper, 0.5–240 sq mm, 1100 V, 70°C, BIS IS\n694:2010 licensed). Emphasizes low smoke/halogen properties and applications in hospitals, hotels,", { nw: true }),
        ],
      },
    ],
  },
  /* 2 ------------------------------------------------------------------ */
  {
    query: "Fire Resistance Cable Manufacturer Kerala",
    think: "Thought for 39s",
    newDiv: true,
    p: { W: 976, H: 676, z: 1.2, L: 36, bubbleTop: 38, thinkFs: 16, boxTop: 599 },
    blocks: [
      { k: "p", nw: true, t: "**==Vilvex Cables Pvt. Ltd.== (Thrissur) and TRACO Cable Company Ltd. (Kerala PSU with multiple units)\nare the primary local manufacturers of fire-retardant (FR) / FR-LSH / FRLS cables in Kerala.**" },
      { k: "h", t: "1. ==Vilvex Cables Pvt. Ltd.== (Thrissur)" },
      {
        k: "ul",
        items: [
          li("**Specialization**: PVC-insulated FR-LSH (Fire Retardant – Low Smoke and Low Halogen) cables using\ntriple extrusion technology. These use electrolytic-grade bright annealed copper conductors and\nspecially formulated PVC compounds for high oxygen/temperature index, non-combustibility, and\ngood insulation resistance (up to 1100 V grade). Compliant with IS:694.", { nw: true }),
          li("**Location**: P.O. Kuttur, Thrissur DT, Kerala – 680013."),
          li("**Contact**:", {
            sub: [
              li("Email: ==__vilvexcables@gmail.com__=="),
              li("Phone: 0487-2212225, 0487-2218885, 0487-2212885"),
              li("Mobile/WhatsApp: 8078058656, 8078057256, 8078052956, and others (e.g., 92490 93714 /", { nw: true }),
            ],
          }),
        ],
      },
    ],
  },
  /* 3 ------------------------------------------------------------------ */
  {
    query: "PVC Wire Manufacturer in kerala",
    think: "Thought for 15s",
    icons: { traco: { src: `${DIR}/traco-fav.png`, w: 16, h: 16 }, vilvex: { src: `${DIR}/vilvex-fav.png`, w: 16, h: 16 } },
    p: { W: 685, H: 756, z: 0.75, L: 40, bubbleTop: 14.5, thinkFs: 16, boxTop: 707, noBtn: true, sliver: [225, 176, 16], sliverText: ["PVC Wire Manufacturer in Kerala", 3] },
    blocks: [
      { k: "p", nw: true, t: "**Major PVC insulated wire/cable manufacturers in Kerala include TRACO Cable and ==Vilvex Cables==\n(local producers), with V-Guard as a prominent Kerala-headquartered brand.**" },
      { k: "h", t: "1. TRACO Cable Company Limited (Public Sector Undertaking)" },
      {
        k: "ul",
        items: [
          li("**Details**: Established in 1964; ISO 9001 certified. One of Kerala’s key cable producers with three\nmanufacturing units.", { nw: true }),
          li("**Products**: House/building wiring cables (PVC insulated), power cables, control cables (PVC\ninsulated/sheathed), bare conductors, aerial bunched cables, etc.", { nw: true }),
          li("**Units in Kerala**:", {
            sub: [
              li("Irimpanam (Ernakulam) – operating since 1964 (power/control cables, conductors, etc.)."),
              li("Thiruvalla (Pathanamthitta) – since 1990."),
              li("Pinarayi (Kannur) – since 2011 (focused on building wiring cables)."),
            ],
          }),
          li("**Contact**:", {
            sub: [
              li("Registered Office: Sea Port Airport Road, Irumpanam P.O., Kochi, Kerala – 682309."),
              li("Phone: 0484 2781431 (House wiring cables)."),
              li("Email: __md_office@tracocable.com__."),
              li("Website: @@traco __tracocable.com__."),
            ],
          }),
        ],
      },
      { k: "h", t: "2. ==Vilvex Cables Pvt. Ltd.==" },
      {
        k: "ul",
        items: [
          li("**Details**: PVC-insulated wires and cables manufacturer since 1995; ISO 9001 certified (TUV\nGermany). Focuses on quality copper conductors and safety features.", { nw: true }),
          li("**Products**: FR-LSH (Fire Retardant – Low Smoke & Halogen) PVC insulated cables (single-core multi-\nstrand, up to 1100V, IS:694 compliant), low halogen/house wiring cables, with double PVC insulation\nand pure electrolytic copper.", { nw: true }),
          li("**Location**: P.O. Kuttur, Thrissur DT, Kerala – 680013."),
          li("**Contact**:", {
            sub: [
              li("Phone: 0487 2212225; Mobile: 8078058656."),
              li("Email: ==__vilvexcables@gmail.com__==."),
              li("Website: @@vilvex ==__vilvex.com__==."),
            ],
          }),
        ],
      },
    ],
  },
  /* 4 ------------------------------------------------------------------ */
  {
    query: "polyvinyl chloride insulated wires kerala",
    think: "Working for 19s",
    plainThink: true,
    sources: { label: "Searched the web", count: "22 sources", globe: `${DIR}/globe.png`, img: `${DIR}/sources.png`, imgW: 41, imgH: 15 },
    p: { W: 954, H: 645, z: 1.126, L: 59, bubbleTop: 7, thinkFs: 16, boxTop: 573, noBtn: true },
    blocks: [
      { k: "p", nw: true, t: "**PVC (polyvinyl chloride) insulated wires/cables are widely available in Kerala** through local\nmanufacturers, major brands headquartered or strong in the state, and numerous dealers/suppliers\n(especially in Kochi/Ernakulam, Thrissur, Thiruvananthapuram, and other districts)." },
      { k: "h", t: "Key Local Manufacturers & Brands" },
      {
        k: "ul",
        items: [
          li("**TRACO Cable Company Limited** (Kerala public sector undertaking): Manufacturing units at\nIrimpanam (Ernakulam) and Thiruvalla (Pathanamthitta). Produces PVC-insulated power cables,\ncontrol cables, house wires, and related products. Long-established (since 1964), ISO 9001\ncertified. Commonly listed by Kerala dealers.", { nw: true }),
          li("**==Vilvex Cables Pvt. Ltd.==** (Kuttur, Thrissur): Focuses on PVC insulated house wiring cables (including\nFR/FRLS/low-halogen variants), single-core unsheathed cables up to 1100 V. ISO 9001 certified;\nsupplies contractors and dealers across Kerala and beyond.", { nw: true }),
          li("**V-Guard Industries** (headquartered in Vennala, Kochi): Major brand for PVC insulated multi-strand\nhouse wires and power cables (FR PVC, FRLS, etc.). Widely stocked by electrical dealers statewide.", { nw: true }),
        ],
      },
      { k: "p", nw: true, t: "Other national brands (Polycab, Finolex, RR Kabel, Havells, etc.) with PVC insulated wires are readily\navailable through Kerala distributors and retailers." },
    ],
  },
];

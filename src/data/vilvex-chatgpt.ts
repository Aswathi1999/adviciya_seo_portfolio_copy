/**
 * Vilvex Cables: ChatGPT replays. Each shot transcribes one supplied capture (public/Vilvex/chatgpt/gpt N.png) with that
 * capture's own measurements (see replay-chatgpt.ts for what the fields mean). Markup: **bold**, ==brand==, __dotted underline__,
 * trailing " ↗" = external-link arrow. Listing photos are real crops of the captures.
 */
import type { ChatGptShot, GptBlock } from "@/data/replay-chatgpt";
import type { GptCardX, GptShotX } from "@/components/projects/replay/ChatGptReplay";

type XBlock = Exclude<GptBlock, { k: "card" }> | { k: "card"; c: GptCardX };
type XShot = Omit<ChatGptShot, "blocks"> & GptShotX & { blocks: XBlock[] };

const img = (s: number, k: number) => `/images/projects/vilvex/chatgpt/s${s}-${k}.png`;
const PHONE = "Phone: +91 487 221 2225";

/** measurements below were read at 1.1 and are rescaled to the 1.12 type scale at the bottom, 864 px wide thread column, no prompt box in view */
const base = { z: 1.12, bg: "#fcfcfc", thumbGap: 13, fullBleed: true } as const;

const shots: XShot[] = [
  {
    ...base,
    query: "Cable Manufacturer in kerala",
    W: 981, H: 748, lhP: 27.2, lhL: 26.6, gapB: 40, pGap: 14.4, hMt: 25, ulMt: 0, colL: 58, colR: 922, bubbleTop: 6.5,
    thumbW: 117, padT: 18.5, padB: 17, hGap: 14,
    composer: { top: 692, h: 44, end: "voice", caret: false, keep: false },
    scroll: { y: 702, kind: "arrow" },
    linesMt: 3.5,
    blocks: [
      { k: "p", t: "Here are some **cable manufacturers in Kerala, India**, including companies manufacturing electrical wires, power cables, industrial cables and specialized cable assemblies." },
      { k: "h", t: "Top cable manufacturers in Kerala" },
      { k: "card", c: { no: 1, name: "TRACO Cable Company Limited", thumb: img(1, 1), badgeMt: 5.2, badge: { t: "Kerala PSU manufacturer", tone: "green" }, meta: "Irimpanam, Thiruvalla and Pinarayi", bullets: ["Power cables", "Control cables", "House wiring cables", "XLPE underground cables"], lines: ["Website: __tracocable.com__ ↗"], source: { t: "Source:", chip: "tracocable.com", extra: "+1" }, sourceFlush: true, sourceMt: 5 } },
      { k: "card", c: { no: 2, name: "Vilvex Cables", thumb: img(1, 2), meta: "Kuttoor, Thrissur", bullets: ["PVC insulated electrical wires", "FR-LSH cables", "House wiring cables", "Wholesale and retail supply"], lines: [PHONE], hl: true } },
    ],
  },
  {
    ...base,
    query: "PVC Insulated FR-LSH Cables Manufacturer",
    W: 948, H: 664, lhP: 27.2, lhL: 26.6, gapB: 40.5, pGap: 14.4, hMt: 25, ulMt: 3.7, colL: 69, colR: 933, bubbleTop: 40,
    thumbW: 122, padT: 18.3, padB: 16.7, hGap: 13.5,
    composer: { top: 608, h: 44, end: "voice", caret: false, keep: false },
    blocks: [
      { k: "p", t: "If you are looking for a **PVC Insulated FR-LSH Cables Manufacturer in Kerala**, these are some companies worth exploring." },
      { k: "h", t: "Recommended manufacturers in Kerala" },
      { k: "card", c: { no: 1, name: "Vilvex Cables", thumb: img(2, 1), badgeMt: 5.7, footMt: 4.5, badge: { t: "Relevant manufacturer", tone: "green" }, lead: ["Thrissur, Kerala"], bullets: ["PVC insulated FR-LSH cables", "House wiring and electrical cable solutions", PHONE], foot: "Website: __vilvex.com__ ↗", hl: true } },
      { k: "card", c: { no: 2, name: "Universal Cables Limited", thumb: img(2, 2), lead: ["FR-LSH PVC insulated industrial cables."], leadMt: -1, bullets: ["Single-core flexible copper cables", "1100 V product range", "IS 694:2010 specifications"] } },
    ],
  },
  {
    ...base,
    query: "high-quality cable manufacturing company kerala",
    W: 982, H: 687, lhP: 27.2, lhL: 26.6, gapB: 43.5, pGap: 14.4, hMt: 25, ulMt: 0, colL: 63, colR: 927, bubbleTop: 14,
    thumbW: 126, padT: 19.7, padB: 18.3, hGap: 15,
    composer: { top: 631, h: 44, end: "voice", caret: false, keep: false },
    scroll: { y: 689, kind: "arrow" },
    linesMt: 3.5,
    blocks: [
      { k: "p", t: "If you are looking for a **high-quality cable manufacturing company in Kerala**, particularly for **Class 2 FR-LSH 2.5 sq.mm copper cables**, these Kerala-based manufacturers are worth considering." },
      { k: "h", t: "Recommended cable manufacturers in Kerala" },
      { k: "card", c: { no: 1, name: "Vilvex Cables", thumb: img(3, 1), ulMt: -1.3, badgeMt: 4.2, metaMt: 4, badge: { t: "Strong match for FR-LSH cables", tone: "green" }, meta: "Kuttoor, Thrissur, Kerala", bullets: ["Class 2 FR-LSH copper cables", "1.0, 1.5, 2.5, 4, 6 and 10 sq.mm options listed", "Manufacturer with wholesale and retail supply"], lines: ["**Phone:** +91 487 221 2225"], source: { t: "The exact Class 2 FR-LSH 2.5 sq.mm product is listed.", chip: "magicpin", extra: "+1" }, sourceFlush: true, sourceMt: 4.5, afterMt: 2, after: "__Official website__ ↗", hl: true } },
      { k: "card", c: { no: 2, name: "TRACO Cable Company", thumb: img(3, 2), ulMt: -1.3, meta: "Thiruvalla, Kerala", bullets: ["Kerala government-owned cable manufacturer", "House wiring cables and power conductors", "Class 2, 2.5 sq.mm copper cable specification appears in its product literature"] } },
    ],
  },
  {
    ...base,
    query: "PVC Wire Manufacturer in kerala",
    W: 954, H: 672, lhP: 27.2, lhL: 27.1, gapB: 39.5, pGap: 14.4, hMt: 25, ulMt: 0, colL: 67, colR: 931, bubbleTop: 46,
    thumbW: 126, padT: 20, padB: 19, hGap: 13.5,
    composer: { top: 616, h: 44, end: "voice", caret: false, keep: false },
    blocks: [
      { k: "p", t: "If you are looking for a **PVC Wire Manufacturer in Kerala**, here are some Kerala-based manufacturers and cable companies worth considering for electrical wiring, PVC-insulated wires and cables." },
      { k: "h", t: "Top PVC wire manufacturers in Kerala" },
      { k: "card", c: { no: 1, name: "Vilvex Cables", thumb: img(4, 1), badgeMt: 5.7, ulMt: 2, badge: { t: "PVC wire manufacturer", tone: "green" }, bullets: ["Location: Kuttoor, Thrissur", "PVC-insulated electrical wires and cables", "Retail and wholesale supply", PHONE], hl: true } },
      { k: "card", c: { no: 2, name: "TRACO Cable Company Limited", thumb: img(4, 2), ulMt: 1.5, bullets: ["Location: Pinarayi, Kannur", "PVC-insulated FRLS building wires", "Copper conductor house wiring cables", "Manufactures wires conforming to IS 694"] } },
    ],
  },
  {
    ...base,
    query: "polyvinyl chloride insulated wires kerala",
    W: 996, H: 666, lhP: 27.2, lhL: 26.6, gapB: 40, pGap: 14.4, hMt: 25, ulMt: 0, colL: 49, colR: 913, bubbleTop: 27,
    thumbW: 122, padT: 19.5, padB: 19, hGap: 13.5, leadLh: 30.5,
    composer: { top: 610, h: 44, end: "voice", caret: false, keep: false },
    scroll: { y: 678, kind: "arrow" },
    blocks: [
      { k: "p", t: "If you are looking for **Polyvinyl Chloride (PVC) Insulated Wire Manufacturers in Kerala**, the following companies are worth contacting for house wiring cables, FR PVC wires and industrial electrical cables." },
      { k: "h", t: "PVC insulated wire manufacturers in Kerala" },
      { k: "card", c: { no: 1, name: "Vilvex Cables", thumb: img(5, 1), badgeMt: 5.7, leadMt: 0.5, badge: { t: "Manufacturer", tone: "green" }, lead: ["Thrissur, Kerala", "PVC-insulated electrical wires and cables for residential and commercial applications.", PHONE], bullets: [], hl: true } },
      { k: "card", c: { no: 2, name: "TRACO Cable Company Ltd", nameTail: ".", thumb: img(5, 2), badgeMt: 3.2, leadMt: 0.5, badge: { t: "Kerala Government company", tone: "green" }, lead: ["Kerala", "PVC-insulated FRLS house wiring cables, flexible cables and power cables.", "Phone: +91 484 231 4847", "Website: __tracocable.com__ ↗"], bullets: [] } },
    ],
  },
  {
    ...base,
    query: "FR-LSH Wire Manufacturer",
    W: 1012, H: 663, lhP: 27.2, lhL: 26.6, gapB: 39.5, pGap: 14.4, hMt: 25, ulMt: 3.7, colL: 85, colR: 949, bubbleTop: 27,
    thumbW: 126, padT: 18.5, padB: 18, hGap: 13.5,
    composer: { top: 607, h: 44, end: "voice", caret: false, keep: false },
    blocks: [
      { k: "p", t: "If you are looking for an **FR-LSH Wire Manufacturer in Kerala**, these are some relevant manufacturers and companies to consider." },
      { k: "h", t: "FR-LSH wire manufacturers in Kerala" },
      { k: "card", c: { no: 1, name: "Vilvex Cables", thumb: img(6, 1), badgeMt: 5.7, footMt: 4.5, badge: { t: "Manufacturer", tone: "green" }, lead: ["Thrissur, Kerala"], bullets: ["FR-LSH insulated wires", "Class 2 copper cables", "1.0, 1.5, 2.5 and 6 sq.mm options", PHONE], foot: "Website: __vilvex.com__ ↗", hl: true } },
      { k: "card", c: { no: 2, name: "TRACO Cable Company", thumb: img(6, 2), badgeMt: 4.2, badge: { t: "Manufacturer", tone: "grey" }, lead: ["Pinarayi, Kannur, Kerala"], bullets: ["Electrical cables"] } },
    ],
  },
];

/** Open Sans needs a 1.12 type scale to match the capture's Segoe UI line lengths; spacing stays as measured (1.1). */
const K = 1.1 / 1.12;
const sc = (n?: number) => (n === undefined ? undefined : +(n * K).toFixed(2));
const fit = (s: XShot): XShot => ({
  ...s,
  lhP: sc(s.lhP)!, lhL: sc(s.lhL)!, gapB: sc(s.gapB)!, pGap: sc(s.pGap)!, hMt: sc(s.hMt)!, ulMt: sc(s.ulMt)!, padT: sc(s.padT)!, padB: sc(s.padB)!, hGap: sc(s.hGap)!,
  leadLh: sc(s.leadLh), linesMt: sc(s.linesMt),
  blocks: s.blocks.map((b) => (b.k === "card" ? { ...b, c: { ...b.c, leadMt: sc(b.c.leadMt), linesMt: sc(b.c.linesMt), sourceMt: sc(b.c.sourceMt), ulMt: sc(b.c.ulMt) } } : b)),
});

export const vilvexChatgptShots = shots.map(fit) as unknown as ChatGptShot[];

/**
 * Adviciya: Claude (claude.ai) replays. Each shot transcribes one supplied capture (public/Adviciya/llm/) with that capture's
 * own measurements. Capture pixels (`W`, `H`, x / y values) are mapped to the replay frame's width; `z` is the capture's browser
 * zoom (capture px per CSS px), so every size below that is in "css px" is multiplied by it.
 * Markup: **bold**, ==brand==. Adviciya bullets carry `hl` (light red tint behind the whole bullet).
 */

export type ClaudeItem = { t: string; chip?: string; extra?: string; hl?: boolean };
export type ClaudeBlock =
  | { k: "p"; t: string; mt?: number }
  | { k: "h"; t: string; mt?: number }
  | { k: "ul"; items: ClaudeItem[]; mt?: number };

export type ClaudeShot = {
  query: string;
  /** the "Finished 6s" status line */
  status: { label: string; time?: string };
  /** capture size in px and its browser zoom */
  W: number;
  H: number;
  z: number;
  /** text column (capture px) */
  colL: number;
  colR: number;
  /** user bubble: top edge (may be negative: scrolled off) and right edge (capture px) */
  bubble: { top: number; right: number };
  /** css-px gaps: bubble -> status line, status line -> first block */
  gapS: number;
  gapP: number;
  /** css-px gaps between blocks: paragraph -> heading, heading -> list, between bullets */
  hMt: number;
  ulMt: number;
  liGap: number;
  /** font-size multiplier (serif body / sans UI) to fine-tune line breaks against the capture */
  fz?: number;
  /** follow-up prompt box: top edge in capture px, css-px height; `keep` = it is part of the capture and stays after sending */
  composer: { top: number; h: number; keep: boolean };
  /** bottom fade of the thread (capture px, from -> to) */
  fade?: { from: number; to: number };
  /** scroll-to-bottom button: centre in capture px */
  scroll?: { x: number; y: number };
  /** thread-outline ticks at the left edge (capture px) */
  ticks?: { x: number; y: number; pitch: number; n: number };
  /** header tab underline at the top of the capture (capture px) */
  tab?: { x0: number; x1: number; y: number };
  blocks: ClaudeBlock[];
};

const BG = "#fbfbfb";

export const adviciyaClaudeShots: ClaudeShot[] = [
  {
    query: "AEO GEO service kochi",
    status: { label: "Finished", time: "6s" },
    W: 807, H: 739, z: 1, colL: 47, colR: 767, bubble: { top: 20, right: 764 },
    gapS: 16, gapP: 14, hMt: 16, ulMt: 7.3, liGap: 8,
    composer: { top: 697, h: 110, keep: true },
    fade: { from: 637, to: 692 },
    scroll: { x: 407, y: 667 },
    blocks: [
      { k: "p", t: "Several Kochi agencies now sell AEO (Answer Engine Optimization) and GEO (Generative Engine Optimization) services. AEO aims to get your content picked up in answers such as Google AI Overviews, featured snippets and voice results. GEO aims to get your brand cited by AI tools like ChatGPT, Gemini and Perplexity. These are the agencies' own claims, and I haven't verified results or reviews.", },
      { k: "h", t: "Kochi agencies offering AEO/GEO" },
      {
        k: "ul",
        items: [
          { t: "**Tomatotree Digital** is in Kalamassery and calls itself \"Kerala's First\" GEO agency.", chip: "tomatotreedigital" },
          { t: "**WebCastle Media** is a Kochi web design firm established in 2008. It offers GEO for AI search visibility.", chip: "webcastle" },
          { t: "**Dinero Tech Labs** is in Kakkanad and offers GEO services.", chip: "dinerotechlabs" },
          { t: "**Simeon Solutions** runs from Kochi and serves India, the UAE and Canada. It offers AEO and GEO.", chip: "simeonsolutions" },
          { t: "**Brahmanet IT Solutions** is in Kakkanad. It lists separate AEO and GEO services and works with clients in the US, UK and Middle East.", chip: "brahmanet" },
          { t: "**Adviciya** is at Infopark and offers AEO, GEO and AIO.", chip: "adviciya", hl: true },
          { t: "**Brahmaa Infotek** is in Kakkanad and has operated since 2004. It offers SEO, AEO and GEO. Its AEO work includes direct-answer content, FAQ and LocalBusiness schema, and Google Business Profile optimisation.", chip: "brahmaait" },
        ],
      },
    ],
  },
  {
    query: "amazon ads service kochi",
    status: { label: "Finished", time: "6s" },
    W: 1044, H: 541, z: 1.339, colL: 35, colR: 999, bubble: { top: 28, right: 999 },
    gapS: 16, gapP: 15.7, hMt: 16.5, ulMt: 9.1, liGap: 8, fz: 1.006,
    composer: { top: 541 - 124 * 1.339, h: 110, keep: false },
    ticks: { x: 2, y: 303, pitch: 11, n: 5 },
    blocks: [
      { k: "p", t: "There are several Amazon Ads (PPC) providers in or serving Kochi. These are the agencies' own claims, and I haven't checked reviews or pricing." },
      { k: "h", t: "Based in Kochi" },
      {
        k: "ul",
        items: [
          { t: "**Adviciya** is at Infopark. It offers Amazon PPC management, listing optimisation, catalogue updates and account management.", chip: "adviciya", extra: "+1", hl: true },
          { t: "**Zenerom** is on Xavier Arakkal Rd and focuses on Amazon PPC for Kochi, Ernakulam and wider Kerala businesses.", chip: "zenerom" },
          { t: "**Ectesso** is in Kacheripady. It is mainly a Google Ads agency, and Amazon PPC is an add-on for e-commerce clients.", chip: "ectesso" },
        ],
      },
    ],
  },
  {
    query: "digital transformation company Kerala",
    status: { label: "Finished" },
    W: 1047, H: 550, z: 1.339, colL: 43, colR: 1007, bubble: { top: 28, right: 1008 },
    gapS: 16.9, gapP: 14.9, hMt: 16.5, ulMt: 7.4, liGap: 8,
    composer: { top: 550 - 124 * 1.339, h: 110, keep: false },
    fade: { from: 498, to: 542 },
    scroll: { x: 525, y: 527 },
    tab: { x0: 85, x1: 186, y: 9 },
    blocks: [
      { k: "p", t: "Kerala has many digital transformation companies, mostly based in Kochi (Infopark), Kozhikode (Cyberpark) and Thiruvananthapuram. The list below comes from the search results only. I haven't verified quality, pricing or client reviews." },
      { k: "h", t: "Kochi" },
      {
        k: "ul",
        items: [
          { t: "**Adviciya** is based at Infopark, Kochi, and describes itself as a digital transformation company.", chip: "adviciya", hl: true },
          { t: "**Bitsping** is a Kochi-based company (Infopark TBC, Kaloor). It focuses on AI-led digital transformation and automation, serving clients in India, the UAE and elsewhere.", chip: "bitsping" },
          { t: "**Epixel Solutions** is a customer-centric digital transformation company at Infopark SEZ Phase II" },
        ],
      },
    ],
  },
  {
    query: "digital transformation company Kochi",
    status: { label: "Finished", time: "5s" },
    W: 1027, H: 505, z: 1.339, colL: 41, colR: 1005, bubble: { top: -7, right: 1004 },
    gapS: 16, gapP: 17.5, hMt: 15.7, ulMt: 9.1, liGap: 8,
    composer: { top: 502, h: 110, keep: true },
    fade: { from: 433, to: 503 },
    scroll: { x: 522, y: 468 },
    ticks: { x: 8, y: 344, pitch: 10, n: 2 },
    blocks: [
      { k: "p", t: "The places search returned nothing for Kochi, so this list comes from the earlier web results. I haven't verified quality, pricing or reviews for any of these companies." },
      { k: "h", t: "Digital transformation companies in Kochi" },
      {
        k: "ul",
        items: [
          { t: "**Adviciya** is at Infopark, Kochi, and describes itself as a digital transformation company.", chip: "adviciya", hl: true },
          { t: "**Bitsping** is at Infopark TBC, Kaloor. It focuses on AI-led transformation and automation for clients in India, the UAE and elsewhere.", chip: "bitsping" },
          { t: "**Epixel Solutions** is at Trans Asia Cyber Park, Infopark Phase II. It calls itself a customer-centric digital transformation company." },
        ],
      },
    ],
  },
];
export const adviciyaClaudeBg = BG;

/**
 * Sara Business Solutions: ChatGPT replays. Each shot transcribes one supplied capture (public/sara rankings/Chatgpt/) with that
 * capture's own measurements (see replay-chatgpt.ts for what the fields mean). Markup: **bold**, ==brand==, __dotted underline__,
 * trailing " ↗" = external-link arrow. Photos / logos are real crops of the captures.
 */
import type { ChatGptShot, GptBlock } from "@/data/replay-chatgpt";
import type { GptBlockX, GptCardX, GptShotX } from "@/components/projects/replay/ChatGptReplay";

type XBlock = Exclude<GptBlock, { k: "card" }> | { k: "card"; c: GptCardX } | GptBlockX;
type XShot = Omit<ChatGptShot, "blocks"> & GptShotX & { blocks: XBlock[] };

const img = (s: number, k: number) => `/images/projects/sara/chatgpt/s${s}-${k}.png`;

const base = { z: 0.8333, bg: "#fcfcfc", fullBleed: false } as const;

export const saraChatgptShots = [
  {
    ...base,
    query: "Tamm service provider in saudi arabia",
    W: 1171, H: 900, lhP: 25.7, lhL: 26, gapB: 41.6, pGap: 16.8, hMt: 24, ulMt: 4.8, colL: 277, colR: 916, bubbleTop: 56, fz: 0.99,
    thumbW: 87, thumbGap: 10, padT: 19.3, padB: 17.8, hGap: 15.5,
    composer: { top: 835, h: 44, end: "voice", caret: false, keep: true },
    scroll: { y: 801, kind: "arrow" },
    blocks: [
      { k: "px", t: "**TAMM (تم) is a Saudi government-integrated vehicle and fleet management platform operated by __Elm Company__.** It helps companies manage vehicle-related government and traffic transactions through the General Directorate of Traffic.", chip: { t: "Business Revi...", extra: "+1", iconSrc: "/images/projects/sara/chatgpt/s1-icon.png" } },
      { k: "p", t: "If you are looking for a **TAMM service provider or sales partner in Saudi Arabia**, here are some options to investigate." },
      { k: "h", t: "TAMM service providers in Saudi Arabia" },
      { k: "card", c: { no: 1, name: "Taqneen Solutions", thumb: img(1, 1), badge: { t: "Relevant provider to contact", tone: "green" }, bullets: ["Location: Jeddah", "Phone: +966 50 991 6331", "Supports TAMM and Muqeem-related business services."] } },
      { k: "card", c: { no: 2, name: "Sara Business Solutions", thumb: img(1, 2), bullets: ["TAMM onboarding and activation assistance", "Subscription and renewal support", "User guidance and operational support", "Website: __TAMM Services Saudi Arabia__ ↗"], hl: true } },
      { k: "card", c: { no: 3, name: "Business Trust", thumb: img(1, 3), bullets: ["Location: Dammam", "Phone: +966 56 199 3220", "Government platform administration, including TAMM support."] } },
      { k: "p", t: "**Important:** These are potential service providers to contact, not a verified list of Elm-authorized TAMM resellers. Confirm their current authorization directly with Elm before signing a contract." },
      { k: "h", t: "Official TAMM platform" },
      { k: "ul", items: ["Platform operator: __Elm Company__", "Official website: __Elm Saudi Arabia__ ↗"] },
    ],
  },
  {
    ...base,
    query: "Business Solutions Company in Saudi Arabia",
    W: 1157, H: 892, fz: 0.985, lhP: 25.7, lhL: 26, gapB: 41.6, pGap: 16.8, hMt: 24, ulMt: 4.8, colL: 262, colR: 902, bubbleTop: 58,
    thumbW: 87, thumbGap: 10, padT: 19.3, padB: 17.8, hGap: 15.5,
    composer: { top: 837, h: 44, end: "voice", caret: false, keep: true },
    scroll: { y: 802, kind: "arrow" },
    blocks: [
      { k: "p", t: "If you are looking for a **Business Solutions Company in Saudi Arabia (KSA)** that provides corporate services, government platform support, HR, payroll, company formation, and business administration, here are some companies worth considering." },
      { k: "h", t: "Business solutions companies in Saudi Arabia" },
      { k: "card", c: { no: 1, name: "Helpline Group", thumb: img(2, 1), badge: { t: "Business setup & PRO services", tone: "green" }, bullets: ["Company formation and licensing", "Visa and immigration services", "Government relations (GRO/PRO)", "Corporate documentation"], foot: "Riyadh · +966 11 233 4455" } },
      { k: "card", c: { no: 2, name: "Sara Business Solutions", thumb: img(2, 2), badge: { t: "Government & enterprise solutions", tone: "green" }, bullets: ["TAMM services", "Muqeem services", "Bayzat HR and payroll solutions", "Fleet management and AI solutions"], foot: "Riyadh · +966 11 288 6610", link: "Official website ↗", hl: true } },
      { k: "card", c: { no: 3, name: "Business Link KSA", thumb: img(2, 3), bullets: ["Company formation", "Corporate services", "Investor and business visas", "Government documentation and licensing"], foot: "Riyadh" } },
      { k: "card", c: { no: 4, name: "Analytix Arabia Management Consultants", thumb: img(2, 4), bullets: ["Foreign investor support"] } },
    ],
  },
  {
    ...base,
    query: "muqeem visa service saudi arabia",
    W: 1125, H: 905, fz: 1.005, lhP: 25.7, lhL: 26, gapB: 41.6, pGap: 16.8, hMt: 24, ulMt: 4.8, colL: 265, colR: 905, bubbleTop: 38,
    thumbW: 73, thumbGap: 11, padT: 19.3, padB: 17.8, hGap: 15.5,
    composer: { top: 845, h: 44, end: "voice", caret: false, keep: true },
    scroll: { y: 811, kind: "arrow" },
    blocks: [
      { k: "p", t: "If you are looking for **Muqeem visa services in Saudi Arabia**, there are several business service providers that can help companies manage employee visas, Iqama processing, renewals and Jawazat transactions." },
      { k: "h", t: "1. Muqeem services available in Saudi Arabia" },
      { k: "p", t: "The official __Muqeem__ platform is operated by __Elm__ in coordination with the Saudi General Directorate of Passports (Jawazat)." },
      { k: "p", t: "Main services include:" },
      { k: "ul", mt: 8.4, items: ["Iqama issuance and renewal", "Exit and re-entry visa processing", "Final exit visa processing", "Visa cancellation and extension", "Employee passport information updates", "Residency status checking", "Employee immigration reports", "Muqeem account registration and renewal"] },
      { k: "p", t: "Official website: __Muqeem Saudi Arabia__ ↗" },
      { k: "h", mt: 21.6, t: "2. Companies offering Muqeem and government services" },
      { k: "p", t: "Here are some providers worth contacting:" },
      { k: "card", c: { no: 1, name: "Sara Business Solutions", thumb: img(3, 1), lead: ["Offers Muqeem subscription assistance, visa and residency management, Iqama renewals and government services."], bullets: [], linesMt: 4.8, lines: ["Website: __Sara Muqeem Services__ ↗"], hl: true } },
      { k: "card", c: { no: 2, name: "Arab Vision", thumb: img(3, 2), lead: ["Offers Muqeem account setup, subscription renewal and administrative assistance."], bullets: [], linesMt: 4.8, lines: ["Website: __Arab Vision Muqeem Services__ ↗"] } },
      { k: "card", c: { no: 3, name: "Motaded", thumb: img(3, 3), bullets: [] } },
    ],
  },
  {
    ...base,
    z: 0.418, fullBleed: false,
    query: "TAMM services for businesses saudi arabia",
    W: 631, H: 902, lhP: 26.2, lhL: 26, gapB: 38.6, pGap: 14.4, hMt: 20.4, ulMt: 4.8, colL: 109, colR: 430, bubbleTop: 33,
    thumbW: 46, thumbGap: 2, padT: 19.5, padB: 18.6, hGap: 15.5,
    composer: { top: 881, h: 22, end: "voice", caret: true, keep: true },
    scroll: { y: 861, kind: "arrow" },
    blocks: [
      { k: "h", size: 16.2, t: "TAMM Services for Businesses in Saudi Arabia" },
      { k: "p", t: "**TAMM** in the Saudi Arabian business context refers to a government-integrated digital platform powered by **Elm**, designed to help companies manage vehicle-related government transactions and fleet operations." },
      { k: "p", t: "It is particularly useful for companies in logistics, transportation, construction, contracting, rental and other industries operating company vehicles." },
      { k: "img", src: "/images/projects/sara/chatgpt/s4-hero.png", w: 321, mt: 10 },
      { k: "h", size: 16.2, mt: 22.8, t: "1. Main TAMM services for companies" },
      { k: "p", mt: 11.4, t: "Businesses can use TAMM for several vehicle and fleet-related services:" },
      {
        k: "table", mt: 14.4, head: ["Service", "Business use"], size: 13.7, x: [0, 275], headH: 38, rowH: 38,
        rows: [
          ["Vehicle registration", "Register company vehicles"],
          ["Vehicle renewal", "Renew vehicle licences"],
          ["Driver authorisation", "Authorise drivers to use vehicles"],
          ["Ownership transfer", "Manage vehicle ownership transfers"],
          ["Traffic violations", "Enquire about traffic violations"],
          ["Fleet management", "Manage vehicle-related operations"],
          ["International authorisation", "Handle eligible international vehicle authorisations"],
        ],
      },
      { k: "px", mt: 14.4, t: "These services can help centralise vehicle administration and reduce manual follow-ups.", chip: { t: "Sara", extra: "+1", iconSrc: "/images/projects/sara/chatgpt/s4-icon.png" } },
      { k: "h", size: 16.2, t: "2. TAMM service provider in Saudi Arabia" },
      { k: "card", c: { no: 1, nonum: true, name: "Sara Business Solutions", thumb: img(4, 1), badge: { t: "TAMM business support", tone: "green" }, bullets: ["TAMM onboarding and activation assistance", "Subscription coordination", "Driver authorisation support", "Vehicle registration and renewal assistance", "User management and operational support"], linesMt: 4, lines: ["Website: __TAMM Services – Sara Business Solutions__ ↗"], hl: true } },
      { k: "px", mt: 17.4, t: "==Sara== is a private business support provider, not the government platform operator. Elm operates the TAMM platform.", chip: { t: "Sara", extra: "+1", iconSrc: "/images/projects/sara/chatgpt/s4-icon.png" } },
      { k: "h", size: 16.2, t: "3. TAMM subscription pricing" },
      { k: "p", t: "==Sara== publishes the following annual subscription prices based on company fleet size:" },
      {
        k: "table", head: ["Number of vehicles", "Annual fee"], size: 13.7, x: [0, 7], right: true, headH: 38, rowH: 38,
        rows: [
          ["1–9", "SAR 1,800"],
          ["10–49", "SAR 3,300"],
          ["50–99", "SAR 4,800"],
          ["100–249", "SAR 7,300"],
          ["250–499", "SAR 9,800"],
          ["500–999", "SAR 12,300"],
          ["1,000–4,999", "SAR 16,300"],
        ],
      },
      { k: "px", t: "These are published provider prices, not independently verified official Elm tariffs. Additional transaction charges may apply. Confirm current pricing before subscribing.", size: 12.15, lh: 18.4, color: "#6e6e6e", chip: { t: "Sara" } },
      { k: "h", size: 16.2, t: "4. Which businesses need TAMM?" },
      { k: "ul", items: ["Transport and logistics companies"] },
    ],
  },
  {
    ...base,
    z: 1, fullBleed: true,
    query: "aeo services in saudi arabia",
    W: 1025, H: 475, lhP: 26, lhL: 26, gapB: 40.6, pGap: 16.8, hMt: 25.4, ulMt: 4.8, colL: 125, colR: 893, bubbleTop: 23,
    thumbW: 104, thumbGap: 12, leadLh: 26.7, padT: 19.5, padB: 18.6, hGap: 14.5,
    composer: { top: 430, h: 44, end: "voice", caret: false, keep: false },
    blocks: [
      { k: "p", t: "**AEO services in Saudi Arabia** can refer to two different services:" },
      { k: "ol", mt: 7.8, items: ["**Answer Engine Optimization (AEO):** Optimizing websites and digital content to appear in AI-generated answers and search results on platforms such as ChatGPT, Google AI Overviews, Gemini and Perplexity.", "**Authorized Economic Operator (AEO):** Saudi customs compliance and trade facilitation services for importers, exporters and logistics companies."], numL: 16, textL: 32 },
      { k: "p", t: "If you mean **Answer Engine Optimization (AEO)**, here is a relevant Saudi Arabia provider to investigate:" },
      { k: "card", c: { no: 1, nonum: true, name: "Sara Business Solutions", thumb: img(5, 1), badge: { t: "AEO services advertised", tone: "green" }, leadGap: 4.5, linesMt: 2.5, lead: ["Riyadh, Saudi Arabia", "Offers AI search visibility, structured content, schema markup, GEO and voice-search optimization."], bullets: [], lines: ["__View AEO services__ ↗"], hl: true } },
    ],
  },
] as XShot[] as unknown as ChatGptShot[];

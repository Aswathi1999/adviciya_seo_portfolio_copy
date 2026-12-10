/**
 * Sara Business Solutions Grok captures, transcribed from the two supplied screenshots (text stops where each capture cuts off).
 * Markup: **bold**, ==Sara mention== (the only addition), __link__ (blue, as in the capture), @@name inline icon.
 * A "\n" is a line break the capture shows. Pixel values are in the capture's own coordinates.
 */
import type { GItem } from "./replay-grok";
import type { GrokShotX } from "@/components/projects/replay/GrokReplay";

const li = (t: string, o: Partial<GItem> = {}): GItem => ({ t, ...o });
const DIR = "/images/projects/sara/grok";

export const saraGrokShots: GrokShotX[] = [
  /* 1 ------------------------------------------------------------------ */
  {
    query: "Tamm service provider in saudi arabia",
    think: "Thought for 12s",
    icons: { tamm: { src: `${DIR}/tamm-fav.png`, w: 19, h: 19 } },
    actions: { favs: `${DIR}/src-favs.png`, favsW: 41, favsH: 22, count: "43 sources", icons: `${DIR}/src-icons.png`, iconsW: 84, iconsH: 22, gap: 12 },
    chips: ["Explore Tamm API integration options", "Learn about Absher personal services"],
    /* captured at a 42% browser zoom, so the text was tiny: the frame is re-fitted around the column (W 755 -> 444, L 211.7 -> 70, sliver x shifted with it), which shows the same page 1.7x larger */ p: { W: 444, H: 902, z: 0.4167, L: 70, bubbleTop: 41.5, thinkFs: 16, boxTop: 870, noBtn: true, dotDx: -10.5, sliver: [163.3, 117, 8], sliverText: ["Tamm service provider in saudi arabia", -1.5] },
    blocks: [
      { k: "p", nw: true, t: "**Tamm (تم)** is a digital platform developed by **Elm Company** (علم) in collaboration with the General\nDepartment of Traffic (الإدارة العامة للمرور) in Saudi Arabia. It enables businesses and organizations to\nhandle vehicle and traffic-related transactions electronically, without visiting traffic departments." },
      { k: "p", nw: true, t: "It is mainly used by companies that own or manage vehicle fleets, such as logistics, transportation, car\nrental, car trading, contracting firms, and other establishments with company-owned vehicles." },
      { k: "h", t: "Main Services" },
      {
        k: "ul",
        items: [
          li("Vehicle registration (Istimara) issuance and renewal"),
          li("Ownership transfer"),
          li("Adding/removing actual drivers"),
          li("Issuing and canceling internal and international driving authorizations"),
          li("Traffic violation inquiries"),
          li("Vehicle data and insurance inquiries"),
          li("Fleet management tools"),
          li("Related services for new vehicles, plates, and more"),
        ],
      },
      { k: "h", t: "Annual Subscription Fees (approximate, excluding VAT)" },
      { k: "p", t: "Fees depend on the number of vehicles:" },
      {
        k: "table",
        head: ["Vehicles", "Annual Fee (SAR)"],
        colX: [6.25, 82.25],
        rows: [
          { cells: ["0–9", "1,800"] },
          { cells: ["10–49", "3,300"] },
          { cells: ["50–99", "4,800"] },
          { cells: ["100–249", "7,300"] },
          { cells: ["250–499", "9,800"] },
          { cells: ["500–999", "12,300"] },
          { cells: ["Higher tiers", "Scale further (e.g., 16,300+ for larger fleets)"] },
        ],
      },
      { k: "p", nw: true, t: "Additional per-transaction fees apply for specific services (e.g., authorizations, inquiries)." },
      { k: "h", t: "Official Access & Support" },
      {
        k: "ul",
        items: [
          li("**Platform:** @@tamm __tamm.sa__"),
          li("**Technical support:** 920000356 (from within Saudi Arabia)"),
          li("Email support is typically handled through Elm channels (e.g., related to elm.sa)."),
        ],
      },
      { k: "h", t: "Service Providers / Partners in Saudi Arabia" },
      { k: "p", nw: true, t: "Authorized or experienced partners help with subscription, onboarding, user setup, and ongoing\nsupport. Examples include:" },
      {
        k: "ul",
        items: [
          li("**==Sara Business Solutions==** (==sara.sa==) — Experienced partner for Tamm services, fleet management,\nand government-integrated solutions.", { nw: true }),
          li("**OSSUS** — Offers Tamm subscription and registration support for Saudi businesses."),
          li("Other providers (e.g., Shabakah and similar firms) also assist with activation and related services."),
        ],
      },
      { k: "h", t: "How to Subscribe" },
      {
        k: "ol",
        items: [
          li("Visit the official Tamm portal (tamm.sa) or go through an authorized partner."),
          li("Complete the subscription application with company details (commercial registration, etc.)."),
          li("Assign a main authorized user."),
          li("Pay the annual fee based on vehicle count."),
          li("Activate and start using the services."),
        ],
      },
      { k: "p", nw: true, t: "**Note:** Individuals typically use Absher for personal vehicle services. Tamm is designed primarily for\nestablishments and fleets." },
      { k: "p", nw: true, t: "If you need help with subscription steps, a specific partner contact, pricing for a certain fleet size, or\nsomething else related to Tamm, provide more details!" },
    ],
  },
  /* 2 ------------------------------------------------------------------ */
  {
    query: "Business Solutions Company in Saudi Arabia",
    think: "Thought for 4s",
    p: { W: 1205, H: 850, z: 1.125, L: 142, bubbleTop: 83, thinkFs: 16, boxTop: 768 },
    blocks: [
      { k: "p", nw: true, t: "**Several companies in Saudi Arabia provide business solutions**, spanning consulting, IT/digital\ntransformation, ERP/software, government platform integration, corporate services (setup, licensing,\nHR/payroll), and more—often aligned with Vision 2030." },
      { k: "p", t: "Here are some notable ones based on available information:" },
      { k: "h", t: "Specialized “Business Solutions” Providers" },
      {
        k: "ul",
        items: [
          li("**==Sara Business Solutions==** (==sara.sa==) — Focuses on government & enterprise services (e.g., Muqeem,\nTAMM integrations), e-government platforms, HR, fleet management, AI, cloud, and digital\nmarketing. Claims 20+ years experience and 20,000+ clients.", { nw: true }),
          li("**Saudi Business Solutions (SBS)** (sbs-ksa.com) — IT, communications, software (HR/Payroll, ERP,\ncustom apps), network design/implementation. Established ~2011 (formerly Salec); works with\nbanks and enterprises.", { nw: true }),
          li("**Business Solutions Est. (BSE)** (bse.technology and related) — Mobile apps, software development,\ndigital marketing, and professional training (PMP, Primavera, etc.) since 2007.", { nw: true }),
          li("**Dynamics Business Solutions Arabia (DBS Arabia)** (dbsksa.com) — Microsoft Dynamics 365\npartner offering localized solutions for payroll, HR, procurement, budgeting, and property\nmanagement in KSA/GCC.", { nw: true }),
          li("**Gulf Corporate Services** — Company formation, licensing, market entry, government relations,", { nw: true }),
        ],
      },
    ],
  },
];

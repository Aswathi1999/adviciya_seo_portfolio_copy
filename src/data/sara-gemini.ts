import type { ChatBlock, ChatShot, GItem, GeminiLayout } from "./replays";

/* Transcribed from the Sara Business Solutions Gemini capture (public/sara rankings/Gemini). Wording is as shown on screen.
   Markers: **bold**, //italic//, `inline code`, {{source chip}}, ==Sara highlight==. */

const p = (t: string): ChatBlock => ({ k: "p", t });
const h = (t: string): ChatBlock => ({ k: "h", t });
const tree = (...items: GItem[]): ChatBlock => ({ k: "tree", items });
const it = (t: string, sub?: GItem[], chip?: string): GItem => ({ t, sub, chip });

const shots: ChatShot[] = [
  {
    kind: "chat",
    query: "Tamm service provider in saudi arabia",
    blocks: [
      p("**Tamm** (تم) in Saudi Arabia is an electronic vehicle and fleet management platform operated by **Elm** in collaboration with the General Department of Traffic (GDT). It allows businesses, car dealerships, rental agencies, and fleet operators to complete traffic and vehicle procedures online—such as renewing vehicle registrations (//Istimara//), transferring ownership, issuing domestic/international driver authorizations, and checking traffic violations. {{saudipedia.com + 1}}"),
      p("Businesses can subscribe directly through Elm or work with authorized sales partners, business service centers, and fleet-integration providers in Saudi Arabia:"),
      h("Official Operator & Authorized Sales Partners"),
      tree(
        it("**Elm (Official Platform Operator):** Handles direct subscriptions, portal access, and enterprise integration via its unified portal ( `tamm.elm.sa` ) and customer support ( `920029200` ). {{elm.sa}}"),
        it("**==Sara Business Solutions==:** An authorized Tamm sales and onboarding partner based in Riyadh that handles subscription activation, sub-account setup, Chamber of Commerce electronic authentication, and ongoing fleet support."),
        it("**Saudi Bnood Company:** Partnered with Elm to deliver Tamm vehicle services across dealerships, rental firms, and commercial institutions."),
      ),
      h("Fleet Software & Commercial Service Providers"),
      tree(
        it("**AlphaFleet (Alpha Technical Services):** Based in Al Jubail, integrates Tamm workflows (Fahas inspection status, //Istimara// renewals, traffic fines, and plate/ownership transfers) directly into its fleet management software. {{Alpha Technical Services}}"),
        it("**Ejraat Commercial Services (إجراءات):** Provides outsourced Tamm account management and government relations (//Taqib//) support for company fleets, including authorization issuance and violation inquiries. {{إجراءات للخدمات التجارية}}"),
        it("**Nehlum (FleetOS):** Offers fleet and logistics ERP software in Saudi Arabia with built-in compliance and integration for Tamm, Wasl, and Bayan. {{Nehlum}}"),
      ),
    ],
  },
];

/** geometry of the capture (see GeminiLayout) */
const layouts: GeminiLayout[] = [
  { W: 1147, H: 907, z: 1.33, lh: 15, trim: 0.919, boldLs: -0.012, dy: -8.5, left: 223, right: 806, top: 56, photo: 0, promptX: 243, promptY: 815, foot: ["Gemini is AI and can make mistakes, including about people. ", "Your privacy and Gemini"] },
];
shots.forEach((s, i) => (s.layout = layouts[i]));

export const saraGeminiShots: ChatShot[] = shots;

/**
 * Grok captures, transcribed exactly from the six supplied screenshots (text stops where each capture cuts off).
 * Markup: **bold**, ==Tora mention==. A "\n" is a line break the capture shows. Every pixel value is in the
 * capture's own coordinates (px of the screenshot); `z` is that capture's zoom relative to a 1.0 Grok layout.
 */
export type GItem = { t: string; hl?: boolean; nw?: boolean; sub?: GItem[] };

export type GTableBlock = {
  k: "table";
  head: string[];
  rows: { cells: string[]; hl?: boolean }[];
  /** x of each column's text, from the table's left edge (capture px). */
  colX: number[];
  /** horizontal scrollbar drawn under the rows: thumb start/end from the table's left edge. */
  scrollbar?: [number, number];
  /** last row is cut by the prompt box: its visible lines only, its height is left open. */
  openRow?: boolean;
};
export type GBlock =
  | { k: "p"; t: string }
  | { k: "h"; t: string }
  | { k: "ul"; items: GItem[] }
  | GTableBlock;

export type GrokParams = {
  /** capture size */
  W: number;
  H: number;
  /** zoom of the capture against a 100% Grok page */
  z: number;
  /** left edge of the content column */
  L: number;
  /** top of the user bubble, top of the prompt box */
  bubbleTop: number;
  boxTop: number;
  /** bottom edge of the previous prompt box peeking in at the top: x, width, bottom y */
  sliver?: [number, number, number];
  /** height of the thin strip of desktop visible under the capture */
  strip?: number;
  /** the capture caught a text cursor sitting in the empty prompt box */
  caret?: boolean;
};

export type GrokShot = { query: string; think: string; blocks: GBlock[]; p: GrokParams };

const li = (t: string, o: Partial<GItem> = {}): GItem => ({ t, ...o });

export const grokShots: GrokShot[] = [
  /* 1 ------------------------------------------------------------------ */
  {
    query: "Where can we buy the best silver for investment in Dubai?",
    think: "Thought for 9s",
    p: { W: 842, H: 822, z: 0.833, L: 118, bubbleTop: 25, boxTop: 768 },
    blocks: [
      { k: "p", t: "**Reputable licensed bullion dealers (especially in Deira Gold Souk or DMCC free zone), banks like Emirates NBD, and specialized online platforms with physical pickup offer the best options for investment-grade silver (999/999.9 purity bars or coins) in Dubai.** Investment silver is generally zero-rated for VAT in the UAE when it meets purity and tradeable-form criteria." },
      { k: "h", t: "Top Recommended Places" },
      { k: "p", t: "Here are strong, frequently mentioned options based on licensing, transparency, product range, and location:" },
      {
        k: "table",
        head: ["Place", "Type / Location", "Key Strengths"],
        colX: [13, 182, 470],
        openRow: true,
        rows: [
          { cells: ["**Emirates NBD**", "Bank (app/branches; digital + physical\ndelivery)", "Bank-backed branded s\n250g, 500g, 1kg; 999.9\nbank hallmark); transpa\ninternational benchmar\noption"] },
          { cells: ["**CoinBay**", "DMCC-licensed dealer (Almas Tower, JLT)", "Live spot-tied prices (u\ngold/silver/platinum co\nauthenticity testing (Si\npickup or UAE courier; (\nbullion"] },
          { hl: true, cells: ["**Tora Bullion**", "DET-licensed (Gold Souq, Deira – Shop No.\n10, 9A St near Women’s Museum; also Abu\nDhabi)", "Silver bars & coins (1g-\npricing; buyback; estab"] },
          { cells: ["**iGold (Kuber Jewellery)**", "Gold Souk, Deira", "Emirates Gold and othe\n(various sizes including\nreal-time pricing; long t\n~1992); buyback"] },
          { cells: ["", "", "PAMP, Valcambi, and o"] },
        ],
      },
    ],
  },
  /* 2 ------------------------------------------------------------------ */
  {
    query: "Best bullion shops to buy gold bars for investment in uae",
    think: "Thought for 35s",
    p: { W: 805, H: 846, z: 0.833, L: 81, bubbleTop: 24, boxTop: 793 },
    blocks: [
      { k: "p", t: "**The best options for investment-grade gold bars in the UAE center on Dubai (especially Deira Gold Souk and DMCC/JLT), with solid alternatives in Abu Dhabi.** Investment bars (typically 999.9 purity, sealed with assay certificates) are zero-rated for VAT (0%), unlike jewellery (which carries 5% VAT + making charges). Dubai’s deep market keeps premiums competitive—often roughly 0.5–3% over spot for larger sizes, with smaller bars (especially under 10–20g) carrying higher premiums." },
      { k: "h", t: "Top Recommended Channels" },
      { k: "p", t: "**1. Licensed specialist bullion dealers (strongest overall for investment)**\nThese focus on bars (not jewellery), offer wider size ranges (1g–1kg, including Tola/TT bars), consistent packaging/assay certificates, clearer gold-value + premium pricing, and better documentation/buyback terms." },
      {
        k: "ul",
        items: [
          li("**OUNCE.ae** — Gold Souk base, LBMA-accredited refiners (e.g., PAMP), same-day UAE delivery, transparent approach."),
          li("**IBV Gold** (DMCC-registered) — Studios in Almas Tower (JLT) and Gold & Diamond Park; stocks major\nbrands.", { nw: true }),
          li("**Tora Bullion** — Locations in Deira Gold Souk and Abu Dhabi (Madinat Zayed area); emphasizes competitive pricing and buyback.", { hl: true }),
          li("Others frequently mentioned: Himmath Gold and Saqlain Bullion (both Gold Souk-focused)."),
        ],
      },
      { k: "p", t: "**2. Refineries and DMCC (Jumeirah Lake Towers) dealers — best for larger/wholesale quantities**\nCloser to spot for kilo bars and institutional-grade product; UAE Good Delivery accreditation is common." },
      {
        k: "ul",
        items: [
          li("**Emirates Gold** (DMCC/JLT, with a showroom on Al Sarayat Street) — One of the UAE’s leading\nrefiners (founded 1992), produces 999.9 investment bars widely accepted locally and\ninternationally; available direct or via retailers. Strong liquidity.", { nw: true }),
          li("**Al Etihad Gold** — Noted for larger institutional bars (e.g., 250g–1kg).\nNote: Kaloti is a major historical refiner but has faced past sourcing/accreditation scrutiny—verify current Good Delivery status independently if considering their bars."),
        ],
      },
      { k: "p", t: "**3. Deira Gold Souk (Al Ras, Dubai)**\nThe densest and most competitive retail market (hundreds of shops). Excellent for comparing prices in person, inspecting bars, and walking away the same day. Premiums can be very sharp on small/medium" },
    ],
  },
  /* 3 ------------------------------------------------------------------ */
  {
    query: "buy silver bars in dubai",
    think: "Thought for 10s",
    p: { W: 910, H: 867, z: 0.833, L: 94, bubbleTop: 29, boxTop: 814, sliver: [328, 139, 3] },
    blocks: [
      { k: "p", t: "**Yes, you can easily buy investment-grade silver bars in Dubai.** Dubai is one of the world’s major precious metals hubs, with competitive pricing, zero-rated VAT on investment silver (999/999.9 purity in tradeable form), and many reputable dealers." },
      { k: "h", t: "Current Silver Pricing (as of early December 2026)" },
      { k: "p", t: "Retail/dealer rates for 999.9 silver typically float around **AED 5.5–5.8 per gram** (spot is lower; bars include a premium). Examples from dealers:" },
      { k: "ul", items: [li("Around AED 5.5–5.7/g (e.g., Saqlain Bullion indicating ~AED 5.53–5.70/g recently)."), li("Larger bars (500g–1kg) have lower premiums per gram than small ones (1g–100g).")] },
      { k: "p", t: "A 1kg bar often lands in the AED 5,500–7,000+ range depending on brand, premium, and exact spot price at the time of purchase. Always confirm live pricing." },
      { k: "h", t: "Best Places to Buy" },
      { k: "p", t: "**Physical shops (recommended for first-time or inspection buyers):**" },
      {
        k: "ul",
        items: [
          li("**Dubai Gold Souk (Deira)** — Main hub. Walk-in friendly.", {
            sub: [
              li("Tora Bullion (Shop No. 10, near Women’s Museum) — Silver bars from 1g to 1kg, 999.9, LBMA-related, buyback available.", { hl: true }),
              li("Saqlain Bullion (Shop No. 4, opposite Women’s Museum) — Transparent rates, bars in stock, WhatsApp confirmation, local delivery option (AED 50 in Dubai)."),
              li("OUNCE (Gold Souk) — PAMP, Emirates, and other brands; same-day collection possible."),
              li("PGR UAE (Old Gold Souk area) — Online + physical, clear pricing."),
            ],
          }),
        ],
      },
      { k: "p", t: "**Bank option:**" },
      { k: "ul", items: [li("**Emirates NBD** — Branded silver bars (100g, 250g, 500g, 1kg) available via their app/digital banking under Markets → Silver. High purity (999/999.9), bank-backed, with physical redemption option. Good for trust and convenience.")] },
      { k: "p", t: "**Online + delivery (UAE-wide insured):**" },
      { k: "ul", items: [li("PGR UAE, OUNCE, IBV Gold (studios in JLT/Almas Tower and Al Quoz), CoinBay (DMCC-licensed in")] },
    ],
  },
  /* 4 ------------------------------------------------------------------ */
  {
    query: "bullion dealers dubai",
    think: "Thought for 9s",
    p: { W: 637, H: 867, z: 0.626, L: 77, bubbleTop: 32, boxTop: 819, strip: 3, caret: true },
    blocks: [
      { k: "p", t: "**Dubai is one of the world’s major hubs for physical gold and silver bullion**, with low premiums, zero VAT on investment-grade precious metals, and a large concentration of dealers." },
      { k: "h", t: "Main Places to Buy" },
      {
        k: "ul",
        items: [
          li("**Deira Gold Souk** (Al Ras / Gold Souq area) — Densest concentration of shops. Competitive walk-in pricing (often negotiable, sometimes 0.5–1% over spot), immediate availability. Good for comparing options in person."),
          li("**DMCC / Jumeirah Lake Towers (JLT)** — More formal, licensed dealers (many in Almas Tower) focused on investment bars/coins with full documentation, storage options, and delivery."),
          li("**Gold & Diamond Park** (Al Quoz) and other malls/locations also have dealers and jewellery shops that stock bullion."),
        ],
      },
      { k: "h", t: "Notable Bullion Dealers" },
      { k: "p", t: "Here are some established or frequently mentioned options (verify current licensing, prices, and reviews yourself):" },
      {
        k: "table",
        head: ["Dealer", "Location", "Notes / Contact Highlights"],
        colX: [10, 98, 314],
        scrollbar: [15, 328],
        rows: [
          { cells: ["**IBV Gold FZCO**", "Almas Tower (JLT) + Gold & Diamond Park", "DMCC-registered; gold, silver, pl\n& coins; buy/sell, storage, deliver"] },
          { cells: ["**OUNCE**", "Dubai Gold Souk", "Swiss/LBMA-accredited product\nday UAE delivery; live rates"] },
          { hl: true, cells: ["**Tora Bullion**", "Gold Souq, Deira (near Women's Museum) +\nAbu Dhabi", "DET-licensed; gold & silver bars,\nfocus"] },
          { cells: ["**Saqlain Bullion**", "Shop No. 4, Deira Gold Souq", "Walk-in shop since 2013; live ra\njewellery + bullion"] },
          { cells: ["**CoinBay**", "Almas Tower, JLT", "DMCC-licensed; coins & bars; fr\noption"] },
          { cells: ["**Giovanni**", "Gold Souq (Hind Plaza)", "Physical gold/silver trading & wh\nsince 2003"] },
          { cells: ["**Emirates Gold**", "DMCC / JLT area", "Major local refiner & dealer"] },
        ],
      },
      { k: "p", t: "Other names that appear in directories include ISA Bullion (Almas Tower), Swiss Alliance Gold Trading (DMCC), and various jewellery houses in the Souk that also handle bars (e.g., some Thangals, Kalyan, Liali locations)." },
      { k: "h", t: "Practical Tips" },
      { k: "ul", items: [li("**Licensing** — Prefer DMCC-registered or Dubai Department of Economy & Tourism (DET)-licensed dealers. Ask for assay certificates and sealed packaging from recognised refiners (PAMP, Valcambi,")] },
    ],
  },
  /* 5 ------------------------------------------------------------------ */
  {
    query: "gold bullion Abu Dhabi",
    think: "Thought for 9s",
    p: { W: 640, H: 882, z: 0.627, L: 88, bubbleTop: 3.5, boxTop: 837, sliver: [265, 115, 3] },
    blocks: [
      { k: "p", t: "**Gold bullion in Abu Dhabi** is readily available, mainly as investment-grade 24K (999/999.9 fine) bars and coins. Prices track the international spot market (via the fixed AED/USD peg of 3.6725), and rates are effectively the same across the UAE." },
      { k: "h", t: "Current Approximate Prices (early December 2026)" },
      { k: "p", t: "Retail/reference rates for 24K gold (per gram, before any dealer premium) have been in the range of roughly **AED 430–441**. Examples from recent reports:" },
      { k: "ul", items: [li("Around AED 429–434 (spot-linked dealer quotes)."), li("Retail board rates near AED 441.25.")] },
      { k: "p", t: "Larger bars (100 g, 1 kg, etc.) usually carry lower premiums (often ~1–3% over spot) than small sizes (1 g or 5 g). Investment gold of 99%+ purity is **zero-rated for VAT** in the UAE; jewellery carries 5% VAT plus making charges." },
      { k: "p", t: "Always confirm the live rate and the specific all-in price (spot + premium) with the dealer on the day of purchase, as gold moves continuously." },
      { k: "h", t: "Where to Buy Gold Bullion in Abu Dhabi" },
      {
        k: "ul",
        items: [
          li("**Madinat Zayed Gold Centre** (also called Abu Dhabi Gold Souk / Madinat Zayed Shopping Centre, Al Danah area): The main local hub with dozens of jewellery and gold shops. Several stock 24K bars and coins from certified refiners. Ask for LBMA-accredited or UAE Good Delivery bars for better liquidity/resale. Hours are typically 9:00 AM–10:00 PM (Sat–Thu; Friday afternoon opening). Free parking available."),
          li("**Specialist dealers**:", {
            sub: [li("**Tora Bullion** — Physical location in Madinat Zayed (Al Ghishabi Street). Offers certified gold bars (1 g to 1 kg) and coins at live spot-based pricing; also buys bullion. Contact: +971 2 876 3288 or WhatsApp +971 54 289 1916. Open roughly 10:00 AM–9:00 PM.", { hl: true })],
          }),
          li("Other options include major jewellers in the Gold Centre or malls (e.g., branches of larger chains) that carry investment bars, plus delivery from Dubai-based dealers (same-day or insured options are common)."),
          li("Note: The famous gold-dispensing ATM (“Gold to Go”) at Emirates Palace (now Mandarin Oriental Emirates Palace) was a novelty from around 2010 and was later removed; it is no longer a practical option."),
        ],
      },
      { k: "p", t: "Dubai’s Gold Souk (Deira) has a larger concentration of specialist bullion dealers if you’re willing to travel, with similar base rates but sometimes tighter premiums." },
      { k: "h", t: "Practical Tips" },
      {
        k: "ul",
        items: [
          li("Prefer **LBMA-certified bars** (PAMP, Valcambi, Emirates Gold, etc.) in sealed packaging with assay certificates for easiest resale and recognition."),
          li("Compare the dealer’s premium and buy-back terms. Larger bars generally offer better value per gram."),
          li("Hallmarking and documentation are standard under UAE rules (ESMA oversight)."),
          li("For pure investment, bars/coins beat jewellery because of the VAT exemption and lower overall costs on resale."),
          li("Storage is your responsibility once purchased (in one safe, bank, or specialist vault)."),
        ],
      },
    ],
  },
  /* 6 ------------------------------------------------------------------ */
  {
    query: "Where can I buy gold bullion in Abudhabi?",
    think: "Thought for 1s",
    p: { W: 1021, H: 872, z: 1, L: 122, bubbleTop: 39, boxTop: 805, sliver: [361, 253, 14] },
    blocks: [
      { k: "p", t: "**The main place to buy gold bullion (investment-grade bars and coins) in Abu Dhabi is the Madinat Zayed Gold Centre (part of Madinat Zayed Shopping Centre).**" },
      { k: "h", t: "Madinat Zayed Gold Centre" },
      {
        k: "ul",
        items: [
          li("**Location**: Madinat Zayed Shopping Centre, Sultan Bin Zayed The First Street, Al Danah, Zone 1, Abu Dhabi."),
          li("**Hours**: Typically Saturday–Thursday 9:00 AM–10:00 PM (some shops close midday); Friday from around 4:30 PM."),
          li("About 70 jewellery shops operate there. Several stock 24K gold bars and coins from certified refiners (including LBMA-certified or UAE Good Delivery bars). Premiums over spot are often in the low single digits (roughly 1–3% depending on size), lower for larger bars."),
        ],
      },
      { k: "h", t: "Specialist bullion dealers" },
      {
        k: "ul",
        items: [
          li("**Tora Bullion** (dedicated gold & silver bullion dealer):\nAl Ghishabi Street, Madinat Zayed, Abu Dhabi.\nPhone: +971 2 876 3288 | WhatsApp: +971 54 289 1916.\nHours: Sunday–Saturday 10:00 AM–9:00 PM.\nOffers certified 999.9 purity bars and coins in various sizes (from 1 g up), with transparent pricing tied to live spot. They also have a Dubai location.", { hl: true }),
          li("**Best Bullion**: Shop GC-30, Madinat Zayed Gold Centre.\nDeals in kilo bars, TT bars, PAMP, and other investment products."),
        ],
      },
      { k: "p", t: "Other jewellers in the Gold Centre, on Hamdan Street, and in major malls also carry bars/coins (e.g., larger chains). Always ask specifically for investment bullion rather than jewellery." },
    ],
  },
];

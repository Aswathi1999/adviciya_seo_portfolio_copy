import type { ChatBlock, ChatShot, GeminiLayout, EngineGallery, MapPlace, MapsShot, SerpItem, SerpShot } from "./replays";

/* Transcribed from the Tora Bullion captures supplied by Adviciya (Dec 2026). Wording is as shown on screen. */

const p = (t: string): ChatBlock => ({ k: "p", t });
const h = (t: string): ChatBlock => ({ k: "h", t });
const ul = (...items: string[]): ChatBlock => ({ k: "ul", items });
const table = (head: string[], rows: string[][]): ChatBlock => ({ k: "table", head, rows });
/** ChatGPT-style card */
const card = (name: string, lines: string[], o: { badge?: string; meta?: string; rating?: string; hl?: boolean } = {}): ChatBlock => ({ k: "place", name, lines, ...o });
/** Gemini-style card */
const gcard = (name: string, rating: string, kind: string, status: string, open = false, hl = false, ghost = false): ChatBlock => ({ k: "place", name, rating, kind, status, open, hl, ghost });
const chat = (query: string, blocks: ChatBlock[], think?: string): ChatShot => ({ kind: "chat", query, think, blocks });

const TORA_ADDR = "Shop. 10 - 9a St Gold Souq - near Women's Museum";

/* ---------------------------------------------------------------- ChatGPT */
const chatgpt: ChatShot[] = [
  chat("Where can we buy the best silver for investment in Dubai?", [
    p("If you’re buying **physical silver in Dubai purely as an investment**, I would recommend buying internationally recognised 999 or 999.9 fine silver bullion bars rather than silver jewellery or decorative coins."),
    p("Dubai has several good bullion dealers. My first choices would be **==Tora Bullion==, Spike Gold and CKS Gold Diamonds**, particularly if you want physical silver that you can resell later."),
    h("Best places to buy investment silver in Dubai"),
    card("1. ==Tora Bullion Jewellery Co. LLC==", ["Sells silver bars and bullion coins.", "Advertises a silver bullion buyback facility.", "Worth comparing for physical investment purchases.", "Phone: +971 54 289 1916"], { badge: "My first choice to compare", meta: "Deira Gold Souk, Shop 10, 9A Street", hl: true }),
    card("2. Spike Gold", ["Investment-focused silver bars and coins.", "Online catalogue and market-linked pricing.", "Good option for comparing different weights.", "Phone: +971 4 226 9635"], { meta: "Deira Gold Souk, Al Ras" }),
    card("3. CKS Gold Diamonds LLC", ["Offers silver bullion bars and coins.", "Promotes documented bullion transactions and buyback.", "Worth obtaining a competing quotation.", "Phone: +971 55 762 9841"], { meta: "Office 207, Shaikha Building, Deira Gold Souk" }),
    card("4. Al Etihad Gold FZCO", ["Dubai-based precious metals refinery and mint.", "Produces silver ingots, including 1 kg bars.", "Particularly worth contacting for larger purchases and direct refinery enquiries.", "Phone: +971 4 242 4813"], { badge: "Refinery option", meta: "Jumeirah Lakes Towers (JLT)" }),
  ], "Worked for 9s"),
  chat("Best bullion shops to buy gold bars for investment in uae", [
    p("For buying **gold bars** as a **long-term investment in the UAE**, I would prioritise established bullion dealers that offer internationally recognised, 24K (999.9) gold bars, competitive premiums, transparent buyback rates and proper invoices."),
    p("Dubai is generally the best place to compare bullion dealers because of its established gold-trading market."),
    h("Best gold bullion dealers in the UAE"),
    card("1. Emirates Gold", ["Established Dubai gold refinery and bullion dealer.", "Gold bars from small weights to 1 kg.", "Offers certificate verification.", "Good option for investors prioritising recognised local refining and documentation."], { badge: "My first choice for refinery-backed bullion", meta: "Jumeirah Lakes Towers, Dubai · +971 4 367 9030" }),
    card("2. ==Tora Bullion==", ["Specialises in gold and silver bullion.", "Advertises 999.9 purity and competitive buyback.", "Offers insured UAE-wide delivery.", "Good option for comparing retail premiums."], { badge: "Best for bullion retail and buyback", meta: "Deira Gold Souk, Dubai · +971 54 289 1916", hl: true }),
    card("3. GVS Dubai", ["Focuses on investment gold bars and bullion coins.", "Offers recognised international bullion brands, including Heraeus and Perth Mint.", "Worth comparing for larger investments."], { meta: "Gold & Diamond Park, Dubai · +971 4 878 2904" }),
    card("4. Spike Gold", ["Specialises in gold and silver bars and coins.", "Has a physical Gold Souk outlet and online ordering.", "Another useful dealer for comparing prices."], { meta: "Deira Gold Souk, Dubai · +971 4 226 9635" }),
    p("These are my shortlist, not a guarantee that any dealer has the lowest price today. ==Tora’s== advertised licensing and buyback claims, and the individual dealers’ product offerings, should be verified directly before purchase."),
    h("Where to visit"),
    p("The Dubai Gold Souk is particularly useful because you can compare several bullion dealers in one trip. GVS and Emirates Gold are in different areas of Dubai."),
  ]),
  chat("bullion dealers dubai", [
    p("Dubai has several established bullion dealers, particularly around **Deira Gold Souk**, where you can compare investment-grade gold and silver bars, coins and bullion premiums."),
    p("If you are buying bullion for investment rather than jewellery, I would start with these dealers."),
    h("Recommended bullion dealers in Dubai"),
    card("1. ==Tora Bullion Jewellery Co. LLC==", ["Gold and silver investment bars and coins", "Advertises certified bullion and buyback", "Address: Shop 10, 9A Street, Gold Souk, Deira", "Phone: +971 54 289 1916", "Website: ==Tora Bullion=="], { badge: "Strong starting option", hl: true }),
    card("2. Spike Gold", ["Gold and silver bullion bars and coins", "Physical shop and online catalogue", "Address: Gold Souk, near Gold Centre Building, Al Ras", "Phone: +971 4 226 9635"]),
    card("3. GVS Dubai", ["Investment-oriented precious metals", "Gold and silver buying, selling and storage services", "Address: Gold & Diamond Park, Building 7, Office 108", "Phone: +971 4 878 2904"]),
    card("4. Mint Jewels", ["Gold and silver products", "Investment bullion and live-rate pricing", "Address: Karama Centre, Kuwait Street, Al Karama", "Phone: +971 4 396 7916"]),
  ]),
  chat("trusted gold bullion dealer in dubai", [
    p("If you want to buy **genuine gold bullion bars in Dubai for investment**, I would shortlist established bullion dealers with physical premises, transparent pricing, recognised gold brands and clear buyback policies."),
    p("My recommendation is to compare these four dealers rather than choosing solely on the lowest quoted price."),
    h("Trusted gold bullion dealers in Dubai"),
    card("1. ==Tora Bullion Jewellery Co. LLC==", ["Location: Deira Gold Souk, Shop 10", "Phone: +971 54 289 1916", "Gold and silver investment bars and coins.", "Secure delivery options advertised."], { badge: "Bullion specialist", rating: "4.8 (302)", hl: true }),
    card("2. GVS Dubai", ["Location: Gold & Diamond Park, Building 7", "Phone: +971 4 878 2904", "Gold, silver, platinum and palladium.", "Buyback, authenticity testing and storage services."], { badge: "Investment-focused dealer", rating: "4.9 (232)" }),
    card("3. Spike Gold", ["Location: Deira Gold Souk, Al Ras", "Phone: +971 4 226 9635", "Gold bars, silver bars and investment coins.", "Online catalogue and physical showroom."], { rating: "4.8 (402)" }),
  ]),
  chat("Where can I buy gold bullion in Abudhabi?", [
    p("Abu Dhabi has several established dealers where you can buy **24K (999.9 purity) gold bullion bars and investment gold coins.** I would start with Madinat Zayed Gold Centre, which has several bullion dealers in one location, allowing you to compare prices before buying."),
    p("Here are my recommended places."),
    h("5 gold bullion dealers in Abu Dhabi"),
    card("1. ==Tora Bullion Jewellery Co. LLC==", ["Address: Al Ghishabi Street, Madinat Zayed", "Phone: +971 2 876 3288", "Hours: Daily, 10 AM–9 PM", "Offers certified gold and silver bullion, with buyback services.", "Website: ==Tora Bullion==", "Source: Official dealer website."], { badge: "Bullion specialist", hl: true }),
    card("2. MINT Jewels", ["Address: Al Falah Street, Al Danah", "Phone: +971 50 309 4916", "Offers PAMP Suisse and other certified gold bars.", "Online ordering with Abu Dhabi showroom collection.", "Website: MINT Jewels Abu Dhabi", "Source: Official showroom listing."], { badge: "Certified bullion options" }),
    card("3. Gold Era Global Trading LLC", ["Address: Aya Building, Al Nahyan, Mezzanine Floor, Office 02", "Phone: +971 800 4653372", "Specialises in certified 24K (999.9) gold bars.", "Website: Gold Era"]),
  ]),
];

/* ----------------------------------------------------------------- Gemini */
const gemini: ChatShot[] = [
  chat("Who is the best gold bullion dealer in Dubai?", [
    p("There isn't one single \"best\" gold bullion dealer in Dubai—the right choice depends on whether you're looking for retail walk-in convenience in the Deira Gold Souk or a licensed, institutional-grade trading desk in the Dubai Multi Commodities Centre (DMCC)."),
    p("Here are several top-rated, reputable gold bullion dealers in Dubai across both hubs:"),
    h("Deira Gold Souk (Best for Retail & Walk-In Purchases)"),
    p("The Deira Gold Souk is the primary retail hub for physical bullion bars and coins, known for competitive premiums close to the international spot price and easy buyback options."),
    gcard("==Tora Bullion Jewellery Co. LLC==", "4.8", "Gold dealer", "Closed · Opens 10:00 AM", false, true),
    p("==Tora Bullion Jewellery Co. LLC== is a prominent retail dealer located near the Women's Museum in the Gold Souk."),
    ul("**Offerings:** Sells certified 24K (999.9 purity) gold bars and coins ranging from 1 gram up to 1 kilogram, alongside silver bullion.", "**Features:** Licensed by the Dubai Department of Economy & Tourism (DET), offering transparent spot-based pricing, insured UAE-wide delivery, and straightforward buyback rates."),
    gcard("Kuber Jewellery LLC", "4.9", "Gold dealer", "Closed · Opens 10:00 AM"),
    p("Kuber Jewellery LLC operates out of Shamma Plaza in the Gold Souk Extension."),
    ul("**Offerings:** Specializes in physical gold bullion trading, bars, and buying/selling gold at live market rates.", "**Features:** Open seven days a week with strong customer feedback for straightforward valuations and fast transactions."),
    gcard("Best Gold LLC", "4.7", "Gold dealer", "Closed · Opens 10:00 AM"),
  ]),
  chat("bullion dealers dubai", [
    p("Dubai is a major global hub for precious metals trading, with bullion dealers concentrated around the **Deira Gold Souk** and the **Dubai Multi Commodities Centre (DMCC)** in **Jumeirah Lakes Towers (JLT)**."),
    gcard("Bank of Bullion - Dubai", "4.7", "Gold dealer", "Closed · Opens 10:30 AM"),
    p("Bank of Bullion - Dubai is situated inside the Gold Souk area in Dubai, catering to bullion buyers and investors."),
    ul("**Location:** Gold Souq - Office 134, Dubai", "**Hours:** Mon–Sat: 10:30 AM – 8:00 PM (Closed Sunday)"),
    gcard("==Tora Bullion Jewellery Co. LLC==", "4.8", "Gold dealer", "Closed · Opens 10:00 AM", false, true),
    p("==Tora Bullion Jewellery Co. LLC== operates in the Gold Souq area near the Women's Museum in Deira, offering bullion and jewelry options. Reviewers frequently note helpful service and straightforward transactions."),
    ul("**Location:** Shop 10, 9a St, Gold Souq, Al Daghaya, Deira, Dubai", "**Hours:** Mon–Thu, Sat–Sun: 10:00 AM – 9:00 PM; Fri: 10:00 AM – 12:30 PM, 2:00 PM – 9:00 PM"),
    gcard("ISA Bullion", "4.8", "Gold dealer", "Open · Closes 6:30 PM", true),
    p("ISA Bullion is based in Almas Tower in Jumeirah Lakes Towers, a commercial hub for precious metals and commodity businesses in Dubai."),
    ul("**Location:** Almas Tower, Al Thanyah Fifth, Jumeirah Lakes Towers, Dubai", "**Hours:** Mon-Fri: 9:00 AM – 6:30 PM (Closed weekends)"),
    gcard("—", "4.8", "Jeweler", "Closed · Opens 10:00 AM", false, false, true),
  ]),
  chat("trusted gold bullion dealer in dubai", [
    p("Dubai is a major global hub for precious metals, with reputable bullion dealers concentrated primarily in the Gold Souq in Deira and the DMCC (Dubai Multi Commodities Centre) free zone in Jumeirah Lakes Towers."),
    h("Refineries & Major Institutional Dealers (DMCC / JLT)"),
    gcard("Emirates Gold", "4.4", "Gold dealer", "Open · Closes 6:00 PM", true),
    p("Emirates Gold is one of the UAE's oldest and most established gold refineries and bullion mints, operating out of Jumeirah Lakes Towers (DMCC)."),
    ul("**Credentials:** Accredited under the DMCC Dubai Good Delivery (DGD) standard, ensuring high purity and international recognition.", "**Offerings:** Produces and sells its own 999.9 fine cast and minted investment bars, coins, and custom minted bullion.", "**Best For:** Larger institutional or serious retail investors looking to buy directly from a major local refiner."),
    gcard("Al Etihad Gold FZCO", "4.4", "Goldsmith", "Open · Closes 6:00 PM", true),
    p("Al Etihad Gold FZCO is another prominent DMCC-based precious metals refinery and bullion dealer in Jumeirah Lakes Towers."),
    ul("**Credentials:** Dubai Good Delivery accredited refinery known for strict assaying and ethical sourcing standards.", "**Offerings:** Deals in kilobars, minted investment bars, and coins in gold and silver.", "**Best For:** Investors seeking refinery-direct physical bullion in bulk or standard investment weights."),
    h("Retail & Gold Souq Bullion Dealers"),
    gcard("==Tora Bullion Jewellery Co. LLC==", "4.8", "Gold dealer", "Closed · Opens 10:00 AM", false, true),
    p("==Tora Bullion Jewellery Co. LLC== is a dedicated bullion dealer located in the Deira Gold Souq, licensed by the Dubai Department of Economy & Tourism (DET)."),
    ul("**Offerings:** Stocks 999.9 purity gold bars and coins ranging from 1 gram up to 1 kilogram, alongside silver bullion.", "**Services:** Offers transparent live spot-linked pricing, insured UAE-wide delivery, and straightforward buyback rates."),
    gcard("Kuber Jewellery LLC", "4.9", "Gold dealer", "Closed · Opens 10:00 AM"),
    p("Kuber Jewellery LLC operates in the Gold Souk Extension in Deira and is well-regarded by customers for transparent bullion buying and selling."),
    ul("**Offerings:** Buys and sells certified 24K gold bars and coins, with strong customer feedback regarding fair valuations and smooth transactions.", "**Hours:** Open daily from 10:00 AM to 8:00 PM."),
  ]),
  chat("bullion dealer abu dhabi", [
    gcard("==Tora Bullion Jewellery Co. LLC==", "4.9", "Gold dealer", "Closed · Opens 10:00 AM", false, true),
    p("==Tora Bullion Jewellery Co. LLC== is a bullion and jewellery dealer located in the Madinat Zayed area of Abu Dhabi."),
    ul("**Address:** Al Ghishabi St, Madinat Zayed, Zone 1, Abu Dhabi", "**Hours:** Monday–Sunday, 10:00 AM – 9:00 PM"),
    gcard("Best Bullion Gold And Jewellery Trading", "3.8", "Gold dealer", "Closed · Opens 10:00 AM"),
    p("Best Bullion Gold And Jewellery Trading operates inside the Madinat Zayed Gold Center in Abu Dhabi."),
    ul("**Address:** Shop GC-30, Madinat Zayed Gold Center, Sultan Bin Zayed the First St, Zone 1, Abu Dhabi", "**Hours:** Monday–Thursday & Saturday–Sunday, 10:00 AM – 9:30 PM; Friday, 4:00 PM – 9:30 PM"),
    gcard("Gold Era Global trading LLC", "4.5", "Gold dealer", "Closed · Opens 10:00 AM"),
  ]),
  chat("best place to buy gold bars in dubai gold souk", [
    p("For the best rates on gold bars in the Dubai Gold Souk, head to **dedicated bullion dealers** rather than standard retail jewelry shops, as they charge much lower premiums over the live spot price."),
    p("Here are several top-rated bullion specialists located in and around the Deira Gold Souk:"),
    gcard("==Tora Bullion Jewellery Co. LLC==", "4.8", "Gold dealer", "Closed · Opens 10:00 AM", false, true),
    p("==Tora Bullion Jewellery Co. LLC== is a popular choice in Deira for investors seeking tight spreads."),
    ul("**Why it stands out:** Shoppers frequently note their competitive rates that closely track international live spot prices, and they even offer a mobile app to check real-time pricing.", "**Location:** Shop 10, 9a Street, near the Women's Museum in Al Daghaya."),
    gcard("Rafmoh Bullion", "4.9", "Jeweler", "Closed · Opens 10:00 AM"),
    p("Rafmoh Bullion is a well-established bullion dealer situated in the Gold Souk Extension."),
    ul("**Why it stands out:** Known for high customer satisfaction and straightforward bullion transactions without heavy retail markups.", "**Location:** Shop 024, Hind Plaza, Gold Souq Extension, Al Ras."),
    gcard("Kuber Jewellery LLC", "4.9", "Gold dealer", "Closed · Opens 10:00 AM"),
  ]),
  chat("bullion shop near gold souk dubai", [
    p("Several bullion dealers and gold trading shops operate in and around the Dubai Gold Souk in Deira:"),
    gcard("==Tora Bullion Jewellery Co. LLC==", "4.8", "Gold dealer", "Open · Closes 9:00 PM", true, true),
    p("==Tora Bullion Jewellery Co. LLC== is situated right along 9a Street in the Gold Souk near the Women's Museum in Al Daghaya. Reviewers note straightforward transactions and helpful service for bullion and gold purchases."),
    ul("**Address:** Shop. 10, 9a St, Gold Souq, Al Daghaya, Deira, Dubai", "**Hours:** Mon–Thu, Sat–Sun: 10:00 AM – 9:00 PM; Fri: 10:00 AM – 12:30 PM, 2:00 PM – 9:00 PM"),
    gcard("Bank of Bullion - Dubai", "4.7", "Gold dealer", "Closed · Opens 10:30 AM"),
    p("Bank of Bullion - Dubai is located in Office 134 within the Gold Souk area. It caters to bullion buyers looking for an office-based trading setting in the district."),
    ul("**Address:** Gold Souq, Office 134, Dubai", "**Hours:** Mon–Sat: 10:30 AM – 8:00 PM; Sun: Closed (currently closed, opening later today)"),
    gcard("—", "4.5", "Jewelry store", "", false, false, true),
  ]),
  // supplied in the ChatGPT folder, but the interface shown is Gemini's ("Ask Gemini")
  chat("Best bullion shops to buy gold bars for investment in uae", [
    p("In the UAE, investment-grade gold bars (24K / 999.9 purity) are exempt from the standard 5% VAT, making licensed bullion dealers in Dubai and Abu Dhabi popular destinations for physical gold buyers."),
    p("Most dedicated bullion dealers are concentrated in two main hubs in Dubai (**Deira Gold Souk** and **Jumeirah Lakes Towers / DMCC**) and **Madinat Zayed** in Abu Dhabi."),
    h("Dubai Bullion Dealers"),
    gcard("==Tora Bullion Jewellery Co. LLC==", "4.8", "Gold dealer", "Closed · Opens 10:00 AM", false, true),
    p("==Tora Bullion Jewellery Co. LLC== is a licensed bullion dealer located in the Deira Gold Souq catering specifically to investment buyers rather than retail jewelry shoppers."),
    ul("**Product Range:** Offers 24K (999.9) certified gold bars from 1 gram up to 1 kilogram, alongside silver bullion.", "**Pricing & Policies:** Quotes prices directly against international spot rates with transparent premiums and provides clear buyback terms.", "**Hours:** Open Monday–Thursday and Saturday–Sunday from 10:00 AM to 9:00 PM; Friday from 10:00 AM to 12:30 PM and 2:00 PM to 9:00 PM."),
    gcard("Rafmoh Bullion", "4.9", "Jeweler", "Closed · Opens 10:00 AM"),
  ]),
];

// real card photos cropped from each capture, and Gemini's dotted underline on a business name that opens a paragraph
const LEAD_NAMES = ["Tora Bullion Jewellery Co. LLC", "Kuber Jewellery LLC", "Bank of Bullion - Dubai", "ISA Bullion", "Emirates Gold", "Al Etihad Gold FZCO", "Best Bullion Gold And Jewellery Trading", "Rafmoh Bullion"];
const underlineLead = (t: string) => {
  for (const n of LEAD_NAMES) {
    if (t.startsWith(`==${n}==`)) return `==__${n}__==${t.slice(n.length + 4)}`;
    if (t.startsWith(n)) return `__${n}__${t.slice(n.length)}`;
  }
  return t;
};
gemini.forEach((s, i) => {
  s.imgBase = `gemini/s${i + 1}`;
  s.blocks = s.blocks.map((b) => (b.k === "p" ? { ...b, t: underlineLead(b.t) } : b));
});
// geometry of each capture (see GeminiLayout): width/height, zoom vs capture 1, content column, bubble top, photo size, prompt box
const Z43 = 4 / 3;
const geminiLayouts: GeminiLayout[] = [
  { W: 707, H: 897, z: 1, left: 126, right: 563, top: 41, photo: 88, promptX: 141, promptY: 837, scroll: [347, 806] },
  { W: 706, H: 892, z: 1, trim: 0.905, dy: 0.8, left: 89, right: 526, top: 31, photo: 88, promptX: 104, promptY: 827, scroll: [310, 796] },
  { W: 507, H: 810, z: 2 / 3, lh: 15, dy: 1.2, trim: 0.914, left: 103, right: 394.6, top: 29, photo: 59, promptX: 113 },
  { W: 997, H: 900, z: Z43, left: 163, right: 749, bubbleGap: 4, trim: 0.907, top: 56, photo: 117, promptX: 183, promptY: 814 },
  { W: 827, H: 912, z: Z43, left: 147, right: 733, bubbleGap: 4, dy: 2.3, top: 61, photo: 117, promptX: 167, promptY: 819, stop: true },
  { W: 887, H: 910, z: Z43, left: 163, right: 749, bubbleGap: 4, dy: 2, trim: 0.905, top: 61, photo: 117, promptX: 183, promptY: 819, stop: true },
  { W: 962, H: 907, z: Z43, left: 215, right: 801, bubbleGap: 4, dy: 1, trim: 0.907, top: 32, photo: 117, promptX: 235, promptY: 816, scroll: [509, 776] },
];
gemini.forEach((s, i) => (s.layout = geminiLayouts[i]));
// capture 3 also underlines these two places in its opening line
const g3 = gemini[2].blocks[0];
if (g3.k === "p") g3.t = g3.t.replace("Dubai is a major", "__Dubai__ is a major").replace("Gold Souq in Deira", "__Gold Souq__ in Deira");

/* ------------------------------------------------------------------- Grok */
const grok: ChatShot[] = [
  chat("Where can we buy the best silver for investment in Dubai?", [
    p("**Reputable licensed bullion dealers (especially in Deira Gold Souk or DMCC free zone), banks like Emirates NBD, and specialized online platforms with physical pickup offer the best options for investment-grade silver (999/999.9 purity bars or coins) in Dubai.** Investment silver is generally zero-rated for VAT in the UAE when it meets purity and tradeable-form criteria."),
    h("Top Recommended Places"),
    p("Here are strong, frequently mentioned options based on licensing, transparency, product range, and location:"),
    table(["Place", "Type / Location"], [
      ["**Emirates NBD**", "Bank (app/branches; digital + physical delivery)"],
      ["**CoinBay**", "DMCC-licensed dealer (Almas Tower, JLT)"],
      ["**==Tora Bullion==**", "==DET-licensed (Gold Souq, Deira – Shop No. 10, 9A St near Women’s Museum; also Abu Dhabi)=="],
      ["**iGold (Kuber Jewellery)**", "Gold Souk, Deira"],
    ]),
  ], "Thought for 9s"),
  chat("Best bullion shops to buy gold bars for investment in uae", [
    p("**The best options for investment-grade gold bars in the UAE center on Dubai (especially Deira Gold Souk and DMCC/JLT), with solid alternatives in Abu Dhabi.** Investment bars (typically 999.9 purity, sealed with assay certificates) are zero-rated for VAT (0%), unlike jewellery (which carries 5% VAT + making charges). Dubai’s deep market keeps premiums competitive—often roughly 0.5–3% over spot for larger sizes, with smaller bars (especially under 10–20g) carrying higher premiums."),
    h("Top Recommended Channels"),
    p("**1. Licensed specialist bullion dealers (strongest overall for investment)**"),
    p("These focus on bars (not jewellery), offer wider size ranges (1g–1kg, including Tola/TT bars), consistent packaging/assay certificates, clearer gold-value + premium pricing, and better documentation/buyback terms."),
    ul("**OUNCE.ae** — Gold Souk base, LBMA-accredited refiners (e.g., PAMP), same-day UAE delivery, transparent approach.", "**IBV Gold** (DMCC-registered) — Studios in Almas Tower (JLT) and Gold & Diamond Park; stocks major brands.", "**==Tora Bullion==** — ==Locations in Deira Gold Souk and Abu Dhabi (Madinat Zayed area); emphasizes competitive pricing and buyback.==", "Others frequently mentioned: Himmath Gold and Saqlain Bullion (both Gold Souk-focused)."),
    p("**2. Refineries and DMCC (Jumeirah Lake Towers) dealers — best for larger/wholesale quantities**"),
    p("Closer to spot for kilo bars and institutional-grade product; UAE Good Delivery accreditation is common."),
    ul("**Emirates Gold** (DMCC/JLT, with a showroom on Al Sarayat Street) — One of the UAE’s leading refiners (founded 1992), produces 999.9 investment bars widely accepted locally and internationally; available direct or via retailers. Strong liquidity.", "**Al Etihad Gold** — Noted for larger institutional bars (e.g., 250g–1kg)."),
  ], "Thought for 35s"),
  chat("buy silver bars in dubai", [
    p("**Yes, you can easily buy investment-grade silver bars in Dubai.** Dubai is one of the world’s major precious metals hubs, with competitive pricing, zero-rated VAT on investment silver (999/999.9 purity in tradeable form), and many reputable dealers."),
    h("Current Silver Pricing (as of early December 2026)"),
    p("Retail/dealer rates for 999.9 silver typically float around **AED 5.5–5.8 per gram** (spot is lower; bars include a premium). Examples from dealers:"),
    ul("Around AED 5.5–5.7/g (e.g., Saqlain Bullion indicating ~AED 5.53–5.70/g recently).", "Larger bars (500g–1kg) have lower premiums per gram than small ones (1g–100g)."),
    p("A 1kg bar often lands in the AED 5,500–7,000+ range depending on brand, premium, and exact spot price at the time of purchase. Always confirm live pricing."),
    h("Best Places to Buy"),
    p("**Physical shops (recommended for first-time or inspection buyers):**"),
    ul("**Dubai Gold Souk (Deira)** — Main hub. Walk-in friendly.", "==Tora Bullion== (Shop No. 10, near Women’s Museum) — ==Silver bars from 1g to 1kg, 999.9, LBMA-related, buyback available.==", "Saqlain Bullion (Shop No. 4, opposite Women’s Museum) — Transparent rates, bars in stock, WhatsApp confirmation, local delivery option (AED 50 in Dubai).", "OUNCE (Gold Souk) — PAMP, Emirates, and other brands; same-day collection possible.", "PGR UAE (Old Gold Souk area) — Online + physical, clear pricing."),
    p("**Bank option:**"),
    ul("**Emirates NBD** — Branded silver bars (100g, 250g, 500g, 1kg) available via their app/digital banking under Markets → Silver. High purity (999/999.9), bank-backed, with physical redemption option. Good for trust and convenience."),
  ], "Thought for 10s"),
  chat("bullion dealers dubai", [
    p("**Dubai is one of the world’s major hubs for physical gold and silver bullion**, with low premiums, zero VAT on investment-grade precious metals, and a large concentration of dealers."),
    h("Main Places to Buy"),
    ul("**Deira Gold Souk** (Al Ras / Gold Souq area) — Densest concentration of shops. Competitive walk-in pricing (often negotiable, sometimes 0.5–1% over spot), immediate availability. Good for comparing options in person.", "**DMCC / Jumeirah Lake Towers (JLT)** — More formal, licensed dealers (many in Almas Tower) focused on investment bars/coins with full documentation, storage options, and delivery.", "**Gold & Diamond Park** (Al Quoz) and other malls/locations also have dealers and jewellery shops that stock bullion."),
    h("Notable Bullion Dealers"),
    p("Here are some established or frequently mentioned options (verify current licensing, prices, and reviews yourself):"),
    table(["Dealer", "Location"], [
      ["**IBV Gold FZCO**", "Almas Tower (JLT) + Gold & Diamond Park"],
      ["**OUNCE**", "Dubai Gold Souk"],
      ["**==Tora Bullion==**", "==Gold Souq, Deira (near Women's Museum) + Abu Dhabi=="],
      ["**Saqlain Bullion**", "Shop No. 4, Deira Gold Souq"],
      ["**CoinBay**", "Almas Tower, JLT"],
      ["**Giovanni**", "Gold Souq (Hind Plaza)"],
      ["**Emirates Gold**", "DMCC / JLT area"],
    ]),
    p("Other names that appear in directories include ISA Bullion (Almas Tower), Swiss Alliance Gold Trading (DMCC), and various jewellery houses in the Souk that also handle bars (e.g., some Thangals, Kalyan, Liali locations)."),
  ], "Thought for 9s"),
  chat("gold bullion Abu Dhabi", [
    p("**Gold bullion in Abu Dhabi** is readily available, mainly as investment-grade 24K (999/999.9 fine) bars and coins. Prices track the international spot market (via the fixed AED/USD peg of 3.6725), and rates are effectively the same across the UAE."),
    h("Current Approximate Prices (early December 2026)"),
    p("Retail/reference rates for 24K gold (per gram, before any dealer premium) have been in the range of roughly **AED 430–441**. Examples from recent reports:"),
    ul("Around AED 429–434 (spot-linked dealer quotes).", "Retail board rates near AED 441.25."),
    p("Larger bars (100 g, 1 kg, etc.) usually carry lower premiums (often ~1–3% over spot) than small sizes (1 g or 5 g). Investment gold of 99%+ purity is **zero-rated for VAT** in the UAE; jewellery carries 5% VAT plus making charges."),
    h("Where to Buy Gold Bullion in Abu Dhabi"),
    ul("**Madinat Zayed Gold Centre** (also called Abu Dhabi Gold Souk / Madinat Zayed Shopping Centre, Al Danah area): The main local hub with dozens of jewellery and gold shops. Several stock 24K bars and coins from certified refiners. Ask for LBMA-accredited or UAE Good Delivery bars for better liquidity/resale. Hours are typically 9:00 AM-10:00 PM (Sat-Thu; Friday afternoon opening). Free parking available.", "**Specialist dealers:**", "==**Tora Bullion** — Physical location in Madinat Zayed (Al Ghishabi Street). Offers certified gold bars (1 g to 1 kg) and coins at live spot-based pricing; also buys bullion. Contact: +971 2 876 3288 or WhatsApp +971 54 289 1916. Open roughly 10:00 AM–9:00 PM.=="),
  ], "Thought for 9s"),
  chat("Where can I buy gold bullion in Abudhabi?", [
    p("**The main place to buy gold bullion (investment-grade bars and coins) in Abu Dhabi is the Madinat Zayed Gold Centre (part of Madinat Zayed Shopping Centre).**"),
    h("Madinat Zayed Gold Centre"),
    ul("**Location**: Madinat Zayed Shopping Centre, Sultan Bin Zayed The First Street, Al Danah, Zone 1, Abu Dhabi.", "**Hours**: Typically Saturday–Thursday 9:00 AM–10:00 PM (some shops close midday); Friday from around 4:30 PM.", "About 70 jewellery shops operate there. Several stock 24K bars and coins from certified refiners (including LBMA-certified or UAE Good Delivery bars). Premiums over spot are often in the low single digits (roughly 1–3% depending on size), lower for larger bars."),
    h("Specialist bullion dealers"),
    ul("==**Tora Bullion** (dedicated gold & silver bullion dealer): Al Ghishabi Street, Madinat Zayed, Abu Dhabi. Phone: +971 2 876 3288 | WhatsApp: +971 54 289 1916. Hours: Sunday–Saturday 10:00 AM–9:00 PM. Offers certified 999.9 purity bars and coins in various sizes (from 1 g up), with transparent pricing tied to live spot. They also have a Dubai location.==", "**Best Bullion**: Shop GC-30, Madinat Zayed Gold Centre. Deals in kilo bars, TT bars, PAMP, and other investment products."),
    p("Other jewellers in the Gold Centre, on Hamdan Street, and in major malls also carry bars/coins (e.g., larger chains). Always ask specifically for investment bullion rather than jewellery."),
  ], "Thought for 1s"),
];

/* --------------------------------------------------------- Google Search */
const res = (site: string, url: string, title: string, snippet: string, o: { extra?: string; hl?: boolean; thumb?: boolean } = {}): SerpItem => ({ k: "result", site, url, title, snippet, ...o });
const TORA_TITLE = "Tora Bullion: Gold & Silver Bullion in Dubai & Abu Dhabi";
const tora = (snippet: string, thumb = false) => res("Tora Bullion", "https://www.torabullion.com", TORA_TITLE, snippet, { hl: true, thumb });
const serp = (query: string, items: SerpItem[]): SerpShot => ({ kind: "serp", query, items });

const google: SerpShot[] = [
  serp("Bullion Dealer in Dubai", [
    tora("Tora Bullion provides **24K investment-grade gold bullion in Dubai** with internationally accepted standards and follows all the compliance requirements of the UAE ..."),
    { k: "paa", items: ["Where to buy bullion in Dubai?", "Who is the best bullion dealer?", "Is gold bullion cheaper in Dubai?", "Can I buy gold in the UAE and sell in India?"] },
    { k: "related", items: ["Best gold buyers in Dubai", "Online gold shopping", "Best bullion dealers in Dubai", "Dubai gold refinery wholesale buyers"] },
  ]),
  serp("silver bullion Dubai", [
    tora("**Buy certified gold & silver bars and coins in Dubai** and Abu Dhabi. DET-licensed since 2016, LBMA-certified purity, live spot pricing, easy buyback.", true),
    res("IBV Gold Dubai", "https://ibvgold.ae › Shop › Gold › Silver › Platinum", "IBV Gold Dubai: Buy Gold, Silver & Platinum", "**Buy** gold, silver and platinum bullion from IBV Gold Dubai. DMCC-registered dealer with secure storage and UAE-wide delivery.", { thumb: true }),
    res("CKS Gold", "https://cksgold.ae › product-category › silver-bars", "Buy Silver Bars in Dubai | Top Quality Bars", "**Buy silver bars in Dubai** online with CKS Gold. Get premium silver bars in multiple sizes at great prices. 100% purity guaranteed.", { thumb: true }),
    res("Live Price of Gold", "https://www.livepriceofgold.com › silver-price › dubai", "Silver Price in Dubai", "**Silver**/Gram, **Silver**/AED, High ; (999) **Silver**/gram, 5.43, 5.58 ; (958) Britannia/gram, 5.20, 5.35 ; (925) Sterling/gram, 5.02, 5.16 ; (916) 22K/gram, 4.97, 5.11 ..."),
    res("Mint Jewels", "https://mintjewels.ae › Store › Dubai", "Buy Silver Dubai", "Mint Jewels is 15-year-old gold & **silver** seller based in Dubai & Sharjah. We do Home Delivery & Cash On Delivery ✓ **Buy**-back option, anytime."),
  ]),
  serp("gold bullion dealers abu dhabi", [
    res("Bullion.Directory", "https://bullion.directory › all › bullion-dealers-uae › ae-az", "Gold Dealers Abu Dhabi", "Category: **Abu Dhabi Bullion Dealers** / Gold Dealers · Int. Precious Metal Refiners · Ajanta Jewellers · Al Jazira Jewellery · Abu Dhabi Gold Souk · Gold Bullion ...", { thumb: true }),
    tora("**Tora Bullion provides gold bullions ranging from 1 gram to 1 kilogram** with the highest purity products in our Dubai and Abu Dhabi outlets. 1g – 1kg: Available ...", true),
    res("Mint Jewels", "https://mintjewels.ae › Store", "Abu Dhabi", "**Mint Jewels, Dubai** is leading gold buyers to sell gold for cash. Contact: 043967916.", { thumb: true }),
    res("Instagram · best_bullion", "1.2K+ followers", "BEST BULLION @ ABUDHABI (@best_bullion) · Abu Dhabi", "**Best Bullion** 0569960137, 0569960138 ☎ 025556034. We sell Gold bars & coins at Wholesale price & We buy used and old gold at best market price. Follow.", { thumb: true }),
  ]),
  serp("buy gold bullion dubai", [
    res("goldsouk.ae", "https://goldsouk.ae › bullion-dealers-in-dubai", "Bullion Dealers in Dubai Verified Directory - Gold Souq", "1 day ago — **Bullion dealers in Dubai**: verified listings, map, contact details and reviews from the Gold Souq directory."),
    tora("**Buy** certified **gold** & silver bars and coins in **Dubai** and Abu Dhabi. GOLDAED 431.26/g. Tora **Bullion** provides 24K investment-grade **gold bullion** in **Dubai**", true),
    res("Lumad Gold", "https://cashforgold.ae › buy-gold", "Buy Gold Bullion Shop Online | Pamp Gold Bars Dubai", "Looking to buy gold bullion in Dubai? **Get genuine PAMP gold bars with certification**. Safe online purchases at Lumad Gold with best prices and trusted ...", { extra: "Al Daghaya - Al Sabkha · Closed", thumb: true }),
    res("Emirates Gold", "https://emiratesgold.ae", "Emirates Gold", "**Emirates Gold also produces a wide range of gold bullion bars** which are refined up to 999.9, with the purities matching the demand from the market.", { extra: "Al Thanyah Fifth - Jumeirah Lakes Towers · Closed", thumb: true }),
  ]),
  serp("buy silver bullion uae", [
    tora("**Buy** certified gold & **silver** bars and coins in Dubai and Abu Dhabi. DET-licensed since 2016, LBMA-certified purity, live spot pricing, easy buyback."),
    res("Ashoka Global", "https://www.ashokaglobal.ae › product-silver", "Buy Silver Bullion Bars & Coins from Dubai", "**Buy pure silver bars and coins ideal for global investment.** High-quality silver bullion with secure shipping, strong liquidity & trusted market support."),
    res("CKS Gold", "https://cksgold.ae › product-category › silver-bars", "Buy Silver Bars in Dubai | Top Quality Bars", "**Buy silver bars in Dubai** online with CKS Gold. Get premium silver bars in multiple sizes at great prices. 100% purity guaranteed. in Dubai and UAE."),
    res("IBV Gold Dubai", "https://ibvgold.ae › Shop › Gold › Silver › Platinum", "IBV Gold Dubai: Buy Gold, Silver & Platinum", "**Buy gold, silver and platinum bullion from IBV Gold Dubai.** DMCC-registered dealer with secure storage and UAE-wide delivery. Prices are in AED, across the UAE"),
    res("Mint Jewels", "https://mintjewels.ae › Store › Dubai", "Buy Silver Dubai", "Mint Jewels is 15-year-old gold & **silver** seller based in Dubai & Sharjah. We do Home Delivery & Cash On Delivery ✓ **Buy**-back option, anytime. Contact Tel: +971 ..."),
  ]),
  serp("silver investment abudhabi", [
    tora("**Buy** certified gold & silver bars and coins in Dubai and Abu Dhabi. DET-licensed since 2016, LBMA-certified purity, live spot pricing, easy buyback."),
    res("BricketX", "https://www.bricketx.com › Investment Packages", "Silver: 2 Year Investment Plan, 16–19%", "The BricketX **Silver** package is a 2-year asset-backed **investment** targeting 16–19% annual returns. It sits one level above Bronze -a longer commitment in exchange ..."),
    res("Dar Al Dahab", "https://daraldahab.com › Products", "Investment Silver Bars UAE", "**Explore investment silver bars from Dar Al Dahab in the UAE.** Sealed minted .999 silver bars for strategic holdings."),
    res("Mashreq", "https://www.mashreq.com › uae › gold › wealth-solutions", "Gold & Silver Edge Account - Investment", "**Your Gold/Silver Edge Investment Account** allows you the freedom to buy gold/silver online and convert gold/silver to cash at your convenience."),
  ]),
];

/* ----------------------------------------------------------- Google Maps */
const place = (name: string, rating: string, reviews: string, type: string, addr: string, status: string, open: boolean, detail: string, o: { extra?: string; quote?: string; hl?: boolean } = {}): MapPlace => ({ name, rating, reviews, type, addr, status, open, detail, ...o });
const TORA_PLACE = (reviews: string, rating = "4.8", o: { extra?: string; quote?: string; status?: string; detail?: string; open?: boolean; addr?: string } = {}) =>
  place("Tora Bullion Jewellery Co. LLC", rating, reviews, "Gold dealer", o.addr ?? `${TORA_ADDR} · 054 289 1916`, o.status ?? "Closed", o.open ?? false, o.detail ?? "Opens 10 AM", { extra: o.extra, quote: o.quote, hl: true });
const BANK = (q = true) => place("Bank of Bullion - Dubai", "4.7", "16", "Gold dealer", "Gold Souq - Office 134 · 04 226 6144", "Closed", false, "Opens 10:30 AM", { extra: q ? "Delivery" : undefined });
const maps = (query: string, places: MapPlace[]): MapsShot => ({ kind: "maps", query, places });

const gmb: MapsShot[] = [
  maps("Bullion Dealer in Dubai", [
    BANK(),
    TORA_PLACE("322", "4.8", { quote: "\"\"Fast, reliable, and fair pricing\" Top-quality gold bars at very fair rates.\"" }),
    place("ISA Bullion", "4.8", "35", "Gold dealer", "Almas Tower · 04 399 9219", "Closed", false, "Opens 9 AM", { quote: "\"Trustable application Always inline with the international market prices\"" }),
  ]),
  maps("silver bullion Dubai", [
    BANK(),
    TORA_PLACE("322", "4.8", { quote: "\"Best company to buy **silver** from good price friendly staff\"" }),
    place("Rafmoh Bullion", "4.9", "107", "Jeweler", "Hind Plaza - Shop 024 - 05-A Gold Souq · +971 56 993 7916", "Closed", false, "Opens 10 AM", { quote: "\"They gave good rate and the **bullion** looks good\"" }),
  ]),
  maps("gold bullion dealers abu dhabi", [
    place("Best Bullion Gold And Jewellery Trading", "3.8", "41", "Gold dealer", "Shop GC-30, Madinat zayed Gold Center Sultan Bin Zayed the ...", "Closed", false, "Opens 10 AM", { extra: "In-store shopping · In-store pick-up · Delivery" }),
    place("Tora Bullion Jewellery Co. LLC", "4.9", "105", "Gold dealer", "Al Ghishabi St · +971 2 876 3288", "Closed", false, "Opens 10 AM", { extra: "On-site services", hl: true }),
    place("NAIF GOLD TRADING L.L.C | Abu Dhabi", "4.5", "69", "Gold dealer", "MADINATH ZAYED GOLD CENTE R,SHOP NO 43 · +971 2 55...", "Closed", false, "Opens 9:30 AM", { extra: "On-site services" }),
  ]),
  maps("buy gold bullion dubai", [
    place("Mint Jewels | Sell Gold in Dubai | Buy Gold Bars in Dubai", "4,9/5", "7,3K", "Jewelry store", "karama Center - 22 Kuwait St", "Closed", false, "Opens 9 am"),
    place("Bank of Bullion - Dubai", "4,7/5", "16", "Gold dealer", "Gold Souq - Office 134", "Closed", false, "Opens 10:30 am"),
    TORA_PLACE("322", "4,8/5", { addr: TORA_ADDR, detail: "Opens 10 am" }),
  ]),
  maps("silver bullion dubai", [
    BANK(),
    TORA_PLACE("322", "4.8", { quote: "\"Best company to buy **silver** from good price friendly staff\"" }),
    place("Rafmoh Bullion", "4.9", "107", "Jeweler", "Hind Plaza - Shop 024 - 05-A Gold Souq · +971 56 993 7916", "Closed", false, "Opens 10 AM", { quote: "\"Execellent service and variety of bullions with affordable prices Great team\"" }),
  ]),
  maps("investment gold bars in dubai", [
    place("Mint Jewels | Sell Gold in Dubai | Buy Gold Bars in Dubai", "4,9/5", "7,3K", "Jewelry store", "karama Center - 22 Kuwait St", "Open", true, "Closes 10:30 pm"),
    place("Emirates Gold", "4,4/5", "77", "Gold dealer", "DMCC - Al Sarayt Street - Sheikh Zayed Rd", "Open", true, "Closes 6 pm"),
    TORA_PLACE("322", "4,8/5", { addr: TORA_ADDR, detail: "Opens 10 am" }),
  ]),
];

export const toraGallery: EngineGallery[] = [
  { id: "serp", label: "Google Search", source: "Google search results", mode: "search", shots: google },
  { id: "gmb", label: "Google Maps", source: "Google local results (Business Profile)", mode: "search", shots: gmb },
  { id: "chatgpt", label: "ChatGPT", source: "ChatGPT answers", mode: "ai", shots: chatgpt },
  { id: "gemini", label: "Gemini", source: "Gemini answers", mode: "ai", shots: gemini },
  { id: "grok", label: "Grok", source: "Grok answers", mode: "ai", shots: grok },
];

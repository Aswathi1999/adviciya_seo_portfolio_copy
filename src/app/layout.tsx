import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Sans, Instrument_Serif, Arimo, Newsreader, Google_Sans } from "next/font/google";
import { MotionProvider } from "@/components/animations/MotionProvider";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { site } from "@/data/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  axes: ["wdth"],
  display: "swap",
});
const instrumentSans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans", display: "swap" });
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
  display: "swap",
});
const arimo = Arimo({ subsets: ["latin"], variable: "--font-arimo", display: "swap" });
const googleSans = Google_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-google-sans", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "ADVICIYA | SEO Portfolio: Projects, Search Visibility & Results",
  description: site.description,
  openGraph: {
    title: "ADVICIYA | SEO that gets you discovered",
    description: site.description,
    url: site.url,
    siteName: "ADVICIYA",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "ADVICIYA | SEO Portfolio", description: site.description },
};

export const viewport: Viewport = { themeColor: "#050505", colorScheme: "dark" };

/**
 * Phones and tablets often have "Remove animations" / Reduce Motion switched on (Battery Saver does it too), which silently turned the whole
 * site static. On those devices the reduced-motion queries are answered as "no preference", so Framer Motion, GSAP and the replays all run.
 * Desktop keeps honouring the setting. Runs before hydration.
 */
const MOTION_SHIM = String.raw`(function(){try{var m=window.matchMedia;if(!m.call(window,"(max-width: 1023px), (pointer: coarse)").matches)return;var RE=/\(prefers-reduced-motion(?:\s*:\s*(reduce|no-preference))?\)/g;window.matchMedia=function(q){return m.call(window,String(q).replace(RE,function(_,v){return v==="no-preference"?"(min-width: 0px)":"(max-width: 0px)"}))}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ADVICIYA",
    url: site.url,
    description: site.description,
    email: site.contact.email,
    telephone: site.contact.phone,
    sameAs: site.social.map((s) => s.href),
  };
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${instrumentSans.variable} ${instrumentSerif.variable} ${arimo.variable} ${newsreader.variable} ${googleSans.variable}`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: MOTION_SHIM }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll />
        <ScrollProgress />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}

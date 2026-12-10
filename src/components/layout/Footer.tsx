import { AmbientBackdrop } from "@/components/animations/AmbientBackdrop";
import { Mail, Phone } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionLine } from "@/components/animations/SectionLine";
import { FooterMark } from "@/components/animations/ClosingGraphics";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/data/site";

/* lucide no longer ships brand marks, so the three social glyphs are drawn here */
const BRAND: Record<string, React.ReactNode> = {
  Facebook: <path d="M14 8.5V7c0-.8.2-1.3 1.4-1.3H17V3h-2.4C12 3 10.7 4.6 10.7 6.9v1.6H8.5V11h2.2v10H14V11h2.5l.4-2.5H14Z" />,
  Instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.1" />
    </>
  ),
  LinkedIn: <path d="M5.2 9h3.1v10H5.2V9Zm1.55-5a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6ZM10.2 9h3v1.4h.05c.4-.8 1.45-1.65 3-1.65 3.2 0 3.75 2.1 3.75 4.85V19h-3.1v-4.9c0-1.2 0-2.65-1.65-2.65s-1.9 1.25-1.9 2.55V19h-3.1V9Z" />,
};

const iconBtn =
  "grid size-11 place-items-center rounded-full border border-white/15 text-white/75 transition-[color,border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-signal hover:bg-signal hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-signal";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 bg-void">
      <AmbientBackdrop seed={1} />
      <SectionLine />
      <ScrollReveal>
      <div className="wrap flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
        <div className="space-y-6">
          <Logo height={44} />
          <ul className="flex gap-3" aria-label="Contact and social links">
            {site.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className={iconBtn}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-[18px]">
                    {BRAND[s.label]}
                  </svg>
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.contact.email}`} aria-label={`Email ${site.contact.email}`} className={iconBtn}>
                <Mail aria-hidden className="size-[18px]" strokeWidth={1.8} />
              </a>
            </li>
            <li>
              <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} aria-label={`Call ${site.contact.phone}`} className={iconBtn}>
                <Phone aria-hidden className="size-[18px]" strokeWidth={1.8} />
              </a>
            </li>
          </ul>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {site.nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="label group relative text-mute transition-colors hover:text-white">
                  {n.label}
                  <span aria-hidden className="absolute -bottom-1.5 inset-x-0 h-px origin-left scale-x-0 bg-signal transition-transform duration-500 ease-expo group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-mute">
        <span>&copy; {new Date().getFullYear()} Adviciya. All rights reserved.</span>
        <a href={site.url} className="transition-colors hover:text-white" target="_blank" rel="noopener noreferrer">
          {site.url.replace("https://", "")}
        </a>
      </div>
      </ScrollReveal>
      <FooterMark />
    </footer>
  );
}

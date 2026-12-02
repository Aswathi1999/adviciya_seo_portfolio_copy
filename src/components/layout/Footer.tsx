import { Logo } from "@/components/ui/Logo";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-void">
      <div className="wrap flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
        <div className="space-y-5">
          <Logo height={44} />
          <p className="max-w-sm text-sm text-mute">
            Screenshots shown in this portfolio are static captures supplied by Adviciya. They are not live rankings.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {site.nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="label text-mute transition-colors hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-mute">
        <span>&copy; {new Date().getFullYear()} Adviciya. All rights reserved.</span>
        <ul className="flex gap-6">
          {site.social.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">{s.label}</a>
            </li>
          ))}
        </ul>
        <a href={site.url} className="transition-colors hover:text-white" target="_blank" rel="noopener noreferrer">
          {site.url.replace("https://", "")}
        </a>
      </div>
    </footer>
  );
}

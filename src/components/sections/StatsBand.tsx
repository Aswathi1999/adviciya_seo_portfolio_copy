"use client";
import { motion } from "framer-motion";
import { CountUp } from "@/components/animations/CountUp";
import { getResultTabs, projects } from "@/data/projects";
import { EASE, viewportOnce } from "@/lib/animations";

/** Numbers come straight from the portfolio data, so the band stays true as projects are added. */
function figures() {
  const platforms = new Set<string>();
  let replays = 0;
  for (const p of projects) {
    for (const t of getResultTabs(p)) {
      if (t.kind === "gallery") {
        platforms.add(t.id);
        replays += t.gallery?.shots.length ?? 0;
      }
    }
  }
  return [
    { n: projects.length, label: "Projects", note: "with live search results" },
    { n: platforms.size, label: "Search platforms", note: "Google, Maps and AI engines" },
    { n: replays, label: "Results replayed", note: "real searches, shot by shot" },
  ];
}

export function StatsBand() {
  const stats = figures();
  return (
    <section aria-label="Portfolio at a glance" className="relative isolate overflow-hidden bg-deep">
      <motion.span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-transparent via-signal to-transparent" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={viewportOnce} transition={{ duration: 1.4, ease: EASE }} />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_120%_at_50%_0%,rgba(230,57,63,0.1),transparent_70%)]" />
      <div className="wrap">
        <dl className="grid divide-white/10 py-10 sm:grid-cols-3 sm:divide-x md:py-14">
          {stats.map((s, i) => (
            <motion.div key={s.label} className="px-2 py-6 sm:px-10 sm:py-2 sm:first:pl-0 sm:last:pr-0" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportOnce} transition={{ duration: 0.9, ease: EASE, delay: i * 0.12 }}>
              <dd className="display flex items-baseline gap-1 text-[clamp(3.4rem,7vw,6rem)] leading-none text-white">
                <CountUp to={s.n} />
              </dd>
              <dt className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-white">{s.label}</dt>
              <p className="mt-1 text-sm text-mute">{s.note}</p>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}

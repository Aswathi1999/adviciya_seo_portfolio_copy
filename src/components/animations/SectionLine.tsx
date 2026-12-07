"use client";
import { motion } from "framer-motion";
import { EASE, viewportOnce } from "@/lib/animations";

/** A hairline that draws itself across a section boundary, with a small light that runs along it once. */
export function SectionLine({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px overflow-hidden">
      <motion.span className="absolute inset-0 origin-left" style={{ background: `linear-gradient(90deg, transparent, rgba(230,57,63,${tone === "dark" ? 0.7 : 0.55}) 50%, transparent)` }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={viewportOnce} transition={{ duration: 1.5, ease: EASE }} />
      <motion.span className="absolute top-0 h-px w-24 bg-gradient-to-r from-transparent via-white to-transparent" initial={{ left: "-10%", opacity: 0 }} whileInView={{ left: "110%", opacity: [0, 1, 1, 0] }} viewport={viewportOnce} transition={{ duration: 1.8, ease: EASE, delay: 0.2 }} />
    </div>
  );
}

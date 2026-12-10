"use client";
import { motion } from "framer-motion";
import { EASE } from "@/lib/animations";

/** Footer: the brand name set large as an outline, with a red glint passing through it. */
export function FooterMark() {
  return (
    <motion.div
      aria-hidden
      initial={{ y: "40%", opacity: 0 }}
      whileInView={{ y: "0%", opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: EASE }}
      className="pointer-events-none relative select-none overflow-hidden pt-4 text-center"
    >
      <span className="relative inline-block">
        <span className="hs-stroke-text display block text-[clamp(4.5rem,19vw,19rem)] leading-[0.8] text-white/[0.06]">ADVICIYA</span>
        <span className="hs-glint display absolute inset-0 block text-[clamp(4.5rem,19vw,19rem)] leading-[0.8]">ADVICIYA</span>
      </span>
    </motion.div>
  );
}

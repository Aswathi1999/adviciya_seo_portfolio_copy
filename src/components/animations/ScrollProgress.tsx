"use client";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { motion, useScroll, useSpring } from "framer-motion";

/** A hairline red progress rule along the top of the viewport that tracks how far the page has been read. */
export function ScrollProgress() {
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
  if (reduced) return null;
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-signal will-change-transform"
    />
  );
}

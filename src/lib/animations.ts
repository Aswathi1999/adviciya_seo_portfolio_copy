import type { Variants } from "framer-motion";

/** Exponential ease-out: the house curve for every entrance. */
export const EASE = [0.16, 1, 0.3, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: (delay: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE, delay } }),
};

export const stagger = (gap = 0.1, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren } },
});

export const lineMask: Variants = {
  hidden: { y: "112%" },
  show: { y: "0%", transition: { duration: 1.1, ease: EASE } },
};

export const viewportOnce = { once: true, margin: "0px 0px -12% 0px" } as const;

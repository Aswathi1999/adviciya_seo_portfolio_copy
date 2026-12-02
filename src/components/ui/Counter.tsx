"use client";
import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/** Counts up to a supplied, verified figure when scrolled into view. */
export function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fmt = (n: number) => `${prefix}${Math.round(n).toLocaleString("en-IN")}${suffix}`;
    if (!inView || reduced) {
      el.textContent = fmt(reduced ? value : 0);
      return;
    }
    const c = animate(0, value, { duration: 2.2, ease: [0.16, 1, 0.3, 1], onUpdate: (n) => (el.textContent = fmt(n)) });
    return () => c.stop();
  }, [inView, reduced, value, prefix, suffix]);

  return <span ref={ref} className="tnum">{`${prefix}${value.toLocaleString("en-IN")}${suffix}`}</span>;
}

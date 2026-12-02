"use client";
import { motion } from "framer-motion";
import { lineMask, stagger, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/cn";

type Props = {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  gap?: number;
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
};

/** Line-by-line masked text reveal. Render inside a heading element. */
export function RevealText({ lines, className, lineClassName, delay = 0, gap = 0.12, immediate }: Props) {
  const trigger = immediate ? { animate: "show" } : { whileInView: "show", viewport: viewportOnce };
  return (
    <motion.span className={cn("block", className)} variants={stagger(gap, delay)} initial="hidden" {...trigger}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
          <motion.span className={cn("block", lineClassName)} variants={lineMask}>
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

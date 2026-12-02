"use client";
import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/animations";

type Props = { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "li" | "p" };

export function ScrollReveal({ children, delay = 0, className, as = "div" }: Props) {
  const Comp = motion[as];
  return (
    <Comp className={className} variants={fadeUp} custom={delay} initial="hidden" whileInView="show" viewport={viewportOnce}>
      {children}
    </Comp>
  );
}

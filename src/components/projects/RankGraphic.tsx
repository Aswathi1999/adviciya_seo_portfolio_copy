"use client";
import { motion } from "framer-motion";
import { EASE } from "@/lib/animations";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

const H = [34, 52, 48, 80, 104, 132, 176];
const X0 = 24, GAP = 46, W = 26, BASE = 220;
const tops = H.map((h, i) => [X0 + i * GAP + W / 2, BASE - h] as const);
const LINE = "M" + tops.map(([x, y]) => `${x} ${y - 14}`).join(" L");
const [EX, EY] = [tops[tops.length - 1][0], tops[tops.length - 1][1] - 14];

/** Our Work heading accent: bars rise, a red growth line draws across them and lands on a pulsing #1. */
export function RankGraphic({ className }: { className?: string }) {
  const still = useReducedMotionSafe();
  const view = { once: true, margin: "0px 0px -10% 0px" } as const;
  return (
    <svg viewBox="0 -24 340 274" role="presentation" aria-hidden className={className} fill="none">
      <line x1="8" y1={BASE} x2="332" y2={BASE} stroke="rgba(5,5,5,0.18)" />
      {H.map((h, i) => (
        <motion.rect
          key={i}
          x={X0 + i * GAP}
          y={BASE - h}
          width={W}
          height={h}
          rx="2"
          fill={i === H.length - 1 ? "rgba(230,57,63,0.14)" : "rgba(5,5,5,0.05)"}
          stroke={i === H.length - 1 ? "#E6393F" : "rgba(5,5,5,0.35)"}
          style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
          initial={still ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={view}
          transition={{ duration: 0.6, ease: EASE, delay: i * 0.06 }}
        />
      ))}
      <motion.path
        d={LINE}
        stroke="#E6393F"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={still ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={view}
        transition={{ duration: 1.1, ease: "easeInOut", delay: 0.35 }}
      />
      <motion.g initial={still ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={view} transition={{ duration: 0.3, delay: 1.4 }}>
        {!still && (
          <motion.circle cx={EX} cy={EY} r="6" stroke="#E6393F" animate={{ r: [6, 22], opacity: [0.7, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }} />
        )}
        <circle cx={EX} cy={EY} r="6" fill="#E6393F" />
        <g transform={`translate(${EX - 44} ${EY - 38})`}>
          <rect width="34" height="22" rx="11" fill="#050505" />
          <text x="17" y="15" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="inherit">#1</text>
        </g>
      </motion.g>
    </svg>
  );
}

"use client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/** Like useReducedMotion, but reports false until after hydration so server and client markup agree. */
export function useReducedMotionSafe(): boolean {
  const r = useReducedMotion();
  const [on, setOn] = useState(false);
  useEffect(() => setOn(true), []);
  return on && !!r;
}

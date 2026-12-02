"use client";
import { useEffect, useRef } from "react";

type Layer = { count: number; speed: number; size: number; alpha: number; depth: number };
const LAYERS: Layer[] = [
  { count: 70, speed: 4, size: 0.7, alpha: 0.28, depth: 6 },
  { count: 42, speed: 9, size: 1.1, alpha: 0.4, depth: 14 },
  { count: 20, speed: 18, size: 1.7, alpha: 0.55, depth: 28 },
];

/** Three fields of drifting dust at layered speeds: depth without weight. Pauses offscreen; static when reduced motion. */
export function DustField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    type P = { x: number; y: number; r: number };
    let fields: P[][] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fields = LAYERS.map((l) =>
        Array.from({ length: Math.round(l.count * Math.min(1, w / 1200 + 0.4)) }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          r: l.size * (0.6 + Math.random() * 0.8),
        })),
      );
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      LAYERS.forEach((l, i) => {
        ctx.fillStyle = `rgba(245,245,245,${l.alpha})`;
        for (const p of fields[i]) {
          const x = p.x + pointer.x * l.depth;
          const y = p.y + pointer.y * l.depth;
          ctx.beginPath();
          ctx.arc(x, y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (visible) {
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;
        LAYERS.forEach((l, i) => {
          for (const p of fields[i]) {
            p.x -= l.speed * dt;
            if (p.x < -4) p.x = w + 4;
          }
        });
        draw();
      }
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * -1;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * -1;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    if (!reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      raf = requestAnimationFrame(tick);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}

"use client";

import { useEffect, useRef } from "react";
import { site } from "@/config/site";

/** Gentle falling snow over the whole site. Lightweight canvas, no libraries; off for reduced motion. */
export default function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!site.snow) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0;
    type F = { x: number; y: number; r: number; vy: number; sway: number; t: number; a: number };
    let flakes: F[] = [];
    const make = (anywhere: boolean): F => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -10,
      r: 1 + Math.random() * 2.6,
      vy: 0.35 + Math.random() * 0.9,
      sway: 0.3 + Math.random() * 0.8,
      t: Math.random() * Math.PI * 2,
      a: 0.45 + Math.random() * 0.45,
    });
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(140, Math.max(40, (w * h) / 14000)));
      flakes = Array.from({ length: n }, () => make(true));
    };
    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.t += 0.01;
        f.y += f.vy;
        f.x += Math.sin(f.t) * f.sway * 0.5;
        if (f.y > h + 10) Object.assign(f, make(false));
        if (f.x > w + 10) f.x = -10; else if (f.x < -10) f.x = w + 10;
        ctx.globalAlpha = f.a;
        ctx.fillStyle = "#fffaf0";
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(frame); };
    resize();
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); document.removeEventListener("visibilitychange", onVis); };
  }, []);

  if (!site.snow) return null;
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[55]" />;
}

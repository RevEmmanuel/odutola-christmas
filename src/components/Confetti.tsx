"use client";

import { useEffect, useRef } from "react";

const COLORS = ["#e6c36a", "#fff3c4", "#b3123a", "#0e6b4a", "#ffffff", "#d94f4f"];

/** Bursts of confetti that keep falling. Canvas only, no libraries; off for reduced motion. */
export default function Confetti({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0;
    type C = { x: number; y: number; vx: number; vy: number; r: number; rot: number; vr: number; c: string; shape: 0 | 1 };
    const bits: C[] = [];
    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const burst = (x: number, y: number, n: number) => {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, s = 3 + Math.random() * 8;
        bits.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 4, r: 4 + Math.random() * 6, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, c: COLORS[(Math.random() * COLORS.length) | 0], shape: Math.random() < 0.5 ? 0 : 1 });
      }
    };
    resize();
    burst(w * 0.2, h * 0.35, 90); burst(w * 0.8, h * 0.35, 90); burst(w * 0.5, h * 0.2, 120);
    const timer = setInterval(() => burst(Math.random() * w, Math.random() * h * 0.4, 50), 1400);
    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = bits.length - 1; i >= 0; i--) {
        const b = bits[i];
        b.vy += 0.12; b.vx *= 0.99; b.x += b.vx; b.y += b.vy; b.rot += b.vr;
        if (b.y > h + 20) { bits.splice(i, 1); continue; }
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.rot); ctx.fillStyle = b.c;
        if (b.shape === 0) ctx.fillRect(-b.r / 2, -b.r / 4, b.r, b.r / 2);
        else { ctx.beginPath(); ctx.arc(0, 0, b.r / 2.5, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); clearInterval(timer); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}

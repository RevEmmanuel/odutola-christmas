"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { lagosDate, useSiteNow } from "@/lib/schedule";
import { useIntroDone } from "./Intro";
import Confetti from "./Confetti";
import { Ornament } from "./primitives";

const CARDS = ["🎄", "🎁", "⭐", "🔔", "🎅🏾", "🎁", "🎄"];

/** Camera flashes going off around the edges, like a red-carpet arrival. */
function Flashes() {
  const spots = [
    { left: "8%", top: "12%", d: 0.2 }, { left: "88%", top: "18%", d: 0.9 }, { left: "15%", top: "78%", d: 1.6 },
    { left: "82%", top: "72%", d: 0.5 }, { left: "50%", top: "6%", d: 1.2 }, { left: "4%", top: "45%", d: 2.1 }, { left: "95%", top: "48%", d: 1.8 },
  ];
  return (
    <>
      {spots.map((s, i) => (
        <motion.span
          key={i} aria-hidden
          className="pointer-events-none absolute h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white blur-2xl"
          style={{ left: s.left, top: s.top }}
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: [0, 0.95, 0], scale: [0.3, 1.3, 0.6] }}
          transition={{ duration: 0.45, delay: s.d, repeat: Infinity, repeatDelay: 1.6 + (i % 3) * 0.7 }}
        />
      ))}
    </>
  );
}

function Elf({ side, delay = 0 }: { side: "left" | "right"; delay?: number }) {
  return (
    <motion.span
      aria-hidden
      className={`pointer-events-none absolute bottom-6 select-none text-6xl md:bottom-10 md:text-8xl ${side === "left" ? "left-3 md:left-10" : "right-3 md:right-10"}`}
      animate={{ y: [0, -28, 0, -14, 0], rotate: side === "left" ? [-12, 14, -12] : [12, -14, 12], scaleX: side === "right" ? -1 : 1 }}
      transition={{ duration: 0.9, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      {side === "left" ? "🧝🏾" : "🧝🏾‍♀️"}
    </motion.span>
  );
}

function BouncyTitle({ text }: { text: string }) {
  let n = 0;
  return (
    <span className="inline-flex flex-wrap justify-center gap-x-[0.3em]" aria-label={text}>
      {text.split(" ").map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap" aria-hidden>
          {Array.from(word).map((ch) => {
            const i = n++;
            return (
              <motion.span
                key={i} className="inline-block"
                initial={{ y: -120, opacity: 0, rotate: -20 }}
                animate={{ y: [0, -14, 0], opacity: 1, rotate: 0 }}
                transition={{
                  y: { delay: 0.6 + i * 0.06, duration: 1.2, repeat: Infinity, repeatDelay: 1.4, ease: "easeInOut" },
                  opacity: { delay: 0.2 + i * 0.05, duration: 0.3 },
                  rotate: { delay: 0.2 + i * 0.05, type: "spring", stiffness: 300, damping: 12 },
                }}
              >
                {ch}
              </motion.span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

/** On the dates in site.greetings, welcome visitors with a full-screen message once per day. */
export default function DayGreeting() {
  const now = useSiteNow(60_000);
  const introDone = useIntroDone();
  const [open, setOpen] = useState(false);
  const greeting = now === null ? undefined : site.greetings.find((g) => g.date === lagosDate(now));

  useEffect(() => {
    if (!greeting || !introDone) return;
    const key = `oc26-greeting-${greeting.date}`;
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch {}
    if (seen) return;
    const t = setTimeout(() => {
      setOpen(true);
      try { sessionStorage.setItem(key, "1"); } catch {}
    }, 400);
    return () => clearTimeout(t);
  }, [greeting, introDone]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <AnimatePresence>
      {open && greeting && (
        <motion.div
          key="greeting"
          role="dialog" aria-modal="true" aria-labelledby="greeting-title"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-night/90 px-6 backdrop-blur-md"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          {greeting.party && (
            <>
              <Confetti />
              <Flashes />
              <Elf side="left" />
              <Elf side="right" delay={0.45} />
            </>
          )}
          <motion.div
            className="grain relative w-full max-w-2xl border border-gold/40 bg-night-2 p-10 text-center md:p-16"
            initial={{ y: 30, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image src="/brand/crest-400.webp" alt="" width={400} height={401} className="mx-auto h-auto w-20" />
            <p className="eyebrow mt-6 text-gold">{greeting.eyebrow}</p>
            <h2 id="greeting-title" className="mt-4 font-display text-[clamp(2.8rem,9vw,6rem)] uppercase leading-[0.9] tracking-[-0.02em] text-ivory">
              {greeting.party ? <BouncyTitle text={greeting.title} /> : greeting.title}
            </h2>
            {greeting.party && (
              <div className="mt-6 flex justify-center gap-2 md:gap-4" aria-hidden>
                {CARDS.map((c, i) => (
                  <motion.span
                    key={i}
                    className="flex h-12 w-10 items-center justify-center rounded-md border border-gold/50 bg-ivory text-2xl shadow-lg md:h-16 md:w-14 md:text-3xl"
                    initial={{ y: 80, opacity: 0, rotate: 0 }}
                    animate={{ y: [0, -22, 0], opacity: 1, rotate: [-8, 8, -8] }}
                    transition={{
                      y: { delay: 0.8 + i * 0.12, duration: 0.7, repeat: Infinity, repeatDelay: 0.5, ease: "easeOut" },
                      rotate: { delay: 0.8 + i * 0.12, duration: 1.4, repeat: Infinity, ease: "easeInOut" },
                      opacity: { delay: 0.6 + i * 0.1, duration: 0.3 },
                    }}
                  >
                    {c}
                  </motion.span>
                ))}
              </div>
            )}
            <Ornament className="mt-6 text-gold" />
            <p className="mx-auto mt-6 max-w-lg font-serif text-xl italic leading-snug text-ivory/80 md:text-2xl">{greeting.message}</p>
            <a
              href="#now" onClick={() => setOpen(false)} autoFocus
              className="mt-10 inline-block border border-gold/60 px-8 py-4 text-xs font-bold uppercase tracking-[0.24em] text-gold-bright transition-colors hover:bg-gold hover:text-night"
            >
              See what&rsquo;s happening
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

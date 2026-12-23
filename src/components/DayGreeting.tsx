"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { lagosDate, useSiteNow } from "@/lib/schedule";
import { useIntroDone } from "./Intro";
import { Ornament } from "./primitives";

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
          <motion.div
            className="grain relative w-full max-w-2xl border border-gold/40 bg-night-2 p-10 text-center md:p-16"
            initial={{ y: 30, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image src="/brand/crest-400.webp" alt="" width={400} height={401} className="mx-auto h-auto w-20" />
            <p className="eyebrow mt-6 text-gold">{greeting.eyebrow}</p>
            <h2 id="greeting-title" className="mt-4 font-display text-[clamp(2.8rem,9vw,6rem)] uppercase leading-[0.9] tracking-[-0.02em] text-ivory">{greeting.title}</h2>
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

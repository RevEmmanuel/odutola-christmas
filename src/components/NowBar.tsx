"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { directionsFor, nowAndNext, schedule, useSiteNow } from "@/lib/schedule";

/** Phones only: a slim bar at the bottom with what's on now (or next) and directions, once past the hero. */
export default function NowBar() {
  const now = useSiteNow();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const section = document.getElementById("now");
    let pastHero = false, sectionVisible = false;
    const update = () => setShow(pastHero && !sectionVisible);
    const onScroll = () => { pastHero = window.scrollY > window.innerHeight * 0.8; update(); };
    const io = new IntersectionObserver(([e]) => { sectionVisible = e.isIntersecting; update(); }, { threshold: 0.1 });
    if (section) io.observe(section);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  if (now === null || schedule.length === 0) return null;
  const { current, next, after } = nowAndNext(now);
  const item = current ?? next;
  if (after || !item) return null;
  const dir = directionsFor(item.place);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-3 bottom-3 z-40 flex items-stretch overflow-hidden border border-gold/30 bg-night/90 text-ivory shadow-[0_20px_60px_-10px_rgba(0,0,0,.8)] backdrop-blur-md md:hidden"
          style={{ marginBottom: "env(safe-area-inset-bottom)" }}
        >
          <a href="#now" className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              {current && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-bright opacity-70" />}
              <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${current ? "bg-gold-bright" : "border border-gold-bright"}`} />
            </span>
            <span className="min-w-0">
              <span className="block text-[0.6rem] font-bold uppercase tracking-[0.2em] text-gold-bright">{current ? "Now" : "Up next"}{item.time ? ` · ${item.time}` : ""}</span>
              <span className="block truncate font-serif text-base italic">{item.title}</span>
            </span>
          </a>
          {dir && (
            <a href={dir.url} target="_blank" rel="noopener noreferrer" aria-label={`Directions to ${dir.name}`} className="flex w-14 shrink-0 items-center justify-center border-l border-gold/25 text-gold-bright">
              <MapPin className="h-5 w-5" aria-hidden />
            </a>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

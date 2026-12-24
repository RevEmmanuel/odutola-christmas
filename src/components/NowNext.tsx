"use client";

import { MapPin } from "lucide-react";
import { site } from "@/config/site";
import { directionsFor, nowAndNext, schedule, useSiteNow, type ScheduledItem } from "@/lib/schedule";
import { Reveal } from "./primitives";

function untilText(ms: number) {
  const mins = Math.max(1, Math.round(ms / 60_000));
  if (mins < 60) return `in ${mins} min`;
  const h = Math.floor(mins / 60), m = mins % 60;
  if (h < 24) return m ? `in ${h} hr ${m} min` : `in ${h} hr`;
  const d = Math.round(h / 24);
  return `in ${d} day${d === 1 ? "" : "s"}`;
}

function Card({ label, item, extra, tone }: { label: string; item: ScheduledItem; extra?: string; tone: "live" | "next" }) {
  const dir = directionsFor(item.place);
  return (
    <div className={`relative p-6 md:p-10 ${tone === "live" ? "bg-burgundy text-ivory" : "border border-gold/30 text-ivory"}`}>
      <p className="eyebrow flex items-center gap-2 text-gold-bright">
        {tone === "live" && <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-bright opacity-70" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold-bright" /></span>}
        {label}
      </p>
      <h3 className="mt-4 font-display text-[clamp(1.8rem,4.5vw,3.4rem)] uppercase leading-[0.95] tracking-[-0.02em]">{item.title}</h3>
      <p className="mt-3 font-serif text-xl italic text-ivory/80">
        {item.dayName} · {item.time}{extra ? ` · ${extra}` : ""}
      </p>
      {item.place && <p className="eyebrow mt-4 text-ivory/60">{item.place}</p>}
      {item.note && <p className="mt-3 max-w-xl text-sm text-ivory/70">{item.note}</p>}
      {dir && (
        <a href={dir.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-bright underline-offset-4 hover:underline">
          <MapPin className="h-4 w-4" aria-hidden /> Directions to {dir.name}
        </a>
      )}
    </div>
  );
}

/** What's on right now and what comes next, from the programme's start times (Lagos time). */
export default function NowNext() {
  const now = useSiteNow();
  if (now === null || schedule.length === 0) return null;
  const { current, next, before, after } = nowAndNext(now);

  return (
    <section id="now" className="grain relative overflow-hidden bg-night py-14 md:py-28" aria-labelledby="now-title">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <Reveal>
          <p className="eyebrow text-gold">Happening now</p>
          <h2 id="now-title" className="mt-4 font-serif text-3xl italic text-ivory/85 md:text-4xl">
            {after ? "Thank you for celebrating with us." : before ? "The celebration hasn't started yet." : "Here's where we are."}
          </h2>
          <p className="mt-3 text-sm text-ivory/55">All times are Lagos time and may shift a little on the day.</p>
        </Reveal>

        {!after && (
          <div className="mt-8 grid gap-4 md:mt-12 lg:grid-cols-2">
            {current && <Card label="Now" item={current} tone="live" />}
            {next && <Card label={before ? "First up" : "Up next"} item={next} extra={untilText(next.start - now)} tone={current ? "next" : "live"} />}
          </div>
        )}

        {after && (
          <p className="mt-8 max-w-xl font-serif text-xl italic text-ivory/75">
            Until next Christmas. {site.shareAlbum.url && <a href="#memories" className="text-gold-bright underline underline-offset-4">Add your photos to the family album.</a>}
          </p>
        )}
      </div>
    </section>
  );
}

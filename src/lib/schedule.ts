"use client";
import { useEffect, useState } from "react";
import { site } from "@/config/site";

/** All event times are Lagos time (WAT, UTC+01:00). */
const OFFSET = "+01:00";

export interface ScheduledItem {
  title: string;
  time?: string;
  place?: string;
  note?: string;
  dayName: string;
  date: string;
  start: number;
  end: number;
}

/** Every programme item in order, each ending when the next one starts. */
export const schedule: ScheduledItem[] = (() => {
  const items = site.programme.flatMap((d) =>
    d.items
      .filter((it) => it.at)
      .map((it) => ({
        title: it.title,
        time: it.time,
        place: it.kind,
        note: it.note,
        dayName: d.name,
        date: `${d.weekday} ${d.date}`,
        start: new Date(`${d.iso}T${it.at}:00${OFFSET}`).getTime(),
        end: 0,
      })),
  );
  items.sort((a, b) => a.start - b.start);
  items.forEach((it, i) => {
    it.end = i + 1 < items.length ? items[i + 1].start : it.start + 30 * 60_000;
  });
  return items;
})();

export function nowAndNext(now: number) {
  const idx = schedule.findIndex((it) => now >= it.start && now < it.end);
  const current = idx >= 0 ? schedule[idx] : null;
  const next = schedule.find((it) => it.start > now) ?? null;
  const before = schedule.length > 0 && now < schedule[0].start;
  const after = schedule.length > 0 && now >= schedule[schedule.length - 1].end;
  return { current, next, before, after };
}

/** The Lagos calendar date (YYYY-MM-DD) for a moment. */
export function lagosDate(now: number): string {
  return new Date(now + 60 * 60_000).toISOString().slice(0, 10);
}

/** Directions link for a programme place: church places go to the church, the rest to the house. */
export function directionsFor(place?: string) {
  const list = site.info.directions;
  if (!list.length) return null;
  const church = list.find((d) => /church/i.test(d.name));
  if (place && /church/i.test(place) && church) return church;
  return list.find((d) => !/church/i.test(d.name)) ?? list[0];
}

/**
 * The current time, ticking every 30 seconds. For previews, add ?now=2026-12-25T10:30
 * (Lagos time) to the address to see the site as it will look at that moment.
 */
export function useSiteNow(intervalMs = 30_000): number | null {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    let offset = 0;
    try {
      const q = new URLSearchParams(window.location.search).get("now");
      if (q) {
        const t = new Date(/[+-]\d\d:\d\d$|Z$/.test(q) ? q : `${q}${q.length <= 16 ? ":00" : ""}${OFFSET}`).getTime();
        if (!Number.isNaN(t)) offset = t - Date.now();
      }
    } catch {}
    const tick = () => setNow(Date.now() + offset);
    tick();
    const id = setInterval(tick, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

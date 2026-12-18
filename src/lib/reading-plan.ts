import type { Book } from "./bible";

/**
 * The "Read the Bible in a Year" plan: the whole King James Bible, front to back, Genesis through
 * Revelation, in 365 days. Every day is made of whole chapters, and the days are balanced by the
 * number of verses, so a day in Psalms (short chapters) holds more chapters than a day in Isaiah.
 * Genesis 1 falls on January 1 and Revelation 22 on December 31.
 *
 * The plan is worked out from the Bible text while the site is built, so it can never drift from
 * the chapters on the site. This file holds no Bible text and no browser-only code.
 */
export type PlanPart = { slug: string; name: string; chapters: number[] };
export type PlanDay = { day: number; parts: PlanPart[] };

export const PLAN_DAYS = 365;

export function buildPlan(books: Book[]): PlanDay[] {
  const flat = books.flatMap((b) =>
    b.chapters.map((c) => ({ slug: b.slug, name: b.name, chapter: c.number, verses: c.verses.length })),
  );
  const total = flat.reduce((sum, c) => sum + c.verses, 0);
  const count = flat.length;
  const days: PlanDay[] = [];
  let next = 0;
  let running = 0;

  for (let d = 1; d <= PLAN_DAYS; d++) {
    const start = next;
    if (d === PLAN_DAYS) {
      next = count; // the last day takes whatever is left, so the plan ends at Revelation 22
    } else {
      const target = (total * d) / PLAN_DAYS;
      const mostWeCanTake = count - (PLAN_DAYS - d); // leave at least one chapter for each day still to come
      running += flat[next].verses;
      next++;
      // Keep adding chapters while that brings the running total closer to where it should be today.
      while (next < mostWeCanTake && running < target && Math.abs(running + flat[next].verses - target) < Math.abs(running - target)) {
        running += flat[next].verses;
        next++;
      }
    }
    const parts: PlanPart[] = [];
    for (const c of flat.slice(start, next)) {
      const last = parts[parts.length - 1];
      if (last && last.slug === c.slug) last.chapters.push(c.chapter);
      else parts.push({ slug: c.slug, name: c.name, chapters: [c.chapter] });
    }
    days.push({ day: d, parts });
  }
  return days;
}

/** "Genesis 1–3", "Psalm 119", "Exodus 40". Used on the printed sheet. */
export function partLabel(p: PlanPart): string {
  const name = p.chapters.length === 1 && p.name === "Psalms" ? "Psalm" : p.name;
  const first = p.chapters[0];
  const last = p.chapters[p.chapters.length - 1];
  return first === last ? `${name} ${first}` : `${name} ${first}\u2013${last}`;
}

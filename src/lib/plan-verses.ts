import { planVerseList } from "@/content/plan-verses";
import { loadBible } from "@/lib/bible";
import type { DailyVerse } from "@/lib/daily-pick";
import { resolveVerses } from "@/lib/daily-verse";
import { buildPlan } from "@/lib/reading-plan";

/**
 * The verse of the day that goes with each day of the Bible-in-a-year plan: entry 0 is for plan day 1
 * (January 1), and so on. A day gets the first verse in the plan verse list that falls inside that
 * day's chapters. A day with no verse of its own is null, and the site then shows a verse from
 * the older general list instead.
 */
export async function loadPlanVerses(): Promise<(DailyVerse | null)[]> {
  const books = await loadBible();
  const plan = buildPlan(books);
  const verses = resolveVerses(books, planVerseList);
  return plan.map((day) => {
    const chapters = new Set(day.parts.flatMap((p) => p.chapters.map((c) => `/bible/${p.slug}/${c}`)));
    return verses.find((v) => chapters.has(v.chapterHref)) ?? null;
  });
}

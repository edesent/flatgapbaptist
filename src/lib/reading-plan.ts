import type { Book } from "./bible";

/**
 * The "Read the Bible in a year" plan: the whole King James Bible, front to back, Genesis through
 * Revelation, in 365 days. Genesis 1 falls on January 1 and Revelation 22 on December 31.
 *
 * Every day is made of whole chapters from ONE book, so a day never holds the end of one book and
 * the start of the next. The one exception, at Pastor Eric's request, is a single short day that
 * holds all of 2 John, 3 John and Jude together.
 *
 * Each book gets a whole number of days (at least one), and the days are shared out so that every
 * day has about the same number of WORDS. Words are counted, not verses, because some chapters have
 * many short verses and others a few long ones. The two other very short books, Obadiah and
 * Philemon, each still have a day to themselves, so those are lighter days.
 *
 * The plan is worked out from the Bible text while the site is built, so it can never drift from
 * the chapters on the site. This file holds no Bible text and no browser-only code.
 */
export type PlanPart = { slug: string; name: string; chapters: number[] };
export type PlanDay = { day: number; parts: PlanPart[] };

export const PLAN_DAYS = 365;

/** Books that share one day, in Bible order. */
const SHARED_DAY: string[][] = [["2-john", "3-john", "jude"]];

const wordsIn = (text: string) => text.split(/\s+/).filter(Boolean).length;

/**
 * Cuts a list of chapter sizes (words) into `k` runs of neighboring chapters, each run as close
 * as possible to the same total. Returns [start, end) positions. Small, exact, and fast enough to
 * run at build time (the biggest book, Psalms, has 150 chapters).
 */
function splitEvenly(sizes: number[], k: number): [number, number][] {
  const n = sizes.length;
  const before = [0];
  for (const s of sizes) before.push(before[before.length - 1] + s);
  const goal = before[n] / k;
  const cost: number[][] = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(Infinity));
  const cut: number[][] = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(0));
  cost[0][0] = 0;
  for (let j = 1; j <= k; j++) {
    for (let i = j; i <= n; i++) {
      for (let m = j - 1; m < i; m++) {
        if (cost[j - 1][m] === Infinity) continue;
        const c = cost[j - 1][m] + (before[i] - before[m] - goal) ** 2;
        if (c < cost[j][i]) {
          cost[j][i] = c;
          cut[j][i] = m;
        }
      }
    }
  }
  const runs: [number, number][] = [];
  let end = n;
  for (let j = k; j >= 1; j--) {
    const start = cut[j][end];
    runs.unshift([start, end]);
    end = start;
  }
  return runs;
}

type Chapter = { book: Book; number: number; words: number };
/** One book, or the few books that share a single day. */
type Unit = { chapters: Chapter[]; maxDays: number };

export function buildPlan(books: Book[]): PlanDay[] {
  // Group the books into units: each book alone, except those that share a day.
  const units: Unit[] = [];
  for (let i = 0; i < books.length; ) {
    const group = SHARED_DAY.find((g) => g[0] === books[i].slug && g.every((slug, k) => books[i + k]?.slug === slug));
    const members = group ? books.slice(i, i + group.length) : [books[i]];
    const chapters = members.flatMap((book) =>
      book.chapters.map((c) => ({ book, number: c.number, words: c.verses.reduce((sum, v) => sum + wordsIn(v.text), 0) })),
    );
    units.push({ chapters, maxDays: group ? 1 : chapters.length });
    i += members.length;
  }
  const totals = units.map((u) => u.chapters.reduce((sum, c) => sum + c.words, 0));

  // Every unit starts with one day. Each spare day then goes to the unit whose days are
  // currently the longest (the most words per day), until all 365 days are handed out.
  const daysFor = units.map(() => 1);
  for (let spare = PLAN_DAYS - units.length; spare > 0; spare--) {
    let pick = -1;
    let longest = -1;
    for (let i = 0; i < units.length; i++) {
      if (daysFor[i] >= units[i].maxDays) continue; // a unit can't have more days than chapters
      const perDay = totals[i] / daysFor[i];
      if (perDay > longest) {
        longest = perDay;
        pick = i;
      }
    }
    if (pick < 0) break;
    daysFor[pick]++;
  }

  const plan: PlanDay[] = [];
  units.forEach((u, i) => {
    for (const [start, end] of splitEvenly(u.chapters.map((c) => c.words), daysFor[i])) {
      const parts: PlanPart[] = [];
      for (const c of u.chapters.slice(start, end)) {
        const last = parts[parts.length - 1];
        if (last && last.slug === c.book.slug) last.chapters.push(c.number);
        else parts.push({ slug: c.book.slug, name: c.book.name, chapters: [c.number] });
      }
      plan.push({ day: plan.length + 1, parts });
    }
  });
  return plan;
}

/** "Genesis 1–3", "Psalm 119", "Exodus 40". Used on the printed sheet. On a day that holds several books together, a one-chapter book is just its name ("Jude"). */
export function partLabel(p: PlanPart, sharedDay = false): string {
  if (sharedDay && p.chapters.length === 1 && p.chapters[0] === 1) return p.name;
  const name = p.chapters.length === 1 && p.name === "Psalms" ? "Psalm" : p.name;
  const first = p.chapters[0];
  const last = p.chapters[p.chapters.length - 1];
  return first === last ? `${name} ${first}` : `${name} ${first}\u2013${last}`;
}

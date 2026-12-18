import type { Book } from "./bible";

/**
 * The "Read the Bible in a year" plan: the whole King James Bible, front to back, Genesis through
 * Revelation, in 365 days. Genesis 1 falls on January 1 and Revelation 22 on December 31.
 *
 * Every day is made of whole chapters from ONE book, so a day never holds the end of one book and
 * the start of the next. Each book gets a whole number of days (at least one), and the days are
 * shared out so that every day has about the same number of verses. The very short books (such as
 * 2 John, 3 John, Obadiah, Philemon and Jude, each a single chapter of only 13 to 25 verses) are
 * lighter days, because each one has to have a day to itself.
 *
 * The plan is worked out from the Bible text while the site is built, so it can never drift from
 * the chapters on the site. This file holds no Bible text and no browser-only code.
 */
export type PlanPart = { slug: string; name: string; chapters: number[] };
export type PlanDay = { day: number; parts: PlanPart[] };

export const PLAN_DAYS = 365;

/**
 * Cuts a list of chapter sizes (verses) into `k` runs of neighboring chapters, each run as close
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

export function buildPlan(books: Book[]): PlanDay[] {
  const sizes = books.map((b) => b.chapters.map((c) => c.verses.length));
  const totals = sizes.map((s) => s.reduce((a, b) => a + b, 0));

  // Every book starts with one day. Each spare day then goes to the book whose days are
  // currently the longest (the most verses per day), until all 365 days are handed out.
  const daysFor = books.map(() => 1);
  for (let spare = PLAN_DAYS - books.length; spare > 0; spare--) {
    let pick = -1;
    let longest = -1;
    for (let i = 0; i < books.length; i++) {
      if (daysFor[i] >= sizes[i].length) continue; // a book can't have more days than chapters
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
  books.forEach((b, i) => {
    for (const [start, end] of splitEvenly(sizes[i], daysFor[i])) {
      plan.push({
        day: plan.length + 1,
        parts: [{ slug: b.slug, name: b.name, chapters: b.chapters.slice(start, end).map((c) => c.number) }],
      });
    }
  });
  return plan;
}

/** "Genesis 1–3", "Psalm 119", "Exodus 40". Used on the printed sheet. */
export function partLabel(p: PlanPart): string {
  const name = p.chapters.length === 1 && p.name === "Psalms" ? "Psalm" : p.name;
  const first = p.chapters[0];
  const last = p.chapters[p.chapters.length - 1];
  return first === last ? `${name} ${first}` : `${name} ${first}\u2013${last}`;
}

import { inflateRawSync } from "node:zlib";
import type { Book, Verse } from "./bible";
import { PSALM_TITLES } from "./psalm-titles";

/**
 * Brings our King James text into line with the standard 1769 text, using the public-domain
 * King James text at eBible.org as the model while the site is being built.
 *
 * Step 1: old spellings, hyphens and spacing (Beth-el, any thing, to day, shew, cloke) and
 *         places where our text has a wrong or missing word are copied from the model.
 *         Capital letters (except all-capital inscriptions), apostrophe placement and parentheses are
 *         copied too. Commas, colons, semicolons and periods are left alone.
 * Step 2: God's covenant name is printed as LORD (and GOD, JEHOVAH) in capitals where the
 *         model has it: in the Old Testament, and in four New Testament verses that quote it
 *         (Matthew 22:44, Mark 12:36, Luke 20:42, Acts 2:34).
 *
 * This never stops the build: if the model can't be downloaded, doesn't look like the whole
 * Bible, or a verse doesn't line up closely, that verse (or the whole step) is skipped and the
 * text stays as it is.
 */
const SECOND = "https://ebible.org/Scriptures/eng-kjv2006_vpl.zip";

/** New Testament verses that quote the Old Testament's covenant name. Book web-address name, chapter, verse. */
const NT_LORD_VERSES = new Set(["matthew|22|44", "mark|12|36", "luke|20|42", "acts|2|34"]);

/** Verses with a line printed entirely in capitals (inscriptions and the like), copied with their capitals. Book web-address name, chapter, verse. */
const ALL_CAPS_VERSES = new Set([
  "exodus|3|14",
  "exodus|28|36",
  "exodus|39|30",
  "deuteronomy|28|58",
  "jeremiah|23|6",
  "zechariah|3|8",
  "zechariah|6|12",
  "zechariah|14|20",
  "matthew|27|37",
  "mark|15|26",
  "luke|23|38",
  "john|19|19",
  "acts|17|23",
  "revelation|17|5",
  "revelation|19|16",
]);

/**
 * If step 1 would change more verses than this, something is wrong with the model: skip step 1.
 * (Expected: roughly 5,500, about 4,000 of them just Lord to LORD, plus about 1,300 spelling, word and capital-letter fixes.)
 */
const MAX_SPELLING_EDITS = 9000;

function readZipText(buf: Buffer): string {
  let end = -1;
  for (let i = buf.length - 22; i >= 0; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      end = i;
      break;
    }
  }
  if (end < 0) throw new Error("zip directory not found");
  const count = buf.readUInt16LE(end + 10);
  let p = buf.readUInt32LE(end + 16);
  let best: { local: number; csize: number; method: number; size: number } | null = null;
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error("zip directory unreadable");
    const method = buf.readUInt16LE(p + 10);
    const csize = buf.readUInt32LE(p + 20);
    const size = buf.readUInt32LE(p + 24);
    const nameLen = buf.readUInt16LE(p + 28);
    const extraLen = buf.readUInt16LE(p + 30);
    const commentLen = buf.readUInt16LE(p + 32);
    const local = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nameLen);
    p += 46 + nameLen + extraLen + commentLen;
    if (/\.txt$/i.test(name) && (!best || size > best.size)) best = { local, csize, method, size };
  }
  if (!best) throw new Error("no text file in zip");
  const start = best.local + 30 + buf.readUInt16LE(best.local + 26) + buf.readUInt16LE(best.local + 28);
  const data = buf.subarray(start, start + best.csize);
  return (best.method === 0 ? data : inflateRawSync(data)).toString("utf8");
}

/** Their verse, with reference numbers, tags, and the brackets that mark italic words removed. */
function cleanTheirs(s: string): string {
  return s
    .replace(/\{[^}]*\}/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\[(?:[HG])?\d+\]/g, " ")
    .replace(/[\[\]]/g, "")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[¶#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const straight = (w: string) => w.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
const NOT_LETTER = /[^A-Za-z0-9\u00C0-\u024F]/g;
const letters = (s: string) => s.replace(NOT_LETTER, "");

type Kind = "joins" | "words" | "punct" | "caps";

/** What kind of difference is this stretch of words? */
function classify(o: string, t: string): Kind {
  if (letters(o) === letters(t)) {
    const joined = o.split(" ").length !== t.split(" ").length || /-/.test(o) !== /-/.test(t);
    return joined ? "joins" : "punct";
  }
  if (letters(o).toLowerCase() === letters(t).toLowerCase()) return "caps";
  return "words";
}

/** Does this stretch of their text contain a word printed entirely in capitals (an inscription such as MENE or KING OF KINGS)? LORD, GOD and JEHOVAH don't count. */
function hasShout(words: string[]): boolean {
  return words.some((w) => {
    const l = letters(w);
    return l.length >= 2 && l === l.toUpperCase() && !/^(?:LORD|GOD|JEHOVAH)$/.test(l);
  });
}

const hasName = (words: string[]) => words.some((w) => /\b(?:LORD|GOD|JEHOVAH)\b/.test(w));

/**
 * Decides, for one stretch where the two verses differ, whether to take theirs.
 * Taken: spelling, hyphens, spacing, wrong or missing words, capital letters (except all-capital inscriptions,
 * and except LORD/GOD where we don't print the covenant name in capitals), apostrophe placement
 * (their's to theirs, Zebedees to Zebedee's), parentheses, and a period, colon, semicolon, question mark or
 * exclamation point that is missing altogether from our text.
 * Left alone: other comma, colon, semicolon and period differences (those vary between printings).
 */
function settle(po: string[], pt: string[], out: string[], allowNames = true, allowShout = false): number {
  if (!po.length && !pt.length) return 0;
  const o = po.join(" ");
  const t = pt.join(" ");
  const kind = classify(o, t);
  let take = kind === "joins" || kind === "words";
  if (kind === "caps") take = (allowShout || !hasShout(pt)) && (allowNames || !hasName(pt));
  if (kind === "punct") {
    const noMarks = !/[^A-Za-z0-9\u00C0-\u024F\s'-]/.test(o); // our words have no punctuation at all (apostrophes and hyphens aside)
    const addsSentenceMark = /[.;:!?]/.test(t); // while theirs ends a sentence or clause there
    take =
      o.replace(/'/g, "") === t.replace(/'/g, "") ||
      o.replace(/[()]/g, "") === t.replace(/[()]/g, "") ||
      (noMarks && addsSentenceMark);
  }
  if (take) {
    out.push(...pt);
    return Math.max(po.length, pt.length);
  }
  out.push(...po);
  return 0;
}

/** Compares the two verses word by word and takes their spelling, hyphens, spacing and words (not punctuation or capitals). */
function adopt(ours: string, theirs: string, allowNames = true, allowShout = false): string {
  const a = ours.split(" ");
  const b = theirs.split(" ");
  const an = a.map(straight);
  const bn = b.map(straight);
  const n = a.length;
  const m = b.length;
  const dp: Uint16Array[] = [];
  for (let i = 0; i <= n; i++) dp.push(new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = an[i] === bn[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const out: string[] = [];
  let po: string[] = [];
  let pt: string[] = [];
  let changed = 0;
  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && an[i] === bn[j]) {
      changed += settle(po, pt, out, allowNames, allowShout);
      po = [];
      pt = [];
      out.push(a[i]);
      i++;
      j++;
    } else if (j < m && (i >= n || dp[i][j + 1] >= dp[i + 1][j])) {
      pt.push(b[j]);
      j++;
    } else {
      po.push(a[i]);
      i++;
    }
  }
  changed += settle(po, pt, out, allowNames, allowShout);
  // If more than half the verse would change, the two verses don't line up well: leave it alone.
  // (The listed all-capital verses are exempt: a line in capitals changes many words by design.)
  if (!allowShout && changed * 2 > n) return ours;
  return out.join(" ");
}

const key = (w: string) => letters(straight(w)).toLowerCase();

/** Gives our word the capitals their matching word has. */
function carry(ours: string, theirs: string): string {
  let out = ours;
  if (/LORD/.test(theirs)) out = out.replace("Lord", "LORD");
  if (/GOD/.test(theirs)) out = out.replace("God", "GOD");
  if (/JEHOVAH/.test(theirs)) out = out.replace("Jehovah", "JEHOVAH");
  return out;
}

/** Matches the words at the start and at the end of the verse; anything in a differing middle stays as it is. */
function capitalize(ours: string, theirs: string): string {
  const ow = ours.split(" ");
  const tw = theirs.split(" ");
  let p = 0;
  while (p < ow.length && p < tw.length && key(ow[p]) === key(tw[p])) p++;
  let s = 0;
  while (s < ow.length - p && s < tw.length - p && key(ow[ow.length - 1 - s]) === key(tw[tw.length - 1 - s])) s++;
  for (let i = 0; i < p; i++) ow[i] = carry(ow[i], tw[i]);
  for (let j = 0; j < s; j++) ow[ow.length - 1 - j] = carry(ow[ow.length - 1 - j], tw[tw.length - 1 - j]);
  return ow.join(" ");
}

export async function matchStandardText(books: Book[]): Promise<void> {
  try {
    const res = await fetch(SECOND);
    if (!res.ok) return;
    const text = readZipText(Buffer.from(await res.arrayBuffer()));

    // The second text lists books in Bible order, so the order its book codes first appear in matches our books.
    const codeOrder: string[] = [];
    const theirs = new Map<string, string>();
    for (const line of text.split(/\r?\n/)) {
      const m = /^([1-3A-Z][A-Z0-9]{2})\s+(\d+):(\d+)\s+(.*)$/.exec(line.trim());
      if (!m) continue;
      let idx = codeOrder.indexOf(m[1]);
      if (idx < 0) {
        codeOrder.push(m[1]);
        idx = codeOrder.length - 1;
      }
      theirs.set(`${idx}|${Number(m[2])}|${Number(m[3])}`, cleanTheirs(m[4]));
    }
    if (codeOrder.length < 66) return; // not the whole Bible: change nothing

    // Step 1: spellings, hyphens, spacing and wrong or missing words.
    const edits: { v: Verse; text: string }[] = [];
    books.forEach((b, bi) => {
      for (const c of b.chapters) {
        for (const v of c.verses) {
          let t = theirs.get(`${bi}|${c.number}|${v.number}`);
          if (!t) continue;
          // We show Psalm titles as headings, so take the title off the front of their verse 1.
          if (b.slug === "psalms" && v.number === 1) {
            const title = PSALM_TITLES[c.number];
            if (title) {
              if (!t.startsWith(title)) continue;
              t = t.slice(title.length).trim();
            }
          }
          if (v.text === t) continue;
          const ref = `${b.slug}|${c.number}|${v.number}`;
          const allowShout = ALL_CAPS_VERSES.has(ref);
          const allowNames = b.testament === "OT" || NT_LORD_VERSES.has(ref) || allowShout;
          const next = adopt(v.text, t, allowNames, allowShout);
          if (next !== v.text) edits.push({ v, text: next });
        }
      }
    });
    if (edits.length <= MAX_SPELLING_EDITS) for (const e of edits) e.v.text = e.text;

    // Step 2: LORD in capitals.
    books.forEach((b, bi) => {
      for (const c of b.chapters) {
        for (const v of c.verses) {
          if (b.testament !== "OT" && !NT_LORD_VERSES.has(`${b.slug}|${c.number}|${v.number}`)) continue;
          const t = theirs.get(`${bi}|${c.number}|${v.number}`);
          if (!t || !/\b(?:LORD|GOD|JEHOVAH)\b/.test(t)) continue;
          v.text = capitalize(v.text, t);
        }
      }
    });
  } catch {
    // Any problem: leave the text exactly as it is.
  }
}

/** The old name for this step, kept so the Bible loader doesn't need to change. */
export const applyCovenantCapitals = matchStandardText;

import { inflateRawSync } from "node:zlib";
import { loadBible } from "@/lib/bible";
import { PSALM_TITLES } from "@/lib/psalm-titles";

// Temporary helper for the hidden text-check pages. Not a page itself.
export const BASE = "m-1e2af0b928074665fc55fb42e5a024d3";
const SECOND = "https://ebible.org/Scriptures/eng-kjv2006_vpl.zip";
const CHUNK = 350;

export type Section = { slug: string; title: string; lines: string[] };
export type Result = {
  lines: number;
  codes: number;
  verses: number;
  same: number;
  differing: number;
  missingInTheirs: string[];
  missingInOurs: number;
  counts: { joins: number; words: number; punct: number; caps: number };
  sections: Section[];
};

function readZipText(buf: Buffer): string {
  let end = -1;
  for (let i = buf.length - 22; i >= 0; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      end = i;
      break;
    }
  }
  if (end < 0) throw new Error("the zip file's directory was not found");
  const count = buf.readUInt16LE(end + 10);
  let p = buf.readUInt32LE(end + 16);
  let best: { local: number; csize: number; method: number; size: number } | null = null;
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error("the zip file's directory could not be read");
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
  if (!best) throw new Error("no text file was found inside the zip file");
  const start = best.local + 30 + buf.readUInt16LE(best.local + 26) + buf.readUInt16LE(best.local + 28);
  const data = buf.subarray(start, start + best.csize);
  return (best.method === 0 ? data : inflateRawSync(data)).toString("utf8");
}

function norm(s: string): string {
  return s
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[¶#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanTheirs(s: string): string {
  return norm(
    s
      .replace(/\{[^}]*\}/g, " ")
      .replace(/<[^>]*>/g, " ")
      .replace(/\[(?:[HG])?\d+\]/g, " ")
      .replace(/[\[\]]/g, "")
  );
}

const NOT_LETTER = /[^A-Za-z0-9\u00C0-\u024F]/g;
const letters = (s: string) => s.replace(NOT_LETTER, "");
const stripEnds = (s: string) => s.replace(/^[^A-Za-z0-9\u00C0-\u024F]+|[^A-Za-z0-9\u00C0-\u024F]+$/g, "");

type Hunk = { o: string[]; t: string[] };

/** Word-by-word comparison: returns each stretch where the two verses differ. */
function hunks(a: string[], b: string[]): Hunk[] {
  const n = a.length;
  const m = b.length;
  const dp: Uint16Array[] = [];
  for (let i = 0; i <= n; i++) dp.push(new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const out: Hunk[] = [];
  let cur: Hunk | null = null;
  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) {
      if (cur) {
        out.push(cur);
        cur = null;
      }
      i++;
      j++;
    } else if (j < m && (i >= n || dp[i][j + 1] >= dp[i + 1][j])) {
      cur ??= { o: [], t: [] };
      cur.t.push(b[j]);
      j++;
    } else {
      cur ??= { o: [], t: [] };
      cur.o.push(a[i]);
      i++;
    }
  }
  if (cur) out.push(cur);
  return out;
}

type Kind = "joins" | "words" | "punct" | "caps";

function classify(o: string, t: string): Kind {
  if (letters(o) === letters(t)) {
    const joined = o.split(" ").length !== t.split(" ").length || /-/.test(o) !== /-/.test(t);
    return joined ? "joins" : "punct";
  }
  if (letters(o).toLowerCase() === letters(t).toLowerCase()) return "caps";
  return "words";
}

function chunked(slug: string, title: string, lines: string[]): Section[] {
  if (lines.length === 0) return [{ slug: `${slug}-1`, title: `${title} (none)`, lines: [] }];
  const out: Section[] = [];
  for (let k = 0; k * CHUNK < lines.length; k++) {
    out.push({ slug: `${slug}-${k + 1}`, title: `${title}, part ${k + 1}`, lines: lines.slice(k * CHUNK, (k + 1) * CHUNK) });
  }
  return out;
}

async function run(): Promise<Result> {
  const books = await loadBible();
  const res = await fetch(SECOND);
  if (!res.ok) throw new Error(`the second text could not be downloaded (${res.status})`);
  const text = readZipText(Buffer.from(await res.arrayBuffer()));

  const codeOrder: string[] = [];
  const theirs = new Map<string, string>();
  let lines = 0;
  for (const line of text.split(/\r?\n/)) {
    const m = /^([1-3A-Z][A-Z0-9]{2})\s+(\d+):(\d+)\s+(.*)$/.exec(line.trim());
    if (!m) continue;
    lines++;
    let idx = codeOrder.indexOf(m[1]);
    if (idx < 0) {
      codeOrder.push(m[1]);
      idx = codeOrder.length - 1;
    }
    theirs.set(`${idx}|${Number(m[2])}|${Number(m[3])}`, cleanTheirs(m[4]));
  }

  // How often each of our words is used, so each spelling can be shown as "differs in N of M uses".
  const freq = new Map<string, number>();
  for (const b of books) {
    for (const c of b.chapters) {
      for (const v of c.verses) {
        for (const w of norm(v.text).split(" ")) {
          const k = stripEnds(w);
          if (k) freq.set(k, (freq.get(k) ?? 0) + 1);
        }
      }
    }
  }

  const used = new Set<string>();
  const missingInTheirs: string[] = [];
  let verses = 0;
  let same = 0;
  let differing = 0;
  const pairMap = new Map<string, { kind: Kind; o: string; t: string; refs: string[] }>();
  const punct: string[] = [];
  const caps: string[] = [];
  const counts = { joins: 0, words: 0, punct: 0, caps: 0 };

  books.forEach((b, bi) => {
    for (const c of b.chapters) {
      for (const v of c.verses) {
        const key = `${bi}|${c.number}|${v.number}`;
        const ref = `${b.name} ${c.number}:${v.number}`;
        let t = theirs.get(key);
        if (t === undefined) {
          missingInTheirs.push(ref);
          continue;
        }
        used.add(key);
        verses++;
        // We show Psalm titles as headings, so take them off the front of their verse 1.
        if (bi === 18 && v.number === 1) {
          const title = PSALM_TITLES[c.number];
          if (title && t.startsWith(title)) t = t.slice(title.length).trim();
        }
        const o = norm(v.text);
        if (o === t) {
          same++;
          continue;
        }
        differing++;
        for (const h of hunks(o.split(" "), t.split(" "))) {
          const ho = h.o.join(" ");
          const ht = h.t.join(" ");
          const kind = classify(ho, ht);
          counts[kind]++;
          if (kind === "punct") punct.push(`${ref}   ${ho}  →  ${ht}`);
          else if (kind === "caps") caps.push(`${ref}   ${ho}  →  ${ht}`);
          else {
            const po = stripEnds(ho);
            const pt = stripEnds(ht);
            const k = `${kind}|${po}|${pt}`;
            const e = pairMap.get(k);
            if (e) e.refs.push(ref);
            else pairMap.set(k, { kind, o: po, t: pt, refs: [ref] });
          }
        }
      }
    }
  });

  const pairs = [...pairMap.values()];
  const multi = pairs
    .filter((p) => p.refs.length >= 2)
    .sort((x, y) => y.refs.length - x.refs.length || x.o.localeCompare(y.o))
    .map((p) => {
      const total = p.o && !p.o.includes(" ") ? freq.get(p.o) : undefined;
      const uses = total !== undefined ? `of ${total} uses` : "";
      return `[${p.kind}] ${p.o || "(nothing)"}  →  ${p.t || "(nothing)"}   differs ${p.refs.length} ${uses} | e.g. ${p.refs.slice(0, 2).join("; ")}`;
    });
  const singles = pairs
    .filter((p) => p.refs.length === 1)
    .map((p) => `[${p.kind}] ${p.refs[0]}   ${p.o || "(nothing)"}  →  ${p.t || "(nothing)"}`);

  const missingInOurs = [...theirs.keys()].filter((k) => !used.has(k)).length;
  const sections = [
    ...chunked("repeated", "Repeated differences (same change in several verses)", multi),
    ...chunked("single", "One-off differences", singles),
    ...chunked("punct", "Punctuation-only differences", punct),
    ...chunked("caps", "Capital-letter-only differences", caps),
  ];
  return { lines, codes: codeOrder.length, verses, same, differing, missingInTheirs, missingInOurs, counts, sections };
}

let memo: Promise<Result> | null = null;
export function getComparison(): Promise<Result> {
  memo ??= run();
  return memo;
}

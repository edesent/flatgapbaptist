/**
 * SAMPLE of the words of Jesus in red. This is a look-and-feel preview, not the finished feature.
 *
 * Only two chapters are marked so far: Matthew 5 and John 3. Each entry is keyed "book/chapter/verse".
 * The value is either "all" (the whole verse is red) or the words just before Jesus begins to speak
 * (everything after them is red). If those words are not found in the verse, nothing is made red.
 */
const RED: Record<string, string> = {};

// Matthew 5:3-48. The sermon begins in verse 2, so verses 1 and 2 stay black.
for (let v = 3; v <= 48; v++) RED[`matthew/5/${v}`] = "all";

// John 3. Nicodemus speaks in verses 2, 4 and 9, and John's own words begin again at verse 22.
RED["john/3/3"] = "unto him, ";
RED["john/3/5"] = "Jesus answered, ";
RED["john/3/10"] = "unto him, ";
for (const v of [6, 7, 8]) RED[`john/3/${v}`] = "all";
for (let v = 11; v <= 21; v++) RED[`john/3/${v}`] = "all";

/** Splits a verse into the black words and the red words. Returns null when the verse has no red. */
export function splitRed(key: string, text: string): { black: string; red: string } | null {
  const rule = RED[key];
  if (!rule) return null;
  if (rule === "all") return { black: "", red: text };
  const at = text.indexOf(rule);
  if (at < 0) return null;
  const cut = at + rule.length;
  return { black: text.slice(0, cut), red: text.slice(cut) };
}

/** True when any verse of this chapter has red words in it. */
export function chapterHasRed(book: string, chapter: number): boolean {
  const prefix = `${book}/${chapter}/`;
  return Object.keys(RED).some((k) => k.startsWith(prefix));
}

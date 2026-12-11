/**
 * The words of Jesus in red. This is the preview list, built up a little at a time.
 *
 * Each entry is keyed "book/chapter/verse". The value is one of:
 *   "all"                    the whole verse is red
 *   { words }                exactly these words are red, and the rest of the verse stays black
 *   "words just before"      everything after those words is red
 *   { after, until }         red begins after `after` and ends just before `until`
 * If the words given are not found in the verse exactly, nothing in that verse is made red.
 * Only colors are changed; the Bible text itself is never touched.
 */
type Rule = string | { words: string } | { after: string; until: string };

const RED: Record<string, Rule> = {};

// Matthew 3:15. John the Baptist and the narrator stay black.
RED["matthew/3/15"] = { after: "unto him, ", until: " Then he suffered him" };

// Matthew 4. The words Jesus spoke, in the order they come.
RED["matthew/4/4"] = { words: "It is written, Man shall not live by bread alone, but by every word that proceedeth out of the mouth of God." };
RED["matthew/4/7"] = { words: "It is written again, Thou shalt not tempt the Lord thy God." };
RED["matthew/4/10"] = { words: "Get thee hence, Satan: for it is written, Thou shalt worship the Lord thy God, and him only shalt thou serve." };
RED["matthew/4/17"] = { words: "Repent: for the kingdom of heaven is at hand." };
RED["matthew/4/19"] = { words: "Follow me, and I will make you fishers of men." };

// Matthew 5:3-48. The sermon begins in verse 2, so verses 1 and 2 stay black.
for (let v = 3; v <= 48; v++) RED[`matthew/5/${v}`] = "all";

// Matthew 6:1-34. The whole chapter is the words of Jesus.
for (let v = 1; v <= 34; v++) RED[`matthew/6/${v}`] = "all";

// Matthew 7:1-27. The sermon continues; verses 28 and 29 are the narrator's words and stay black.
for (let v = 1; v <= 27; v++) RED[`matthew/7/${v}`] = "all";

// Matthew 8. The words Jesus spoke, in the order they come.
RED["matthew/8/3"] = { words: "I will; be thou clean." };
RED["matthew/8/4"] = { words: "See thou tell no man; but go thy way, shew thyself to the priest, and offer the gift that Moses commanded, for a testimony unto them." };
RED["matthew/8/7"] = { words: "I will come and heal him." };
RED["matthew/8/10"] = { words: "Verily I say unto you, I have not found so great faith, no, not in Israel." };
RED["matthew/8/11"] = "all";
RED["matthew/8/12"] = "all";
RED["matthew/8/13"] = { words: "Go thy way; and as thou hast believed, so be it done unto thee." };
RED["matthew/8/20"] = { words: "The foxes have holes, and the birds of the air have nests; but the Son of man hath not where to lay his head." };
RED["matthew/8/22"] = { words: "Follow me; and let the dead bury their dead." };
RED["matthew/8/26"] = { words: "Why are ye fearful, O ye of little faith?" };
RED["matthew/8/32"] = { words: "Go." };

// John 3. Nicodemus speaks in verses 2, 4 and 9, and John's own words begin again at verse 22.
RED["john/3/3"] = "unto him, ";
RED["john/3/5"] = "Jesus answered, ";
RED["john/3/10"] = "unto him, ";
for (const v of [6, 7, 8]) RED[`john/3/${v}`] = "all";
for (let v = 11; v <= 21; v++) RED[`john/3/${v}`] = "all";

/** Splits a verse into the black words before, the red words, and the black words after. Returns null when the verse has no red. */
export function splitRed(key: string, text: string): { before: string; red: string; after: string } | null {
  const rule = RED[key];
  if (!rule) return null;
  if (rule === "all") return { before: "", red: text, after: "" };
  if (typeof rule === "string") {
    const at = text.indexOf(rule);
    if (at < 0) return null;
    const cut = at + rule.length;
    return { before: text.slice(0, cut), red: text.slice(cut), after: "" };
  }
  if ("words" in rule) {
    const at = text.indexOf(rule.words);
    if (at < 0) return null;
    return { before: text.slice(0, at), red: rule.words, after: text.slice(at + rule.words.length) };
  }
  const start = text.indexOf(rule.after);
  if (start < 0) return null;
  const from = start + rule.after.length;
  const end = text.indexOf(rule.until, from);
  if (end < 0) return null;
  return { before: text.slice(0, from), red: text.slice(from, end), after: text.slice(end) };
}

/** True when any verse of this chapter has red words in it. */
export function chapterHasRed(book: string, chapter: number): boolean {
  const prefix = `${book}/${chapter}/`;
  return Object.keys(RED).some((k) => k.startsWith(prefix));
}

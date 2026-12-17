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
type Rule = string | { words: string } | { after: string; until: string } | { parts: string[] };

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

// Matthew 9. The words Jesus spoke, in the order they come.
RED["matthew/9/2"] = { words: "Son, be of good cheer; thy sins be forgiven thee." };
RED["matthew/9/4"] = { words: "Wherefore think ye evil in your hearts?" };
RED["matthew/9/5"] = "all";
// Verse 6 has two red parts; the words in parentheses are the narrator's and stay black.
RED["matthew/9/6"] = { parts: ["But that ye may know that the Son of man hath power on earth to forgive sins,", "Arise, take up thy bed, and go unto thine house."] };
RED["matthew/9/9"] = { words: "Follow me." };
RED["matthew/9/12"] = { words: "They that be whole need not a physician, but they that are sick." };
RED["matthew/9/13"] = "all";
RED["matthew/9/15"] = { words: "Can the children of the bridechamber mourn, as long as the bridegroom is with them? but the days will come, when the bridegroom shall be taken from them, and then shall they fast." };
RED["matthew/9/16"] = "all";
RED["matthew/9/17"] = "all";
RED["matthew/9/22"] = { words: "Daughter, be of good comfort; thy faith hath made thee whole." };
RED["matthew/9/24"] = { words: "Give place: for the maid is not dead, but sleepeth." };
RED["matthew/9/28"] = { words: "Believe ye that I am able to do this?" };
RED["matthew/9/29"] = { words: "According to your faith be it unto you." };
RED["matthew/9/30"] = { words: "See that no man know it." };
RED["matthew/9/37"] = { words: "The harvest truly is plenteous, but the labourers are few;" };
RED["matthew/9/38"] = "all";

// Matthew 10. Verse 5 begins with the narrator; verses 6 through 42 are all the words of Jesus.
RED["matthew/10/5"] = { words: "Go not into the way of the Gentiles, and into any city of the Samaritans enter ye not:" };
for (let v = 6; v <= 42; v++) RED[`matthew/10/${v}`] = "all";

// Matthew 11. Verses 1-3 and 20 are the narrator's and stay black.
RED["matthew/11/4"] = { words: "Go and shew John again those things which ye do hear and see:" };
for (let v = 5; v <= 6; v++) RED[`matthew/11/${v}`] = "all";
RED["matthew/11/7"] = { words: "What went ye out into the wilderness to see? A reed shaken with the wind?" };
for (let v = 8; v <= 19; v++) RED[`matthew/11/${v}`] = "all";
for (let v = 21; v <= 24; v++) RED[`matthew/11/${v}`] = "all";
RED["matthew/11/25"] = { words: "I thank thee, O Father, Lord of heaven and earth, because thou hast hid these things from the wise and prudent, and hast revealed them unto babes." };
for (let v = 26; v <= 30; v++) RED[`matthew/11/${v}`] = "all";

// Matthew 12. The words Jesus spoke, in the order they come.
RED["matthew/12/3"] = { words: "Have ye not read what David did, when he was an hungred, and they that were with him;" };
for (let v = 4; v <= 8; v++) RED[`matthew/12/${v}`] = "all";
RED["matthew/12/11"] = { words: "What man shall there be among you, that shall have one sheep, and if it fall into a pit on the sabbath day, will he not lay hold on it, and lift it out?" };
RED["matthew/12/12"] = "all";
RED["matthew/12/13"] = { words: "Stretch forth thine hand." };
RED["matthew/12/25"] = { words: "Every kingdom divided against itself is brought to desolation; and every city or house divided against itself shall not stand:" };
for (let v = 26; v <= 37; v++) RED[`matthew/12/${v}`] = "all";
RED["matthew/12/39"] = { words: "An evil and adulterous generation seeketh after a sign; and there shall no sign be given to it, but the sign of the prophet Jonas:" };
for (let v = 40; v <= 45; v++) RED[`matthew/12/${v}`] = "all";
RED["matthew/12/48"] = { words: "Who is my mother? and who are my brethren?" };
RED["matthew/12/49"] = { words: "Behold my mother and my brethren!" };
RED["matthew/12/50"] = "all";

/** Like splitRed, but returns the verse as a list of pieces, each marked red or black. Handles verses with two or more red parts. Returns null when the verse has no red. */
export function redSegments(key: string, text: string): { text: string; red: boolean }[] | null {
  const rule = RED[key];
  if (rule && typeof rule === "object" && "parts" in rule) {
    const out: { text: string; red: boolean }[] = [];
    let pos = 0;
    for (const part of rule.parts) {
      const at = text.indexOf(part, pos);
      if (at < 0) return null;
      if (at > pos) out.push({ text: text.slice(pos, at), red: false });
      out.push({ text: part, red: true });
      pos = at + part.length;
    }
    if (pos < text.length) out.push({ text: text.slice(pos), red: false });
    return out;
  }
  const s = splitRed(key, text);
  if (!s) return null;
  return [
    { text: s.before, red: false },
    { text: s.red, red: true },
    { text: s.after, red: false },
  ].filter((p) => p.text);
}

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
  if ("parts" in rule) return null;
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

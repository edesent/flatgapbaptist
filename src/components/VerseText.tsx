/**
 * Words printed entirely in capitals are set in slightly smaller capitals, as in a printed KJV. That covers God's covenant name
 * (LORD, and GOD or JEHOVAH where they stand for it) and inscriptions such as HOLINESS TO THE LORD or I AM THAT I AM.
 * A whole stretch of capital words is treated as one piece, so every letter in it is the same size.
 */
const NAMES = /\b((?:[A-Z]{2,}|I(?=[ ]+[A-Z]{2,}))(?:[ ,;:'\u2019-]+(?:[A-Z]{2,}|[A-Z](?=[ ,;:'\u2019-]+[A-Z]{2,})))*)\b/;

export function withNames(s: string) {
  return s.split(NAMES).map((piece, j) =>
    j % 2 === 1 ? (
      <span key={j} style={{ fontSize: "0.85em", letterSpacing: "0.03em" }}>
        {piece}
      </span>
    ) : (
      piece
    ),
  );
}

/** One verse's words. Words the King James translators added (shown in square brackets in the source) are set in italics, as in a printed KJV. */
export default function VerseText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]*\])/).map((part, i) =>
        part.startsWith("[") && part.endsWith("]") ? <em key={i}>{withNames(part.slice(1, -1))}</em> : <span key={i}>{withNames(part)}</span>,
      )}
    </>
  );
}

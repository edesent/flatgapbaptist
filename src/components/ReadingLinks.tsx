import Link from "next/link";
import type { PlanDay } from "@/lib/reading-plan";

/**
 * One day's reading as links: "Genesis 1, 2, 3". Each chapter number opens that day's combined
 * reading page, scrolled to where that chapter starts. On the day that holds several one-chapter
 * books together (2 John, 3 John and Jude), the book name itself is the link and the "1" is left
 * off: "2 John · 3 John · Jude".
 */
export default function ReadingLinks({ day }: { day: PlanDay }) {
  const several = day.parts.length > 1;
  const to = (slug: string, chapter: number) => `/reading-plan/day/${day.day}#${slug}-${chapter}`;
  return (
    <>
      {day.parts.map((p, i) => (
        <span key={`${p.slug}-${p.chapters[0]}`}>
          {i > 0 && " · "}
          {several && p.chapters.length === 1 && p.chapters[0] === 1 ? (
            <Link href={to(p.slug, 1)} className="link font-bold">
              {p.name}
            </Link>
          ) : (
            <>
              {p.chapters.length === 1 && p.name === "Psalms" ? "Psalm" : p.name}{" "}
              {p.chapters.map((c, j) => (
                <span key={c}>
                  {j > 0 && ", "}
                  <Link href={to(p.slug, c)} className="link font-bold">
                    {c}
                  </Link>
                </span>
              ))}
            </>
          )}
        </span>
      ))}
    </>
  );
}

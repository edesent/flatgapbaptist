import Link from "next/link";
import type { PlanDay } from "@/lib/reading-plan";

/** One day's reading as links: "Genesis 1, 2, 3" with each chapter number opening that chapter. */
export default function ReadingLinks({ day }: { day: PlanDay }) {
  return (
    <>
      {day.parts.map((p, i) => (
        <span key={`${p.slug}-${p.chapters[0]}`}>
          {i > 0 && " · "}
          {p.chapters.length === 1 && p.name === "Psalms" ? "Psalm" : p.name}{" "}
          {p.chapters.map((c, j) => (
            <span key={c}>
              {j > 0 && ", "}
              <Link href={`/bible/${p.slug}/${c}`} className="link font-bold">
                {c}
              </Link>
            </span>
          ))}
        </span>
      ))}
    </>
  );
}

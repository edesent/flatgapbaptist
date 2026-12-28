import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DayDone from "@/components/DayDone";
import DayTime from "@/components/DayTime";
import RedLetterToggle from "@/components/RedLetterToggle";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import VerseText from "@/components/VerseText";
import { planDayNotes } from "@/content/plan-notes";
import { chapterName, loadBible } from "@/lib/bible";
import { dayKey, dayLabel } from "@/lib/plan-date";
import { PSALM_TITLES } from "@/lib/psalm-titles";
import { chapterHasRed, redSegments } from "@/lib/red-letter";
import { PLAN_DAYS, buildPlan, partLabel, type PlanDay } from "@/lib/reading-plan";

// One page for each of the 365 days; anything else is a "not found" page.
export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: PLAN_DAYS }, (_, i) => ({ day: String(i + 1) }));
}

type Params = Promise<{ day: string }>;

let planCache: PlanDay[] | null = null;

async function load(params: Params) {
  const n = Number((await params).day);
  if (!Number.isInteger(n) || n < 1 || n > PLAN_DAYS) return null;
  const books = await loadBible();
  planCache ??= buildPlan(books);
  return { n, books, plan: planCache };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const found = await load(params);
  if (!found) return {};
  const d = found.plan[found.n - 1];
  const several = d.parts.length > 1;
  return {
    title: `${dayLabel(found.n)} reading: ${d.parts.map((p) => partLabel(p, several)).join(" · ")}`,
    description: "A day of the Read the Bible in a Year plan, all the chapters together.",
    robots: { index: false }, // the chapters themselves are on the site already
  };
}

/** One day of the Bible-in-a-year plan, with all of that day's chapters together in one continuous reading. */
export default async function ReadingDayPage({ params }: { params: Params }) {
  const found = await load(params);
  if (!found) notFound();
  const { n, books, plan } = found;
  const d = plan[n - 1];
  const several = d.parts.length > 1;
  const summary = d.parts.map((p) => partLabel(p, several)).join(" · ");
  const hasRed = d.parts.some((p) => p.chapters.some((c) => chapterHasRed(p.slug, c)));
  const prev = n > 1 ? plan[n - 2] : null;
  const next = n < PLAN_DAYS ? plan[n] : null;

  const chapters = d.parts.flatMap((p) => {
    const book = books.find((b) => b.slug === p.slug);
    return p.chapters.flatMap((num) => {
      const chapter = book?.chapters.find((c) => c.number === num);
      return book && chapter ? [{ book, chapter, bare: several && book.chapters.length === 1 }] : [];
    });
  });

  return (
    <>
      {/* The words of Jesus are a deep red that stays easy to read on the page. The button on the page switches them to plain black. */}
      <style>{`.jesus { color: #9a1b1b; } html[data-red="off"] .jesus { color: inherit; }`}</style>
      <SiteHeader />
      <section className="wrap pt-10 pb-16 md:pt-14 md:pb-24">
        <p className="kicker">
          <Link href="/reading-plan" className="hover:text-brick">
            Read the Bible in a Year
          </Link>
          {" · "}
          {dayLabel(n)}
        </p>
        <h1 className="mt-3 font-display text-[2.4rem] leading-[1.02] md:text-[3.4rem]">{summary}</h1>
        <p className="mt-4 max-w-[40rem] font-sans text-[1.05rem] leading-relaxed text-ink-soft">
          The reading for {dayLabel(n)}, all together. God’s Word is worth investing time in every day!{" "}
          <DayTime note={planDayNotes[dayKey(n)] ?? null} dateKey={dayKey(n)} /> Read straight down the page, and check off the button
          at the end.
        </p>

        {hasRed && (
          <div className="mt-6 max-w-[40rem]">
            <RedLetterToggle />
          </div>
        )}

        <div className="mt-8 max-w-[40rem]">
          {chapters.map(({ book, chapter, bare }, idx) => (
            <article
              key={`${book.slug}-${chapter.number}`}
              id={`${book.slug}-${chapter.number}`}
              className={`scroll-mt-6 ${idx > 0 ? "mt-14 border-t border-rule pt-10" : ""}`}
            >
              <h2 className="font-display text-[1.9rem] leading-tight md:text-[2.4rem]">
                <Link href={`/bible/${book.slug}/${chapter.number}`} className="hover:text-brick">
                  {bare ? book.name : `${chapterName(book.name)} ${chapter.number}`}
                </Link>
              </h2>
              {book.slug === "psalms" && PSALM_TITLES[chapter.number] && (
                <p className="mt-3 text-[1.1rem] italic leading-[1.6] text-ink-soft md:text-[1.2rem]">{PSALM_TITLES[chapter.number]}</p>
              )}
              <div className="mt-5">
                {chapter.verses.map((v) => {
                  const split = redSegments(`${book.slug}/${chapter.number}/${v.number}`, v.text);
                  return (
                    <p key={v.number} className="py-1 text-[1.2rem] leading-[1.75] md:text-[1.3rem]">
                      <sup className="mr-1.5 font-sans text-[0.7rem] font-bold text-brick">{v.number}</sup>
                      {split ? (
                        <>
                          {split.map((piece, i) =>
                            piece.red ? (
                              <span key={i} className="jesus">
                                <VerseText text={piece.text} />
                              </span>
                            ) : (
                              <VerseText key={i} text={piece.text} />
                            ),
                          )}
                        </>
                      ) : (
                        <VerseText text={v.text} />
                      )}
                    </p>
                  );
                })}
              </div>
            </article>
          ))}
        </div>

        {/* ---------- the end of the day's reading ---------- */}
        <div className="mt-14 max-w-[40rem] border-l-4 border-brick bg-paper-deep p-6 md:p-8">
          <h2 className="font-display text-[1.8rem] leading-tight md:text-[2.2rem]">That is the reading for {dayLabel(n)}</h2>
          <p className="mt-2 text-[1.15rem] leading-relaxed">{summary}</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <DayDone day={n} />
            <Link href="/reading-plan" className="btn btn-ghost">
              Back to the plan
            </Link>
            <Link href="/bible" className="btn btn-ghost">
              King James Bible
            </Link>
          </div>
        </div>

        <nav aria-label="Days" className="mt-10 flex max-w-[40rem] items-start justify-between gap-4 border-t border-rule pt-6 font-sans text-[1rem] font-semibold">
          {prev ? (
            <Link href={`/reading-plan/day/${n - 1}`} className="link">
              ← Day before: {dayLabel(n - 1)}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/reading-plan/day/${n + 1}`} className="link text-right">
              Day after: {dayLabel(n + 1)} →
            </Link>
          ) : (
            <Link href="/reading-plan/day/1" className="link text-right">
              Day after: {dayLabel(1)} →
            </Link>
          )}
        </nav>
      </section>
      <SiteFooter />
    </>
  );
}

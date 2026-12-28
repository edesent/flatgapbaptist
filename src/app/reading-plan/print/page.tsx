import type { Metadata } from "next";
import PrintButton from "@/components/PrintButton";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { loadBible } from "@/lib/bible";
import { MONTH_NAMES, daysInMonth, firstDayOfMonth } from "@/lib/plan-date";
import { buildPlan, partLabel, type PlanDay } from "@/lib/reading-plan";

export const metadata: Metadata = {
  title: "Print the Bible in a Year plan",
  description: "A printable Read the Bible in a Year sheet from Flat Gap Baptist Church, with a box to check off each day.",
  alternates: { canonical: "/reading-plan/print" },
  robots: { index: false },
};

/** The two printed sheets: January to June on the first, July to December on the second. */
const SHEETS = [
  { title: "January to June", months: [1, 2, 3, 4, 5, 6] },
  { title: "July to December", months: [7, 8, 9, 10, 11, 12] },
];

/**
 * On paper, each sheet is built to be folded in half: the fold falls exactly halfway down the paper,
 * in a clear gap between the first row of three months and the second row. To make that exact, the
 * printed sizes are fixed rather than left to the browser. US Letter paper, half-inch margins:
 * the page's printable area is 10 inches tall, so the top half is exactly 5 inches (title and
 * January-March, say), and the bottom half starts at the 5-inch line, which is the middle of the paper.
 * Each month is a heading of 13pt plus 31 lines of 9.5pt, so a month is at most 307.5pt (4.27 inches).
 * That leaves about 0.4 inch of clear paper on each side of the fold.
 */
const PRINT_CSS = `
@page { size: letter; margin: 0.5in; }
@media print {
  header, footer, .no-print { display: none !important; }
  .print-root { max-width: none !important; width: 100% !important; margin: 0 !important; padding: 0 !important; }
  .sheet { margin: 0 !important; break-after: page; }
  .sheet:last-child { break-after: auto; }
  .half { box-sizing: border-box; overflow: hidden; margin: 0 !important; }
  .half-top { height: 5in; }
  .half-bottom { height: 4.95in; padding-top: 18pt; border-top: 0.75pt dotted #999; }
  .sheet-title { height: 24pt; margin: 0 0 3pt !important; overflow: hidden; }
  .sheet-title h2 { font-size: 12pt !important; line-height: 14pt !important; margin: 0 !important; }
  .sheet-title p { font-size: 8pt !important; line-height: 10pt !important; margin: 0 !important; }
  .months { display: grid !important; grid-template-columns: repeat(3, 1fr) !important; column-gap: 14pt !important; row-gap: 0 !important; margin: 0 !important; }
  .month h3 { height: 13pt; margin: 0 !important; font-size: 10pt !important; line-height: 13pt !important; box-sizing: border-box; border-bottom: 1.5pt solid #000 !important; }
  .month ul { margin: 0 !important; padding: 0 !important; }
  .month li { display: flex !important; gap: 3pt !important; height: 10pt; box-sizing: border-box; margin: 0 !important; padding: 0 !important; font-size: 8pt !important; line-height: 9.5pt !important; white-space: nowrap; overflow: hidden; border-bottom: 0.4pt solid #bbb !important; }
  .month li .num { width: 11pt !important; text-align: right; flex-shrink: 0; }
}
`;

const labelOf = (d: PlanDay) => d.parts.map((p) => partLabel(p, d.parts.length > 1)).join(" · ");

/** A printable plan on two sheets of paper, a box to check beside each day. Each sheet folds in half between its two rows of months. */
export default async function ReadingPlanPrintPage() {
  const plan = buildPlan(await loadBible());

  const monthBlock = (month: number) => {
    const first = firstDayOfMonth(month);
    const count = daysInMonth(month);
    return (
      <div key={month} className="month">
        <h3 className="border-b-2 border-ink font-display text-[1.3rem]">{MONTH_NAMES[month - 1]}</h3>
        <ul className="font-sans text-[1rem] leading-snug">
          {plan.slice(first - 1, first - 1 + count).map((d, k) => (
            <li key={d.day} className="flex gap-2 border-b border-rule py-1">
              <span aria-hidden="true">☐</span>
              <span className="num w-6 shrink-0 text-right font-bold">{k + 1}</span>
              <span>{labelOf(d)}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <>
      <style>{PRINT_CSS}</style>
      <SiteHeader />
      <section className="wrap print-root pt-10 pb-14">
        <div className="no-print">
          <p className="kicker">
            <a href="/bible" className="hover:underline">
              God’s Word
            </a>
          </p>
          <h1 className="mt-3 font-display text-[2.2rem] leading-tight md:text-[3rem]">Print the plan</h1>
          <p className="mt-4 max-w-[40rem] text-[1.1rem] leading-relaxed">
            This prints on two sheets of paper, in order: <strong>January through June</strong> on the first sheet and{" "}
            <strong>July through December</strong> on the second. (This also works nicely for the front and back of one sheet.) Each
            day has a box to check off. If you would rather keep your place on the screen, use the{" "}
            <a href="/reading-plan" className="link">
              plan page
            </a>{" "}
            instead. Keeping a folded sheet in your personal Bible will help you track the daily readings without having to always use
            your device.
          </p>
          <p className="mt-4 max-w-[40rem] text-[1.1rem] leading-relaxed">
            <strong>For best results:</strong> print on letter-size paper (8½ by 11 inches) at 100%, which your printer may call
            “Actual size”, and not “Fit to page”. The fold goes straight across the middle, in the gap between the top three months and
            the bottom three.
          </p>
          <p className="mt-6">
            <PrintButton />
          </p>
        </div>

        {SHEETS.map((sheet) => (
          <div key={sheet.title} className="sheet mt-12">
            <div className="half half-top">
              <div className="sheet-title">
                <h2 className="font-display text-[1.8rem] leading-tight">Flat Gap Baptist Church: Read the Bible in a Year</h2>
                <p className="mt-1 font-sans text-[0.95rem] text-ink-soft">Read the complete Holy Bible in 365 days, from Genesis to Revelation, in order. {sheet.title}.</p>
              </div>
              {/* Months fill each row from left to right: January, February, March, then April, May, June. */}
              <div className="months mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">{sheet.months.slice(0, 3).map(monthBlock)}</div>
            </div>
            <div className="half half-bottom">
              <div className="months mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">{sheet.months.slice(3, 6).map(monthBlock)}</div>
            </div>
          </div>
        ))}
      </section>
      <SiteFooter />
    </>
  );
}

import type { Metadata } from "next";
import PrintButton from "@/components/PrintButton";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { loadBible } from "@/lib/bible";
import { MONTH_NAMES, daysInMonth, firstDayOfMonth } from "@/lib/plan-date";
import { buildPlan, partLabel } from "@/lib/reading-plan";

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

/** A printable plan on two sheets of paper, a box to check beside each day. */
export default async function ReadingPlanPrintPage() {
  const plan = buildPlan(await loadBible());
  return (
    <>
      {/* On paper: leave off the site's top and bottom bars and the buttons, use small margins, and start the second sheet on a new page. */}
      <style>{`@page { size: letter; margin: 0.5in; } @media print { header, footer, .no-print { display: none !important; } .sheet { break-after: page; } .sheet:last-child { break-after: auto; } }`}</style>
      <SiteHeader />
      <section className="wrap pt-10 pb-14 print:max-w-none print:p-0">
        <div className="no-print">
          <p className="kicker">God’s Word</p>
          <h1 className="mt-3 font-display text-[2.2rem] leading-tight md:text-[3rem]">Print the plan</h1>
          <p className="mt-4 max-w-[40rem] text-[1.1rem] leading-relaxed">
            This prints on two sheets of paper, in order: <strong>January through June</strong> on the first sheet and{" "}
            <strong>July through December</strong> on the second. Each day has a box to check off. If you would rather keep your place
            on the screen, use the{" "}
            <a href="/reading-plan" className="link">
              plan page
            </a>{" "}
            instead.
          </p>
          <p className="mt-6">
            <PrintButton />
          </p>
        </div>

        {SHEETS.map((sheet) => (
          <div key={sheet.title} className="sheet mt-12 print:mt-0">
            <h2 className="font-display text-[1.8rem] leading-tight print:text-[15pt]">Flat Gap Baptist Church: Read the Bible in a Year</h2>
            <p className="mt-1 font-sans text-[0.95rem] text-ink-soft print:mt-0 print:text-[9pt]">
              King James Bible, Genesis to Revelation. {sheet.title}.
            </p>
            {/* Months fill each row from left to right: January, February, March, then April, May, June. */}
            <div className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 print:mt-2 print:grid-cols-3 print:gap-x-4 print:gap-y-3">
              {sheet.months.map((month) => {
                const first = firstDayOfMonth(month);
                const count = daysInMonth(month);
                return (
                  <div key={month} className="break-inside-avoid">
                    <h3 className="border-b-2 border-ink font-display text-[1.3rem] print:text-[10pt]">{MONTH_NAMES[month - 1]}</h3>
                    <ul className="font-sans text-[1rem] leading-snug print:text-[8pt] print:leading-[1.15]">
                      {plan.slice(first - 1, first - 1 + count).map((d, k) => (
                        <li key={d.day} className="flex gap-2 border-b border-rule py-1 print:gap-1 print:py-0">
                          <span aria-hidden="true">☐</span>
                          <span className="w-6 shrink-0 text-right font-bold print:w-4">{k + 1}</span>
                          <span>{d.parts.map((p) => partLabel(p, d.parts.length > 1)).join(" · ")}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </section>
      <SiteFooter />
    </>
  );
}

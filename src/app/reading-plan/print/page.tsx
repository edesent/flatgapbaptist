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

/** A printable sheet of the whole plan, a box to check beside each day. */
export default async function ReadingPlanPrintPage() {
  const plan = buildPlan(await loadBible());
  return (
    <>
      {/* On paper, leave off the site's top bar, bottom bar and the buttons. */}
      <style>{`@media print { header, footer, .no-print { display: none !important; } }`}</style>
      <SiteHeader />
      <section className="wrap pt-10 pb-14 print:pt-0 print:pb-0">
        <div className="no-print">
          <p className="kicker">God’s Word</p>
          <h1 className="mt-3 font-display text-[2.2rem] leading-tight md:text-[3rem]">Print the plan</h1>
          <p className="mt-4 max-w-[40rem] text-[1.1rem] leading-relaxed">
            This prints on two sheets of paper, with a box beside each day to check off. If you would rather keep your place on the
            screen, use the{" "}
            <a href="/reading-plan" className="link">
              plan page
            </a>{" "}
            instead.
          </p>
          <p className="mt-6">
            <PrintButton />
          </p>
        </div>

        <h2 className="mt-12 font-display text-[1.8rem] leading-tight print:mt-0 print:text-[16pt]">
          Flat Gap Baptist Church: Read the Bible in a Year
        </h2>
        <p className="mt-1 font-sans text-[0.95rem] text-ink-soft print:text-[9pt]">King James Bible, Genesis to Revelation. January 1 to December 31.</p>

        <div className="mt-6 columns-1 gap-x-10 sm:columns-2 lg:columns-3 print:mt-3 print:columns-3 print:gap-x-6">
          {MONTH_NAMES.map((name, i) => {
            const month = i + 1;
            const first = firstDayOfMonth(month);
            const count = daysInMonth(month);
            return (
              <div key={name} className="mb-6 break-inside-avoid print:mb-3">
                <h3 className="border-b-2 border-ink font-display text-[1.3rem] print:text-[11pt]">{name}</h3>
                <ul className="font-sans text-[1rem] leading-snug print:text-[8.5pt] print:leading-[1.3]">
                  {plan.slice(first - 1, first - 1 + count).map((d, k) => (
                    <li key={d.day} className="flex gap-2 border-b border-rule py-1 print:py-[1px]">
                      <span aria-hidden="true">☐</span>
                      <span className="w-6 shrink-0 text-right font-bold">{k + 1}</span>
                      <span>{d.parts.map(partLabel).join(" · ")}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
      <SiteFooter />
    </>
  );
}

import type { Metadata } from "next";
import DayNote from "@/components/DayNote";
import ReadingPlan from "@/components/ReadingPlan";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { loadBible } from "@/lib/bible";
import { buildPlan } from "@/lib/reading-plan";

export const metadata: Metadata = {
  title: "Read the Bible in a Year",
  description: "Read the whole King James Bible in a year, from Genesis to Revelation, with a daily reading starting January 1. From Flat Gap Baptist Church.",
  alternates: { canonical: "/reading-plan" },
};

/** The Bible-in-a-year plan: one set calendar, January 1 through December 31, front to back. */
export default async function ReadingPlanPage() {
  const plan = buildPlan(await loadBible());
  return (
    <>
      <SiteHeader />
      <section className="wrap pt-12 pb-16 md:pt-16 md:pb-24">
        <p className="kicker">
          <a href="/bible" className="hover:underline">
            God’s Word
          </a>
        </p>
        <h1 className="mt-3 font-display text-[2.6rem] leading-[1.02] md:text-[4rem]">Read the Bible in a Year</h1>
        <div className="mt-6 max-w-[40rem] space-y-4 text-[1.15rem] leading-relaxed">
          <p>
            Read the whole King James Bible in 365 days, from Genesis to Revelation, in order. The plan starts on January 1 with
            Genesis 1 and ends on December 31 with Revelation 22.
          </p>
          <p>
            Everyone reads the same chapters on the same day, so we can read together as a church. Most of us will only need around
            15 to 20 minutes every day to read this amount.
            <DayNote /> We should also spend additional time talking with God and meditating on
            His Word as often as possible. God is pleased when we put Him first!
          </p>
        </div>
        <ReadingPlan plan={plan} />
        <p className="mt-12 max-w-[40rem] font-sans text-[0.9rem] leading-snug text-ink-soft">
          If you fall behind, don’t give up. Just pick up with today’s reading, and catch up on the days you missed when you can.
        </p>
      </section>
      <SiteFooter />
    </>
  );
}

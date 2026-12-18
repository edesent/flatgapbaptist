"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ReadingLinks from "@/components/ReadingLinks";
import { MONTH_NAMES, easternToday, planDayNumber, type CalendarDay } from "@/lib/plan-date";
import type { PlanDay } from "@/lib/reading-plan";

/** Today's chapters from the "Read the Bible in a year" plan, for the home page. Rolls over at midnight Eastern. */
export default function HomeReading({ plan }: { plan: PlanDay[] }) {
  const [today, setToday] = useState<CalendarDay | null>(null);

  useEffect(() => {
    const tick = () => setToday(easternToday());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  if (!today) return <p className="mt-8 font-sans text-ink-soft">Loading today’s reading…</p>;

  const n = planDayNumber(today.month, today.day);

  return (
    <div className="mx-auto mt-8 max-w-[40rem]">
      <p className="font-sans text-[0.95rem] font-semibold text-ink-soft">
        {MONTH_NAMES[today.month - 1]} {today.day}
      </p>
      {n ? (
        <>
          <p className="mt-4 text-[1.5rem] leading-relaxed md:text-[1.9rem]">
            <ReadingLinks day={plan[n - 1]} />
          </p>
          <p className="mt-6">
            <Link href={`/reading-plan/day/${n}`} className="btn">
              Read all of today’s chapters together
            </Link>
          </p>
        </>
      ) : (
        <p className="mt-4 text-[1.3rem] leading-relaxed">Today is Leap Day, so there is no new reading. It is a good day to catch up.</p>
      )}
    </div>
  );
}

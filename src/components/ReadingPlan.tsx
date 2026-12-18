"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ReadingLinks from "@/components/ReadingLinks";
import { MONTH_NAMES, dayLabel, daysInMonth, doneKey, easternToday, firstDayOfMonth, planDayNumber, type CalendarDay } from "@/lib/plan-date";
import type { PlanDay } from "@/lib/reading-plan";

/**
 * The full "Read the Bible in a year" plan: today's reading at the top, then every month with
 * every day. A visitor can tap the box beside a day to mark it done. Checkmarks are kept only in
 * that visitor's own browser (nobody else sees them, and nothing is sent anywhere).
 */
export default function ReadingPlan({ plan }: { plan: PlanDay[] }) {
  const [today, setToday] = useState<CalendarDay | null>(null);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [ready, setReady] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    const t = easternToday();
    setToday(t);
    try {
      const raw = localStorage.getItem(doneKey(t.year));
      if (raw) {
        const list = JSON.parse(raw);
        if (Array.isArray(list)) setDone(new Set(list.filter((n) => Number.isInteger(n) && n >= 1 && n <= plan.length)));
      }
    } catch {
      // Saved checkmarks can't be read (private browsing, for example): start with none.
    }
    setReady(true);
  }, [plan.length]);

  const save = (next: Set<number>) => {
    setDone(next);
    if (!today) return;
    try {
      localStorage.setItem(doneKey(today.year), JSON.stringify([...next]));
    } catch {
      // Can't save here: the checkmarks still work until the page is closed.
    }
  };

  const toggle = (n: number) => {
    const next = new Set(done);
    if (next.has(n)) next.delete(n);
    else next.add(n);
    save(next);
  };

  const todayNum = today ? planDayNumber(today.month, today.day) : null;
  const isLeapDay = today !== null && today.month === 2 && today.day === 29;

  return (
    <div>
      {/* ---------- today ---------- */}
      <div className="mt-10 border-l-4 border-brick bg-paper-deep p-6 md:p-8">
        <p className="kicker">{today ? `${MONTH_NAMES[today.month - 1]} ${today.day}` : "Today"}</p>
        <h2 className="mt-2 font-display text-[2rem] leading-tight md:text-[2.5rem]">Today’s reading</h2>
        {todayNum ? (
          <>
            <p className="mt-4 text-[1.5rem] leading-relaxed md:text-[1.9rem]">
              <ReadingLinks day={plan[todayNum - 1]} />
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href={`/reading-plan/day/${todayNum}`} className="btn">
                Read all of today’s chapters together
              </Link>
              <button
                type="button"
                onClick={() => toggle(todayNum)}
                aria-pressed={done.has(todayNum)}
                className="btn btn-ghost"
              >
                {done.has(todayNum) ? "✓ Done for today. Tap to undo" : "Mark today done"}
              </button>
            </div>
          </>
        ) : isLeapDay ? (
          <p className="mt-4 text-[1.3rem] leading-relaxed">
            Today is Leap Day, so there is no new reading. It is a good day to catch up on anything you missed, or to read a favorite
            chapter again.
          </p>
        ) : (
          <p className="mt-4 text-[1.2rem] text-ink-soft">Finding today’s reading…</p>
        )}
      </div>

      {/* ---------- progress and tools ---------- */}
      <div className="mt-8 font-sans text-[1.05rem] leading-relaxed">
        {ready && (
          <p className="font-bold">
            {done.size === 0 ? "No days marked yet." : `${done.size} of ${plan.length} days marked done.`}
          </p>
        )}
        <p className="mt-2 text-ink-soft">
          Your checkmarks are kept only on this phone or computer. Nobody else can see them, and they are not saved anywhere else.
        </p>
        <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="/reading-plan/print" className="link font-bold">
            Print the plan →
          </a>
          {ready && done.size > 0 &&
            (confirmClear ? (
              <span className="flex flex-wrap items-center gap-3">
                <span>Clear all your checkmarks?</span>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    save(new Set());
                    setConfirmClear(false);
                  }}
                >
                  Yes, clear them
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => setConfirmClear(false)}>
                  No, keep them
                </button>
              </span>
            ) : (
              <button type="button" className="link font-bold" onClick={() => setConfirmClear(true)}>
                Clear my checkmarks
              </button>
            ))}
        </p>
      </div>

      {/* ---------- every month ---------- */}
      <div className="mt-10 divide-y divide-rule border-y border-rule">
        {MONTH_NAMES.map((name, i) => {
          const month = i + 1;
          const first = firstDayOfMonth(month);
          const count = daysInMonth(month);
          let doneInMonth = 0;
          for (let n = first; n < first + count; n++) if (done.has(n)) doneInMonth++;
          return (
            // The key changes once today is known, so the current month opens by itself.
            <details key={`${month}-${today?.month ?? 0}`} open={today ? today.month === month : month === 1} className="py-2">
              <summary className="flex cursor-pointer list-none items-baseline gap-3 py-3 font-display text-[1.7rem] md:text-[2rem] [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true" className="text-brick">
                  ▾
                </span>
                <span>{name}</span>
                {ready && (
                  <span className="ml-auto font-sans text-[1rem] font-normal text-ink-soft">
                    {doneInMonth} of {count} done
                  </span>
                )}
              </summary>
              <ul>
                {plan.slice(first - 1, first - 1 + count).map((d) => {
                  const isToday = d.day === todayNum;
                  const isDone = done.has(d.day);
                  const label = dayLabel(d.day);
                  return (
                    <li key={d.day} id={`day-${d.day}`} className={`flex items-start gap-4 border-t border-rule px-2 py-3 ${isToday ? "bg-paper-deep" : ""}`}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={isDone}
                        aria-label={`Mark ${label} as read`}
                        onClick={() => toggle(d.day)}
                        className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border-2 border-ink text-[1.5rem] font-bold leading-none ${
                          isDone ? "bg-hill-4 text-paper" : "bg-paper"
                        }`}
                      >
                        {isDone ? "✓" : ""}
                      </button>
                      <div>
                        <p className="font-sans text-[1.05rem] font-bold">
                          {label}
                          {isToday && <span className="ml-3 rounded-sm bg-brick px-2 py-0.5 text-[0.85rem] text-paper">Today</span>}
                        </p>
                        <p className="mt-1 text-[1.2rem] leading-snug">
                          <ReadingLinks day={d} />
                        </p>
                        <p className="mt-1 font-sans text-[0.95rem]">
                          <Link href={`/reading-plan/day/${d.day}`} className="link">
                            Read it all together →
                          </Link>
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              {month === 2 && (
                <p className="px-2 py-3 font-sans text-[1rem] text-ink-soft">
                  In a leap year, February 29 has no new reading. It is a day to catch up.
                </p>
              )}
            </details>
          );
        })}
      </div>
    </div>
  );
}

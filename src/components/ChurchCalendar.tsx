"use client";

import { useEffect, useState } from "react";
import { anniversaries, birthdays, dated, sundayItems, yearly } from "@/content/calendar";
import { TZ, events } from "@/lib/site";

const FIRST = 2027 * 12; // January 2027
const two = (n: number) => String(n).padStart(2, "0");

/** The nth given weekday of a month (0 = Sunday). */
const nth = (y: number, m: number, dow: number, n: number) =>
  1 + ((dow - new Date(y, m, 1).getDay() + 7) % 7) + (n - 1) * 7;

function holidays(y: number, m: number): Record<number, string> {
  // Easter Sunday
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const x = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  const easterMonth = Math.floor(x / 31) - 1;
  const easter = (x % 31) + 1;

  const out: Record<number, string> = {};
  const add = (month: number, day: number, name: string) => {
    if (month === m) out[day] = name;
  };
  add(0, nth(y, 0, 1, 3), "MLK Day");
  add(1, nth(y, 1, 1, 3), "Presidents Day");
  const friday = new Date(y, easterMonth, easter - 2);
  add(friday.getMonth(), friday.getDate(), "Good Friday");
  add(easterMonth, easter, "Easter Sunday");
  add(4, nth(y, 4, 0, 2), "Mother’s Day");
  const lastMonday = nth(y, 4, 1, 4);
  add(4, lastMonday + 7 <= 31 ? lastMonday + 7 : lastMonday, "Memorial Day");
  add(5, nth(y, 5, 0, 3), "Father’s Day");
  add(6, 4, "Independence Day");
  add(8, nth(y, 8, 1, 1), "Labor Day");
  add(10, 11, "Veterans Day");
  add(10, nth(y, 10, 4, 4), "Thanksgiving Day");
  add(11, 25, "Merry Christmas!");
  return out;
}

export default function ChurchCalendar() {
  const [at, setAt] = useState(FIRST);

  useEffect(() => {
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: TZ }));
    setAt(Math.max(FIRST, now.getFullYear() * 12 + now.getMonth()));
  }, []);

  const y = Math.floor(at / 12);
  const m = at % 12;
  const title = new Date(y, m, 1).toLocaleString("en-US", { month: "long", year: "numeric" });
  const blanks = new Date(y, m, 1).getDay();
  const special = holidays(y, m);

  const days = Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => {
    const d = i + 1;
    const md = `${two(m + 1)}-${two(d)}`;
    const date = `${y}-${md}`;
    const dow = (blanks + i) % 7;
    const items = [
      ...(dow === 0 ? sundayItems : []),
      // Wednesdays between the March and November clock changes
      ...(dow === 3 &&
      new Date(y, m, d) > new Date(y, 2, nth(y, 2, 0, 2)) &&
      new Date(y, m, d) < new Date(y, 10, nth(y, 10, 0, 1))
        ? ["Prayer Meeting 7:00pm"]
        : []),
      ...(special[d] ? [special[d]] : []),
      ...(yearly[md] ?? []),
      ...(dated[date] ?? []),
      ...events.filter((e) => e.start === date && e.id !== "guest-preacher-2027-01-31").map((e) => e.title),
      ...birthdays.filter(([k]) => k === md).map(([, n]) => `B-day: ${n}`),
      ...anniversaries.filter(([k]) => k === md).map(([, n]) => `Anv: ${n}`),
    ];
    return { d, dow, items };
  });

  return (
    <div id="cal">
      <style>{`
        .cal-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border-top:1px solid;border-left:1px solid}
        .cal-grid>div{border-right:1px solid;border-bottom:1px solid;padding:4px;min-height:6rem;font-size:.9rem;line-height:1.25}
        .cal-grid>.cal-head{min-height:0;font-weight:700;text-align:center}
        .cal-list,.cal-hint{display:none}
        @media screen and (max-width:700px){
          .cal-scroll{overflow-x:auto}
          .cal-grid{min-width:44rem}
          .cal-hint{display:block}
        }
        @media print{
          @page{size:letter landscape;margin:.3in}
          body *:not(:has(#cal)):not(#cal):not(#cal *){display:none!important}
          body,body :has(#cal){margin:0!important;padding:0!important;min-height:0!important}
          #cal,#cal *{color:#000}
          #cal{width:100%;break-inside:avoid}
          #cal h2{font-size:18pt;line-height:1.1;margin:0}
          #cal .cal-tools{display:none}
          .cal-grid{display:grid}
          .cal-grid>div{min-height:${Math.ceil((blanks + days.length) / 7) > 5 ? "1.08in" : "1.3in"};font-size:10pt;line-height:1.15;padding:2px 3px;break-inside:avoid}
          .cal-grid>.cal-head{min-height:0}
          .cal-list{display:none}
        }
      `}</style>

      <h2 className="text-center font-display text-3xl">{title}</h2>
      <p className="mb-2 text-center">Flat Gap Baptist Church</p>

      <div className="cal-tools mb-4 flex flex-wrap justify-center gap-3">
        <button type="button" className="btn btn-ghost" disabled={at <= FIRST} onClick={() => setAt(at - 1)}>
          Last month
        </button>
        <button type="button" className="btn" onClick={() => window.print()}>
          Print this month
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => setAt(at + 1)}>
          Next month
        </button>
      </div>

      <p className="cal-hint mb-2 text-center">Slide the calendar sideways to see the whole week.</p>
      <div className="cal-scroll">
      <div className="cal-grid">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((n) => (
          <div key={n} className="cal-head">{n}</div>
        ))}
        {Array.from({ length: blanks }, (_, i) => (
          <div key={`blank-${i}`} />
        ))}
        {days.map(({ d, items }) => (
          <div key={d}>
            <strong>{d}</strong>
            {items.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        ))}
      </div>
      </div>

      <ul className="cal-list space-y-3">
        {days.filter((x) => x.items.length).map(({ d, dow, items }) => (
          <li key={d}>
            <strong>
              {["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][dow]} {d}
            </strong>
            {items.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
}

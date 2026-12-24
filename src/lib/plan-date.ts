/**
 * Dates for the reading plan. The plan has 365 days, Jan 1 = day 1 and Dec 31 = day 365, counted
 * as in an ordinary year. On February 29 of a leap year there is no new reading (a day to catch up);
 * March 1 is always day 60. Today's date is taken in the church's time zone (Eastern).
 * Safe to use in the visitor's browser: no Bible text here.
 */
export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export type CalendarDay = { year: number; month: number; day: number };

/** Today in Eastern time. */
export function easternToday(now: Date = new Date()): CalendarDay {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return { year: get("year"), month: get("month"), day: get("day") };
}

/** The plan day (1 to 365) for a month and day, or null for February 29. */
export function planDayNumber(month: number, day: number): number | null {
  if (month === 2 && day === 29) return null;
  let n = day;
  for (let m = 0; m < month - 1; m++) n += DAYS_IN_MONTH[m];
  return n;
}

/** The first plan day of a month (1 to 12). */
export function firstDayOfMonth(month: number): number {
  return planDayNumber(month, 1) ?? 1;
}

export function daysInMonth(month: number): number {
  return DAYS_IN_MONTH[month - 1];
}

/** "March 7" for plan day 66. */
export function dayLabel(n: number): string {
  let month = 0;
  let day = n;
  while (month < 11 && day > DAYS_IN_MONTH[month]) {
    day -= DAYS_IN_MONTH[month];
    month++;
  }
  return `${MONTH_NAMES[month]} ${day}`;
}

/** The date of plan day n as "month-day" with two digits each, like "12-24". The day notes are listed under these. */
export function dayKey(n: number): string {
  let month = 0;
  let day = n;
  while (month < 11 && day > DAYS_IN_MONTH[month]) {
    day -= DAYS_IN_MONTH[month];
    month++;
  }
  return `${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/** The name the visitor's saved checkmarks are kept under in their own browser. One list per year. */
export const doneKey = (year: number) => `fgb-reading-done-${year}`;

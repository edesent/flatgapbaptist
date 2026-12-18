"use client";

import { useEffect, useState } from "react";
import { doneKey, easternToday } from "@/lib/plan-date";

/**
 * "Mark this day done" for the end of a day's reading page. It keeps the same checkmarks as the
 * plan page, in the same place (only in this visitor's own browser), so the box on the plan page
 * is already checked when they go back to it.
 */
export default function DayDone({ day }: { day: number }) {
  const [done, setDone] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(doneKey(easternToday().year));
      const list = raw ? JSON.parse(raw) : [];
      setDone(Array.isArray(list) && list.includes(day));
    } catch {
      setDone(false);
    }
  }, [day]);

  const toggle = () => {
    try {
      const key = doneKey(easternToday().year);
      const raw = localStorage.getItem(key);
      const list = raw ? JSON.parse(raw) : [];
      const marks = new Set<number>(Array.isArray(list) ? list : []);
      if (marks.has(day)) marks.delete(day);
      else marks.add(day);
      localStorage.setItem(key, JSON.stringify([...marks]));
      setDone(marks.has(day));
    } catch {
      // Can't save here, so just show the change for now.
      setDone((was) => !was);
    }
  };

  return (
    <button type="button" onClick={toggle} disabled={done === null} aria-pressed={done === true} className={done ? "btn btn-ghost" : "btn"}>
      {done ? "Great job! Another day in God’s Word completed! (Tap to undo.)" : "Mark this day done"}
    </button>
  );
}

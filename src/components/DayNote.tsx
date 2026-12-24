"use client";

import { useEffect, useState } from "react";
import { planDayNotes } from "@/content/plan-notes";
import { easternToday } from "@/lib/plan-date";

/** Shows today's note from the list of day notes, if there is one, with a space before it. Nothing shows on other days. */
export default function DayNote() {
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => {
      const t = easternToday();
      const key = `${String(t.month).padStart(2, "0")}-${String(t.day).padStart(2, "0")}`;
      setNote(planDayNotes[key] ?? null);
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  return note ? <> {note}</> : null;
}

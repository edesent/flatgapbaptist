"use client";

import { useEffect, useState } from "react";
import { easternToday } from "@/lib/plan-date";

const USUAL = "You will probably need about 15 to 20 minutes uninterrupted to read this.";

/**
 * The sentence on a day's reading page about how long the reading takes. Normally it is the usual
 * "15 to 20 minutes" sentence. On a day that has its own note (a shorter or longer day), the note is
 * shown in its place. The notes are written for the day itself ("Today's reading is shorter..."),
 * so on any other day the first words become "This reading is shorter..." instead.
 */
export default function DayTime({ note, dateKey }: { note: string | null; dateKey: string }) {
  const [isToday, setIsToday] = useState(false);

  useEffect(() => {
    const check = () => {
      const t = easternToday();
      setIsToday(`${String(t.month).padStart(2, "0")}-${String(t.day).padStart(2, "0")}` === dateKey);
    };
    check();
    const id = setInterval(check, 60_000);
    return () => clearInterval(id);
  }, [dateKey]);

  if (!note) return <>{USUAL}</>;
  return <>{isToday ? note : note.replace(/^Today’s/, "This")}</>;
}

import type { Metadata } from "next";
import ChurchCalendar from "@/components/ChurchCalendar";

export const metadata: Metadata = {
  title: "Church Calendar",
  alternates: { canonical: "/calendar" },
};

export default function CalendarPage() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-10">
      <ChurchCalendar />
    </section>
  );
}

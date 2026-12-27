import type { Metadata } from "next";
import ChurchCalendar from "@/components/ChurchCalendar";
import ComeSunday from "@/components/ComeSunday";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { church } from "@/lib/site";

export const metadata: Metadata = {
  title: "Church Calendar",
  alternates: { canonical: "/calendar" },
};

export default function CalendarPage() {
  return (
    <>
      <SiteHeader />
      <section className="wrap pt-12 pb-8 md:pt-16">
        <p className="kicker">{church.name}</p>
        <h1 className="mt-3 font-display text-[2.6rem] leading-[1.02] md:text-[4rem]">Church calendar</h1>
        <p className="mt-6 max-w-[46rem] text-[1.25rem] leading-relaxed">
          Here is what is happening in our church family. Join us for Sunday services and special times together, and
          remember in prayer those with birthdays and anniversaries. You are always welcome.
        </p>
      </section>
      <section className="wrap pb-12">
        <ChurchCalendar />
        <div className="max-w-[46rem]">
          <ComeSunday />
        </div>
      </section>
      <SiteFooter />
    </>
  );
}

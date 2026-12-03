import Link from "next/link";
import { fmtTime } from "@/lib/schedule";
import { services } from "@/lib/site";

/**
 * An invitation for the end of an article: Sunday service times (read from src/lib/site.ts so
 * they stay current), and directions.
 */
export default function ComeSunday() {
  const sundays = services.filter((s) => s.dow === 0);
  return (
    <aside aria-label="Come visit us" className="mx-auto mt-14 max-w-[46rem] rounded-sm border border-rule bg-paper-deep px-6 py-8 md:px-10 md:py-10">
      <p className="kicker">Come Sunday</p>
      <h2 className="mt-2 font-display text-[1.9rem] leading-[1.1] md:text-[2.4rem]">You are welcome here.</h2>
      <p className="mt-3 text-ink-soft">
        Come be with us at Flat Gap Baptist Church every chance you get. We&rsquo;ll treat you like family!
      </p>
      <ul className="mt-5 font-sans">
        {sundays.map((s) => (
          <li key={s.id} className="flex items-baseline gap-3 py-1 text-[1rem] font-semibold sm:text-[1.1rem]">
            <span>{s.name}</span>
            <span className="leader" aria-hidden="true" />
            <span className="time whitespace-nowrap">{fmtTime(s.time24)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/#find" className="btn">
          Get directions
        </Link>
      </div>
      <p className="mt-5 font-sans text-[0.95rem]">
        <Link href="/#times" className="font-bold text-brick hover:underline">
          See all service times →
        </Link>
      </p>
    </aside>
  );
}

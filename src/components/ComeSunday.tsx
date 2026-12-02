import Link from "next/link";
import Phone from "@/components/Phone";
import { church, services } from "@/lib/site";

/** "09:30" becomes "9:30 AM". */
function clock(t: string) {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

/**
 * An invitation for the end of an article: Sunday service times (read from src/lib/site.ts so
 * they stay current), directions, and the church phone.
 */
export default function ComeSunday() {
  const sundays = services.filter((s) => s.dow === 0);
  return (
    <aside aria-label="Come visit us" className="mt-14 rounded-sm border border-rule bg-paper-deep px-6 py-8 md:px-10 md:py-10">
      <p className="kicker">Come Sunday</p>
      <h2 className="mt-2 font-display text-[1.9rem] leading-[1.1] md:text-[2.4rem]">You are welcome here.</h2>
      <p className="mt-3 text-ink-soft">
        Come as you are and worship with us at {church.name}, {church.streetNumber} {church.street}, {church.city}.
      </p>
      <ul className="mt-5 font-sans">
        {sundays.map((s) => (
          <li key={s.id} className="flex items-baseline gap-3 py-1 text-[1.1rem] font-semibold">
            <span>{s.name}</span>
            <span className="leader" aria-hidden="true" />
            <span className="time">{clock(s.time24)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={church.mapsUrl} className="btn" target="_blank" rel="noopener">
          Get directions
        </a>
        <Phone className="btn btn-ghost time" />
      </div>
      <p className="mt-5 font-sans text-[0.95rem]">
        <Link href="/#times" className="font-bold text-brick hover:underline">
          See all service times →
        </Link>
      </p>
    </aside>
  );
}

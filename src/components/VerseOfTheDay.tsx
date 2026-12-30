"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import VerseText from "@/components/VerseText";
import { holidayPhotos, naturePhotos } from "@/content/nature-photos";
import { dailyIndex, easternDayLabel, easternDayNumber, type DailyVerse } from "@/lib/daily-pick";
import { easternToday, planDayNumber } from "@/lib/plan-date";

// The verse page imports this type from here.
export type { DailyVerse } from "@/lib/daily-pick";

/**
 * Shows one verse per day, changing at midnight Eastern time. When the Bible-in-a-year plan has a
 * verse for today, that verse (taken from today's reading) is shown. Otherwise the verses are
 * stepped through in a scattered (but fixed) order so neighboring days aren't
 * from the same part of the Bible, and the cycle repeats once all have been shown.
 * A nature photo shows below the verse, changing on the same day. The home page
 * picks its verse the same way, so the two pages always agree.
 */
export default function VerseOfTheDay({ verses, planVerses = [] }: { verses: DailyVerse[]; planVerses?: (DailyVerse | null)[] }) {
  const [day, setDay] = useState<number | null>(null);
  const [label, setLabel] = useState("");
  const [photoSkip, setPhotoSkip] = useState(0); // how many photos have failed to load today; each failure moves on to the next one

  useEffect(() => {
    const tick = () => {
      setDay(easternDayNumber());
      setLabel(easternDayLabel());
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  const n = verses.length;
  if (!n && !planVerses.some(Boolean)) return null;

  if (day === null) {
    // Shown only for an instant before the page works out today's verse.
    return <p className="mt-8 font-sans text-ink-soft">Loading today’s verse…</p>;
  }

  const today = easternToday();
  const planDay = planDayNumber(today.month, today.day);
  const v = (planDay ? planVerses[planDay - 1] : null) ?? verses[dailyIndex(day, n)];
  if (!v) return null;
  // If today's photo can't be loaded (the photo's own website may be down, or may refuse to share it), the next one in the list is tried, so there is almost always a picture.
  const holiday = holidayPhotos[`${String(today.month).padStart(2, "0")}-${String(today.day).padStart(2, "0")}`];
  const rotation =
    naturePhotos.length > 0 && photoSkip < naturePhotos.length
      ? naturePhotos[(dailyIndex(day, naturePhotos.length) + photoSkip) % naturePhotos.length]
      : null;
  const photo = holiday && photoSkip === 0 ? holiday : rotation;

  return (
    <div className="mt-8 max-w-[40rem]">
      <p className="font-sans text-[0.95rem] font-semibold text-ink-soft">{label}</p>
      <blockquote className="mt-4 border-l-4 border-brick pl-5 text-[1.5rem] leading-relaxed md:text-[1.8rem]">
        <VerseText text={v.text} />
      </blockquote>
      <p className="mt-4 font-display text-[1.4rem]">{v.ref}</p>
      <p className="mt-3 font-sans font-semibold">
        <Link href={v.href} className="link">
          Read this verse in our King James Bible →
        </Link>
      </p>
      {photo && (
        <figure className="mt-6">
          {/* Shown whole, never cropped, as the photographers' licences expect. If this photo can't load, the next one is tried. */}
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            onError={() => setPhotoSkip((s) => s + 1)}
            className="h-auto w-full rounded-sm border border-rule"
          />
          <figcaption className="mt-2 font-sans text-[0.85rem] leading-snug text-ink-soft">
            “{photo.title}” by{" "}
            <a href={photo.creditUrl} target="_blank" rel="noopener" className="link">
              {photo.credit}
            </a>
            , used under{" "}
            <a href={photo.licenseUrl} target="_blank" rel="noopener" className="link">
              {photo.license}
            </a>
            .
          </figcaption>
        </figure>
      )}
      {planDay && (
        <p className="mt-6 font-sans font-semibold">
          <Link href={`/reading-plan/day/${planDay}`} className="link">
            Read today’s Bible reading →
          </Link>
        </p>
      )}
    </div>
  );
}

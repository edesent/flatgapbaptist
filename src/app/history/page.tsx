import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import ComeSunday from "@/components/ComeSunday";
import { history, paragraphs } from "@/lib/blog";
import { church } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our history",
  description: `The history of ${church.name} in ${church.city}, ${church.county}, ${church.state}.`,
  alternates: { canonical: "/history" },
};

/** Wherever the history text names the current pastor, the name links to the Our Pastor page. It looks like plain text until you point at it. */
const PASTOR_NAME = "Brother Eric Lauterwasser";
function withPastorLink(text: string) {
  return text.split(PASTOR_NAME).flatMap((part, i, all) =>
    i < all.length - 1
      ? [
          part,
          <Link key={i} href="/pastor" className="underline-offset-4 hover:text-brick hover:underline">
            {PASTOR_NAME}
          </Link>,
        ]
      : [part],
  );
}

/** The church's history. Pastor Eric writes it from /edit → History (src/content/history.json). */
export default function HistoryPage() {
  return (
    <>
      <SiteHeader />
      <section className="wrap pt-12 pb-10 md:pt-16">
        <p className="kicker">{church.name}</p>
        <h1 className="mt-3 font-display text-[2.6rem] leading-[1.02] md:text-[4rem]">Our history</h1>
      </section>
      <figure>
        <img
          src="/photos/church-building.jpg"
          alt="Flat Gap Baptist Church, a brick building with a white steeple, on Flat Gap Drive"
          width={1600}
          height={877}
          className="block h-auto w-full"
        />
      </figure>
      {/* Lined up with the heading above; the measure stays readable. */}
      <article className="wrap py-12 md:py-16">
        <div className="max-w-[46rem]">
          {paragraphs(history.body).map((p, i) => (
            <p key={i} className={`whitespace-pre-line ${i ? "mt-6" : "text-[1.25rem] leading-relaxed md:text-[1.45rem]"}`}>
              {withPastorLink(p)}
            </p>
          ))}
          <ComeSunday />
        </div>
      </article>
      <SiteFooter />
    </>
  );
}

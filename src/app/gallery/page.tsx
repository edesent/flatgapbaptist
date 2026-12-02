import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import ComeSunday from "@/components/ComeSunday";
import { shownAlbums } from "@/content/gallery";
import { church } from "@/lib/site";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description: `Photo albums of the people and gatherings of ${church.name} in ${church.city}, ${church.state}.`,
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <SiteHeader />
      <section className="wrap pt-12 pb-10 md:pt-16">
        <p className="kicker">{church.name}</p>
        <h1 className="mt-3 font-display text-[2.6rem] leading-[1.02] md:text-[4rem]">Photo Gallery</h1>
        <p className="mt-5 max-w-[42rem] text-[1.1rem] leading-relaxed text-ink-soft md:text-[1.2rem]">
          A look at our church family — fellowship nights, Sunday mornings and the people who make Flat Gap Baptist home.
          Tap an album to see its photos.
        </p>
      </section>
      <section className="wrap pb-16 md:pb-24">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {shownAlbums.map((a) => (
            <Link
              key={a.slug}
              href={`/gallery/${a.slug}`}
              className="group block overflow-hidden rounded-sm border border-rule bg-paper-deep"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={`/gallery/${a.photos[0].file}`}
                  alt={`Cover photo for the album ${a.title}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h2 className="font-display text-[1.4rem] leading-tight">{a.title}</h2>
                <p className="mt-1 font-sans text-[0.95rem] text-ink-soft">
                  {a.photos.length} {a.photos.length === 1 ? "photo" : "photos"}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <ComeSunday />
      </section>
      <SiteFooter />
    </>
  );
}

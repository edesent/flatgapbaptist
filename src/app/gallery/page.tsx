import type { Metadata } from "next";
import AlbumCard from "@/components/AlbumCard";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import ComeSunday from "@/components/ComeSunday";
import { galleryEntries } from "@/content/gallery";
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
          {galleryEntries.map((e) => {
            if (e.kind === "album") {
              const a = e.album;
              return (
                <AlbumCard
                  key={a.slug}
                  href={`/gallery/${a.slug}`}
                  cover={a.photos[0].file}
                  title={a.title}
                  subtitle={`${a.photos.length} ${a.photos.length === 1 ? "photo" : "photos"}`}
                />
              );
            }
            const total = e.albums.reduce((sum, a) => sum + a.photos.length, 0);
            return (
              <AlbumCard
                key={e.group.slug}
                href={`/gallery/${e.group.slug}`}
                cover={e.albums[0].photos[0].file}
                title={e.group.title}
                subtitle={`${e.albums.length} albums · ${total} photos`}
              />
            );
          })}
        </div>
        <ComeSunday />
      </section>
      <SiteFooter />
    </>
  );
}

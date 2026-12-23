import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AlbumCard from "@/components/AlbumCard";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import PhotoGallery from "@/components/PhotoGallery";
import ComeSunday from "@/components/ComeSunday";
import { albumGroups, groupOf, shownAlbums } from "@/content/gallery";
import { church } from "@/lib/site";

export const dynamicParams = false;

/** Every album gets a page, and so does each overall album that holds other albums. */
export function generateStaticParams() {
  return [...shownAlbums.map((a) => ({ album: a.slug })), ...albumGroups.map((g) => ({ album: g.slug }))];
}

export async function generateMetadata({ params }: { params: Promise<{ album: string }> }): Promise<Metadata> {
  const { album } = await params;
  const a = shownAlbums.find((x) => x.slug === album);
  const g = albumGroups.find((x) => x.slug === album);
  const found = a ?? g;
  if (!found) return {};
  return {
    title: `${found.title} · Photo Gallery`,
    description: `${found.description} ${church.name}, ${church.city}, ${church.state}.`,
    alternates: { canonical: `/gallery/${found.slug}` },
  };
}

export default async function AlbumPage({ params }: { params: Promise<{ album: string }> }) {
  const { album } = await params;

  // An overall album: shows the albums inside it.
  const group = albumGroups.find((x) => x.slug === album);
  if (group) {
    const inside = group.albums.map((s) => shownAlbums.find((x) => x.slug === s)).filter((x): x is NonNullable<typeof x> => Boolean(x));
    if (inside.length === 0) notFound();
    return (
      <>
        <SiteHeader />
        <section className="wrap pt-12 pb-10 md:pt-16">
          <Link href="/gallery" className="font-sans text-[1rem] font-bold text-ink-soft hover:text-ink">
            ← All albums
          </Link>
          <h1 className="mt-4 font-display text-[2.6rem] leading-[1.02] md:text-[4rem]">{group.title}</h1>
          <p className="mt-5 max-w-[42rem] text-[1.1rem] leading-relaxed text-ink-soft md:text-[1.2rem]">
            {group.description} Tap an album to see its photos.
          </p>
        </section>
        <section className="wrap pb-16 md:pb-24">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {inside.map((a) => (
              <AlbumCard
                key={a.slug}
                href={`/gallery/${a.slug}`}
                cover={a.photos[0].file}
                title={a.title}
                subtitle={`${a.photos.length} ${a.photos.length === 1 ? "photo" : "photos"}`}
              />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="inline-block rounded-sm border border-rule px-6 py-3 font-sans text-[1.05rem] font-bold text-ink-soft hover:text-ink"
            >
              ← Back to all albums
            </Link>
          </div>
          <ComeSunday />
        </section>
        <SiteFooter />
      </>
    );
  }

  // One album of photos. If it sits inside an overall album, the way back goes to that overall album.
  const a = shownAlbums.find((x) => x.slug === album);
  if (!a) notFound();
  const parent = groupOf(a.slug);
  const backHref = parent ? `/gallery/${parent.slug}` : "/gallery";
  const backLabel = parent ? parent.title : "all albums";
  return (
    <>
      <SiteHeader />
      <section className="wrap pt-12 pb-10 md:pt-16">
        <Link href={backHref} className="font-sans text-[1rem] font-bold text-ink-soft hover:text-ink">
          ← {parent ? parent.title : "All albums"}
        </Link>
        <h1 className="mt-4 font-display text-[2.6rem] leading-[1.02] md:text-[4rem]">{a.title}</h1>
        <p className="mt-5 max-w-[42rem] text-[1.1rem] leading-relaxed text-ink-soft md:text-[1.2rem]">
          {a.description} Tap any photo to see it larger.
        </p>
      </section>
      <section className="wrap pb-16 md:pb-24">
        <PhotoGallery photos={a.photos} />
        <div className="mt-10 text-center">
          <Link
            href={backHref}
            className="inline-block rounded-sm border border-rule px-6 py-3 font-sans text-[1.05rem] font-bold text-ink-soft hover:text-ink"
          >
            ← Back to {backLabel}
          </Link>
        </div>
        <ComeSunday />
      </section>
      <SiteFooter />
    </>
  );
}

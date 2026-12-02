import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import PhotoGallery from "@/components/PhotoGallery";
import ComeSunday from "@/components/ComeSunday";
import { shownAlbums } from "@/content/gallery";
import { church } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return shownAlbums.map((a) => ({ album: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ album: string }> }): Promise<Metadata> {
  const { album } = await params;
  const a = shownAlbums.find((x) => x.slug === album);
  if (!a) return {};
  return {
    title: `${a.title} · Photo Gallery`,
    description: `${a.description} ${church.name}, ${church.city}, ${church.state}.`,
    alternates: { canonical: `/gallery/${a.slug}` },
  };
}

export default async function AlbumPage({ params }: { params: Promise<{ album: string }> }) {
  const { album } = await params;
  const a = shownAlbums.find((x) => x.slug === album);
  if (!a) notFound();
  return (
    <>
      <SiteHeader />
      <section className="wrap pt-12 pb-10 md:pt-16">
        <Link href="/gallery" className="font-sans text-[1rem] font-bold text-ink-soft hover:text-ink">
          ← All albums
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

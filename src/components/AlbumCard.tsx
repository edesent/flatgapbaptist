import Link from "next/link";

/** One album as a card with its cover photo, used on the gallery page and inside an overall album. */
export default function AlbumCard({ href, cover, title, subtitle }: { href: string; cover: string; title: string; subtitle: string }) {
  return (
    <Link href={href} className="group block overflow-hidden rounded-sm border border-rule bg-paper-deep">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={`/gallery/${cover}`}
          alt={`Cover photo for the album ${title}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <h2 className="font-display text-[1.4rem] leading-tight">{title}</h2>
        <p className="mt-1 font-sans text-[0.95rem] text-ink-soft">{subtitle}</p>
      </div>
    </Link>
  );
}

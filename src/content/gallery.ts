/**
 * The photo gallery, grouped into albums.
 *
 * Pastor Eric emailed ~20 photos of the church and congregation on November 3, 2026 (two emails,
 * "re: blog / photo gallery edit" and "re: photo gallery") and said he might want to cull some once he
 * saw them together. Captions are generic by design; he can tighten them up (who, what, when) later.
 *
 * Files live in public/gallery/gallery-01.jpg … gallery-49.jpg. A newer album keeps its photos in its own
 * folder, public/gallery/<album-name>/, and its photo names here start with that folder
 * (for example "christmas-season-2026/tree.jpg").
 *
 * An album with no photos is not shown on the gallery page.
 */
export type GalleryPhoto = { file: string; alt: string };
export type Album = { slug: string; title: string; description: string; photos: GalleryPhoto[] };

function range(start: number, end: number, alt: string): GalleryPhoto[] {
  const out: GalleryPhoto[] = [];
  for (let i = start; i <= end; i++) {
    out.push({ file: `gallery-${String(i).padStart(2, "0")}.jpg`, alt });
  }
  return out;
}

/** Moves the nth photo (counting from 1) to the front; it becomes the album's cover and first photo. */
function coverFirst(photos: GalleryPhoto[], n: number): GalleryPhoto[] {
  const i = n - 1;
  if (i <= 0 || i >= photos.length) return photos;
  return [photos[i], ...photos.slice(0, i), ...photos.slice(i + 1)];
}

/**
 * Keeps the first photo first, then puts the photos at the numbers in `front` next, in that order
 * (numbers count from 1 in the order the album had before this step), leaves out the numbers in `remove`,
 * and keeps every other photo after them in its current order.
 */
function arrange(photos: GalleryPhoto[], front: number[], remove: number[] = []): GalleryPhoto[] {
  const placed = new Set([...front, ...remove]);
  const first = placed.has(1) ? [] : [photos[0]];
  const chosen = front.map((n) => photos[n - 1]).filter(Boolean);
  const rest = photos.filter((_, i) => i > 0 && !placed.has(i + 1));
  return [...first, ...chosen, ...rest];
}

/** Moves the photo at number `from` to just after the photo at number `after` (both counted from 1). */
function moveAfter(photos: GalleryPhoto[], from: number, after: number): GalleryPhoto[] {
  const item = photos[from - 1];
  if (!item || from === after) return photos;
  const rest = photos.filter((_, i) => i !== from - 1);
  const at = after > from ? after - 1 : after;
  return [...rest.slice(0, at), item, ...rest.slice(at)];
}

/** Trades the places of the photos at numbers `a` and `b` (counted from 1). */
function swapPhotos(photos: GalleryPhoto[], a: number, b: number): GalleryPhoto[] {
  if (!photos[a - 1] || !photos[b - 1] || a === b) return photos;
  const out = [...photos];
  [out[a - 1], out[b - 1]] = [out[b - 1], out[a - 1]];
  return out;
}

// Pastor Eric uploaded these in December 2026, in the order he chose them (the first is the album's cover).
const CHRISTMAS_FILES = [
  "christmas-advent-2026-fun.jpg",
  "christmas-advent-2026-wise.jpg",
  "christmas-advent-2026-group-2.jpg",
  "christmas-advent-2026-go.jpg",
  "christmas-advent-2026-group.jpg",
  "christmas-advent-2026-sue1.jpg",
  "christmas-advent-2026-bannie.jpg",
  "christmas-advetrn-2020-mellissa.jpg",
  "christmas-advetrn-2026-shep.jpg",
  "christmas-advent-2026-jackson.jpg",
  "christmas-advent-2026-timothy2.jpg",
  "christmas-advent-2026-choir.jpg",
  "christmas-advent-2026-helen-sitting.jpg",
  "christmas-advent-timothy.jpg",
  "christmas-advent-2026-becky.jpg",
  "christmas-advent-helen1.jpg",
  "christmas-advent-2026-jackson2.jpg",
  "christmas-advent-2026-jenny2.jpg",
  "christmas-advent-2026-mellissa.jpg",
  "christmas-advent-2026-helen-tree.jpg",
  "christmas-advent-2026-jenny-tree.jpg",
  "christmas-advent-2026-mellissa-2.jpg",
  "christmas-advent-2026-maddie.jpg",
  "christmas-advent-2026-tree-de.jpg",
  "christmas-advent-2026-tree-dec.jpg",
  "christmas-advent-2026-gary.jpg",
  "christmas-advent-2026-tyler.jpg",
  "christmas-advent-2026-nikki.jpg",
  "christmas-advent-2026-ambs.jpg",
  "christmas-advent-2026-roger.jpg",
  "christmas-advent-2926-matt.jpg",
  "christmas-advent-2026-sue.jpg",
  "christmas-advent-2026-tree-close.jpg",
  "christmas-advent-2026-prayer.jpg",
  "christmas-advent-2026-eric.jpg",
  "christmas-advent-2026-scene.jpg",
  "christmas-advent-2026-singers.jpg",
  "christmas-advent-2026-tony.jpg",
  "christmas-advent-2026-jackson-2.jpg",
  "christmas-advent-2026-jenny.jpg",
  "christmas-advent-2026-wide.jpg",
  "christmas-advent-2026-shepherds.jpg",
  "christmas-advent-2026-tree.jpg",
  "christmas-advent-2026jesus.jpg",
  "christmas-advent-2026-helen.jpg",
  "christmas-advent-2026-mang.jpg",
  "christmas-advent-2026-manger.jpg",
  "christmas-advent-2026-phyliss.jpg",
  "christmas-advent-2026.jpg",
  // Added a few days later, in the order he chose them.
  "christmas-advent-2026-1.jpg",
  "christmas-advent-2026-2.jpg",
  "christmas-advent-2026-3.jpg",
  "christmas-advent-2026-5.jpg",
  "christmas-ad-vent-2026-4.jpg",
];

// Pastor Eric uploaded these on December 20, 2026 (Christmas Fellowship), in the order he chose them. They go at the end of the album.
const CHRISTMAS_FELLOWSHIP_FILES = [
  "christmasfellowship20.jpg",
  "christmasfellowship10.jpg",
  "christmasfellowship11.jpg",
  "christmasfellowship19.jpg",
  "christmasfellowship18.jpg",
  "christmasfellowship17.jpg",
  "christmasfellowship16.jpg",
  "christmasfellowship15.jpg",
  "christmasfellowship13.jpg",
  "christmasfellowship12.jpg",
  "christmasfellowship14.jpg",
  "christmasfellowhip11.jpg",
  "christmasfellowship26.png",
  "christmasfellowship25.png",
  "christmasfellowship23.png",
  "christmasfellowship8.jpg",
  "christmasfellowship4.jpg",
  "christmasfellowship3.jpg",
  "christmasfellowship2.jpg",
  "christmasfellowship1.jpg",
  "christmasfellowship5.jpg",
  "christmasfellowship6.jpg",
  "christmasfellowship7.jpg",
  "christmasfellowship21.png",
  "christmasfellowship23-2.png",
  "christmasfellowship35.png",
  "christmasfellowship34.png",
  "christmasfellowship33.png",
  "christmasfellowship32.png",
  "christmasfellowship31.png",
  "christmasfellowship30.png",
  "christmasfellowship29.png",
  "christmasfellowship28.png",
];

export const albums: Album[] = [
  {
    slug: "trunk-or-treat-2026",
    title: "Trunk Or Treat 2026",
    description: "Trunk or Treat at Flat Gap Baptist Church, October 31, 2026.",
    photos: [
      // New cover photo (uploaded December 2026).
      { file: "trunk-or-treat-2026/trunk-bibles.jpg", alt: "Trunk or Treat at Flat Gap Baptist Church, October 31, 2026" },
      // The photo that was third from the left is left out; the files stay in public/gallery.
      ...arrange(
        moveAfter(coverFirst([...range(1, 19, "Trunk or Treat at Flat Gap Baptist Church, October 31, 2026")], 11), 7, 15),
        [],
        [3],
      ),
    ],
  },
  {
    slug: "congregation-and-fellowship-2026",
    title: "Congregation and Fellowship 2026",
    description: "Our church family together: fish fry fellowship, Sunday mornings and special days.",
    photos: swapPhotos(coverFirst(coverFirst([
      ...range(20, 20, "Happy to be part of God's family!"),
      ...range(21, 25, "Fish Fry Fellowship 9/19/26"),
      ...range(26, 27, "Fellowship at Flat Gap Baptist 10/25/26"),
      ...range(28, 28, "Brother Eric's family 8/23/26"),
      ...range(29, 30, "We love babies!"),
      ...range(31, 31, "Praying for our pastor 8/23/26"),
      ...range(32, 32, "Welcoming the new pastor 8/23/26"),
      ...range(33, 35, "Fellowship at Flat Gap Baptist 10/25/26"),
      ...range(36, 36, "We are here to serve!"),
      ...range(37, 39, "Fellowship at Flat Gap Baptist 10/25/26"),
      ...range(41, 46, "Fellowship at Flat Gap Baptist 10/25/26"),
      ...range(47, 48, "Brother Harold"),
      ...range(49, 49, "Lisa and Eric's family 8/30/26"),
      { file: "congregation-and-fellowship-2026/3-new-members-12-6-26.jpg", alt: "Welcome to 3 new members! 12/6/26" },
    ], 5), 30), 17, 23),
  },
  {
    // This album keeps its original web address (christmas-season-2026) because the blog article about the Advent service links to it.
    slug: "christmas-season-2026",
    title: "Christmas Advent Service 11/29/26",
    description: "The Christmas Advent Service at Flat Gap Baptist Church, November 29, 2026.",
    photos: arrange(
      moveAfter(
        arrange(
          coverFirst(
            CHRISTMAS_FILES.map((f) => ({
              file: `christmas-season-2026/${f}`,
              alt: "Christmas Advent Service 2026",
            })),
            20,
          ),
          [48, 12, 16, 47, 49, 46, 17, 45, 44, 43, 11, 10, 39, 41, 36, 38, 37],
          [15, 40, 42],
        ),
        29,
        15,
      ),
      [
        1, 2, 49, 3, 28, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 16, 29, 15, 30, 17, 18, 47, 51, 19, 31, 32, 34, 35, 36, 27,
        38, 37, 39, 40, 42, 41, 50, 44, 46, 26, 45, 21, 22, 23, 24, 43, 20, 25,
      ],
      [12, 33, 48],
    ),
  },
  {
    slug: "christmas-fellowship-2026",
    title: "Christmas Fellowship 12/20/26",
    description: "Christmas fellowship at Flat Gap Baptist Church, December 20, 2026.",
    // The photos are in the same folder as the Advent photos, in the order Pastor Eric chose them; the first is the album's cover.
    photos: CHRISTMAS_FELLOWSHIP_FILES.map((f) => ({
      file: `christmas-season-2026/${f}`,
      alt: "Christmas Fellowship 12/20/26",
    })),
  },
];

/** Only albums that have photos are shown. */
export const shownAlbums: Album[] = albums.filter((a) => a.photos.length > 0);

/**
 * An overall album that holds other albums. On the gallery page it shows as one album, and opening it
 * shows the albums inside it. The albums inside still have their own pages, with the same web
 * addresses as before (the blog article about the Advent service links to one of them).
 */
export type AlbumGroup = { slug: string; title: string; description: string; albums: string[] };

export const albumGroups: AlbumGroup[] = [
  {
    slug: "christmas-2026",
    title: "Christmas Season 2026",
    description: "The Christmas season at Flat Gap Baptist Church, 2026.",
    albums: ["christmas-season-2026", "christmas-fellowship-2026"],
  },
];

/** What the gallery page lists: each album that stands alone, and each overall album once, where its first album would have been. */
export type GalleryEntry = { kind: "album"; album: Album } | { kind: "group"; group: AlbumGroup; albums: Album[] };

export const galleryEntries: GalleryEntry[] = (() => {
  const out: GalleryEntry[] = [];
  const done = new Set<string>();
  for (const a of shownAlbums) {
    const group = albumGroups.find((g) => g.albums.includes(a.slug));
    if (!group) {
      out.push({ kind: "album", album: a });
    } else if (!done.has(group.slug)) {
      done.add(group.slug);
      out.push({ kind: "group", group, albums: group.albums.map((s) => shownAlbums.find((x) => x.slug === s)).filter((x): x is Album => Boolean(x)) });
    }
  }
  return out;
})();

/** The overall album that holds this album, if there is one. */
export const groupOf = (albumSlug: string): AlbumGroup | undefined => albumGroups.find((g) => g.albums.includes(albumSlug));

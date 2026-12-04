import type { Metadata } from "next";
import Link from "next/link";
import ComeSunday from "@/components/ComeSunday";
import PrintButton from "@/components/PrintButton";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { loadBible, type Book } from "@/lib/bible";
import { addDays, nowInChurch, weekday } from "@/lib/schedule";
import { church } from "@/lib/site";

export const metadata: Metadata = {
  title: "For children and grandchildren",
  description: `Bible verses to learn, Bible stories to read aloud, and a page to print, from ${church.name}.`,
  alternates: { canonical: "/children" },
};

// The page is rebuilt every hour so "this week's verse" changes on its own each Sunday.
export const revalidate = 3600;

/** A place in the King James Bible. The words themselves are always taken from the Bible text on this site. */
type Ref = { label: string; book: string; chapter: number; from: number; to?: number };

/** Twelve short verses, one for each week in turn. Pastor Eric can change this list. */
const verses: Ref[] = [
  { label: "Genesis 1:1", book: "genesis", chapter: 1, from: 1 },
  { label: "Psalm 23:1", book: "psalms", chapter: 23, from: 1 },
  { label: "Psalm 56:3", book: "psalms", chapter: 56, from: 3 },
  { label: "Psalm 118:24", book: "psalms", chapter: 118, from: 24 },
  { label: "Psalm 119:11", book: "psalms", chapter: 119, from: 11 },
  { label: "Proverbs 3:5", book: "proverbs", chapter: 3, from: 5 },
  { label: "Matthew 19:14", book: "matthew", chapter: 19, from: 14 },
  { label: "John 3:16", book: "john", chapter: 3, from: 16 },
  { label: "Ephesians 4:32", book: "ephesians", chapter: 4, from: 32 },
  { label: "Colossians 3:20", book: "colossians", chapter: 3, from: 20 },
  { label: "1 John 4:19", book: "1-john", chapter: 4, from: 19 },
  { label: "Joshua 1:9", book: "joshua", chapter: 1, from: 9 },
];

type Story = {
  id: string;
  title: string;
  where: string;
  book: string;
  chapter: number;
  key: Ref;
  /** The story in plain words. It is a retelling; the King James text is one click away. */
  paragraphs: string[];
  talk: string[];
};

const stories: Story[] = [
  {
    id: "noah",
    title: "Noah and the Ark",
    where: "Genesis 6 through 9",
    book: "genesis",
    chapter: 6,
    key: { label: "Genesis 6:8", book: "genesis", chapter: 6, from: 8 },
    paragraphs: [
      "Long ago the people of the earth had become very wicked, and it grieved the Lord. But there was one man, Noah, who found grace in the eyes of the Lord.",
      "God told Noah to build a great ark, a boat made of gopher wood, with a door in its side. Noah did everything just as God commanded him.",
      "Then the animals came to Noah, male and female of every kind, so they would be kept alive. Noah and his wife, his three sons and their wives went into the ark, eight people in all. And the Lord shut the door.",
      "The rain fell for forty days and forty nights, and the water covered even the high hills. But Noah and all who were with him were safe in the ark. After many months God caused the waters to go down. Noah sent out a dove. The first time it found no place to rest and came back to him. The next time it came back with a fresh olive leaf in its beak, and Noah knew the waters were drying up.",
      "When God told Noah to come out of the ark, he built an altar and gave thanks to the Lord. Then God set His bow, the rainbow, in the cloud, as a promise that He would never again flood the whole earth.",
    ],
    talk: [
      "What did God tell Noah to do, and did Noah obey?",
      "Who shut the door of the ark? What does that tell us about who kept Noah safe?",
      "What does the rainbow remind us of?",
    ],
  },
  {
    id: "david",
    title: "David and Goliath",
    where: "1 Samuel 17",
    book: "1-samuel",
    chapter: 17,
    key: { label: "1 Samuel 17:37", book: "1-samuel", chapter: 17, from: 37 },
    paragraphs: [
      "The army of Israel and the army of the Philistines stood on two hills with a valley between them. Every day for forty days a Philistine giant named Goliath came out and dared Israel to send a man to fight him. He was taller than any man there, and King Saul and all his soldiers were afraid.",
      "David was a young shepherd, the youngest of his brothers. His father sent him to the camp with food for his brothers. There David heard Goliath boasting against the armies of the living God, and David was not afraid, because he trusted the Lord.",
      "David told King Saul that while keeping his father's sheep he had killed a lion and a bear, and that the Lord who saved him from them would save him from this Philistine. Saul gave David his own armor, but it was too heavy. David took it off, picked up his shepherd's staff and his sling, and chose five smooth stones from the brook.",
      "Goliath laughed when he saw a boy coming out to fight him. But David said he was coming in the name of the Lord of hosts, so that all the earth would know there is a God in Israel. David ran toward Goliath, put a stone in his sling, and let it fly. The stone struck Goliath in the forehead and he fell on his face. Israel won the battle that day, and everyone knew that the battle belongs to the Lord.",
    ],
    talk: [
      "Why wasn't David afraid when everyone else was?",
      "What things in your life seem big and scary? What can we do when we feel afraid?",
      "Who did David say would win the battle?",
    ],
  },
  {
    id: "daniel",
    title: "Daniel in the Lions' Den",
    where: "Daniel 6",
    book: "daniel",
    chapter: 6,
    key: { label: "Daniel 6:23", book: "daniel", chapter: 6, from: 23 },
    paragraphs: [
      "Daniel loved God and prayed to Him every day. King Darius thought so highly of Daniel that he planned to put him over the whole kingdom. This made some of the other leaders jealous. They could find nothing wrong in Daniel's work, so they tricked the king into signing a law: for thirty days no one could pray to anyone but the king, or he would be thrown into a den of lions.",
      "Daniel knew about the law. But he went home, opened his window toward Jerusalem, and prayed to God three times a day, just as he always had. The jealous men saw him and told the king.",
      "The king was very sorry. He tried all day to find a way to save Daniel, but a law like that could not be changed. So Daniel was put into the den of lions, and a stone was laid over the opening. The king told Daniel that his God, whom he served all the time, would save him. Then the king went home and could not eat or sleep.",
      "Very early in the morning the king hurried to the den and called out to Daniel. Daniel answered! He said that God had sent His angel and shut the lions' mouths, so they had not hurt him. The king was glad and had Daniel taken out. No harm was found on him, because he believed in his God.",
    ],
    talk: [
      "Why did Daniel keep praying even when it was dangerous?",
      "What does it mean to believe in God? How did Daniel show it?",
      "When is it hard to do what is right? Who can help us?",
    ],
  },
  {
    id: "christmas",
    title: "The Birth of Jesus",
    where: "Luke 2",
    book: "luke",
    chapter: 2,
    key: { label: "Luke 2:11", book: "luke", chapter: 2, from: 11 },
    paragraphs: [
      "The ruler Caesar Augustus ordered that everyone be counted, each in his own city. So Joseph left Nazareth and went to Bethlehem, the city of David, and Mary, who was expecting a baby, went with him.",
      "While they were in Bethlehem, Mary's baby was born. She wrapped Him in swaddling clothes and laid Him in a manger, because there was no room for them in the inn.",
      "That night, shepherds were out in the fields keeping watch over their sheep. Suddenly an angel of the Lord stood before them, and the glory of the Lord shone all around them. They were very afraid. But the angel said not to fear, because he brought good news of great joy for all people. A Saviour was born that day, and they would find the baby wrapped in swaddling clothes, lying in a manger.",
      "Then a great crowd of angels appeared, praising God. When the angels had gone away, the shepherds hurried to Bethlehem and found Mary and Joseph, and the baby lying in the manger. They told everyone what they had been told about this child. Then the shepherds went back to their sheep, glorifying and praising God for everything they had heard and seen.",
    ],
    talk: [
      "Who was the first to hear the good news? What did they do?",
      "Why do you think God sent the news to shepherds in a field?",
      "What does the word Saviour mean? Who did Jesus come to save?",
    ],
  },
];

type Hymn = { id: string; title: string; credit: string; stanzas: string[] };

/** Old hymns whose words are free for anyone to print (published long before 1931). Only words, no recordings. */
const hymns: Hymn[] = [
  {
    id: "jesus-loves-me",
    title: "Jesus Loves Me",
    credit: "Words by Anna B. Warner, 1860",
    stanzas: [
      "Jesus loves me! this I know,\nFor the Bible tells me so;\nLittle ones to Him belong;\nThey are weak, but He is strong.",
      "Yes, Jesus loves me!\nYes, Jesus loves me!\nYes, Jesus loves me!\nThe Bible tells me so.",
    ],
  },
  {
    id: "little-children",
    title: "Jesus Loves the Little Children",
    credit: "Words by C. Herbert Woolston, first printed 1913",
    stanzas: [
      "Jesus loves the little children,\nAll the children of the world;\nRed and yellow, black and white,\nAll are precious in His sight,\nJesus loves the little children of the world.",
    ],
  },
  {
    id: "sunbeam",
    title: "Jesus Wants Me for a Sunbeam",
    credit: "Words by Nellie Talbot, 1900",
    stanzas: [
      "Jesus wants me for a sunbeam,\nTo shine for Him each day;\nIn every way try to please Him,\nAt home, at school, at play.",
      "A sunbeam, a sunbeam,\nJesus wants me for a sunbeam;\nA sunbeam, a sunbeam,\nI'll be a sunbeam for Him.",
    ],
  },
  {
    id: "joy",
    title: "I Have the Joy, Joy, Joy, Joy",
    credit: "Words and tune by George W. Cooke, 1925",
    stanzas: [
      "I have the joy, joy, joy, joy,\nDown in my heart,\nDown in my heart,\nDown in my heart!\nI have the joy, joy, joy, joy,\nDown in my heart,\nDown in my heart to stay.",
      "I have the peace that passeth understanding\nDown in my heart,\nDown in my heart,\nDown in my heart!\nI have the peace that passeth understanding\nDown in my heart,\nDown in my heart to stay.",
    ],
  },
  {
    id: "manger",
    title: "Away in a Manger",
    credit: "First printed in the 1880s; the writer is not known",
    stanzas: [
      "Away in a manger, no crib for a bed,\nThe little Lord Jesus laid down His sweet head.\nThe stars in the bright sky looked down where He lay,\nThe little Lord Jesus asleep on the hay.",
      "The cattle are lowing, the baby awakes,\nBut little Lord Jesus, no crying He makes.\nI love Thee, Lord Jesus! Look down from the sky,\nAnd stay by my cradle till morning is nigh.",
      "Be near me, Lord Jesus; I ask Thee to stay\nClose by me forever, and love me, I pray.\nBless all the dear children in Thy tender care,\nAnd fit us for heaven, to live with Thee there.",
    ],
  },
];

function pick(books: Book[], ref: Ref): string {
  const chapter = books.find((b) => b.slug === ref.book)?.chapters.find((c) => c.number === ref.chapter);
  const to = ref.to ?? ref.from;
  return (chapter?.verses ?? [])
    .filter((v) => v.number >= ref.from && v.number <= to)
    .map((v) => v.text)
    .join(" ");
}

const href = (ref: Ref) => `/bible/${ref.book}/${ref.chapter}#v${ref.from}`;

/** Every fourth word of four letters or more is left blank, for the print-and-fill-in sheet. */
function withBlanks(text: string): string {
  return text
    .split(" ")
    .map((w, i) => (i % 4 === 3 ? w.replace(/[A-Za-z']{4,}/, "__________") : w))
    .join(" ");
}

export default async function ChildrenPage() {
  // If the Bible text can't be loaded, the page still shows; the verses are left out until the next refresh.
  const books = await loadBible().catch(() => [] as Book[]);

  // A new verse each Sunday, going round the list of twelve.
  const today = nowInChurch().date;
  const sunday = addDays(today, -weekday(today));
  const weeks = Math.round((Date.parse(`${sunday}T12:00:00Z`) - Date.parse("2026-01-04T12:00:00Z")) / (7 * 86400000));
  const thisWeek = verses[((weeks % verses.length) + verses.length) % verses.length];
  const thisWeekText = pick(books, thisWeek);

  return (
    <>
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #worksheet, #worksheet * { visibility: visible; }
          #worksheet { position: absolute; left: 0; top: 0; width: 100%; border: none; }
        }
      `}</style>
      <SiteHeader />

      <section className="wrap pt-12 pb-8 md:pt-16">
        <p className="kicker">{church.name}</p>
        <h1 className="mt-3 font-display text-[2.6rem] leading-[1.02] md:text-[4rem]">For children and grandchildren</h1>
        <p className="mt-6 max-w-[40rem] text-[1.25rem] leading-relaxed text-ink-soft">
          A verse to learn each week, Bible stories to read aloud, and a page to print. Everything here is free to use.
        </p>
        <p className="mt-4 max-w-[40rem] text-ink-soft">
          Read a story out loud, talk it over using the questions, then open the Bible to the chapter and read it together. The stories
          are retold in plain words. Every verse of Scripture is in the King James Bible.
        </p>
        <p className="mt-6 font-sans text-[1rem] font-semibold">
          <a href="#verse" className="link">
            This week&rsquo;s verse
          </a>
          {" · "}
          {stories.map((s, i) => (
            <span key={s.id}>
              {i > 0 && " · "}
              <a href={`#${s.id}`} className="link">
                {s.title}
              </a>
            </span>
          ))}
          {" · "}
          <a href="#hymns" className="link">
            Hymns
          </a>
        </p>
      </section>

      {/* ---------- verse of the week ---------- */}
      <section id="verse" className="border-y border-rule bg-paper-deep">
        <div className="wrap py-14 md:py-20">
          <p className="kicker">Verse of the week</p>
          <h2 className="mt-3 font-display text-[2.1rem] leading-tight md:text-[2.7rem]">{thisWeek.label}</h2>
          {thisWeekText && (
            <blockquote className="mt-6 max-w-[40rem] text-[1.5rem] italic leading-relaxed md:text-[1.8rem]">&ldquo;{thisWeekText}&rdquo;</blockquote>
          )}
          <p className="mt-6 max-w-[40rem] text-ink-soft">
            Say it together a few times each day this week. Then see if the child can say it back without looking.
          </p>
          <p className="mt-4 font-sans text-[1rem] font-semibold">
            <Link href={href(thisWeek)} className="link">
              Read it in our King James Bible &rarr;
            </Link>
          </p>

          {/* The print-and-fill-in sheet. Only this box comes out of the printer. */}
          <div className="mt-10 max-w-[40rem]">
            <PrintButton label="Print the fill-in-the-blank sheet" />
            <div id="worksheet" className="mt-6 border-2 border-ink bg-paper p-6 sm:p-8">
              <p className="font-display text-[1.8rem] leading-tight">Fill in the missing words</p>
              <p className="mt-2 font-sans text-[1rem]">
                Name: ______________________ &nbsp; Date: ______________
              </p>
              {thisWeekText && <p className="mt-6 text-[1.5rem] leading-[2.2] md:text-[1.7rem]">&ldquo;{withBlanks(thisWeekText)}&rdquo;</p>}
              <p className="mt-4 font-semibold">{thisWeek.label}</p>
              <p className="mt-6 font-sans text-[0.9rem] text-ink-soft">{church.name} &middot; {church.city}, {church.stateCode}</p>
            </div>
          </div>

          <details className="mt-10 max-w-[40rem]">
            <summary className="cursor-pointer font-sans text-[1.05rem] font-bold">All twelve verses, in the order we go through them</summary>
            <ul className="mt-4 space-y-5">
              {verses.map((v) => (
                <li key={v.label}>
                  <p className="font-sans font-bold">
                    <Link href={href(v)} className="link">
                      {v.label}
                    </Link>
                  </p>
                  <p className="mt-1 italic text-ink-soft">{pick(books, v)}</p>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      {/* ---------- stories ---------- */}
      {stories.map((s, n) => (
        <section key={s.id} id={s.id} className={n % 2 ? "border-b border-rule bg-paper-deep" : "border-b border-rule"}>
          <div className="wrap py-14 md:py-20">
            <p className="kicker">Bible story</p>
            <h2 className="mt-3 font-display text-[2.1rem] leading-tight md:text-[2.7rem]">{s.title}</h2>
            <p className="mt-2 font-sans text-[1rem] font-semibold">
              <Link href={`/bible/${s.book}/${s.chapter}`} className="link">
                Read {s.where} in the Bible &rarr;
              </Link>
            </p>
            <div className="mt-6 max-w-[40rem] space-y-5">
              {s.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {pick(books, s.key) && (
              <blockquote className="mt-8 max-w-[40rem] border-l-4 border-brick pl-6 text-[1.2rem] italic leading-relaxed">
                &ldquo;{pick(books, s.key)}&rdquo;
                <span className="mt-2 block font-sans text-[0.95rem] font-semibold not-italic">
                  <Link href={href(s.key)} className="link">
                    {s.key.label}
                  </Link>
                </span>
              </blockquote>
            )}
            <div className="mt-8 max-w-[40rem]">
              <p className="font-sans text-[1.05rem] font-bold">Talk about it</p>
              <ul className="mt-3 list-disc space-y-2 pl-6 marker:text-brick">
                {s.talk.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      {/* ---------- hymns ---------- */}
      <section id="hymns" className="border-b border-rule">
        <div className="wrap py-14 md:py-20">
          <p className="kicker">Sing together</p>
          <h2 className="mt-3 font-display text-[2.1rem] leading-tight md:text-[2.7rem]">Hymns to sing together</h2>
          <p className="mt-4 max-w-[40rem] text-ink-soft">
            Old favorites that children love, with the words to sing along. Sing them at home, in the car, or at bedtime.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {hymns.map((h) => (
              <div key={h.id} id={h.id} className="rounded-sm bg-paper p-6 shadow-[0_1px_0_var(--rule),0_10px_24px_-18px_rgba(29,27,23,0.45)]">
                <h3 className="font-display text-[1.6rem] leading-tight">{h.title}</h3>
                <p className="mt-1 font-sans text-[0.9rem] text-ink-soft">{h.credit}</p>
                <div className="mt-4 space-y-4">
                  {h.stanzas.map((s, i) => (
                    <p key={i} className="whitespace-pre-line text-[1.1rem] leading-relaxed">
                      {s}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-14 md:py-20">
        <div className="max-w-[40rem]">
          <ComeSunday />
        </div>
      </section>
      <SiteFooter />
    </>
  );
}

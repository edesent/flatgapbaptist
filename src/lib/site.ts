/**
 * Everything a pastor or volunteer is likely to change lives in this file:
 * service times, special events, address and phone.
 *
 * Sources: the Small Church Grant entry Pastor Eric Lauterwasser sent in
 * (October 2026: name, address, the Fish Fry and Gospel Sing), his emails of
 * October 23 and October 25, 2026 (service times, attendance, phone, pastor
 * history), and the church's Google Maps listing (church phone).
 */

import eventsFile from "@/content/events.json";
import noticeFile from "@/content/notice.json";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://flatgapbaptist.elijahdesent.com";

/**
 * Preview hosts stay out of search. Once NEXT_PUBLIC_SITE_URL is set to the
 * church's real domain this turns off by itself.
 */
export const isDemo = /(\.dfd\.llc|\.vercel\.app|\.elijahdesent\.com)$/.test(new URL(siteUrl).hostname);

/** The church's own time zone. Every "today" and "next service" is worked out here. */
export const TZ = "America/New_York";

export const church = {
  name: "Flat Gap Baptist Church",
  short: "Flat Gap Baptist",
  street: "Flat Gap Drive",
  streetNumber: "75",
  city: "Flat Gap",
  stateCode: "KY",
  state: "Kentucky",
  zip: "41219",
  county: "Johnson County",
  /** Per Pastor Eric's email, October 25, 2026. */
  attendance: "40 or 50",
  /**
   * The church phone from its Google listing, base64'd so it never sits in
   * the HTML for scrapers: `printf 6062654800 | base64`. Rendered by
   * components/Phone.tsx. Never type the digits into a page.
   */
  phoneB64: "NjA2MjY1NDgwMA==",
  mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=Flat+Gap+Baptist+Church,+75+Flatgap+Dr,+Flatgap,+KY+41219",
  facebook: "",
  youtube: "",
};

export const pastor = {
  name: "Eric Lauterwasser",
  first: "Eric",
  title: "Brother",
  /** His home number, from his email of October 25, 2026: `printf 6062973878 | base64`. */
  phoneB64: "NjA2Mjk3Mzg3OA==",
};

/** Per Pastor Eric's email, October 29, 2026 (dropped "today" — the next sentence already has one). */
export const pastorHistory = "Brother Harold Salyer was the pastor from 1964 through 1991 and still faithfully attends.";

/**
 * The regular week. `nth` limits a service to certain weeks of the month
 * (e.g. worship on the first and third Sundays only).
 */
export type Service = {
  id: string;
  name: string;
  /** 0 = Sunday … 6 = Saturday */
  dow: number;
  time24: string;
  nth?: number[];
  rule: string;
  note: string;
  /** Still shown in the full service-times list, just left out of the homepage "Next:" banner. */
  excludeFromNext?: boolean;
  /**
   * Only meets between the spring and fall clock changes (daylight saving time).
   * In winter the site says there is no meeting and when it starts again.
   */
  seasonal?: boolean;
};

// Confirmed by Pastor Eric's email, October 25, 2026.
export const services: Service[] = [
  { id: "school", name: "Sunday School", dow: 0, time24: "09:30", rule: "Sundays", note: "Meet in the fellowship hall." },
  { id: "worship", name: "Morning Worship", dow: 0, time24: "11:00", rule: "Sundays", note: "Hymns, prayer and preaching." },
  {
    id: "prayer",
    name: "Prayer Meeting",
    dow: 3,
    time24: "19:00",
    rule: "Wednesdays",
    note: "Bible study and prayer, March through early November.",
    /** Pastor Eric's email, Nov 1, 2026: leave it out of the automatic "next" rotation. */
    excludeFromNext: true,
    /** Starts the Wednesday after the March clock change; last meeting is the Wednesday before the November one. */
    seasonal: true,
  },
];

/**
 * Driving directions to the church, one entry per town, most important first. The first is open
 * on the home page; the rest open when tapped. Routes and times are from Pastor Eric.
 */
export type Route = { from: string; time: string; steps: string[] };

export const routes: Route[] = [
  {
    from: "Paintsville",
    time: "about 20 minutes",
    steps: [
      "Take KY 40 west out of town.",
      "Bear right onto KY 172 toward West Liberty and go about 7 miles.",
      "Turn right on KY 689 at Wade's One Stop and go about a mile into Flat Gap.",
      "At the end of the road, turn left onto KY 1092, then take the first right onto Flat Gap Drive. The church is on your left.",
    ],
  },
  {
    from: "Martha",
    time: "about 15 minutes",
    steps: [
      "From Ralph's Market, take KY 469 for about 2.6 miles.",
      "Turn left onto KY 1092 and go about 6 miles, just past Flat Gap Elementary.",
      "Turn left onto Flat Gap Drive. The church is on your left.",
    ],
  },
  {
    from: "Blaine",
    time: "about 20 minutes",
    steps: [
      "Take KY 201 south for about 10 miles.",
      "Turn right onto KY 1092. After 3.2 miles, turn right onto Flat Gap Drive. The church is on your left.",
    ],
  },
  {
    from: "Salyersville",
    time: "about 30 minutes",
    steps: [
      "Take KY 40 East for about 14 miles.",
      "Turn left onto KY 172 toward West Liberty and go about 7 miles.",
      "Turn right onto KY 689 at Wade's One Stop and go about a mile into Flat Gap.",
      "At the end of the road, turn left onto KY 1092, then take the first right onto Flat Gap Drive. The church is on your left.",
    ],
  },
  {
    from: "Prestonsburg",
    time: "about 30 minutes",
    steps: [
      "Take US 23 North to Paintsville.",
      "In Paintsville, take KY 40 west out of town.",
      "Bear right onto KY 172 toward West Liberty and go about 7 miles.",
      "Turn right onto KY 689 at Wade's One Stop and go about a mile into Flat Gap.",
      "At the end of the road, turn left onto KY 1092, then take the first right onto Flat Gap Drive. The church is on your left.",
    ],
  },
  {
    from: "West Liberty",
    time: "about 40 minutes",
    steps: [
      "Take US 460 toward Paintsville.",
      "Turn left onto KY 172 East for about 26 miles.",
      "Turn left onto KY 689 at Wade's One Stop and go about a mile into Flat Gap.",
      "At the end of the road, turn left onto KY 1092, then take the first right onto Flat Gap Drive. The church is on your left.",
    ],
  },
  {
    from: "Louisa",
    time: "about 45 minutes",
    steps: [
      "Take US 23 South.",
      "Turn right onto KY 201 and go about 6 miles.",
      "Turn left onto KY 1092. After 3.2 miles, turn right onto Flat Gap Drive. The church is on your left.",
    ],
  },
];

/**
 * Special events. They live in src/content/events.json, which Pastor Eric
 * adds to, changes and clears from the editor at /edit. Each has a start date
 * and an `endsOn` date; it drops off the site by itself the day after it ends
 * (the layout re-renders hourly). Dates are YYYY-MM-DD.
 */
export type SpecialEvent = {
  id: string;
  title: string;
  start: string;
  endsOn: string;
  /** Shown instead of a time. Leave out when `time24` is set. */
  when?: string;
  time24?: string;
  summary: string;
  href?: string;
};

export const events = eventsFile as SpecialEvent[];

/**
 * One line across the top of the page ("Trunk or Treat this Saturday at 6!").
 * Lives in src/content/notice.json and is set from /edit. Empty text means no
 * notice; `until` (YYYY-MM-DD, optional) takes it down after that day.
 */
export type Notice = { text: string; until: string };
export const notice = noticeFile as Notice;

/** Online giving: none yet. Leave `url` empty and the site never shows a Give button. */
export const giving = {
  provider: "",
  url: "",
  label: "Give online",
};

/**
 * The header links. The first three jump to sections of the home page. `short`
 * is used on tablets; `phone` links are the only ones shown on a phone.
 */
export type NavItem = {
  href: string;
  label: string;
  short: string;
  phone?: boolean;
  /** Links shown in a drop-down under this one. */
  children?: { href: string; label: string }[];
};

export const nav: NavItem[] = [
  { href: "/#times", label: "Service times", short: "Times" },
  { href: "/#saved", label: "How to be saved", short: "Saved", phone: true },
  { href: "/#find", label: "Directions", short: "Directions", phone: true },
  {
    href: "/history",
    label: "About",
    short: "About",
    children: [
      { href: "/pastor", label: "Our Pastor" },
      { href: "/history", label: "Church History" },
    ],
  },
  { href: "/gallery", label: "Photo Gallery", short: "Photos", phone: true },
  {
    href: "/blog",
    label: "Study",
    short: "Study",
    children: [
      { href: "/blog", label: "Blog" },
      { href: "/devotional", label: "Daily Devotional" },
      { href: "/bible", label: "King James Bible" },
      { href: "/verse", label: "A Verse to Meditate On" },
    ],
  },
];

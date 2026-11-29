import type { Metadata } from "next";
import Link from "next/link";
import { BASE, getComparison } from "./compare";

export const dynamic = "force-static";
export const metadata: Metadata = {
  title: "Text check",
  robots: { index: false, follow: false, nocache: true },
};

export default async function Page() {
  let out: Awaited<ReturnType<typeof getComparison>> | null = null;
  let problem = "";
  try {
    out = await getComparison();
  } catch (e) {
    problem = e instanceof Error ? e.message : "unknown problem";
  }
  return (
    <main style={{ maxWidth: 1000, margin: "0 auto", padding: "2rem 1rem", fontFamily: "sans-serif", lineHeight: 1.5 }}>
      <h1>Text check (temporary)</h1>
      {!out ? (
        <p>The comparison could not run: {problem}</p>
      ) : (
        <>
          <p>
            Second text lines read: {out.lines}. Book codes seen: {out.codes}. Verses compared: {out.verses}. Identical: {out.same}.
            Verses that differ: {out.differing}. In ours but not theirs: {out.missingInTheirs.length}. In theirs but not ours:{" "}
            {out.missingInOurs}.
          </p>
          <p>
            Differences by kind: hyphens or spacing {out.counts.joins}; different words or spellings {out.counts.words}; punctuation only{" "}
            {out.counts.punct}; capital letters only {out.counts.caps}.
          </p>
          <ul>
            {out.sections.map((s) => (
              <li key={s.slug}>
                <Link href={`/${BASE}/${s.slug}`}>{s.title}</Link> ({s.lines.length} lines)
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}

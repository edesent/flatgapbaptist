import type { Metadata } from "next";
import { getComparison } from "../compare";

export const dynamic = "force-static";
export const dynamicParams = false;
export const metadata: Metadata = {
  title: "Text check",
  robots: { index: false, follow: false, nocache: true },
};

export async function generateStaticParams() {
  try {
    const r = await getComparison();
    return r.sections.map((s) => ({ page: s.slug }));
  } catch {
    return [{ page: "error" }];
  }
}

export default async function Page({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  let problem = "";
  let found: Awaited<ReturnType<typeof getComparison>>["sections"][number] | undefined;
  try {
    const out = await getComparison();
    found = out.sections.find((s) => s.slug === page);
  } catch (e) {
    problem = e instanceof Error ? e.message : "unknown problem";
  }
  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "2rem 1rem", fontFamily: "sans-serif", lineHeight: 1.35 }}>
      {!found ? (
        <p>The comparison could not run: {problem || "section not found"}</p>
      ) : (
        <>
          <h1>{found.title}</h1>
          <pre style={{ whiteSpace: "pre-wrap", fontSize: "0.85rem" }}>{found.lines.join("\n")}</pre>
        </>
      )}
    </main>
  );
}

"use client";

/** A button that prints the page. The children's page uses it so only the worksheet comes out of the printer. */
export default function PrintButton({ label = "Print this page" }: { label?: string }) {
  return (
    <button type="button" className="btn no-print" onClick={() => window.print()}>
      {label}
    </button>
  );
}

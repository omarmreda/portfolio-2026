"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-11 items-center bg-ink px-5 text-sm text-sheet transition-colors hover:bg-clay print:hidden"
    >
      Save as PDF
    </button>
  );
}

import Link from "next/link";
import { SheetLabel } from "@/components/sheet";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-3xl flex-col justify-center px-4 py-16">
      <SheetLabel number="A-404" title="Sheet missing" />
      <h1 className="mt-6 font-display text-5xl tracking-tight">This sheet isn&apos;t in the set.</h1>
      <p className="mt-4 max-w-md leading-relaxed text-ink/80">
        The page you followed doesn&apos;t exist. The full drawing set starts on the home page.
      </p>
      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          href="/"
          className="inline-flex h-11 items-center bg-ink px-5 text-sm text-sheet transition-colors hover:bg-clay"
        >
          Back to the home page
        </Link>
        <Link
          href="/cv"
          className="inline-flex h-11 items-center border border-ink px-5 text-sm transition-colors hover:bg-ink hover:text-sheet"
        >
          View CV
        </Link>
      </div>
    </main>
  );
}

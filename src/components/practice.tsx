import { practice } from "@/content/profile";
import { SheetLabel } from "@/components/sheet";

export function Practice() {
  return (
    <section id="practice" className="scroll-mt-24 mx-auto w-full max-w-[1440px] px-4 py-16 md:px-6 md:py-24">
      <SheetLabel number="A-200" title="Sections" />
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-4xl tracking-tight sm:text-5xl">Practice</h2>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          How a feature actually leaves
        </p>
      </div>
      <ol className="mt-10 grid gap-px bg-ink/15 sm:grid-cols-3">
        {practice.map((item) => (
          <li key={item.index} className="bg-desk p-6 sm:p-7">
            <p className="font-mono text-xs tracking-[0.16em] text-clay">{item.index}</p>
            <h3 className="mt-6 font-display text-2xl tracking-tight">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/80">{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

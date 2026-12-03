import { ArrowUpRight } from "lucide-react";
import { work } from "@/content/profile";

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 mx-auto w-full max-w-[1440px] px-4 pt-16 md:px-6 md:pt-24">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 pb-4">
        <h2 className="font-display text-4xl tracking-tight sm:text-5xl">Selected work</h2>
        <p className="max-w-sm text-sm leading-relaxed text-muted">
          A marketplace product with paying customers, then the client sites that came before it.
        </p>
      </div>
      <div className="divide-y divide-ink/15 border-b border-ink/15">
        {work.map((item) => {
          const body = (
            <>
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-xs tracking-[0.16em] text-muted">{item.index}</p>
                {"href" in item ? (
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-transform group-hover:translate-x-0.5">
                    {item.hrefLabel}
                    <ArrowUpRight aria-hidden size={14} strokeWidth={1.5} />
                  </span>
                ) : (
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    Marketplace
                  </span>
                )}
              </div>
              <h3 className="mt-6 font-display text-3xl tracking-tight sm:text-4xl">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.meta}</p>
              <p className="mt-1 text-sm">{item.role}</p>
              <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-ink/80">{item.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {item.stack.map((tool) => (
                  <li
                    key={tool}
                    className="border border-ink/15 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </>
          );

          const className =
            "group block py-8 transition-colors sm:py-10 focus-visible:outline-offset-4";

          if ("href" in item) {
            return (
              <a
                key={item.index}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {body}
              </a>
            );
          }

          return (
            <article key={item.index} className={className}>
              {body}
            </article>
          );
        })}
      </div>
    </section>
  );
}

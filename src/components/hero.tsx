import Image from "next/image";
import Link from "next/link";
import { profile, proofs } from "@/content/profile";
import { SheetLabel } from "@/components/sheet";

function Line({
  n,
  indent = false,
  children,
}: {
  n: string;
  indent?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[1.2rem_1fr] gap-2.5">
      <span className="text-right text-white/35 select-none">{n}</span>
      <span className={indent ? "pl-[2ch]" : undefined}>{children}</span>
    </div>
  );
}

function Sketch() {
  return (
    <aside className="flex flex-col border border-ink/80 bg-panel text-left text-sheet shadow-[0_28px_60px_rgba(20,19,17,0.22)]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <p className="flex items-center gap-2 font-mono text-[12px]">
          <span className="h-2 w-2 bg-lime" aria-hidden />
          sketch.ts
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">Sketch</p>
      </div>
      <div className="px-4 py-3 pb-28 font-mono text-[13px] leading-6 sm:text-[14px] sm:leading-7 md:pb-8">
        <Line n="01">
          <span className="text-lime">type</span>{" "}
          <span className="text-[#f0c9a0]">IssueTemplate</span> = {"{"}
        </Line>
        <Line n="02" indent>
          id: <span className="text-[#f0c9a0]">string</span>;
        </Line>
        <Line n="03" indent>
          fields: <span className="text-[#f0c9a0]">Field</span>[];
        </Line>
        <Line n="04" indent>
          screen: <span className="text-[#f3a894]">&quot;compose&quot;</span> |{" "}
          <span className="text-[#f3a894]">&quot;review&quot;</span>;
        </Line>
        <Line n="05">{"}"};</Line>
        <Line n="06" />
        <Line n="07">
          <span className="text-lime">async function</span>{" "}
          <span className="text-[#f0c9a0]">publish</span>(template: IssueTemplate) {"{"}
        </Line>
        <Line n="08" indent>
          <span className="text-lime">const</span> saved = <span className="text-lime">await</span> forge
        </Line>
        <Line n="09" indent>
          .invoke(<span className="text-[#f3a894]">&quot;publish&quot;</span>, template);
        </Line>
        <Line n="10" indent>
          <span className="text-lime">return</span> saved.id;
          <span className="caret" aria-hidden />
        </Line>
        <Line n="11">{"}"}</Line>
      </div>
    </aside>
  );
}

const display =
  "max-w-full font-mark text-[clamp(1.2rem,6.1vw,1.75rem)] leading-none font-extrabold tracking-[-0.045em] text-balance md:text-[clamp(1.85rem,3.3vw,3rem)]";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="mx-auto w-full max-w-[1440px] overflow-visible px-4 pt-14 md:px-6 md:pt-16">
      <div className="relative overflow-visible border border-ink bg-sheet px-4 pt-5 pb-8 sm:px-7 lg:px-10 lg:pt-6">
        <span aria-hidden className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-ink" />
        <span aria-hidden className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t border-r border-ink" />
        <span aria-hidden className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-ink" />
        <span aria-hidden className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r border-b border-ink" />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <SheetLabel number="A-001" title="Front elevation" />
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            React · Node.js · TypeScript
          </p>
        </div>

        <div className="relative z-20 mx-auto mt-6 flex w-full max-w-5xl flex-col items-center gap-1 text-center md:grid md:grid-cols-[minmax(0,1fr)_minmax(6.5rem,14rem)_minmax(0,1fr)] md:items-end md:gap-x-3 md:text-left">
          <h1 id="hero-title" className={`${display} md:justify-self-end md:text-right`}>
            I used to build buildings.
            <span className="sr-only"> Now I build software.</span>
          </h1>
          <div className="hidden md:block" />
          <p aria-hidden className={`${display} text-clay md:justify-self-start`}>
            Now I build software.
          </p>
        </div>

        <div className="relative z-0 mt-3">
          <Sketch />
          <div className="portrait-stage absolute bottom-0 left-1/2 z-10 aspect-square w-[min(74vw,30rem)] -translate-x-1/2">
            <Image
              src="/omar-reda.png"
              alt="Portrait of Omar Reda"
              fill
              priority
              quality={85}
              sizes="(min-width: 768px) 400px, 74vw"
              className="portrait-photo object-contain object-bottom"
            />
          </div>
        </div>

        <div className="relative z-20 mt-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
            <div className="max-w-xl">
              <p
                aria-hidden
                className="font-display text-[clamp(1.8rem,2.6vw,2.5rem)] leading-none font-medium tracking-[-0.04em] text-clay italic"
              >
                Shipped. Tested. Owned.
              </p>
              <p className="mt-3 max-w-lg text-pretty text-sm leading-relaxed text-ink/80 sm:text-[15px]">
                I&apos;m Omar Reda, a senior full stack developer in Cairo. I spent three years as
                an architectural site engineer before I moved into software. Now I own the
                interface and the API on a live, Cloud Fortified Atlassian Marketplace app, with
                full unit coverage and clean architecture.
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-clay">
                {profile.relocation}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Link
                href="/cv"
                className="inline-flex h-11 items-center bg-ink px-5 text-sm whitespace-nowrap text-sheet transition-colors hover:bg-clay"
              >
                Download CV
              </Link>
              <a
                href="#work"
                className="inline-flex h-11 items-center border border-ink bg-sheet px-5 text-sm whitespace-nowrap transition-colors hover:bg-ink hover:text-sheet"
              >
                Selected work
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-ink/15 pt-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Experience · senior full stack, Cairo
          </p>
          <dl className="mt-3 grid gap-5 sm:grid-cols-3 sm:gap-0">
            {proofs.map((item, index) => (
              <div
                key={item.label}
                className={index === 0 ? "sm:pr-6" : "sm:border-l sm:border-ink/15 sm:px-6"}
              >
                <dt className="font-display text-[clamp(2.2rem,3.4vw,3.1rem)] leading-none tracking-tight">
                  {item.value}
                </dt>
                <dd className="mt-2 text-sm">{item.label}</dd>
                <dd className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {item.note}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

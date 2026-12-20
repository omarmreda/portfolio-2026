import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { Contact } from "@/components/contact";
import { Header } from "@/components/header";
import { SheetLabel } from "@/components/sheet";
import { caseStudy, marketplaceUrl } from "@/content/profile";

export const metadata: Metadata = {
  title: `Case study: ${caseStudy.title} — Omar Reda`,
  description:
    "How Omar Reda builds and maintains a Cloud Fortified Atlassian Marketplace app: 4.9/5 from 56 reviewers, 20+ full stack features, 100% unit coverage.",
  alternates: { canonical: "/work/jira-templates" },
};

export default function JiraCaseStudy() {
  return (
    <>
      <Header />
      <main>
        <section className="mx-auto w-full max-w-[1440px] px-4 pt-14 md:px-6 md:pt-20">
          <div className="border border-ink bg-sheet px-4 py-8 sm:px-8 lg:px-12 lg:py-12">
            <SheetLabel number="A-101" title="Case study" />
            <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.2rem,5vw,4.2rem)] leading-[0.95] tracking-tight">
              {caseStudy.title}
            </h1>
            <p className="mt-4 text-sm text-muted">
              {caseStudy.company} · {caseStudy.dates}
            </p>
            <p className="mt-1 text-sm">{caseStudy.role}</p>
            <a
              href={marketplaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] hover:text-clay"
            >
              Atlassian Marketplace listing
              <ArrowUpRight aria-hidden size={14} strokeWidth={1.5} />
            </a>

            <dl className="mt-10 grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
              {caseStudy.numbers.map((item) => (
                <div key={item.label} className="bg-sheet p-5">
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
        </section>

        <section className="mx-auto grid w-full max-w-[1440px] gap-10 px-4 py-16 md:grid-cols-2 md:px-6 md:py-24">
          {caseStudy.sections.map((section, index) => (
            <div key={section.heading} className="border-t border-ink/15 pt-6">
              <p className="font-mono text-xs tracking-[0.16em] text-clay">0{index + 1}</p>
              <h2 className="mt-4 font-display text-3xl tracking-tight">{section.heading}</h2>
              <p className="mt-3 max-w-xl text-pretty leading-relaxed text-ink/80">{section.body}</p>
            </div>
          ))}
          <ul className="flex flex-wrap gap-2 md:col-span-2">
            {caseStudy.stack.map((tool) => (
              <li
                key={tool}
                className="border border-ink/15 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted"
              >
                {tool}
              </li>
            ))}
          </ul>
        </section>
        <Contact />
      </main>
    </>
  );
}

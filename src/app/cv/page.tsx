import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/print-button";
import { education, jobs, profile, skillGroups } from "@/content/profile";

export const metadata: Metadata = {
  title: "CV — Omar Reda, Senior Full Stack Developer",
  description: `CV of ${profile.name}, senior full stack developer (React, Node.js, TypeScript). ${profile.relocation}.`,
  alternates: { canonical: "/cv" },
};

export default function CvPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 md:py-16 print:max-w-none print:p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href="/" className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted hover:text-ink">
          ← {profile.siteLabel}
        </Link>
        <PrintButton />
      </div>

      <article className="mt-8 border border-ink bg-sheet p-6 sm:p-10 print:mt-0 print:border-0 print:p-0">
        <header className="border-b border-ink/15 pb-6">
          <h1 className="font-display text-4xl tracking-tight">{profile.name}</h1>
          <p className="mt-1 text-lg">{profile.role}</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            {profile.stack} · {profile.location}
          </p>
          <p className="mt-3 text-sm text-clay">{profile.relocation}.</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <a href={profile.site}>{profile.siteLabel}</a>
            </li>
            <li>
              <a href={profile.linkedin}>{profile.linkedinLabel}</a>
            </li>
            <li>
              <a href={profile.github}>{profile.githubLabel}</a>
            </li>
          </ul>
        </header>

        <section className="border-b border-ink/15 py-6">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Summary</h2>
          <p className="mt-3 text-pretty leading-relaxed">{profile.summary}</p>
        </section>

        <section className="border-b border-ink/15 py-6">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Experience</h2>
          <ol className="mt-4 space-y-6">
            {jobs.map((job) => (
              <li key={`${job.company}-${job.dates}`} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-medium">
                    {job.role}, {job.company}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    {job.dates}
                  </p>
                </div>
                <p className="text-sm text-muted">{job.place}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {job.tech.length ? (
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {job.tech.join(" · ")}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        </section>

        <section className="border-b border-ink/15 py-6">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Skills</h2>
          <dl className="mt-3 space-y-2 text-sm">
            {skillGroups.map((group) => (
              <div key={group.label} className="grid gap-1 sm:grid-cols-[10rem_1fr]">
                <dt className="text-muted">{group.label}</dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="pt-6">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Education</h2>
          <ul className="mt-3 space-y-3 text-sm">
            {education.map((item) => (
              <li key={item.title}>
                <p className="font-medium">
                  {item.title} · {item.dates}
                </p>
                <p className="text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}

import { ArrowUpRight } from "lucide-react";
import { mailto, profile } from "@/content/profile";
import { TitleBlock } from "@/components/sheet";

const links = [
  { href: profile.linkedin, label: "LinkedIn", external: true },
  { href: profile.github, label: "GitHub", external: true },
  { href: "/cv", label: "CV", external: false },
] as const;

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-ink text-sheet">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-4 py-16 md:px-6 md:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
          Cairo · {profile.relocation}
        </p>
        <div>
          <h2 className="max-w-3xl font-display text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.9] tracking-tight">
            If it has to keep working after launch, I want to build it.
          </h2>
          <a
            href={mailto}
            className="mt-8 inline-flex max-w-full items-center bg-lime px-5 py-4 font-display text-[clamp(1.4rem,3vw,2.2rem)] leading-none tracking-tight break-all text-ink transition-colors hover:bg-sheet"
          >
            {profile.email}
          </a>
        </div>
        <ul className="flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:flex-wrap sm:gap-x-8">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="inline-flex items-center gap-1.5 text-sm text-white/80 transition-colors hover:text-lime"
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {link.label}
                {link.external ? <ArrowUpRight aria-hidden size={14} strokeWidth={1.5} /> : null}
              </a>
            </li>
          ))}
        </ul>
        <TitleBlock tone="dark" />
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
          © 2026 {profile.name} · {profile.siteLabel}
        </p>
      </div>
    </section>
  );
}

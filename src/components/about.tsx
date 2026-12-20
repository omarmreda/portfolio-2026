import { roles, specs } from "@/content/profile";
import { SheetLabel } from "@/components/sheet";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-ink/15">
      <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
        <div className="order-2 lg:order-1">
          <SheetLabel number="A-300" title="Details" />
          <h2 className="mt-3 font-display text-4xl tracking-tight sm:text-5xl">About</h2>
          <div className="mt-6 max-w-xl space-y-4 text-pretty leading-relaxed text-ink/80">
            <p>
              I trained as an architectural engineer at the British University in Egypt,
              then spent three years on sites with Orbita for Contracting. Software
              started in 2023. The habit that came with me is to measure the structure,
              then leave it so the next person can work on it.
            </p>
            <p>
              That shows up in the current job. Refactoring the legacy app lifted
              SonarQube maintainability by 40%, and the features I ship there go out
              with full unit coverage.
            </p>
          </div>
          <ol className="mt-10 border-t border-ink/15">
            {roles.map((role) => (
              <li
                key={role.place}
                className="grid gap-1 border-b border-ink/15 py-4 sm:grid-cols-[8rem_1fr] sm:items-baseline sm:gap-6"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {role.when}
                </p>
                <p>
                  <span className="block text-base">{role.place}</span>
                  <span className="block text-sm text-muted">{role.title}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="order-1 border border-ink bg-sheet p-6 sm:p-8 lg:order-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Spec</p>
          <dl className="mt-6">
            {specs.map((spec) => (
              <div key={spec.label} className="border-t border-ink/15 py-4 first:border-t-0 first:pt-0">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {spec.label}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed">{spec.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-2 border-t border-ink/15 pt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Education</p>
            <p className="mt-2 text-sm leading-relaxed">
              B.Eng. Architectural Engineering, The British University in Egypt,
              validated by Loughborough University. 2013 — 2018.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink/80">
              Udacity Professional Frontend Development Nanodegree, React.js
              Cross-Skilling Track.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Drawing-set details. Omar trained and worked as an architectural engineer
 * before software, so the site reads like a set of construction drawings:
 * every section is a numbered sheet and the footer carries a title block.
 */
export function SheetLabel({ number, title }: { number: string; title: string }) {
  return (
    <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
      <span className="border border-ink/40 px-1.5 py-0.5 text-ink">{number}</span>
      {title}
    </p>
  );
}

const rows = [
  { label: "Project", value: "omarreda.dev" },
  { label: "Drawn by", value: "O. Reda" },
  { label: "Discipline", value: "Full stack" },
  { label: "Scale", value: "1:1" },
  { label: "Sheet", value: "A-000" },
  { label: "Rev", value: "2026" },
] as const;

export function TitleBlock({ tone = "light" }: { tone?: "light" | "dark" }) {
  const border = tone === "dark" ? "border-white/25" : "border-ink";
  const label = tone === "dark" ? "text-white/45" : "text-muted";
  return (
    <dl
      aria-label="Title block"
      className={`grid grid-cols-2 border ${border} font-mono text-[10px] uppercase tracking-[0.16em] sm:grid-cols-6`}
    >
      {rows.map((row) => (
        <div key={row.label} className={`border-t border-l ${border} -mt-px -ml-px px-3 py-2`}>
          <dt className={label}>{row.label}</dt>
          <dd className="mt-1">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

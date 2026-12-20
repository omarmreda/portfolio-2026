"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { mailto, nav, profile } from "@/content/profile";

export function Header() {
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState<string | null>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
        timeZone: profile.timezone,
      }).format(new Date());

    const tick = () => setTime(format());
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const trigger = openButton.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-desk/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 md:h-[4.5rem] md:px-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center bg-ink font-display text-lg text-lime">
            OR
          </span>
          <span>
            <span className="block font-display text-[1.35rem] leading-none tracking-tight">
              {profile.name}
            </span>
            <span className="mt-1 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:block">
              Full stack · Cairo
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm tracking-tight text-ink/80 transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <p className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-muted lg:block">
            Cairo{time ? ` ${time}` : ""}
          </p>
          <Link
            href="/cv"
            className="hidden h-10 items-center bg-ink px-4 text-sm text-sheet transition-colors hover:bg-clay sm:inline-flex"
          >
            Download CV
          </Link>
          <button
            ref={openButton}
            type="button"
            className="grid h-10 w-10 place-items-center border border-ink/20 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(true)}
          >
            <Menu aria-hidden size={18} strokeWidth={1.5} />
            <span className="sr-only">Open menu</span>
          </button>
        </div>
      </div>

    </header>

      {/* Rendered outside <header>: its backdrop-blur makes it the containing block
          for fixed children, which squeezed this full-screen menu into the 64px bar. */}
      {open ? (
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-sheet px-5 py-5"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-2xl tracking-tight">{profile.name}</span>
            <button
              ref={closeButton}
              type="button"
              className="grid h-10 w-10 place-items-center border border-ink/20"
              onClick={() => setOpen(false)}
            >
              <X aria-hidden size={18} strokeWidth={1.5} />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav className="mt-12 flex flex-col gap-5" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display text-5xl tracking-tight"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3 border-t border-ink/15 pt-6 font-mono text-xs uppercase tracking-[0.16em]">
            <p>Cairo{time ? ` · ${time}` : ""}</p>
            <a href={mailto} className="text-clay">
              {profile.email}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}

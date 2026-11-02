"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#models", label: "Models" },
  { href: "#world-models", label: "World models" },
  { href: "#stack", label: "Stack" },
  { href: "#work-with-us", label: "Work with us" },
];

export function Wordmark() {
  return (
    <a href="#top" className="wordmark" aria-label="Nyrox home">
      <svg className="wordmark__mark" viewBox="0 0 24 24" aria-hidden>
        <path d="M3 4h4l10 12V4h4v16h-4L7 8v12H3z" fill="currentColor" />
      </svg>
      Nyrox
    </a>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <header className={`topbar ${scrolled ? "is-scrolled" : ""}`}>
        <nav className="container topbar__inner" aria-label="Primary">
          <Wordmark />

          <div className="topbar__links">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="topbar__link">
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <a href="#work-with-us" className="btn btn--accent">
                Talk to us
                <span className="btn__arrow" aria-hidden>↗</span>
              </a>
            </div>
            <button
              type="button"
              className="burger topbar__menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
                <path d="M2 6h18M2 11h18M2 16h18" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      <div id="mobile-menu" className={`sheet ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <button
          type="button"
          className="btn btn--outline sheet__close"
          style={{ color: "var(--color-on-dark)", borderColor: "var(--color-hairline-dark)" }}
          onClick={() => setOpen(false)}
        >
          Close
        </button>
        {links.map((l) => (
          <a key={l.href} href={l.href} className="sheet__link" onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a
          href="#work-with-us"
          className="btn btn--accent self-start mt-6"
          onClick={() => setOpen(false)}
        >
          Talk to us
          <span className="btn__arrow" aria-hidden>↗</span>
        </a>
      </div>
    </>
  );
}

"use client";

import { useState, useEffect } from "react";

const links = [
  { href: "#work", label: "What we build" },
  { href: "#approach", label: "Approach" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <nav className="pill-nav" aria-label="Primary">
        <a href="#top" className="pill-nav__brand">
          <span className="pill-nav__brand-mark" aria-hidden />
          Nyrox
        </a>

        <div className="pill-nav__links hidden md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="pill-nav__link">
              {l.label}
            </a>
          ))}
        </div>

        <a href="#contact" className="btn btn--primary hidden md:inline-flex">
          Start a project
          <span className="btn__arrow" aria-hidden>→</span>
        </a>

        <button
          type="button"
          className="btn btn--ghost md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
        >
          Menu
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`sheet ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <button
          type="button"
          className="btn btn--ghost sheet__close"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        >
          Close
        </button>
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="sheet__link"
            onClick={() => setOpen(false)}
          >
            {l.label}
          </a>
        ))}
        <a
          href="#contact"
          className="btn btn--primary self-start mt-4"
          onClick={() => setOpen(false)}
        >
          Start a project
          <span className="btn__arrow" aria-hidden>→</span>
        </a>
      </div>
    </>
  );
}

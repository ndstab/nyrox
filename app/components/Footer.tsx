export default function Footer() {
  return (
    <footer className="relative mx-auto max-w-[1200px] px-6 md:px-10 pt-24 pb-12">
      <div
        style={{ borderTop: "var(--rule-line)", paddingTop: "var(--space-2xl)" }}
      >
        <p className="statement max-w-[18ch]">
          Useful AI. <em>Built like an agency cares.</em>
        </p>

        <div
          className="mt-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8"
          style={{
            borderTop: "var(--rule-hair)",
            paddingTop: "var(--space-lg)",
          }}
        >
          <div className="flex items-center gap-2">
            <span
              className="pill-nav__brand-mark"
              aria-hidden
              style={{ width: 8, height: 8 }}
            />
            <span
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-ink)",
                fontWeight: 600,
                letterSpacing: "-0.02em",
              }}
            >
              Nyrox
            </span>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-6 gap-y-2 text-sm"
            style={{ color: "var(--color-ink-3)" }}
          >
            <a href="#work" className="hover:text-[var(--color-ink)] transition-colors">What we build</a>
            <a href="#approach" className="hover:text-[var(--color-ink)] transition-colors">Approach</a>
            <a href="#contact" className="hover:text-[var(--color-ink)] transition-colors">Contact</a>
            <a
              href="mailto:hello@nyrox.dev"
              className="hover:text-[var(--color-ink)] transition-colors"
            >
              hello@nyrox.dev
            </a>
          </nav>

          <span
            className="text-xs"
            style={{ color: "var(--color-ink-4)", fontFamily: "var(--font-mono)" }}
          >
            © {new Date().getFullYear()} Nyrox
          </span>
        </div>
      </div>
    </footer>
  );
}

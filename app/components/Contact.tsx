export default function Contact() {
  return (
    <section
      id="contact"
      className="relative mx-auto max-w-[1200px] px-6 md:px-10 py-16 md:py-24"
    >
      <div className="contact">
        <div className="max-w-[42ch]">
          <span className="eyebrow">Tell us what you&rsquo;re building</span>
          <h2
            className="h-display mt-4"
            style={{ fontSize: "clamp(2.25rem, 5.5vw, 4.5rem)" }}
          >
            Have an idea?{" "}
            <span className="h-accent">Let&rsquo;s scope it.</span>
          </h2>
          <p
            className="mt-6 text-[var(--text-md)]"
            style={{ color: "var(--color-ink-2)" }}
          >
            One short email is enough. Tell us the problem in your own words —
            no specs, no buzzwords required. We&rsquo;ll reply within two
            working days.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            {/* Replace with your real address before launch. */}
            <a
              href="mailto:hello@nyrox.dev?subject=Project%20enquiry"
              className="btn btn--primary"
            >
              hello@nyrox.dev
              <span className="btn__arrow" aria-hidden>→</span>
            </a>
            <a
              href="mailto:hello@nyrox.dev?subject=Quick%20call"
              className="btn btn--ghost"
            >
              Book a 30-min call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

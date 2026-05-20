export default function Positioning() {
  return (
    <section className="relative mx-auto max-w-[1100px] px-6 md:px-10 py-24 md:py-32">
      <span className="eyebrow block mb-8">Where we sit</span>
      <p className="quote max-w-[26ch]">
        We&rsquo;re a small team. We won&rsquo;t be the biggest agency you talk
        to — <em>that&rsquo;s the point.</em> You work with the people building,
        not an account manager.
      </p>

      <div
        className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 max-w-[860px]"
        style={{ borderTop: "var(--rule-line)", paddingTop: "var(--space-xl)" }}
      >
        <div>
          <span className="eyebrow">For</span>
          <ul
            className="mt-3 space-y-1.5 text-[var(--text-md)]"
            style={{ color: "var(--color-ink-2)" }}
          >
            <li>Founders who heard &ldquo;AI agents&rdquo; and want a real one</li>
            <li>Operators who need internal tooling that just works</li>
            <li>Teams that want one partner across the whole build</li>
          </ul>
        </div>
        <div>
          <span className="eyebrow">Not for</span>
          <ul
            className="mt-3 space-y-1.5 text-[var(--text-md)]"
            style={{ color: "var(--color-ink-3)" }}
          >
            <li>Procurement cycles longer than the project itself</li>
            <li>Pilots with no path to production</li>
            <li>&ldquo;Just a quick AI demo&rdquo; with no follow-through</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

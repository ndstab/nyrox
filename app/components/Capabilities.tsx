const items = [
  {
    n: "01",
    title: "Agentic workflows",
    body:
      "Multi-step agents that read, decide, and act across your tools. Built with guardrails — not vibes.",
  },
  {
    n: "02",
    title: "MCP servers",
    body:
      "Custom Model Context Protocol servers that let Claude, Cursor, and your stack speak the same language.",
  },
  {
    n: "03",
    title: "Chatbots & assistants",
    body:
      "Internal copilots and customer-facing assistants. Trained on your data, scoped to your guardrails.",
  },
  {
    n: "04",
    title: "Custom AI tooling",
    body:
      "Dashboards, pipelines, evals, and the dull plumbing that keeps your AI features alive in production.",
  },
  {
    n: "05",
    title: "Foundational software",
    body:
      "Web apps, APIs, internal portals. The boring parts AI sits on top of — done well, on time.",
  },
  {
    n: "06",
    title: "Migrations & glue",
    body:
      "Stitching the old systems to the new ones. The unglamorous work most agencies quietly refuse.",
  },
];

export default function Capabilities() {
  return (
    <section
      id="work"
      className="relative mx-auto max-w-[1200px] px-6 md:px-10 py-24 md:py-32"
    >
      <div className="flex flex-col gap-4 mb-16 max-w-[60ch]">
        <span className="eyebrow">What we build</span>
        <h2 className="h-section">
          The full surface of useful AI —{" "}
          <span className="h-accent">and the software it rides on.</span>
        </h2>
        <p className="mt-2" style={{ color: "var(--color-ink-2)" }}>
          We work across the stack, so a single team owns the outcome. No
          hand-offs between an AI shop, a frontend shop, and a backend shop —
          and no fingers pointed when something breaks.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {items.map((it) => (
          <article key={it.n} className="cap reveal">
            <span className="cap__index">{it.n}</span>
            <h3 className="cap__title">{it.title}</h3>
            <p className="cap__body">{it.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const steps = [
  {
    n: "Step one",
    h: "A 30-minute call",
    p: "You describe the problem in plain language. We ask the awkward questions that surface what the real ask is.",
  },
  {
    n: "Step two",
    h: "A scoping week",
    p: "We map the system, name the unknowns, and return a fixed-scope plan with a fixed price. No surprises later.",
  },
  {
    n: "Step three",
    h: "We build, you watch",
    p: "Short cycles, real demos, weekly check-ins. You see progress in working software — not slide decks.",
  },
];

export default function Approach() {
  return (
    <section
      id="approach"
      className="relative mx-auto max-w-[1200px] px-6 md:px-10 py-24 md:py-32"
    >
      <div className="flex flex-col gap-4 mb-16 max-w-[60ch]">
        <span className="eyebrow">How we work</span>
        <h2 className="h-section">
          Three steps. <span className="h-accent">No theatre.</span>
        </h2>
      </div>

      <div className="rail">
        {steps.map((s) => (
          <div key={s.h} className="step reveal">
            <span className="step__n">{s.n}</span>
            <h3 className="step__h">{s.h}</h3>
            <p className="step__p">{s.p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

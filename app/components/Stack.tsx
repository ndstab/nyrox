const steps = [
  {
    n: "01",
    h: "Collect",
    p: "Teleoperation rigs and on-robot logging capture episodes with language labels and outcomes attached.",
  },
  {
    n: "02",
    h: "Train",
    p: "Policies and world models co-trained on real and synthetic data, fine-tuned per embodiment.",
  },
  {
    n: "03",
    h: "Evaluate",
    p: "Held-out suites plus world-model rollouts produce a scorecard before any physical run.",
  },
  {
    n: "04",
    h: "Deploy",
    p: "Distilled models run at control rate on the robot. Failures flow back to step one.",
  },
];

export default function Stack() {
  return (
    <section id="stack" className="section" style={{ background: "var(--color-paper-2)" }}>
      <div className="container">
        <div className="grid gap-6 md:grid-cols-[220px_minmax(0,1fr)] md:gap-14">
          <span className="eyebrow eyebrow--accent">Nyrox stack</span>
          <div>
            <h2 className="h-section max-w-[18ch] reveal">
              One loop from the first demonstration to the thousandth shift
            </h2>
            <p className="lede mt-6 max-w-[60ch] reveal">
              Four stages, one set of tools. Everything the robot sees and does
              in production is a candidate for the next training run, so the
              model gets better the longer it runs.
            </p>
          </div>
        </div>

        <div className="pipeline">
          {steps.map((s) => (
            <div key={s.n} className="pipeline__step reveal">
              <div className="pipeline__n">{s.n}</div>
              <div className="pipeline__h">{s.h}</div>
              <p className="pipeline__p">{s.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Figure from "./Figure";

type Offer = {
  name: string;
  cls: string;
  desc: string;
  rows: [string, string][];
  figure: "trajectories" | "frames" | "arm";
  seed: number;
};

/* Engagement shapes. Timelines are deliberately qualitative; no pricing on the
 * public page until the team decides to publish it.
 */
const offers: Offer[] = [
  {
    name: "Policy",
    cls: "Single skill",
    desc: "A vision-language-action policy for one embodiment and a family of tasks, with the evaluation suite to prove it.",
    rows: [
      ["Input", "Your robot + demos"],
      ["Output", "Deployable policy"],
      ["Scorecard", "Included"],
    ],
    figure: "trajectories",
    seed: 41,
  },
  {
    name: "World model",
    cls: "Simulator",
    desc: "An action-conditioned world model trained on your footage, for planning, evaluation, and synthetic data generation.",
    rows: [
      ["Input", "Robot footage + logs"],
      ["Output", "Rollout + scoring API"],
      ["Scorecard", "Included"],
    ],
    figure: "frames",
    seed: 43,
  },
  {
    name: "Full stack",
    cls: "Fleet",
    desc: "Policies, world model, data engine, and on-robot runtime, run as one loop across your fleet with us embedded.",
    rows: [
      ["Input", "Fleet access"],
      ["Output", "Continuous releases"],
      ["Scorecard", "Per release"],
    ],
    figure: "arm",
    seed: 47,
  },
];

export default function Offerings() {
  return (
    <section id="offerings" className="section">
      <div className="container">
        <div className="grid gap-6 md:grid-cols-[220px_minmax(0,1fr)] md:gap-14">
          <span className="eyebrow eyebrow--accent">Ways to work with us</span>
          <div>
            <h2 className="h-section max-w-[16ch] reveal">The right model for every robot</h2>
            <p className="lede mt-6 max-w-[58ch] reveal">
              Same training stack, same evaluation discipline, three shapes of
              engagement. Talk to the team to find the one that fits where your
              robot is today.
            </p>
          </div>
        </div>

        <div className="specs">
          {offers.map((o) => (
            <article key={o.name} className="spec reveal">
              <div className="spec__media" aria-hidden>
                <Figure variant={o.figure} seed={o.seed} />
              </div>
              <div className="spec__head">
                <h3 className="spec__name">{o.name}</h3>
                <span className="spec__class">{o.cls}</span>
              </div>
              <p className="spec__desc">{o.desc}</p>
              <div className="spec__rows">
                {o.rows.map(([k, v]) => (
                  <div key={k} className="spec__row">
                    <span>{k}</span>
                    <span>{v}</span>
                  </div>
                ))}
              </div>
              <div className="spec__actions">
                <a href="#work-with-us" className="btn btn--accent">
                  Get started
                  <span className="btn__arrow" aria-hidden>↗</span>
                </a>
                <a href="#models" className="btn btn--grey">
                  Explore
                  <span className="btn__arrow" aria-hidden>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

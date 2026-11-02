import Figure from "./Figure";

const embodiments = [
  "Six-axis arms",
  "Bimanual rigs",
  "Humanoids",
  "Mobile manipulators",
  "Quadrupeds",
  "Parallel grippers",
  "Dexterous hands",
  "Suction end effectors",
];

export default function Hardware() {
  return (
    <section id="hardware" className="section" style={{ paddingBottom: 0 }}>
      <div className="container feature feature--flip">
        <div className="frame reveal">
          <Figure variant="arm" />
          <span className="frame__tag">Embodiment-agnostic · retarget once</span>
        </div>
        <div>
          <span className="eyebrow eyebrow--accent">Hardware</span>
          <h2 className="h-section mt-4 max-w-[14ch] reveal">
            Bring the robot you already have
          </h2>
          <p className="lede mt-6 max-w-[52ch] reveal">
            Our models are trained across embodiments and fine-tuned to yours.
            Swap the arm, the gripper, or the camera and the policy is
            re-targeted, not rewritten.
          </p>
          <p className="body mt-4 max-w-[52ch] reveal">
            We work with the control interfaces and compute you have on the
            floor today, and we stay vendor-neutral so the model is yours to
            move.
          </p>
          <div className="btn-row">
            <a href="#work-with-us" className="btn btn--ink">
              Check your hardware
              <span className="btn__arrow" aria-hidden>↗</span>
            </a>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <div className="container">
          <span className="eyebrow eyebrow--muted block mb-4">Embodiments we train for</span>
        </div>
        <div className="marquee" aria-label="Embodiments we train for">
          <div className="marquee__track">
            {[...embodiments, ...embodiments].map((e, i) => (
              <span key={i} className="marquee__item" aria-hidden={i >= embodiments.length}>
                {e}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

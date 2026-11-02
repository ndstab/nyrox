import Figure from "./Figure";

export default function WorldModels() {
  return (
    <section id="world-models" className="section">
      <div className="container feature">
        <div className="frame reveal">
          <Figure variant="field" seed={3} />
          <span className="frame__tag">Learned dynamics · goal region</span>
        </div>
        <div>
          <span className="eyebrow eyebrow--accent">Nyrox world models</span>
          <h2 className="h-section mt-4 max-w-[14ch] reveal">
            Let the robot imagine before it moves
          </h2>
          <p className="lede mt-6 max-w-[52ch] reveal">
            A world model is a learned simulator. Feed it the current camera
            view and a candidate action sequence, and it predicts the frames
            and states that follow. Policies plan against it, evaluators score
            against it, and the data engine mines it for the cases that break.
          </p>
          <p className="body mt-4 max-w-[52ch] reveal">
            We train them from the robot&rsquo;s own footage, so the physics,
            the lighting, and the quirks of your cell are already inside the
            model. No hand-built scenes to maintain.
          </p>
          <div className="btn-row">
            <a href="#work-with-us" className="btn btn--accent">
              Train a world model
              <span className="btn__arrow" aria-hidden>↗</span>
            </a>
            <a href="#stack" className="btn btn--grey">
              See the stack
              <span className="btn__arrow" aria-hidden>↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

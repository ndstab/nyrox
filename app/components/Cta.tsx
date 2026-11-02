import Figure from "./Figure";

export default function Cta() {
  return (
    <section id="work-with-us" className="cta">
      <div className="cta__media" aria-hidden>
        <Figure variant="sim" seed={99} />
      </div>
      <div className="cta__shade" aria-hidden />
      <div className="container cta__inner">
        <span className="eyebrow" style={{ color: "var(--color-on-dark-3)" }}>Work with us</span>
        <h2 className="h-hero mt-4 max-w-[14ch] reveal" style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)" }}>
          Built for the teams building the robots
        </h2>
        <p className="lede mt-6 max-w-[50ch] reveal" style={{ color: "var(--color-on-dark-2)" }}>
          Tell us about the robot, the task, and the data you have. We reply
          within two working days with a plan for the first model.
        </p>
        <div className="btn-row">
          {/* Replace with the real address before launch. */}
          <a href="mailto:hello@nyrox.dev?subject=Robot%20model%20enquiry" className="btn btn--accent">
            hello@nyrox.dev
            <span className="btn__arrow" aria-hidden>↗</span>
          </a>
          <a href="mailto:hello@nyrox.dev?subject=Intro%20call" className="btn btn--pill">
            Book a call
          </a>
        </div>
      </div>
    </section>
  );
}

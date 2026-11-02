import { Wordmark } from "./Nav";

const cols: { h: string; links: { label: string; href: string }[] }[] = [
  {
    h: "Models",
    links: [
      { label: "Robot policies", href: "#policies" },
      { label: "World models", href: "#world-models" },
      { label: "Data engine", href: "#data" },
      { label: "Evaluation", href: "#evaluation" },
    ],
  },
  {
    h: "Company",
    links: [
      { label: "Stack", href: "#stack" },
      { label: "Hardware", href: "#hardware" },
      { label: "Work with us", href: "#work-with-us" },
    ],
  },
  {
    h: "Contact",
    links: [
      // Replace with the real address before launch.
      { label: "hello@nyrox.dev", href: "mailto:hello@nyrox.dev" },
      { label: "Book a call", href: "mailto:hello@nyrox.dev?subject=Intro%20call" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Wordmark />
            <p className="mt-6 max-w-[34ch] text-sm" style={{ color: "var(--color-on-dark-2)" }}>
              Robot foundation models and world models, trained for the teams
              building the robots.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <div className="footer__h">{c.h}</div>
              <div className="footer__links">
                {c.links.map((l) => (
                  <a key={l.label} href={l.href}>
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Nyrox. All rights reserved.</span>
          <span>Policies · World models · Data</span>
        </div>
      </div>
    </footer>
  );
}

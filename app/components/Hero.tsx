"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      el.style.setProperty("--mx", cx.toFixed(1));
      el.style.setProperty("--my", cy.toFixed(1));
      if (Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      el.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate overflow-hidden pt-32 pb-24 md:pt-44 md:pb-32"
    >
      <div className="aurora" aria-hidden>
        <div className="aurora__blob aurora__blob--1" />
        <div className="aurora__blob aurora__blob--2" />
        <div className="aurora__blob aurora__blob--3" />
      </div>
      <div className="cursor-glow" aria-hidden />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="reveal is-in flex items-center gap-3 mb-8">
          <span
            className="inline-block w-1.5 h-1.5 rounded-full"
            style={{ background: "var(--color-accent)" }}
            aria-hidden
          />
          <span className="eyebrow">A studio for shipped AI · est. 2025</span>
        </div>

        <h1 className="h-display text-[clamp(3rem,9vw,7.5rem)] max-w-[14ch]">
          AI that ships —
          <br />
          <span className="h-accent text-[1.02em]">not AI that demos.</span>
        </h1>

        <p
          className="mt-8 max-w-[58ch] text-[var(--text-lg)] leading-[1.55]"
          style={{ color: "var(--color-ink-2)" }}
        >
          Nyrox is a small studio building agentic workflows, MCP servers,
          chatbots, and the real software underneath. Made for teams who want
          working systems, not slide decks.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href="#contact" className="btn btn--primary">
            Start a project
            <span className="btn__arrow" aria-hidden>→</span>
          </a>
          <a href="#work" className="btn btn--ghost">
            See what we build
          </a>
        </div>

        <div
          className="mt-20 md:mt-28 grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-6 max-w-[920px]"
          style={{ borderTop: "var(--rule-line)", paddingTop: "var(--space-lg)" }}
        >
          {[
            ["Embedded", "We work alongside your team, not from a distance."],
            ["Scoped", "Fixed scope, fixed price. No timesheet theatre."],
            ["Quiet", "We measure work in things that ship, not standups attended."],
          ].map(([h, p]) => (
            <div key={h} className="flex flex-col gap-1">
              <span
                className="font-medium"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-ink)",
                  letterSpacing: "-0.02em",
                }}
              >
                {h}
              </span>
              <span
                className="text-sm"
                style={{ color: "var(--color-ink-3)" }}
              >
                {p}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import Figure from "./Figure";

type Item = {
  id: string;
  n: string;
  tab: string;
  title: string;
  body: string;
  why: string;
  listLabel: string;
  list: string;
  cta: string;
  figure: "trajectories" | "frames" | "flow" | "sim" | "evals" | "deploy";
};

const items: Item[] = [
  {
    id: "policies",
    n: "01",
    tab: "Policies",
    title: "Policies that survive contact with the real world",
    body:
      "Vision-language-action models trained on your robot, your gripper, and your parts. Instruct them in plain language, correct them by demonstration, and they keep the skill.",
    why: "One model across tasks instead of one program per task.",
    listLabel: "Inputs and outputs",
    list: "RGB and depth · Proprioception · Language · Joint or end-effector actions",
    cta: "Train a policy",
    figure: "trajectories",
  },
  {
    id: "world-models-rail",
    n: "02",
    tab: "World models",
    title: "A simulator the robot learns from its own footage",
    body:
      "Action-conditioned video and state prediction. Given what the robot sees and what it plans to do, the model renders what happens next, so planning, scoring, and recovery all run inside the model before a motor turns.",
    why: "Plan and verify in imagination, then act once.",
    listLabel: "Capabilities",
    list: "Action-conditioned prediction · Long-horizon rollouts · Goal scoring · Counterfactuals",
    cta: "Train a world model",
    figure: "frames",
  },
  {
    id: "data",
    n: "03",
    tab: "Data engine",
    title: "The flywheel that turns deployments into training data",
    body:
      "Teleoperation capture, automatic episode labelling, failure mining, and curation. Every shift the robot runs becomes the next round of fine-tuning, with humans only in the loop where the model is unsure.",
    why: "Data that compounds instead of a one-off collection.",
    listLabel: "Pipeline",
    list: "Teleop rigs · Episode segmentation · Language annotation · Dedup and curation",
    cta: "Build a data engine",
    figure: "flow",
  },
  {
    id: "simulation",
    n: "04",
    tab: "Simulation",
    title: "Synthetic scenes that close the gap to the floor",
    body:
      "Domain-randomised simulation and world-model-generated data for the long tail: lighting, clutter, new SKUs, and the failure cases you cannot afford to collect by hand.",
    why: "Cover the cases that never showed up in the demo.",
    listLabel: "Coverage",
    list: "Lighting and texture · Object variation · Occlusion · Recovery from failure",
    cta: "Scale with simulation",
    figure: "sim",
  },
  {
    id: "evaluation",
    n: "05",
    tab: "Evaluation",
    title: "Know the success rate before the robot leaves the lab",
    body:
      "Held-out task suites, scene perturbations, and world-model-based evaluation that scores thousands of rollouts without a physical run. Every model ships with a scorecard you can read.",
    why: "Measured generalisation, not a demo video.",
    listLabel: "What we report",
    list: "Success rate by task · Robustness to perturbation · Latency · Regressions",
    cta: "Evaluate a policy",
    figure: "evals",
  },
  {
    id: "deployment",
    n: "06",
    tab: "On-robot",
    title: "Inference that runs on the robot, at control rate",
    body:
      "Distilled policies, quantised and compiled for the compute you already have on the arm or the cart. Safety monitors, fallbacks, and over-the-air updates come with it.",
    why: "Real-time control without a datacenter in the loop.",
    listLabel: "Runtime",
    list: "Edge GPUs · Control-rate action chunks · Safety envelopes · Fleet updates",
    cta: "Deploy on hardware",
    figure: "deploy",
  },
];

export default function WhatWeTrain() {
  const [active, setActive] = useState(items[0].id);

  useEffect(() => {
    const els = items
      .map((it) => document.getElementById(it.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive((e.target as HTMLElement).id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="models" aria-label="What we train">
      <div className="rail-tabs">
        <div className="container rail-tabs__inner">
          {items.map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              className={`rail-tab ${active === it.id ? "is-active" : ""}`}
            >
              {it.tab}
            </a>
          ))}
        </div>
      </div>

      {items.map((it, i) => (
        <article key={it.id} id={it.id} className="app">
          <div className="app__media" aria-hidden>
            <Figure variant={it.figure} seed={11 + i * 17} />
          </div>
          <div className="app__shade" aria-hidden />

          <div className="container app__inner">
            <div>
              <div className="app__eyebrow">
                <b>{it.n}</b>
                <span>{it.tab}</span>
              </div>
              <h3 className="h-section max-w-[16ch] reveal">{it.title}</h3>
              <p className="app__body reveal">{it.body}</p>
            </div>

            <aside className="info-card reveal">
              <div className="info-card__row">
                <div className="info-card__label">Why it matters</div>
                <div className="info-card__value">{it.why}</div>
              </div>
              <div className="info-card__row">
                <div className="info-card__label info-card__label--muted">{it.listLabel}</div>
                <div className="info-card__list">{it.list}</div>
              </div>
              <a href="#work-with-us" className="btn btn--accent btn--block">
                {it.cta}
                <span className="btn__arrow" aria-hidden>↗</span>
              </a>
            </aside>
          </div>
        </article>
      ))}
    </section>
  );
}

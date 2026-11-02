"use client";

import { useEffect, useRef } from "react";

/* Animated "world-model rollout": from one start state, sample a sheaf of
 * predicted trajectories over a perspective floor; one is selected, the rest
 * fade. Re-samples every few seconds. Static frame under reduced motion.
 */
export default function Hero() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0, h = 0, dpr = 1;

    type Traj = { pts: { x: number; y: number }[]; best: boolean; born: number };
    let trajs: Traj[] = [];
    let lastSample = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const sample = (t: number) => {
      const ox = w * 0.28, oy = h * 0.66;
      const n = 16;
      const best = Math.floor(Math.random() * n);
      trajs = Array.from({ length: n }, (_, i) => {
        const ex = w * (0.55 + Math.random() * 0.4);
        const ey = h * (0.18 + Math.random() * 0.5);
        const c1 = { x: ox + w * 0.12 + Math.random() * w * 0.15, y: oy - Math.random() * h * 0.35 };
        const c2 = { x: ex - w * 0.1 - Math.random() * w * 0.15, y: ey + Math.random() * h * 0.3 };
        const pts = [];
        for (let k = 0; k <= 48; k++) {
          const u = k / 48, v = 1 - u;
          pts.push({
            x: v * v * v * ox + 3 * v * v * u * c1.x + 3 * v * u * u * c2.x + u * u * u * ex,
            y: v * v * v * oy + 3 * v * v * u * c1.y + 3 * v * u * u * c2.y + u * u * u * ey,
          });
        }
        return { pts, best: i === best, born: t };
      });
      lastSample = t;
    };

    const drawFloor = () => {
      ctx.strokeStyle = "rgba(254,252,248,0.10)";
      ctx.lineWidth = 1;
      const horizon = h * 0.42;
      const vx = w * 0.5;
      for (let i = -10; i <= 10; i++) {
        ctx.beginPath();
        ctx.moveTo(vx + i * w * 0.08, horizon);
        ctx.lineTo(vx + i * w * 0.5, h);
        ctx.stroke();
      }
      for (let k = 0; k < 14; k++) {
        const y = horizon + (h - horizon) * (k / 14) ** 2.1;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, w, h);
      drawFloor();

      const age = (t - lastSample) / 1000;
      const grow = reduce ? 1 : Math.min(1, age / 1.6);
      const settle = reduce ? 1 : Math.min(1, Math.max(0, (age - 1.8) / 0.8));

      for (const tr of trajs) {
        const n = Math.max(2, Math.floor(tr.pts.length * grow));
        ctx.beginPath();
        ctx.moveTo(tr.pts[0].x, tr.pts[0].y);
        for (let k = 1; k < n; k++) ctx.lineTo(tr.pts[k].x, tr.pts[k].y);
        if (tr.best) {
          ctx.strokeStyle = `rgba(27,50,255,${0.35 + 0.65 * settle})`;
          ctx.lineWidth = 2 + 1.5 * settle;
        } else {
          ctx.strokeStyle = `rgba(254,252,248,${0.32 - 0.24 * settle})`;
          ctx.lineWidth = 1;
        }
        ctx.stroke();
        if (grow >= 1) {
          const e = tr.pts[tr.pts.length - 1];
          ctx.beginPath();
          ctx.arc(e.x, e.y, tr.best ? 4 + 2 * settle : 2, 0, Math.PI * 2);
          ctx.fillStyle = tr.best ? "#1B32FF" : `rgba(254,252,248,${0.5 - 0.35 * settle})`;
          ctx.fill();
        }
      }

      const ox = w * 0.28, oy = h * 0.66;
      ctx.beginPath();
      ctx.arc(ox, oy, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#FEFCF8";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ox, oy, 14 + Math.sin(t / 600) * 2, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(254,252,248,0.5)";
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    const loop = (t: number) => {
      if (t - lastSample > 5200) sample(t);
      draw(t);
      raf = requestAnimationFrame(loop);
    };

    resize();
    sample(performance.now());
    if (reduce) {
      draw(performance.now());
    } else {
      raf = requestAnimationFrame(loop);
    }

    const ro = new ResizeObserver(() => {
      resize();
      sample(performance.now());
      if (reduce) draw(performance.now());
    });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <section id="top" className="hero">
      <div className="hero__media" aria-hidden>
        <canvas ref={ref} />
      </div>
      <div className="hero__shade" aria-hidden />

      <div className="hero__ticker" aria-hidden>
        <div>Rollout · 16 samples</div>
        <div>Horizon · 48 steps</div>
      </div>

      <div className="container hero__content">
        <h1 className="h-hero max-w-[12ch]">
          Robots that imagine before they move
        </h1>

        <div className="mt-8 hero__caption">
          <span>World model rollout · Bimanual pick and place</span>
          <span>Nyrox policy and world model · Trained on your robot</span>
        </div>

        <p className="mt-8 max-w-[52ch] lede" style={{ color: "var(--color-on-dark-2)" }}>
          Nyrox trains vision-language-action policies and learned world models
          for real robots, plus the data engine that keeps them improving after
          they ship.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href="#models" className="btn btn--pill">
            <span className="btn__dot" aria-hidden>▶</span>
            See what we train
          </a>
          <a href="#work-with-us" className="btn btn--pill">
            Talk to the team
          </a>
        </div>
      </div>
    </section>
  );
}

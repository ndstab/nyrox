/* Procedural SVG figures. Deterministic (seeded) so server and client markup match.
 * No photography exists for the site yet; these stand in for product/media imagery.
 */

type Variant =
  | "trajectories"
  | "frames"
  | "flow"
  | "sim"
  | "evals"
  | "deploy"
  | "arm"
  | "field";

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 800;
const H = 600;
const INK = "#FEFCF8";
const BLUE = "#1B32FF";

function Grid({ step = 50, o = 0.08 }: { step?: number; o?: number }) {
  const lines = [];
  for (let x = 0; x <= W; x += step) lines.push(<line key={`x${x}`} x1={x} y1={0} x2={x} y2={H} />);
  for (let y = 0; y <= H; y += step) lines.push(<line key={`y${y}`} x1={0} y1={y} x2={W} y2={y} />);
  return (
    <g stroke={INK} strokeOpacity={o} strokeWidth={1}>
      {lines}
    </g>
  );
}

function Trajectories({ seed }: { seed: number }) {
  const r = rng(seed);
  const ox = 140, oy = 440;
  const paths = Array.from({ length: 14 }, (_, i) => {
    const ex = 520 + r() * 220;
    const ey = 120 + r() * 300;
    const c1x = ox + 120 + r() * 120, c1y = oy - r() * 220;
    const c2x = ex - 120 - r() * 120, c2y = ey + r() * 160;
    return { d: `M${ox},${oy} C${c1x},${c1y} ${c2x},${c2y} ${ex},${ey}`, best: i === 5, ex, ey };
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sampled future trajectories from one start state">
      <rect width={W} height={H} fill="#000" />
      <Grid />
      {paths.map((p, i) => (
        <path key={i} d={p.d} fill="none" stroke={p.best ? BLUE : INK} strokeOpacity={p.best ? 1 : 0.28} strokeWidth={p.best ? 2.5 : 1} />
      ))}
      {paths.map((p, i) => (
        <circle key={`e${i}`} cx={p.ex} cy={p.ey} r={p.best ? 5 : 2.5} fill={p.best ? BLUE : INK} fillOpacity={p.best ? 1 : 0.5} />
      ))}
      <circle cx={ox} cy={oy} r={7} fill={INK} />
      <circle cx={ox} cy={oy} r={16} fill="none" stroke={INK} strokeOpacity={0.5} />
    </svg>
  );
}

function Frames({ seed }: { seed: number }) {
  const r = rng(seed);
  const cols = 4, rows = 3, pad = 40, gap = 14;
  const fw = (W - pad * 2 - gap * (cols - 1)) / cols;
  const fh = (H - pad * 2 - gap * (rows - 1)) / rows;
  const frames = [];
  for (let i = 0; i < cols * rows; i++) {
    const x = pad + (i % cols) * (fw + gap);
    const y = pad + Math.floor(i / cols) * (fh + gap);
    const drift = i * 9;
    const bx = x + 30 + drift * 0.6 + r() * 6;
    const by = y + fh - 40 - drift * 0.35;
    frames.push(
      <g key={i}>
        <rect x={x} y={y} width={fw} height={fh} fill="#0a0a0a" stroke={i === 0 ? BLUE : INK} strokeOpacity={i === 0 ? 1 : 0.25} />
        <line x1={x} y1={y + fh - 24} x2={x + fw} y2={y + fh - 24} stroke={INK} strokeOpacity={0.2} />
        <rect x={bx} y={by} width={26} height={18} fill={i === 0 ? BLUE : INK} fillOpacity={i === 0 ? 1 : 0.7} />
        <path d={`M${x + fw * 0.7},${y + 12} v${fh * 0.5} l-18,14`} fill="none" stroke={INK} strokeOpacity={0.5} strokeWidth={2} />
        <text x={x + 8} y={y + 16} fontFamily="monospace" fontSize={11} fill={INK} fillOpacity={0.7}>
          {i === 0 ? "t+0 · OBS" : `t+${i} · PRED`}
        </text>
      </g>
    );
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Observed frame followed by predicted frames">
      <rect width={W} height={H} fill="#000" />
      {frames}
    </svg>
  );
}

function Flow({ seed }: { seed: number }) {
  const r = rng(seed);
  const nodes = Array.from({ length: 26 }, (_, i) => ({
    x: 60 + (i % 7) * 110 + r() * 30,
    y: 80 + Math.floor(i / 7) * 130 + r() * 50,
    k: i % 5 === 0,
  }));
  const edges = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 150) edges.push(<line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={INK} strokeOpacity={0.2} />);
    }
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Graph of episodes connected by shared scenes and tasks">
      <rect width={W} height={H} fill="#000" />
      <Grid step={100} o={0.06} />
      {edges}
      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r={n.k ? 9 : 4} fill={n.k ? BLUE : INK} fillOpacity={n.k ? 1 : 0.8} />
          {n.k ? <circle cx={n.x} cy={n.y} r={18} fill="none" stroke={BLUE} strokeOpacity={0.5} /> : null}
        </g>
      ))}
    </svg>
  );
}

function Sim({ seed }: { seed: number }) {
  const r = rng(seed);
  const iso = (x: number, y: number, z: number) => ({
    px: 400 + (x - y) * 38,
    py: 380 + (x + y) * 19 - z * 40,
  });
  const floor = [];
  for (let i = -5; i <= 5; i++) {
    const a = iso(i, -5, 0), b = iso(i, 5, 0), c = iso(-5, i, 0), d = iso(5, i, 0);
    floor.push(<line key={`a${i}`} x1={a.px} y1={a.py} x2={b.px} y2={b.py} />, <line key={`b${i}`} x1={c.px} y1={c.py} x2={d.px} y2={d.py} />);
  }
  const boxes = Array.from({ length: 9 }, () => ({
    x: Math.floor(r() * 9) - 4,
    y: Math.floor(r() * 9) - 4,
    h: 0.6 + r() * 1.4,
  })).sort((a, b) => a.x + a.y - (b.x + b.y));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Isometric synthetic scene with randomised objects">
      <rect width={W} height={H} fill="#000" />
      <g stroke={INK} strokeOpacity={0.22}>{floor}</g>
      {boxes.map((b, i) => {
        const p0 = iso(b.x, b.y, 0), p1 = iso(b.x + 1, b.y, 0), p2 = iso(b.x + 1, b.y + 1, 0), p3 = iso(b.x, b.y + 1, 0);
        const q0 = iso(b.x, b.y, b.h), q1 = iso(b.x + 1, b.y, b.h), q2 = iso(b.x + 1, b.y + 1, b.h), q3 = iso(b.x, b.y + 1, b.h);
        const hot = i === 4;
        const fill = hot ? BLUE : "#141414";
        const stroke = hot ? BLUE : INK;
        return (
          <g key={i} stroke={stroke} strokeOpacity={hot ? 1 : 0.55} strokeWidth={1}>
            <polygon points={`${q0.px},${q0.py} ${q1.px},${q1.py} ${q2.px},${q2.py} ${q3.px},${q3.py}`} fill={fill} fillOpacity={hot ? 1 : 1} />
            <polygon points={`${p1.px},${p1.py} ${p2.px},${p2.py} ${q2.px},${q2.py} ${q1.px},${q1.py}`} fill={hot ? "#1222b8" : "#0a0a0a"} />
            <polygon points={`${p2.px},${p2.py} ${p3.px},${p3.py} ${q3.px},${q3.py} ${q2.px},${q2.py}`} fill={hot ? "#0d1a8a" : "#070707"} />
          </g>
        );
      })}
    </svg>
  );
}

function Evals({ seed }: { seed: number }) {
  const r = rng(seed);
  const cols = 16, rows = 9, pad = 60;
  const cw = (W - pad * 2) / cols, ch = (H - pad * 2) / rows;
  const cells = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const v = Math.min(1, Math.max(0, (x / cols) * 0.8 + r() * 0.4 - (y / rows) * 0.2));
      cells.push(
        <rect key={`${x}-${y}`} x={pad + x * cw + 2} y={pad + y * ch + 2} width={cw - 4} height={ch - 4}
          fill={v > 0.72 ? BLUE : INK} fillOpacity={v > 0.72 ? 0.5 + v * 0.5 : 0.08 + v * 0.35} />
      );
    }
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Success-rate matrix across tasks and scene variations">
      <rect width={W} height={H} fill="#000" />
      {cells}
      <text x={pad} y={pad - 16} fontFamily="monospace" fontSize={12} fill={INK} fillOpacity={0.6}>SCENE VARIATION →</text>
      <text x={pad - 12} y={H - pad + 24} fontFamily="monospace" fontSize={12} fill={INK} fillOpacity={0.6}>TASKS ↓</text>
    </svg>
  );
}

function Deploy({ seed }: { seed: number }) {
  const r = rng(seed);
  const lines = Array.from({ length: 7 }, (_, j) => {
    const base = 90 + j * 62;
    let d = `M0,${base}`;
    let v = base;
    for (let x = 0; x <= W; x += 10) {
      v += (r() - 0.5) * 14;
      v = Math.max(base - 26, Math.min(base + 26, v));
      d += ` L${x},${v.toFixed(1)}`;
    }
    return d;
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Streams of joint commands over time">
      <rect width={W} height={H} fill="#000" />
      <Grid step={100} o={0.06} />
      {lines.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={i === 3 ? BLUE : INK} strokeOpacity={i === 3 ? 1 : 0.45} strokeWidth={i === 3 ? 2 : 1.2} />
      ))}
      <line x1={560} y1={0} x2={560} y2={H} stroke={BLUE} strokeOpacity={0.8} strokeDasharray="4 6" />
      <text x={572} y={28} fontFamily="monospace" fontSize={12} fill={BLUE}>NOW</text>
      {Array.from({ length: 7 }, (_, j) => (
        <text key={j} x={12} y={90 + j * 62 - 32} fontFamily="monospace" fontSize={11} fill={INK} fillOpacity={0.55}>J{j + 1}</text>
      ))}
    </svg>
  );
}

function Arm() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Line drawing of a robot arm reaching for an object">
      <rect width={W} height={H} fill="#000" />
      <Grid step={50} o={0.07} />
      <g fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" strokeOpacity={0.95}>
        <path d="M150,520 L150,400" />
        <path d="M150,400 L300,220" />
        <path d="M300,220 L500,260" />
        <path d="M500,260 L560,340" />
      </g>
      <g fill="#000" stroke={INK} strokeWidth={4}>
        <circle cx={150} cy={400} r={20} />
        <circle cx={300} cy={220} r={20} />
        <circle cx={500} cy={260} r={20} />
      </g>
      <rect x={110} y={520} width={80} height={16} fill={INK} />
      <path d="M560,340 l-18,36 M560,340 l22,34" stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none" />
      <rect x={548} y={392} width={40} height={30} fill={BLUE} />
      <path d="M570,420 L700,420" stroke={INK} strokeOpacity={0.4} strokeWidth={2} strokeDasharray="6 8" />
    </svg>
  );
}

function Field({ seed }: { seed: number }) {
  const r = rng(seed);
  const arrows = [];
  for (let y = 60; y < H; y += 48) {
    for (let x = 60; x < W; x += 48) {
      const a = Math.sin(x / 140) * 1.2 + Math.cos(y / 110) * 0.8 + (r() - 0.5) * 0.4;
      const dx = Math.cos(a) * 14, dy = Math.sin(a) * 14;
      const hot = Math.hypot(x - 520, y - 300) < 110;
      arrows.push(<line key={`${x}-${y}`} x1={x - dx} y1={y - dy} x2={x + dx} y2={y + dy} stroke={hot ? BLUE : INK} strokeOpacity={hot ? 0.9 : 0.3} strokeWidth={hot ? 2 : 1.2} />);
    }
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Vector field of learned dynamics with a highlighted goal region">
      <rect width={W} height={H} fill="#000" />
      {arrows}
      <circle cx={520} cy={300} r={110} fill="none" stroke={BLUE} strokeOpacity={0.6} strokeDasharray="4 6" />
    </svg>
  );
}

export default function Figure({ variant, seed = 7 }: { variant: Variant; seed?: number }) {
  switch (variant) {
    case "trajectories": return <Trajectories seed={seed} />;
    case "frames": return <Frames seed={seed} />;
    case "flow": return <Flow seed={seed} />;
    case "sim": return <Sim seed={seed} />;
    case "evals": return <Evals seed={seed} />;
    case "deploy": return <Deploy seed={seed} />;
    case "arm": return <Arm />;
    case "field": return <Field seed={seed} />;
  }
}

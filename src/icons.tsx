import React from "react";

/**
 * v2 card illustrations: detailed glowing teal line-art, 240x180 canvas.
 * Each choice id maps to a literal picture of the thing it describes.
 */

const C = "#4FE3D6";
const C2 = "#9BF5EC";
const DIM = "#23827B";
const AMBER = "#F6B53C";
const RED = "#FF5A5A";
const VIOLET = "#C4A1FF";

type P = { s: React.SVGProps<SVGPathElement> };

const S = { fill: "none", stroke: C, strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const T = { fill: "none", stroke: DIM, strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const W = { fill: "none", stroke: C2, strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/* ---------- shared parts ---------- */

function Screws({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const pts: [number, number][] = [[x + 5, y + 5], [x + w - 5, y + 5], [x + 5, y + h - 5], [x + w - 5, y + h - 5]];
  return <>{pts.map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={2.2} {...T} /><line x1={a - 1.3} y1={b} x2={a + 1.3} y2={b} {...T} /></g>)}</>;
}

function Knob({ x, y, r = 6, a = -40 }: { x: number; y: number; r?: number; a?: number }) {
  const rad = ((a - 90) * Math.PI) / 180;
  return <g><circle cx={x} cy={y} r={r} {...S} /><line x1={x} y1={y} x2={x + Math.cos(rad) * (r - 1.5)} y2={y + Math.sin(rad) * (r - 1.5)} {...W} /></g>;
}

/** Keyboard: white keys with black keys on top. */
function Keys({ x, y, w, h, n = 14 }: { x: number; y: number; w: number; h: number; n?: number }) {
  const kw = w / n;
  const whites: React.ReactNode[] = [];
  for (let i = 1; i < n; i++) whites.push(<line key={"w" + i} x1={x + i * kw} y1={y} x2={x + i * kw} y2={y + h} {...T} stroke={C} strokeOpacity={0.55} />);
  const pattern = [0, 1, 3, 4, 5];
  const blacks: React.ReactNode[] = [];
  for (let o = 0; o < n; o += 7) for (const p of pattern) {
    const i = o + p;
    if (i + 1 >= n) continue;
    blacks.push(<rect key={"b" + i} x={x + (i + 1) * kw - kw * 0.3} y={y} width={kw * 0.6} height={h * 0.6} rx={1} fill="#0B1517" stroke={C} strokeWidth={1.4} />);
  }
  return <g><rect x={x} y={y} width={w} height={h} rx={2} {...S} />{whites}{blacks}</g>;
}

/** Analog synth: slanted panel with knobs + keyboard. x,y = top-left of panel. */
function Synth({ x, y, w = 110, h = 96, glow = false }: { x: number; y: number; w?: number; h?: number; glow?: boolean }) {
  const panelH = h * 0.56;
  const cols = 5;
  const knobs: React.ReactNode[] = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < cols; c++) {
    knobs.push(<Knob key={r + "-" + c} x={x + 12 + c * ((w - 36) / (cols - 1))} y={y + 14 + r * (panelH - 26)} r={4.6} a={-60 + c * 35 + r * 50} />);
  }
  return (
    <g filter={glow ? "url(#etGlow)" : undefined}>
      <path d={`M${x} ${y + 6} L${x + w} ${y + 6} L${x + w} ${y + panelH} L${x} ${y + panelH} Z`} {...S} />
      <path d={`M${x + 4} ${y + 6} L${x + 10} ${y} L${x + w - 6} ${y} L${x + w} ${y + 6}`} {...S} />
      {knobs}
      <rect x={x + w - 16} y={y + 10} width={9} height={panelH - 20} rx={1.5} {...T} stroke={AMBER} />
      <line x1={x + w - 15} y1={y + panelH * 0.55} x2={x + w - 8} y2={y + panelH * 0.55} stroke={AMBER} strokeWidth={1.6} />
      <rect x={x - 3} y={y + panelH} width={w + 6} height={h - panelH} rx={3} {...S} />
      <Keys x={x + 2} y={y + panelH + 4} w={w - 4} h={h - panelH - 8} n={14} />
    </g>
  );
}

/** Drum machine / pad controller: knobs row, step buttons, 4x4 pads. */
function DrumMachine({ x, y, w = 70, h = 84, pads = true }: { x: number; y: number; w?: number; h?: number; pads?: boolean }) {
  const out: React.ReactNode[] = [];
  const topH = h * 0.3;
  for (let i = 0; i < 4; i++) out.push(<Knob key={"k" + i} x={x + 10 + i * ((w - 26) / 3)} y={y + topH * 0.5 + 2} r={3.6} a={i * 40 - 30} />);
  const steps: React.ReactNode[] = [];
  for (let i = 0; i < 8; i++) steps.push(<rect key={"s" + i} x={x + 6 + i * ((w - 12) / 8)} y={y + topH + 3} width={(w - 12) / 8 - 2} height={5} rx={1} fill={i % 4 === 0 ? AMBER : "none"} stroke={i % 4 === 0 ? AMBER : C} strokeWidth={1.2} />);
  const grid: React.ReactNode[] = [];
  if (pads) {
    const gy = y + topH + 13;
    const gh = y + h - 6 - gy;
    const pw = (w - 12 - 9) / 4;
    const ph = (gh - 9) / 4;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const lit = (r + c) % 3 === 0;
      grid.push(<rect key={r + "-" + c} x={x + 6 + c * (pw + 3)} y={gy + r * (ph + 3)} width={pw} height={ph} rx={1.6} {...S} strokeWidth={1.5} fill={lit ? "rgba(79,227,214,0.18)" : "none"} />);
    }
  }
  return <g><rect x={x} y={y} width={w} height={h} rx={5} {...S} />{out}{steps}{grid}<rect x={x + w - 8} y={y + 5} width={0.1} height={0.1} /></g>;
}

/** 808-style drum machine with step sequencer buttons. */
function DrumMachine808({ x, y, w = 120, h = 70 }: { x: number; y: number; w?: number; h?: number }) {
  const knobs: React.ReactNode[] = [];
  for (let i = 0; i < 6; i++) knobs.push(<Knob key={i} x={x + 12 + i * 14} y={y + 16} r={4.6} a={i * 30 - 50} />);
  const steps: React.ReactNode[] = [];
  for (let r = 0; r < 2; r++) for (let i = 0; i < 16; i++) {
    const on = (r === 0 && i % 4 === 0) || (r === 1 && i % 2 === 1);
    steps.push(<rect key={r + "-" + i} x={x + 7 + i * ((w - 14) / 16)} y={y + 36 + r * 15} width={(w - 14) / 16 - 2.2} height={10} rx={1.5} stroke={on ? AMBER : C} strokeWidth={1.3} fill={on ? "rgba(246,181,60,0.35)" : "none"} />);
  }
  return <g><rect x={x} y={y} width={w} height={h} rx={5} {...S} />{knobs}<rect x={x + w - 22} y={y + 9} width={14} height={14} rx={2} {...T} stroke={RED} /><circle cx={x + w - 15} cy={y + 16} r={3} fill={RED} opacity={0.8} />{steps}</g>;
}

function SpeakerCab({ x, y, w = 70, h = 110 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={5} {...S} />
      <Screws x={x} y={y} w={w} h={h} />
      <circle cx={x + w / 2} cy={y + h * 0.36} r={w * 0.34} {...S} />
      <circle cx={x + w / 2} cy={y + h * 0.36} r={w * 0.24} {...T} stroke={C} />
      <circle cx={x + w / 2} cy={y + h * 0.36} r={w * 0.1} {...S} />
      <circle cx={x + w / 2} cy={y + h * 0.8} r={w * 0.13} {...S} />
      <circle cx={x + w / 2} cy={y + h * 0.8} r={w * 0.05} fill={C} />
    </g>
  );
}

function StudioMic({ x, y, s = 1, angle = 0 }: { x: number; y: number; s?: number; angle?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${s})`}>
      <rect x={-13} y={-44} width={26} height={52} rx={13} {...S} />
      <path d="M-12 -30h24M-13 -22h26M-12 -14h24M-12 -6h24M-6 -43v50M0 -44v52M6 -43v50" {...T} stroke={C} strokeOpacity={0.7} />
      <rect x={-16} y={-47} width={32} height={6} rx={3} {...S} />
      <path d="M-20 -8a20 20 0 0 0 40 0" {...S} />
      <line x1={0} y1={12} x2={0} y2={34} {...S} />
      <path d="M-18 40Q0 30 18 40" {...S} />
    </g>
  );
}

function Wave({ x, y, w, amp = 12, cycles = 4, stroke = C, sw = 2.2 }: { x: number; y: number; w: number; amp?: number; cycles?: number; stroke?: string; sw?: number }) {
  const pts: string[] = [];
  const n = 60;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push(`${(x + t * w).toFixed(1)},${(y - Math.sin(t * Math.PI * 2 * cycles) * amp).toFixed(1)}`);
  }
  return <polyline points={pts.join(" ")} fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />;
}

function Bars({ x, y, w, h, n = 18, seed = 3, color = C }: { x: number; y: number; w: number; h: number; n?: number; seed?: number; color?: string }) {
  const out: React.ReactNode[] = [];
  const bw = w / n;
  for (let i = 0; i < n; i++) {
    const v = 0.25 + 0.75 * Math.abs(Math.sin(i * 1.7 + seed) * Math.cos(i * 0.6 + seed));
    const bh = h * v;
    out.push(<rect key={i} x={x + i * bw + bw * 0.2} y={y + (h - bh) / 2} width={bw * 0.6} height={bh} rx={1.2} fill={color} opacity={0.9} />);
  }
  return <g>{out}</g>;
}

function Phone({ x, y, w = 46, h = 92, children }: { x: number; y: number; w?: number; h?: number; children?: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} {...S} />
      <line x1={x + w * 0.36} y1={y + 7} x2={x + w * 0.64} y2={y + 7} {...T} stroke={C} />
      <rect x={x + 4} y={y + 12} width={w - 8} height={h - 26} rx={3} {...T} />
      <circle cx={x + w / 2} cy={y + h - 7} r={2.6} {...T} stroke={C} />
      <g transform={`translate(${x + 4} ${y + 12})`}>{children}</g>
    </g>
  );
}

function Dice({ x, y, s = 34, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-s / 2} y={-s / 2} width={s} height={s} rx={s * 0.2} {...S} stroke={VIOLET} />
      <circle cx={-s * 0.24} cy={-s * 0.24} r={s * 0.08} fill={VIOLET} />
      <circle cx={s * 0.24} cy={-s * 0.24} r={s * 0.08} fill={VIOLET} />
      <circle cx={0} cy={0} r={s * 0.08} fill={AMBER} />
      <circle cx={-s * 0.24} cy={s * 0.24} r={s * 0.08} fill={VIOLET} />
      <circle cx={s * 0.24} cy={s * 0.24} r={s * 0.08} fill={VIOLET} />
    </g>
  );
}

function Note({ x, y, s = 1, color = C }: { x: number; y: number; s?: number; color?: string }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={0} rx={5.5} ry={4} fill={color} transform="rotate(-20)" /><line x1={5} y1={-1} x2={5} y2={-26} stroke={color} strokeWidth={2} /></g>;
}

function Staff({ x, y, w, gap = 7 }: { x: number; y: number; w: number; gap?: number }) {
  return <g>{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={x} y1={y + i * gap} x2={x + w} y2={y + i * gap} {...T} stroke={C} strokeOpacity={0.5} />)}</g>;
}

function Tape({ x, y, w = 120, h = 74 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} {...S} />
      <Screws x={x} y={y} w={w} h={h} />
      <rect x={x + 12} y={y + 12} width={w - 24} height={h - 34} rx={3} {...T} stroke={C} />
      <circle cx={x + w * 0.34} cy={y + h * 0.42} r={h * 0.2} {...S} />
      <circle cx={x + w * 0.66} cy={y + h * 0.42} r={h * 0.2} {...S} />
      <circle cx={x + w * 0.34} cy={y + h * 0.42} r={h * 0.07} fill={C} />
      <circle cx={x + w * 0.66} cy={y + h * 0.42} r={h * 0.07} fill={C} />
      <line x1={x + w * 0.34} y1={y + h * 0.62} x2={x + w * 0.66} y2={y + h * 0.62} {...T} stroke={C} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={x + 16 + i * 14} y={y + h - 16} width={9} height={7} rx={1.5} {...T} stroke={i === 1 ? RED : C} />)}
    </g>
  );
}

function Headphones({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-30 6a30 30 0 0 1 60 0" {...S} />
      <rect x={-38} y={2} width={14} height={26} rx={5} {...S} />
      <rect x={24} y={2} width={14} height={26} rx={5} {...S} />
    </g>
  );
}

function Boombox({ x, y, w = 130, h = 76 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <path d={`M${x + 30} ${y} L${x + 30} ${y - 12} Q${x + w / 2} ${y - 22} ${x + w - 30} ${y - 12} L${x + w - 30} ${y}`} {...S} />
      <rect x={x} y={y} width={w} height={h} rx={7} {...S} />
      <circle cx={x + w * 0.2} cy={y + h * 0.56} r={h * 0.3} {...S} />
      <circle cx={x + w * 0.2} cy={y + h * 0.56} r={h * 0.12} {...T} stroke={C} />
      <circle cx={x + w * 0.8} cy={y + h * 0.56} r={h * 0.3} {...S} />
      <circle cx={x + w * 0.8} cy={y + h * 0.56} r={h * 0.12} {...T} stroke={C} />
      <rect x={x + w * 0.38} y={y + h * 0.3} width={w * 0.24} height={h * 0.42} rx={2} {...S} />
      <circle cx={x + w * 0.5} cy={y + h * 0.51} r={h * 0.12} {...T} stroke={C} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={x + w * 0.36 + i * 8} y={y + 8} width={5} height={5} rx={1} fill={i === 2 ? RED : C} opacity={0.85} />)}
    </g>
  );
}

function Turntable({ x, y, w = 120, h = 84 }: { x: number; y: number; w?: number; h?: number }) {
  const cx = x + w * 0.44, cy = y + h * 0.52, r = h * 0.4;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={5} {...S} />
      <circle cx={cx} cy={cy} r={r} {...S} />
      {[0.85, 0.7, 0.55].map((k) => <circle key={k} cx={cx} cy={cy} r={r * k} {...T} stroke={C} strokeOpacity={0.6} />)}
      <circle cx={cx} cy={cy} r={r * 0.28} {...S} stroke={AMBER} />
      <circle cx={cx} cy={cy} r={1.8} fill={C} />
      <line x1={x + w * 0.9} y1={y + 10} x2={x + w * 0.66} y2={y + h * 0.62} {...S} />
      <rect x={x + w * 0.62} y={y + h * 0.6} width={8} height={10} rx={1.5} transform={`rotate(25 ${x + w * 0.66} ${y + h * 0.64})`} {...S} />
      <circle cx={x + w * 0.9} cy={y + 10} r={4} {...S} />
    </g>
  );
}

function DrumKit({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={-44} rx={30} ry={6} {...S} />
      <line x1={0} y1={-38} x2={0} y2={30} {...T} stroke={C} />
      <line x1={-26} y1={-30} x2={-10} y2={-44} {...T} />
      <circle cx={0} cy={8} r={30} {...S} />
      <circle cx={0} cy={8} r={22} {...T} stroke={C} />
      <circle cx={0} cy={8} r={6} {...S} />
      <rect x={-62} y={-4} width={34} height={30} rx={3} {...S} />
      <ellipse cx={-45} cy={-4} rx={17} ry={4} {...S} />
      <line x1={-45} y1={26} x2={-50} y2={44} {...T} stroke={C} />
      <rect x={30} y={-12} width={28} height={18} rx={3} {...S} />
      <ellipse cx={44} cy={-12} rx={14} ry={4} {...S} />
      <ellipse cx={62} cy={-34} rx={22} ry={5} {...S} />
      <line x1={62} y1={-30} x2={62} y2={40} {...T} stroke={C} />
      <line x1={-34} y1={-58} x2={-16} y2={-10} {...S} stroke={AMBER} />
    </g>
  );
}

function Mixer({ x, y, w = 150, h = 110, channels = 6 }: { x: number; y: number; w?: number; h?: number; channels?: number }) {
  const out: React.ReactNode[] = [];
  const cw = w / channels;
  for (let c = 0; c < channels; c++) {
    const cx = x + cw * c + cw / 2;
    out.push(<Knob key={"k" + c} x={cx} y={y + 14} r={4.2} a={c * 35 - 40} />);
    out.push(<Knob key={"k2" + c} x={cx} y={y + 28} r={4.2} a={-c * 30 + 20} />);
    out.push(<line key={"f" + c} x1={cx} y1={y + 44} x2={cx} y2={y + h - 10} {...T} stroke={C} />);
    const fy = y + 50 + ((c * 37) % 40);
    out.push(<rect key={"c" + c} x={cx - 6} y={fy} width={12} height={9} rx={2} fill="#10191B" stroke={c === channels - 1 ? AMBER : C} strokeWidth={1.8} />);
    for (let m = 0; m < 5; m++) out.push(<rect key={"m" + c + "-" + m} x={cx + cw / 2 - 4} y={y + 46 + m * 9} width={3} height={5} rx={0.8} fill={m > 3 - (c % 3) ? (m === 0 ? RED : "#34D399") : "#1B2A2C"} />);
  }
  return <g><rect x={x} y={y} width={w} height={h} rx={6} {...S} /><Screws x={x} y={y} w={w} h={h} />{out}</g>;
}

function RackUnit({ x, y, w = 150, h = 30 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={3} {...S} />
      <circle cx={x + 6} cy={y + h / 2} r={2} {...T} /><circle cx={x + w - 6} cy={y + h / 2} r={2} {...T} />
    </g>
  );
}

function VUMeter({ x, y, w = 110, h = 70 }: { x: number; y: number; w?: number; h?: number }) {
  const cx = x + w / 2, cy = y + h * 0.92;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={5} {...S} />
      <path d={`M${cx - w * 0.36} ${cy - h * 0.1} A ${w * 0.38} ${w * 0.38} 0 0 1 ${cx + w * 0.36} ${cy - h * 0.1}`} {...S} />
      <path d={`M${cx + w * 0.18} ${cy - h * 0.42} A ${w * 0.38} ${w * 0.38} 0 0 1 ${cx + w * 0.36} ${cy - h * 0.1}`} stroke={RED} strokeWidth={3} fill="none" />
      {[-60, -40, -20, 0, 20, 40, 60].map((a) => {
        const r1 = w * 0.34, r2 = w * 0.38;
        const rad = ((a - 90) * Math.PI) / 180;
        return <line key={a} x1={cx + Math.cos(rad) * r1} y1={cy + Math.sin(rad) * r1} x2={cx + Math.cos(rad) * r2} y2={cy + Math.sin(rad) * r2} {...T} stroke={C} />;
      })}
      <line x1={cx} y1={cy} x2={cx + w * 0.2} y2={cy - h * 0.62} stroke={AMBER} strokeWidth={2.2} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={3.5} fill={C} />
    </g>
  );
}

function Vortex({ x, y, w = 200, h = 130 }: { x: number; y: number; w?: number; h?: number }) {
  const cx = x + w / 2, cy = y + h / 2;
  const rings: React.ReactNode[] = [];
  for (let i = 0; i < 7; i++) {
    const k = 1 - i * 0.13;
    const rx = (w / 2) * k, ry = (h / 2) * k;
    const dx = i * 0; // funnel toward centre
    rings.push(<ellipse key={i} cx={cx + dx} cy={cy} rx={rx} ry={ry} fill="none" stroke={i % 2 ? C2 : C} strokeWidth={2 - i * 0.12} opacity={1 - i * 0.07} />);
  }
  const spokes: React.ReactNode[] = [];
  for (let a = 0; a < 12; a++) {
    const rad = (a * Math.PI) / 6;
    spokes.push(<line key={a} x1={cx + Math.cos(rad) * (w / 2)} y1={cy + Math.sin(rad) * (h / 2)} x2={cx + Math.cos(rad + 0.5) * w * 0.07} y2={cy + Math.sin(rad + 0.5) * h * 0.07} {...T} stroke={C} strokeOpacity={0.7} />);
  }
  return <g>{spokes}{rings}<circle cx={cx} cy={cy} r={4} fill={C2} /></g>;
}

function LipMouth({ x, y, w = 60, open = 0.5, shape = "oh" }: { x: number; y: number; w?: number; open?: number; shape?: "oh" | "ah" | "ee" }) {
  const h = w * (shape === "ee" ? 0.22 : shape === "ah" ? 0.62 : 0.5) * (0.6 + open * 0.6);
  const inner = shape === "ee" ? w * 0.42 : shape === "ah" ? w * 0.3 : w * 0.2;
  return (
    <g>
      <path d={`M${x - w / 2} ${y} Q${x - w * 0.25} ${y - h * 0.9} ${x} ${y - h * 0.45} Q${x + w * 0.25} ${y - h * 0.9} ${x + w / 2} ${y} Q${x + w * 0.25} ${y + h} ${x - w / 2} ${y} Z`} {...S} stroke={AMBER} />
      <ellipse cx={x} cy={y + h * 0.08} rx={inner} ry={h * 0.36} fill="#0B1517" stroke={AMBER} strokeWidth={1.4} />
    </g>
  );
}

function ArrowLR({ x1, x2, y, color = C }: { x1: number; x2: number; y: number; color?: string }) {
  return <g><line x1={x1} y1={y} x2={x2} y2={y} stroke={color} strokeWidth={2.2} /><path d={`M${x1 + 7} ${y - 6} L${x1} ${y} L${x1 + 7} ${y + 6}`} fill="none" stroke={color} strokeWidth={2.2} /><path d={`M${x2 - 7} ${y - 6} L${x2} ${y} L${x2 - 7} ${y + 6}`} fill="none" stroke={color} strokeWidth={2.2} /></g>;
}

function Person({ x, y, s = 1, color = C }: { x: number; y: number; s?: number; color?: string }) {
  const st = { ...S, stroke: color };
  return <g transform={`translate(${x} ${y}) scale(${s})`}><circle cx={0} cy={-34} r={12} {...st} /><path d="M-20 20 Q-20 -16 0 -16 Q20 -16 20 20" {...st} /></g>;
}

/* ---------- scenes keyed by choice id ---------- */

const SCENES: Record<string, () => React.ReactNode> = {
  /* Genre */
  boombap: () => (<g><Boombox x={55} y={56} w={130} h={80} /><Note x={30} y={60} /><Note x={210} y={46} s={0.9} color={AMBER} /><Note x={200} y={140} s={0.8} /></g>),
  "dutch-minimal-clash": () => (<g><Synth x={22} y={50} w={90} h={84} /><DrumMachine x={150} y={52} w={66} h={82} /><path d="M126 30 L114 88 L128 88 L116 150" fill="none" stroke={AMBER} strokeWidth={4} strokeLinejoin="round" /></g>),
  "hitech-minimal": () => (<g><DrumMachine x={28} y={34} w={92} h={116} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={140 + i * 13} y={70 + (i % 3) * 14} width={7} height={i % 2 ? 50 : 30} rx={2} fill={i % 3 === 0 ? AMBER : C} opacity={0.9} />)}<line x1={136} y1={150} x2={218} y2={150} {...T} stroke={C} /></g>),
  "dutch-trance": () => (<g><Synth x={24} y={78} w={120} h={74} /><path d="M30 60 L60 22 L86 56 L116 16 L146 54 L176 26 L210 60" fill="none" stroke={C2} strokeWidth={3} strokeLinejoin="round" /><circle cx={116} cy={16} r={4} fill={AMBER} /></g>),
  "trap-drill": () => (<g><DrumMachine808 x={60} y={58} w={120} h={78} /><path d="M40 36 L22 80 L36 80 L18 130" fill="none" stroke={AMBER} strokeWidth={3.5} /><path d="M204 36 L222 80 L208 80 L226 130" fill="none" stroke={AMBER} strokeWidth={3.5} /></g>),
  "modern-pop-band": () => (<g><rect x={26} y={60} width={110} height={66} rx={4} {...S} /><Keys x={30} y={96} w={102} h={26} n={14} />{[0, 1, 2, 3].map((i) => <Knob key={i} x={40 + i * 26} y={78} r={5} a={i * 40 - 30} />)}<StudioMic x={176} y={104} s={0.95} /><Headphones x={176} y={30} s={0.6} /></g>),
  dnb: () => (<g><SpeakerCab x={24} y={36} w={64} h={112} /><DrumMachine x={150} y={44} w={64} h={96} /><Wave x={96} y={90} w={48} amp={22} cycles={3} stroke={C2} sw={2.6} /></g>),
  "rnb-neosoul": () => (<g><Synth x={40} y={46} w={130} h={96} />{[0, 1, 2].map((i) => <Note key={i} x={190 + (i % 2) * 14} y={70 + i * 30} color={i === 1 ? AMBER : C} />)}<Staff x={180} y={110} w={0} /></g>),
  "alt-rock-funk": () => (<g><rect x={26} y={70} width={70} height={70} rx={5} {...S} /><circle cx={61} cy={110} r={22} {...S} /><circle cx={61} cy={110} r={8} {...T} stroke={C} /><circle cx={40} cy={82} r={3} fill={AMBER} /><path d="M150 126c-14 2-24-10-20-24 3-10 12-14 22-12 6-12 18-16 28-10l14-14 10 10-12 12c6 10 2 24-10 30-12 6-22 8-32 8z" {...S} /><circle cx={164} cy={106} r={6} {...T} stroke={C} /><line x1={178} y1={92} x2={206} y2={64} {...S} /></g>),
  "lofi-ambient": () => (<g><Tape x={58} y={66} w={124} h={78} /><path d="M182 40a24 24 0 1 0 14 42 20 20 0 1 1-14-42z" {...S} stroke={AMBER} /><circle cx={60} cy={36} r={2.4} fill={C} /><circle cx={84} cy={26} r={1.8} fill={C} /></g>),

  /* Vibe */
  "dark-heavy": () => (<g><SpeakerCab x={40} y={30} w={70} h={124} /><SpeakerCab x={130} y={30} w={70} h={124} /><path d="M112 60h16M112 80h16M112 100h16" stroke={RED} strokeWidth={2.4} /></g>),
  "peak-club": () => (<g><path d="M120 16 L60 160 L180 160 Z" fill="rgba(79,227,214,0.08)" stroke={C} strokeWidth={1.6} /><path d="M120 16 L86 160 M120 16 L154 160" {...T} stroke={C} /><path d="M50 150 L84 112 L104 128 L128 84 L160 140 L192 150" fill="none" stroke={AMBER} strokeWidth={3} strokeLinejoin="round" /><circle cx={128} cy={84} r={4} fill={C2} /></g>),
  heartbroken: () => (<g><StudioMic x={120} y={104} s={1.25} /><path d="M182 52c-10-14-30-6-30 8 0 14 30 30 30 30s30-16 30-30c0-14-20-22-30-8z" {...S} stroke={RED} /><path d="M182 56l-6 12 10 6-6 12" fill="none" stroke={RED} strokeWidth={2} /></g>),
  hypnotic: () => (<g><rect x={40} y={30} width={160} height={120} rx={10} {...S} /><rect x={50} y={40} width={140} height={100} rx={6} {...T} /><path d="M120 90 m-5 0 a5 5 0 1 1 10 0 a11 11 0 1 1 -22 0 a18 18 0 1 1 36 0 a26 26 0 1 1 -52 0 a34 34 0 1 1 68 0" fill="none" stroke={C2} strokeWidth={2.4} /><Knob x={30} y={90} r={0.1} /></g>),
  "gritty-street": () => (<g><Tape x={60} y={40} w={120} h={74} />{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <line key={i} x1={36 + i * 21} y1={150 - (i % 3) * 10} x2={46 + i * 21} y2={126 + (i % 2) * 8} stroke={i % 2 ? AMBER : C} strokeWidth={2} />)}</g>),
  "warm-uplifting": () => (<g><Synth x={56} y={86} w={128} h={70} /><circle cx={120} cy={46} r={20} {...S} stroke={AMBER} />{[0, 45, 90, 135, 180].map((a) => { const r = ((a + 180) * Math.PI) / 180; return <line key={a} x1={120 + Math.cos(r) * 28} y1={46 + Math.sin(r) * 28} x2={120 + Math.cos(r) * 38} y2={46 + Math.sin(r) * 38} stroke={AMBER} strokeWidth={2.4} strokeLinecap="round" />; })}</g>),
  chaotic: () => (<g><DrumMachine x={60} y={50} w={120} h={96} /><path d="M50 20 L30 64 L46 64 L28 110" fill="none" stroke={AMBER} strokeWidth={4} strokeLinejoin="round" /><path d="M196 30 L178 74 L194 74 L176 122" fill="none" stroke={VIOLET} strokeWidth={4} strokeLinejoin="round" /><path d="M206 130 L222 110 L212 110 L226 90" fill="none" stroke={AMBER} strokeWidth={3} /></g>),

  /* Samples */
  scratch: () => (<g><rect x={40} y={30} width={160} height={120} rx={8} {...S} /><line x1={62} y1={30} x2={62} y2={150} {...T} stroke={C} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={70} y={44 + i * 20} width={120} height={12} rx={3} {...T} stroke={i === 0 ? AMBER : C} strokeOpacity={i === 0 ? 1 : 0.6} strokeDasharray={i === 0 ? undefined : "4 4"} />)}<path d="M196 22 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill={AMBER} /></g>),
  "phone-rec": () => (<g><Phone x={40} y={30} w={60} h={124}><Bars x={4} y={20} w={44} h={60} n={9} /></Phone><Wave x={118} y={86} w={60} amp={16} cycles={3} stroke={C2} /><circle cx={196} cy={86} r={22} {...S} stroke={RED} /><circle cx={196} cy={86} r={11} fill={RED} /></g>),
  "audio-upload": () => (<g><rect x={50} y={36} width={140} height={80} rx={6} {...S} /><Bars x={58} y={48} w={124} h={56} n={22} seed={2} /><path d="M120 168 L120 124 M104 140 L120 124 L136 140" fill="none" stroke={AMBER} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" /><path d="M70 160 h100" {...T} stroke={C} /></g>),
  "sample-track": () => (<g><Turntable x={22} y={50} w={110} h={84} /><rect x={150} y={56} width={26} height={70} rx={3} {...S} /><rect x={180} y={44} width={22} height={94} rx={3} {...S} stroke={AMBER} /><rect x={206} y={64} width={18} height={54} rx={3} {...T} stroke={C} /><line x1={142} y1={36} x2={142} y2={150} stroke={RED} strokeWidth={1.6} strokeDasharray="5 5" /></g>),
  "hum-melody": () => (<g><circle cx={80} cy={80} r={36} {...S} /><path d="M70 70 q4 -4 8 0 M86 70 q4 -4 8 0" {...S} /><ellipse cx={82} cy={94} rx={7} ry={9} {...S} stroke={AMBER} /><path d="M116 78 q14 -6 22 4" {...T} stroke={C} /><Note x={150} y={70} s={1.2} /><Note x={186} y={56} /><Note x={170} y={120} s={1.1} color={AMBER} /><Staff x={134} y={92} w={86} gap={8} /></g>),
  "record-riff": () => (<g><Synth x={28} y={60} w={120} h={84} /><circle cx={184} cy={80} r={26} {...S} stroke={RED} /><circle cx={184} cy={80} r={13} fill={RED} /><Staff x={156} y={124} w={64} gap={6} /><Note x={170} y={142} s={0.8} /><Note x={200} y={136} s={0.8} color={AMBER} /></g>),
  "midi-notes": () => (<g><rect x={36} y={26} width={168} height={92} rx={6} {...S} />{[1, 2, 3].map((i) => <line key={i} x1={36} y1={26 + i * 23} x2={204} y2={26 + i * 23} {...T} stroke={C} />)}{[[48, 80, 36], [90, 56, 44], [140, 34, 30], [120, 80, 26], [172, 56, 24]].map(([a, b, w], i) => <rect key={i} x={a} y={b} width={w} height={12} rx={3} fill={i === 2 ? "rgba(246,181,60,0.5)" : "rgba(79,227,214,0.35)"} stroke={i === 2 ? AMBER : C} strokeWidth={1.6} />)}<Keys x={50} y={128} w={140} h={30} n={14} /></g>),
  "make-oneshot": () => (<g><DrumMachine x={30} y={34} w={86} h={112} /><path d="M140 76 a30 30 0 0 1 56 -10" fill="none" stroke={C2} strokeWidth={2.6} /><path d="M188 60 l9 7 -2 -12" fill="none" stroke={C2} strokeWidth={2.6} /><path d="M196 112 a30 30 0 0 1 -56 10" fill="none" stroke={C2} strokeWidth={2.6} /><path d="M148 128 l-9 -7 2 12" fill="none" stroke={C2} strokeWidth={2.6} /><rect x={156} y={84} width={24} height={20} rx={3} {...S} stroke={AMBER} /></g>),

  /* Drums */
  "boombap-drums": () => (<g><DrumMachine x={24} y={34} w={92} h={116} /><Turntable x={126} y={60} w={92} h={70} /></g>),
  "club-four": () => (<g><DrumMachine808 x={24} y={26} w={192} h={64} />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={34 + i * 46} y={112} width={30} height={44} rx={4} {...S} fill={i === 0 ? "rgba(246,181,60,0.25)" : "rgba(79,227,214,0.12)"} stroke={i === 0 ? AMBER : C} /><circle cx={49 + i * 46} cy={134} r={7} {...S} stroke={i === 0 ? AMBER : C} /></g>)}</g>),
  "minimal-clicks": () => (<g><DrumMachine x={76} y={30} w={88} h={120} />{[0, 1, 2].map((i) => <g key={i}><circle cx={44} cy={56 + i * 34} r={5 + (i % 2) * 3} fill={C} /><circle cx={196} cy={70 + i * 34} r={4 + ((i + 1) % 2) * 3} fill={AMBER} /></g>)}<ArrowLR x1={26} x2={62} y={150} /><ArrowLR x1={178} x2={214} y={150} color={AMBER} /></g>),
  "trap-808-drums": () => (<g><DrumMachine808 x={26} y={30} w={130} h={76} />{[...Array(14)].map((_, i) => <rect key={i} x={164 + (i % 7) * 8} y={i < 7 ? 40 : 70} width={3.5} height={i % 3 === 0 ? 26 : 18} rx={1.5} fill={i % 2 ? C : C2} />)}<SpeakerCab x={80} y={116} w={80} h={50} /></g>),
  "live-pocket": () => (<g><DrumKit x={116} y={96} s={1.25} /><circle cx={206} cy={40} r={16} {...T} stroke={AMBER} /><line x1={206} y1={40} x2={206} y2={28} stroke={AMBER} strokeWidth={2} /></g>),
  breakbeat: () => (<g><rect x={26} y={60} width={188} height={64} rx={5} {...S} /><Bars x={30} y={66} w={180} h={52} n={30} seed={5} />{[70, 118, 164].map((x) => <line key={x} x1={x} y1={44} x2={x} y2={140} stroke={AMBER} strokeWidth={1.8} strokeDasharray="4 4" />)}<DrumMachine x={84} y={132} w={72} h={34} pads={false} /></g>),
  "sparse-pulse": () => (<g><DrumMachine x={80} y={36} w={80} h={108} pads={false} /><circle cx={120} cy={96} r={16} {...S} /><circle cx={120} cy={96} r={5} fill={C} />{[40, 200].map((x) => <circle key={x} cx={x} cy={96} r={4} fill={AMBER} opacity={0.8} />)}<line x1={30} y1={160} x2={210} y2={160} {...T} stroke={C} /></g>),

  /* Bass */
  "rolling-sub": () => (<g><SpeakerCab x={30} y={30} w={80} h={124} /><Wave x={126} y={90} w={92} amp={26} cycles={3} stroke={C2} sw={3} /><line x1={126} y1={140} x2={218} y2={140} {...T} stroke={C} /><text x={172} y={160} textAnchor="middle" fill={C} fontSize={12} fontFamily="system-ui" fontWeight={700}>SUB</text></g>),
  "vocoder-bass": () => (<g><SpeakerCab x={56} y={26} w={110} h={132} /><LipMouth x={111} y={72} w={66} shape="oh" /><path d="M20 70 q-8 20 0 40 M34 60 q-12 30 0 60" {...T} stroke={AMBER} /><path d="M200 70 q8 20 0 40 M186 60 q12 30 0 60" {...T} stroke={AMBER} /><text x={111} y={150} textAnchor="middle" fill={AMBER} fontSize={13} fontFamily="system-ui" fontWeight={700}>oh · ah · ee</text></g>),
  "acid-303": () => (<g><rect x={30} y={44} width={180} height={96} rx={6} {...S} /><rect x={42} y={54} width={40} height={16} rx={2} {...S} stroke={AMBER} /><text x={62} y={66} textAnchor="middle" fill={AMBER} fontSize={10} fontFamily="system-ui" fontWeight={700}>303</text>{[0, 1, 2, 3, 4, 5].map((i) => <Knob key={i} x={98 + i * 18} y={62} r={5.5} a={i * 45 - 60} />)}{[...Array(12)].map((_, i) => <rect key={i} x={42 + i * 13.2} y={112} width={9} height={16} rx={1.5} stroke={i % 3 === 0 ? AMBER : C} strokeWidth={1.4} fill={i % 3 === 0 ? "rgba(246,181,60,0.3)" : "none"} />)}<path d="M40 30 q20 -18 40 0 t40 0 t40 0 t40 0" fill="none" stroke={C2} strokeWidth={2.2} /></g>),
  "rubbery-minimal": () => (<g><path d="M24 120 C 50 40, 80 40, 100 120 S 150 180, 170 100 S 200 40, 218 90" fill="none" stroke={C2} strokeWidth={4} strokeLinecap="round" /><circle cx={62} cy={62} r={5} fill={AMBER} /><circle cx={136} cy={146} r={5} fill={AMBER} /><line x1={20} y1={166} x2={220} y2={166} {...T} stroke={C} /></g>),
  "fretless-chops": () => (<g><path d="M70 120 c-20 0 -34 16 -30 32 4 14 26 18 42 10 10 -6 14 -16 26 -18 l70 -70 -14 -14 -70 66 c-8 0 -16 -6 -24 -6z" {...S} /><circle cx={78} cy={140} r={7} {...T} stroke={C} /><path d="M166 40 l16 -16 12 12 -16 16" {...S} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={172 + i * 6} cy={32 - i * 6} r={2} fill={AMBER} />)}<line x1={96} y1={132} x2={172} y2={56} {...T} stroke={C} /><Note x={40} y={70} /><Note x={206} y={130} color={AMBER} /></g>),
  "booming-808": () => (<g><SpeakerCab x={70} y={30} w={100} h={124} /><path d="M40 60 q-14 30 0 64 M24 46 q-20 44 0 92" fill="none" stroke={AMBER} strokeWidth={2.4} /><path d="M200 60 q14 30 0 64 M216 46 q20 44 0 92" fill="none" stroke={AMBER} strokeWidth={2.4} /><text x={120} y={150} textAnchor="middle" fill={C} fontSize={13} fontFamily="system-ui" fontWeight={800}>808</text></g>),
  "warm-analog-bass": () => (<g><path d="M96 30 c-16 18 -30 28 -30 56 0 30 22 52 54 52 s54 -22 54 -52 c0 -28 -14 -38 -30 -56z" {...S} /><path d="M104 62 c-8 12 -12 22 -12 34 M136 62 c8 12 12 22 12 34" {...T} stroke={C} /><rect x={112} y={20} width={16} height={22} rx={3} {...S} /><line x1={120} y1={42} x2={120} y2={150} {...T} stroke={AMBER} /><path d="M96 150 h48" {...S} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={112 + i * 5.4} cy={26} r={1.6} fill={C} />)}</g>),

  /* Melody */
  "hook-motif": () => (<g><Staff x={24} y={60} w={192} gap={12} />{[[50, 96], [86, 84], [122, 72], [158, 84], [194, 60]].map(([x, y], i) => <Note key={i} x={x} y={y} s={1.2} color={i === 4 ? AMBER : C} />)}<path d="M40 140 Q 120 170 200 140" fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="5 5" /></g>),
  "call-response": () => (<g><rect x={22} y={34} width={88} height={56} rx={12} {...S} /><path d="M44 90 l-6 18 22 -18" {...S} /><Wave x={34} y={62} w={64} amp={12} cycles={2} /><rect x={130} y={92} width={88} height={56} rx={12} {...S} stroke={AMBER} /><path d="M196 148 l6 18 -22 -18" {...S} stroke={AMBER} /><Wave x={142} y={120} w={64} amp={12} cycles={2} stroke={AMBER} /><path d="M112 70 q30 0 30 24" fill="none" stroke={C2} strokeWidth={2} strokeDasharray="4 4" /></g>),
  "inv-call-response": () => (<g><Staff x={20} y={78} w={200} gap={6} /><polyline points="30,70 60,46 90,70 120,50" fill="none" stroke={C2} strokeWidth={3} strokeLinejoin="round" />{[[30, 70], [60, 46], [90, 70], [120, 50]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill={C2} />)}<polyline points="130,104 160,128 190,104 214,124" fill="none" stroke={AMBER} strokeWidth={3} strokeLinejoin="round" />{[[130, 104], [160, 128], [190, 104], [214, 124]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill={AMBER} />)}</g>),
  "main-counter": () => (<g><Staff x={20} y={50} w={200} gap={18} /><path d="M24 90 C 60 30, 90 150, 124 90 S 190 40, 216 90" fill="none" stroke={C2} strokeWidth={3.2} /><path d="M24 90 C 60 150, 90 30, 124 90 S 190 140, 216 90" fill="none" stroke={AMBER} strokeWidth={3.2} /></g>),
  "inv-counter": () => (<g><line x1={20} y1={90} x2={220} y2={90} stroke={DIM} strokeWidth={1.6} strokeDasharray="5 5" /><polyline points="30,56 64,30 98,62 128,40" fill="none" stroke={C2} strokeWidth={3} /><polyline points="30,124 64,150 98,118 128,140" fill="none" stroke={C2} strokeWidth={3} opacity={0.7} /><polyline points="140,60 170,36 200,64 218,48" fill="none" stroke={AMBER} strokeWidth={3} /><polyline points="140,120 170,144 200,116 218,132" fill="none" stroke={AMBER} strokeWidth={3} opacity={0.7} /></g>),
  "chord-prog": () => (<g><Keys x={30} y={104} w={180} h={50} n={14} />{[[70, 70], [110, 54], [150, 38]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y + 26} rx={8} ry={6} fill={i === 2 ? AMBER : C} /><line x1={x + 7} y1={y + 26} x2={x + 7} y2={y - 6} stroke={i === 2 ? AMBER : C} strokeWidth={2.4} /><ellipse cx={x + 40} cy={y + 18} rx={8} ry={6} fill={i === 2 ? AMBER : C} /><line x1={x + 47} y1={y + 18} x2={x + 47} y2={y - 14} stroke={i === 2 ? AMBER : C} strokeWidth={2.4} /><line x1={x + 7} y1={y - 6} x2={x + 47} y2={y - 14} stroke={i === 2 ? AMBER : C} strokeWidth={4} /></g>)}</g>),
  "dissonance-tension": () => (<g><Staff x={30} y={60} w={180} gap={14} /><Note x={104} y={102} s={1.6} /><Note x={126} y={88} s={1.6} color={RED} /><path d="M70 40 l8 10 -8 10 8 10" fill="none" stroke={RED} strokeWidth={2.2} /><path d="M170 40 l-8 10 8 10 -8 10" fill="none" stroke={RED} strokeWidth={2.2} /><Wave x={40} y={150} w={160} amp={8} cycles={9} stroke={AMBER} sw={1.8} /></g>),
  "hypnotic-pluck": () => (<g><Synth x={24} y={70} w={110} h={80} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i}><line x1={150 + i * 11} y1={130 - (i % 3) * 10} x2={150 + i * 11} y2={130} stroke={i % 3 === 0 ? AMBER : C2} strokeWidth={3} strokeLinecap="round" /><circle cx={150 + i * 11} cy={130 - (i % 3) * 10} r={3} fill={i % 3 === 0 ? AMBER : C2} /></g>)}<path d="M146 60 q30 -26 70 0" fill="none" stroke={C} strokeWidth={2} strokeDasharray="4 4" /></g>),

  /* Tension */
  "tension-release": () => (<g><path d="M24 150 C 80 150, 110 40, 130 36 C 140 36, 146 120, 216 140" fill="none" stroke={C2} strokeWidth={3.4} /><circle cx={130} cy={36} r={6} fill={AMBER} /><path d="M130 20 v-8 M118 24 l-6 -6 M142 24 l6 -6" stroke={AMBER} strokeWidth={2.2} /><line x1={20} y1={160} x2={220} y2={160} {...T} stroke={C} /></g>),
  "dissonant-edge": () => (<g><Keys x={30} y={100} w={180} h={54} n={14} /><rect x={30 + (180 / 14) * 4} y={100} width={(180 / 14) * 3} height={54} fill="rgba(255,90,90,0.12)" /><path d="M40 70 l14 -20 10 30 10 -36 10 40 10 -30 10 34 10 -40 10 36 10 -26 10 30 10 -34 10 30 10 -20 10 26" fill="none" stroke={RED} strokeWidth={2.4} strokeLinejoin="round" /></g>),
  "clean-direct": () => (<g><Staff x={26} y={60} w={188} gap={14} />{[[60, 102], [110, 88], [160, 74]].map(([x, y], i) => <Note key={i} x={x} y={y} s={1.5} />)}<path d="M196 30 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5z" fill={AMBER} /></g>),
  "call-resp-fills": () => (<g><DrumMachine x={80} y={40} w={80} h={104} />{[[30, 56], [36, 120], [206, 50], [200, 126]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={12} {...S} stroke={i > 1 ? AMBER : C} /><Wave x={x - 8} y={y} w={16} amp={5} cycles={2} stroke={i > 1 ? AMBER : C} sw={1.6} /></g>)}</g>),
  "inverted-twists": () => (<g><polyline points="30,60 70,30 110,66 150,36 206,60" fill="none" stroke={C2} strokeWidth={3} /><line x1={20} y1={90} x2={220} y2={90} stroke={DIM} strokeWidth={1.6} strokeDasharray="5 5" /><polyline points="30,120 70,150 110,114 150,144 206,120" fill="none" stroke={AMBER} strokeWidth={3} /><path d="M214 84 a10 10 0 1 0 -4 8" fill="none" stroke={C} strokeWidth={2} /></g>),
  "jazz-extensions": () => (<g><Keys x={24} y={110} w={192} h={50} n={21} />{[[60, 80], [96, 64], [132, 48], [168, 34]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={8} ry={6} fill={i === 3 ? AMBER : C} transform={`rotate(-18 ${x} ${y})`} /><line x1={x + 7} y1={y - 2} x2={x + 7} y2={y - 30} stroke={i === 3 ? AMBER : C} strokeWidth={2.2} /></g>)}<text x={196} y={30} fill={AMBER} fontSize={14} fontFamily="system-ui" fontWeight={800}>9 · 13</text></g>),

  /* Instruments */
  "supersaw-acid": () => (<g><Synth x={22} y={56} w={116} h={90} /><rect x={156} y={70} width={66} height={64} rx={5} {...S} /><text x={189} y={90} textAnchor="middle" fill={AMBER} fontSize={11} fontFamily="system-ui" fontWeight={700}>303</text>{[0, 1, 2].map((i) => <Knob key={i} x={168 + i * 20} y={112} r={6} a={i * 60 - 40} />)}<path d="M150 40 l10 -14 10 14 10 -14 10 14 10 -14 10 14" fill="none" stroke={C2} strokeWidth={2.4} /></g>),
  "minimal-modular": () => (<g><rect x={24} y={30} width={192} height={120} rx={6} {...S} />{[0, 1, 2].map((r) => <line key={r} x1={24} y1={70 + r * 40} x2={216} y2={70 + r * 40} {...T} />)}{[0, 1, 2, 3].map((c) => <g key={c}><rect x={30 + c * 47} y={36} width={40} height={28} rx={3} {...S} strokeWidth={1.6} /><Knob x={42 + c * 47} y={50} r={4.5} a={c * 50} /><Knob x={58 + c * 47} y={50} r={4.5} a={-c * 40} />{[0, 1, 2].map((j) => <circle key={j} cx={38 + c * 47 + j * 12} cy={84} r={3.4} {...S} strokeWidth={1.4} fill={j === c % 3 ? AMBER : "none"} />)}</g>)}<path d="M38 84 C 60 120, 120 60, 146 124 S 190 100, 200 84" fill="none" stroke={AMBER} strokeWidth={2} /><path d="M62 124 C 90 100, 130 150, 180 124" fill="none" stroke={VIOLET} strokeWidth={2} /></g>),
  "dusty-keys-brass": () => (<g><rect x={22} y={70} width={120} height={70} rx={4} {...S} /><Keys x={26} y={108} w={112} h={28} n={14} />{[0, 1, 2, 3].map((i) => <rect key={i} x={32 + i * 26} y={80} width={16} height={8} rx={2} {...T} stroke={AMBER} />)}<path d="M156 96 h34 l26 -18 v56 l-26 -18 h-34 z" {...S} /><rect x={150} y={90} width={8} height={22} rx={2} {...S} /><path d="M168 86 v-8 M180 84 v-8 M192 80 v-8" stroke={AMBER} strokeWidth={2.4} /></g>),
  "dark-bells-pads": () => (<g><path d="M80 40 c-16 0 -26 30 -26 56 l-10 14 h72 l-10 -14 c0 -26 -10 -56 -26 -56z" {...S} /><circle cx={80} cy={118} r={6} fill={C} /><rect x={74} y={30} width={12} height={10} rx={3} {...S} /><rect x={130} y={60} width={86} height={80} rx={6} {...S} />{[0, 1].map((r) => [0, 1, 2].map((c) => <Knob key={r + "-" + c} x={146 + c * 26} y={80 + r * 26} r={7} a={c * 40 + r * 30 - 30} />))}<path d="M140 156 q40 -14 76 0" fill="none" stroke={DIM} strokeWidth={2} /></g>),
  "piano-virtuoso-gtr": () => (<g><path d="M24 50 h96 v40 h-96z" {...S} /><Keys x={28} y={62} w={88} h={24} n={12} /><path d="M30 90 v50 M114 90 v50" {...S} /><path d="M156 120 c-12 2 -20 -8 -18 -20 2 -9 10 -12 18 -10 5 -10 16 -14 24 -8 l12 -12 8 8 -10 10 c5 9 2 20 -8 26 -10 5 -18 6 -26 6z" {...S} /><line x1={180} y1={90} x2={204} y2={66} {...S} /><path d="M206 40 l6 -10 6 10" fill="none" stroke={AMBER} strokeWidth={2.2} /></g>),
  "solo-grand-piano": () => (<g><path d="M40 96 C 40 50, 90 26, 140 30 C 190 34, 206 70, 200 96 Z" {...S} /><path d="M52 92 C 60 60, 100 44, 140 46" {...T} stroke={C} />{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={70 + i * 24} y1={56 + (i % 2) * 6} x2={80 + i * 24} y2={92} {...T} stroke={C} strokeOpacity={0.6} />)}<rect x={36} y={96} width={168} height={26} rx={3} {...S} /><Keys x={40} y={100} w={160} h={18} n={22} /><path d="M50 122 v36 M190 122 v36 M120 122 v36" {...S} /></g>),
  "rhodes-clean-gtr": () => (<g><rect x={20} y={60} width={112} height={76} rx={4} {...S} /><Keys x={24} y={104} w={104} h={28} n={14} /><rect x={28} y={70} width={96} height={24} rx={2} {...T} stroke={C} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={34 + i * 13} y={74} width={8} height={16} rx={1.5} {...T} stroke={AMBER} />)}<path d="M168 124 c-14 2 -22 -10 -18 -22 3 -9 12 -12 20 -10 5 -10 16 -14 24 -9 l12 -12 8 8 -10 10 c5 9 2 20 -8 25 -10 5 -18 10 -28 10z" {...S} /><circle cx={176} cy={106} r={5} {...T} stroke={C} /></g>),
  "orchestra-strings": () => (<g><path d="M70 44 c-12 16 -24 22 -24 44 0 22 16 38 36 38 s36 -16 36 -38 c0 -22 -12 -28 -24 -44z" {...S} /><path d="M76 70 v40 M88 70 v40" {...T} stroke={C} /><rect x={74} y={24} width={16} height={22} rx={3} {...S} /><line x1={40} y1={130} x2={130} y2={50} stroke={AMBER} strokeWidth={2.2} /><path d="M160 110 h30 l26 -20 v56 l-26 -20 h-30z" {...S} /><rect x={154} y={104} width={8} height={24} rx={2} {...S} /></g>),
  "synth-band-hybrid": () => (<g><Synth x={20} y={50} w={100} h={90} /><DrumKit x={176} y={100} s={0.8} /><path d="M126 92 h16" stroke={AMBER} strokeWidth={2.4} /><path d="M136 86 l6 6 -6 6" fill="none" stroke={AMBER} strokeWidth={2.4} /></g>),

  /* Performance */
  "tight-pocket": () => (<g><DrumMachine x={30} y={34} w={80} h={112} /><circle cx={166} cy={90} r={48} {...S} /><circle cx={166} cy={90} r={34} {...T} stroke={C} /><circle cx={166} cy={90} r={18} {...S} stroke={AMBER} /><circle cx={166} cy={90} r={5} fill={AMBER} /><path d="M166 34 v12 M166 134 v12 M110 90 h12 M210 90 h12" {...S} /></g>),
  "virtuoso-restraint": () => (<g><Synth x={24} y={60} w={120} h={86} /><path d="M170 120 a34 34 0 1 1 44 -30" fill="none" stroke={C} strokeWidth={2.4} /><line x1={192} y1={104} x2={206} y2={80} stroke={AMBER} strokeWidth={3} strokeLinecap="round" /><circle cx={192} cy={104} r={4} fill={AMBER} /><text x={192} y={146} textAnchor="middle" fill={C} fontSize={11} fontFamily="system-ui" fontWeight={700}>hold back</text></g>),
  rubato: () => (<g><path d="M24 100 C 50 40, 70 40, 90 100 S 120 160, 136 100 S 150 70, 160 100 S 190 140, 216 100" fill="none" stroke={C2} strokeWidth={3} /><path d="M70 150 q30 16 60 0" fill="none" stroke={AMBER} strokeWidth={2.2} /><path d="M124 144 l8 6 -8 6" fill="none" stroke={AMBER} strokeWidth={2.2} /><circle cx={120} cy={40} r={18} {...S} /><line x1={120} y1={40} x2={120} y2={28} {...S} /><line x1={120} y1={40} x2={130} y2={44} {...S} /></g>),
  "deadpan-machine": () => (<g><DrumMachine808 x={30} y={60} w={180} h={80} /><rect x={86} y={20} width={68} height={30} rx={6} {...S} /><rect x={98} y={30} width={12} height={6} rx={2} fill={C} /><rect x={130} y={30} width={12} height={6} rx={2} fill={C} /><line x1={106} y1={44} x2={134} y2={44} {...S} /></g>),
  "aggressive-drive": () => (<g><SpeakerCab x={80} y={40} w={80} h={110} /><path d="M30 60 L52 90 L30 120 M18 60 L40 90 L18 120" fill="none" stroke={RED} strokeWidth={3} /><path d="M210 60 L188 90 L210 120 M222 60 L200 90 L222 120" fill="none" stroke={RED} strokeWidth={3} /><path d="M40 24 h160" stroke={AMBER} strokeWidth={2} strokeDasharray="8 6" /></g>),
  "laid-back": () => (<g><Synth x={60} y={70} w={130} h={80} /><path d="M176 46a22 22 0 1 0 12 38 18 18 0 1 1-12-38z" {...S} stroke={AMBER} /><path d="M30 60 q20 -10 30 0 M24 80 q16 -8 26 0" fill="none" stroke={C} strokeWidth={2} /></g>),

  /* Vocals */
  instrumental: () => (<g><Mixer x={40} y={34} w={160} h={116} channels={6} /><circle cx={196} cy={146} r={16} {...S} stroke={AMBER} /><StudioMic x={196} y={150} s={0.32} angle={0} /><line x1={185} y1={157} x2={207} y2={135} stroke={AMBER} strokeWidth={2.6} /></g>),
  "deep-male": () => (<g><StudioMic x={80} y={96} s={1.3} /><Wave x={124} y={80} w={96} amp={26} cycles={1.5} stroke={C2} sw={3.4} /><path d="M130 130 l90 0" {...T} stroke={C} /><text x={170} y={150} textAnchor="middle" fill={AMBER} fontSize={12} fontFamily="system-ui" fontWeight={700}>LOW</text></g>),
  "raw-female": () => (<g><StudioMic x={110} y={98} s={1.3} /><path d="M176 56c-8 -12 -26 -5 -26 7 0 12 26 26 26 26s26 -14 26 -26c0 -12 -18 -19 -26 -7z" {...S} stroke={RED} /><path d="M160 110 q4 10 0 18 q-4 -8 0 -18z" fill={C2} /><path d="M60 70 q-6 16 0 30" {...T} stroke={C} /></g>),
  "male-rap": () => (<g><Person x={70} y={110} s={1.5} /><StudioMic x={128} y={86} s={0.8} angle={-20} /><rect x={150} y={40} width={70} height={50} rx={6} {...S} />{[0, 1, 2, 3].map((i) => <rect key={i} x={158 + i * 15} y={76 - (i % 3) * 8 - 8} width={9} height={(i % 3) * 8 + 8} rx={2} fill={i === 2 ? AMBER : C} />)}</g>),
  "female-rap": () => (<g><Person x={170} y={110} s={1.5} color={VIOLET} /><path d="M150 52 q20 -22 40 0 q4 30 -6 44 M190 52 q-4 30 6 44" fill="none" stroke={VIOLET} strokeWidth={2.2} /><StudioMic x={112} y={86} s={0.8} angle={20} /><rect x={20} y={40} width={70} height={50} rx={6} {...S} />{[0, 1, 2, 3].map((i) => <rect key={i} x={28 + i * 15} y={76 - (i % 3) * 8 - 8} width={9} height={(i % 3) * 8 + 8} rx={2} fill={i === 1 ? AMBER : C} />)}</g>),
  "duet-contrast": () => (<g><StudioMic x={70} y={104} s={1.15} /><StudioMic x={170} y={92} s={0.95} /><Wave x={40} y={160} w={60} amp={8} cycles={2} sw={3} /><Wave x={140} y={156} w={60} amp={6} cycles={5} stroke={AMBER} sw={2} /><path d="M96 60 q24 -16 48 0" fill="none" stroke={C2} strokeWidth={2} strokeDasharray="4 4" /></g>),
  "vocal-chops": () => (<g>{[[24, 60, 40], [72, 44, 30], [110, 70, 46], [164, 50, 50]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={64} rx={4} {...S} stroke={i % 2 ? AMBER : C} /><Bars x={x + 3} y={y + 10} w={w - 6} h={44} n={Math.max(3, Math.round(w / 8))} seed={i + 1} color={i % 2 ? AMBER : C} /></g>)}<line x1={20} y1={146} x2={220} y2={146} {...T} stroke={C} /></g>),

  /* Delivery */
  "heartbroken-crack": () => (<g><StudioMic x={90} y={100} s={1.3} /><Wave x={130} y={70} w={90} amp={14} cycles={3} /><path d="M170 100 l-6 12 10 6 -8 14" fill="none" stroke={RED} strokeWidth={2.4} /><path d="M50 120 q4 10 0 18 q-4 -8 0 -18z" fill={C2} /></g>),
  "deadpan-close": () => (<g><StudioMic x={120} y={96} s={1.5} /><circle cx={120} cy={70} r={60} {...T} stroke={C} strokeDasharray="3 6" /><line x1={60} y1={160} x2={180} y2={160} stroke={C} strokeWidth={2.4} /></g>),
  "gritty-aggressive": () => (<g><StudioMic x={120} y={100} s={1.35} /><path d="M40 50 l14 -20 8 30 10 -34 8 40 10 -28" fill="none" stroke={RED} strokeWidth={2.6} /><path d="M200 50 l-14 -20 -8 30 -10 -34 -8 40 -10 -28" fill="none" stroke={RED} strokeWidth={2.6} /></g>),
  "honest-chatty": () => (<g><StudioMic x={70} y={110} s={1.0} /><rect x={100} y={26} width={116} height={60} rx={14} {...S} /><path d="M124 86 l-4 18 24 -18" {...S} />{[0, 1, 2].map((i) => <line key={i} x1={116} y1={42 + i * 14} x2={200 - i * 20} y2={42 + i * 14} stroke={i === 1 ? AMBER : C} strokeWidth={3} strokeLinecap="round" />)}</g>),
  "smooth-breathy": () => (<g><StudioMic x={80} y={100} s={1.25} /><path d="M120 60 C 150 30, 170 90, 200 60 S 220 50, 226 64" fill="none" stroke={C2} strokeWidth={2.6} /><path d="M120 90 C 150 60, 170 120, 200 90" fill="none" stroke={C} strokeWidth={2} opacity={0.7} /><path d="M120 120 C 150 90, 170 150, 206 120" fill="none" stroke={AMBER} strokeWidth={2} opacity={0.8} /></g>),
  "call-resp-energy": () => (<g><StudioMic x={64} y={100} s={1.1} /><StudioMic x={176} y={100} s={1.1} /><path d="M92 50 h50 M134 44 l8 6 -8 6" fill="none" stroke={C2} strokeWidth={2.4} /><path d="M148 130 h-50 M106 124 l-8 6 8 6" fill="none" stroke={AMBER} strokeWidth={2.4} /></g>),

  /* Structure */
  "club-drop": () => (<g><path d="M20 140 H60 V120 H90 V100 H110 V40 H160 V100 H180 V120 H220" fill="none" stroke={C2} strokeWidth={3} strokeLinejoin="round" /><rect x={110} y={40} width={50} height={60} fill="rgba(246,181,60,0.18)" /><line x1={16} y1={156} x2={224} y2={156} {...T} stroke={C} /><text x={135} y={30} textAnchor="middle" fill={AMBER} fontSize={12} fontFamily="system-ui" fontWeight={700}>DROP</text></g>),
  "two-era-clash": () => (<g><path d="M20 120 h10 v-8 h10 v8 h10 v-8 h10 v8 h10 v-8 h10 v8 h10" fill="none" stroke={C} strokeWidth={2.4} /><path d="M90 120 L110 120 L110 44 L170 44 L170 120 L220 120" fill="none" stroke={AMBER} strokeWidth={3.2} strokeLinejoin="round" /><DrumMachine x={26} y={30} w={50} h={60} /><Synth x={176} y={130} w={0.1} h={0.1} /><line x1={16} y1={156} x2={224} y2={156} {...T} stroke={C} /></g>),
  "classic-song": () => (<g><path d="M20 140 H50 V110 H80 V70 H110 V110 H130 V130 H150 V50 H190 V120 H220" fill="none" stroke={C2} strokeWidth={3} strokeLinejoin="round" />{[["VERSE", 40], ["CHORUS", 95], ["BRIDGE", 140], ["FINAL", 170]].map(([t, x]) => <text key={String(t)} x={Number(x)} y={168} textAnchor="middle" fill={C} fontSize={9} fontFamily="system-ui" fontWeight={700}>{t}</text>)}</g>),
  "rap-cypher": () => (<g><StudioMic x={120} y={90} s={1.4} /><path d="M40 150 H70 V130 H100 V150 H140 V130 H170 V150 H200" fill="none" stroke={AMBER} strokeWidth={2.6} /><Headphones x={120} y={20} s={0.01} /></g>),
  "slow-crescendo": () => (<g><path d="M20 150 C 90 148, 150 120, 200 40 L200 150 Z" fill="rgba(79,227,214,0.12)" stroke={C2} strokeWidth={3} /><line x1={16} y1={156} x2={224} y2={156} {...T} stroke={C} /><circle cx={200} cy={40} r={5} fill={AMBER} /></g>),

  /* Tricks */
  "mono-vortex": () => (<g><Vortex x={20} y={20} w={200} h={140} /><path d="M4 90 h12 M224 90 h12" stroke={AMBER} strokeWidth={2.4} /></g>),
  "filter-reverb": () => (<g><rect x={40} y={30} width={160} height={120} rx={8} {...S} />{[0, 1, 2].map((i) => <line key={i} x1={64 + i * 56} y1={46} x2={64 + i * 56} y2={134} {...T} stroke={C} />)}{[[64, 110], [120, 70], [176, 56]].map(([x, y], i) => <rect key={i} x={x - 12} y={y - 7} width={24} height={14} rx={3} fill="#0B1517" stroke={i === 2 ? AMBER : C} strokeWidth={2.2} />)}<path d="M50 140 Q 120 150 190 40" fill="none" stroke={C2} strokeWidth={1.6} strokeDasharray="4 4" /></g>),
  "hard-panned": () => (<g><SpeakerCab x={20} y={44} w={56} h={96} /><SpeakerCab x={164} y={44} w={56} h={96} /><ArrowLR x1={86} x2={154} y={92} color={AMBER} />{[0, 1, 2].map((i) => <circle key={i} cx={104 + i * 18} cy={60} r={4} fill={i === 1 ? AMBER : C} />)}<DrumMachine x={96} y={112} w={48} h={44} /></g>),
  "glitch-risers": () => (<g><path d="M24 150 L200 30" fill="none" stroke={C2} strokeWidth={3} /><path d="M200 30 l-18 2 M200 30 l-2 18" fill="none" stroke={C2} strokeWidth={3} />{[[40, 120, 30, 10], [80, 96, 26, 10], [70, 140, 36, 10], [120, 80, 30, 10], [130, 120, 22, 10], [160, 60, 30, 10]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx={2} fill={i % 2 ? "rgba(246,181,60,0.3)" : "rgba(79,227,214,0.25)"} stroke={i % 2 ? AMBER : C} strokeWidth={1.6} />)}<path d="M206 150 q10 -40 14 -90" fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="3 4" /></g>),
  "one-beat-gap": () => (<g><rect x={20} y={50} width={80} height={80} rx={5} {...S} /><Bars x={24} y={60} w={72} h={60} n={10} /><rect x={140} y={40} width={80} height={100} rx={5} {...S} stroke={AMBER} /><Bars x={144} y={50} w={72} h={80} n={10} seed={7} color={AMBER} /><rect x={106} y={30} width={28} height={120} rx={3} fill="#0B1517" stroke={RED} strokeWidth={1.8} strokeDasharray="5 4" /><text x={120} y={168} textAnchor="middle" fill={RED} fontSize={11} fontFamily="system-ui" fontWeight={700}>1 BEAT</text></g>),
  "natural-dynamics": () => (<g><Wave x={20} y={90} w={200} amp={1} cycles={1} stroke={DIM} />{[...Array(40)].map((_, i) => { const env = 6 + 56 * Math.pow(i / 39, 1.6); const v = env * (0.6 + 0.4 * Math.abs(Math.sin(i * 1.3))); return <line key={i} x1={22 + i * 5} y1={90 - v} x2={22 + i * 5} y2={90 + v} stroke={i > 30 ? AMBER : C} strokeWidth={2.4} strokeLinecap="round" />; })}<text x={30} y={170} fill={C} fontSize={11} fontFamily="system-ui" fontWeight={700}>quiet</text><text x={210} y={170} textAnchor="end" fill={AMBER} fontSize={11} fontFamily="system-ui" fontWeight={700}>loud</text></g>),

  /* Master */
  "club-master": () => (<g><VUMeter x={30} y={40} w={110} h={76} /><VUMeter x={30} y={40} w={110} h={76} /><rect x={156} y={30} width={56} height={124} rx={5} {...S} />{[...Array(10)].map((_, i) => <rect key={i} x={166} y={140 - i * 11} width={36} height={7} rx={1.5} fill={i > 8 ? RED : i > 6 ? AMBER : "#34D399"} opacity={i < 9 ? 1 : 0.35} />)}</g>),
  "streaming-master": () => (<g><Phone x={86} y={20} w={68} h={140}><Bars x={4} y={24} w={52} h={60} n={10} seed={4} /></Phone><path d="M30 90 q10 -20 20 0 M22 80 q18 -36 36 0" fill="none" stroke={C} strokeWidth={2} /><path d="M190 90 q-10 -20 -20 0 M198 80 q-18 -36 -36 0" fill="none" stroke={C} strokeWidth={2} /><VUMeter x={170} y={110} w={56} h={40} /></g>),
  "warm-tape": () => (<g><rect x={30} y={30} width={180} height={120} rx={8} {...S} /><Screws x={30} y={30} w={180} h={120} /><circle cx={86} cy={84} r={32} {...S} /><circle cx={154} cy={84} r={32} {...S} /><circle cx={86} cy={84} r={12} {...S} stroke={AMBER} /><circle cx={154} cy={84} r={12} {...S} stroke={AMBER} />{[0, 60, 120].map((a) => <g key={a}><line x1={86} y1={84} x2={86 + Math.cos((a * Math.PI) / 180) * 30} y2={84 + Math.sin((a * Math.PI) / 180) * 30} {...T} stroke={C} /><line x1={154} y1={84} x2={154 + Math.cos((a * Math.PI) / 180) * 30} y2={84 + Math.sin((a * Math.PI) / 180) * 30} {...T} stroke={C} /></g>)}<path d="M86 116 Q120 130 154 116" fill="none" stroke={AMBER} strokeWidth={3} /></g>),
  "pop-polish": () => (<g><StudioMic x={90} y={104} s={1.3} /><Mixer x={130} y={60} w={90} h={84} channels={4} /><path d="M40 40 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5z" fill={AMBER} /><path d="M190 30 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill={C2} /></g>),
  "raw-underground": () => (<g><SpeakerCab x={30} y={30} w={70} h={124} /><path d="M116 120 l14 -40 10 50 10 -60 10 56 10 -40 10 44 10 -30 10 20" fill="none" stroke={AMBER} strokeWidth={2.8} strokeLinejoin="round" /><rect x={112} y={140} width={100} height={14} rx={3} {...T} stroke={C} /></g>),

  /* Generic */
  wild: () => (<g><Dice x={90} y={96} s={84} rot={-10} /><Dice x={168} y={70} s={56} rot={14} /><path d="M40 40 l6 -14 6 14" fill="none" stroke={AMBER} strokeWidth={2.4} /><path d="M200 140 l6 14 6 -14" fill="none" stroke={AMBER} strokeWidth={2.4} /></g>),
  custom: () => (<g><rect x={40} y={36} width={120} height={110} rx={6} {...S} />{[0, 1, 2, 3].map((i) => <line key={i} x1={56} y1={60 + i * 22} x2={144 - (i % 2) * 30} y2={60 + i * 22} stroke={i === 3 ? AMBER : C} strokeWidth={2.6} strokeLinecap="round" />)}<path d="M150 130 L206 50 L222 62 L166 142 L146 148 Z" {...S} stroke={AMBER} /><path d="M198 60 l16 12" {...S} stroke={AMBER} /></g>),
  edit: () => SCENES.custom(),
  warn: () => (<g><path d="M120 24 L214 156 L26 156 Z" {...S} stroke={RED} strokeWidth={3} /><line x1={120} y1={70} x2={120} y2={116} stroke={RED} strokeWidth={6} strokeLinecap="round" /><circle cx={120} cy={136} r={5} fill={RED} /></g>),
  vu: () => (<g><Mixer x={30} y={40} w={180} h={110} channels={8} /></g>),
  master: () => (<g><VUMeter x={40} y={50} w={160} h={96} /></g>),
  home: () => (<g><Mixer x={26} y={44} w={130} h={104} channels={8} /><Synth x={150} y={84} w={74} h={60} /></g>),
  output: () => (<g><RackUnit x={40} y={30} w={160} h={34} /><RackUnit x={40} y={72} w={160} h={34} /><RackUnit x={40} y={114} w={160} h={34} />{[44, 86, 128].map((y, i) => <g key={y}><circle cx={60} cy={y} r={5} fill={i === 2 ? AMBER : "#34D399"} /><Wave x={80} y={y} w={70} amp={8} cycles={3} sw={1.8} /><Knob x={176} y={y} r={7} a={i * 40} /></g>)}</g>),
  tweak: () => (<g><rect x={50} y={26} width={140} height={130} rx={8} {...S} />{[0, 1, 2, 3].map((i) => <g key={i}><line x1={72 + i * 32} y1={44} x2={72 + i * 32} y2={140} {...T} stroke={C} /><rect x={62 + i * 32} y={60 + ((i * 23) % 50)} width={20} height={12} rx={3} fill="#0B1517" stroke={i === 1 ? AMBER : C} strokeWidth={2.2} /></g>)}</g>),
};

/* Wildcards: pick a literal picture from the label. */
function wildKeyFor(label: string): string {
  const l = label.toLowerCase();
  if (l.includes("vocoder")) return "vocoder-bass";
  if (l.includes("acid")) return "acid-303";
  if (l.includes("vortex") || l.includes("implosion") || l.includes("black-hole")) return "mono-vortex";
  if (l.includes("choir") || l.includes("opera")) return "duet-contrast";
  if (l.includes("megaphone") || l.includes("auctioneer") || l.includes("laughing")) return "male-rap";
  if (l.includes("spoon") || l.includes("foley") || l.includes("industrial")) return "minimal-clicks";
  if (l.includes("voicemail") || l.includes("phone")) return "phone-rec";
  if (l.includes("break") || l.includes("half-time")) return "breakbeat";
  if (l.includes("canon") || l.includes("earworm") || l.includes("shepard")) return "inv-counter";
  if (l.includes("tritone")) return "dissonance-tension";
  if (l.includes("harpsichord")) return "chord-prog";
  if (l.includes("cello") || l.includes("talk-box")) return "warm-analog-bass";
  if (l.includes("swing")) return "laid-back";
  if (l.includes("riot")) return "natural-dynamics";
  if (l.includes("drop") || l.includes("switch")) return "club-drop";
  if (l.includes("echo")) return "filter-reverb";
  if (l.includes("warehouse")) return "club-master";
  if (l.includes("binaural")) return "smooth-breathy";
  if (l.includes("carnival")) return "dark-bells-pads";
  if (l.includes("euphoric")) return "peak-club";
  if (l.includes("jazz")) return "jazz-extensions";
  return "wild";
}

interface ArtProps {
  /** choice id, icon name, or "wild" */
  name: string;
  /** fallback icon name when choice id has no custom scene yet */
  fallback?: string;
  /** wildcard label, used to pick a literal picture */
  wildLabel?: string;
  color?: string;
}

export const StudioIcon: React.FC<ArtProps> = ({ name, fallback, wildLabel }) => {
  let key = name;
  if (name === "wild" && wildLabel) key = wildKeyFor(wildLabel);
  const scene =
    SCENES[key] ||
    SCENES[FALLBACK[key]] ||
    (fallback ? SCENES[fallback] || SCENES[FALLBACK[fallback]] : undefined) ||
    SCENES.custom;
  const vb = VIEWBOX[key] || "0 0 240 180";
  return (
    <svg viewBox={vb} aria-hidden="true" preserveAspectRatio="xMidYMid meet" style={{ display: "block", width: "100%", height: "100%" }}>
      <defs>
        <filter id="etGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.2" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g filter="url(#etGlow)" strokeLinecap="round" strokeLinejoin="round">{scene()}</g>
    </svg>
  );
};

/* old v1 icon names -> scenes, for any caller still using them */
/* Tighter viewBoxes so each drawing fills its frame (bigger picture on the card). */
const VIEWBOX: Record<string, string> = {
  "vocoder-bass": "12 20 216 146",
  "mono-vortex": "2 16 236 148",
  "club-four": "18 20 204 142",
  "dutch-minimal-clash": "16 24 206 132",
  "supersaw-acid": "16 20 212 132",
  home: "20 36 210 118",
  warn: "18 16 204 148",
  tweak: "42 18 156 146",
};

const FALLBACK: Record<string, string> = {
  boombox: "boombap", clash: "dutch-minimal-clash", minimal: "hitech-minimal", trance: "dutch-trance", bolt: "chaotic",
  band: "modern-pop-band", wave: "dnb", keys: "rnb-neosoul", piano: "solo-grand-piano", guitar: "alt-rock-funk",
  fretless: "fretless-chops", moon: "lofi-ambient", dark: "dark-heavy", peak: "peak-club", heart: "heartbroken",
  spiral: "hypnotic", grit: "gritty-street", sun: "warm-uplifting", spark: "scratch", phone: "phone-rec",
  upload: "audio-upload", chop: "sample-track", hum: "hum-melody", mic: "deep-male", "mic-heart": "raw-female",
  riff: "record-riff", midi: "midi-notes", loop: "make-oneshot", drums: "boombap-drums", kick: "club-four",
  kit: "live-pocket", perc: "minimal-clicks", bass: "rolling-sub", sub: "booming-808", vocoder: "vocoder-bass",
  acid: "acid-303", hook: "hook-motif", callresp: "call-response", invert: "inv-call-response", weave: "main-counter",
  chords: "chord-prog", tension: "dissonance-tension", synth: "supersaw-acid", strings: "orchestra-strings",
  pocket: "tight-pocket", inst: "instrumental", rap: "male-rap", duet: "duet-contrast", arc: "classic-song",
  vortex: "mono-vortex", sweep: "filter-reverb", pan: "hard-panned", glitch: "glitch-risers", gap: "one-beat-gap",
  tape: "warm-tape",
  vu: "club-master", master: "club-master", edit: "custom",
};

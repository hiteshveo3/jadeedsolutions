/* Drawings for /our-approach (owner's brief, 22 Dec 2026). They draw themselves once when scrolled to:
   `dr` strokes are drawn along their length, `pop` parts settle in after them; `t` is the moment in ms.
   Without JavaScript or with reduced motion they are simply there. */
import type { CSSProperties, ReactNode } from "react";
import s from "./approach.module.css";

const G = "#2e7d3c", INK = "#143c1f", PALE = "#dfe8d3", LIME = "#a6e22e", W = "#ffffff", MIST = "#c9d8c6", MOSS = "#1b4d28";
const at = (t: number) => ({ "--t": `${t}ms` }) as CSSProperties;
const Line = ({ d, t = 0, c = INK, w = 2.5 }: { d: string; t?: number; c?: string; w?: number }) => <path className={s.dr} style={at(t)} d={d} pathLength={1} stroke={c} strokeWidth={w} />;
const Pop = ({ t = 0, children }: { t?: number; children: ReactNode }) => <g className={s.pop} style={at(t)}>{children}</g>;
const Shirt = ({ x, y, k = 1, fill = G }: { x: number; y: number; k?: number; fill?: string }) => (
  <path transform={`translate(${x} ${y}) scale(${k}) translate(-148 -92)`} d="m134 74 8-5q6 6 12 0l8 5 7 10-9 5v20h-24V89l-9-5Z" fill={fill} />
);
const Tick = ({ x, y, r = 11 }: { x: number; y: number; r?: number }) => (
  <><circle cx={x} cy={y} r={r} fill={LIME} /><path d={`m${x - r * 0.42} ${y} ${r * 0.3} ${r * 0.32} ${r * 0.56}-${r * 0.62}`} stroke={INK} strokeWidth="2.2" /></>
);
const Svg = ({ box, children }: { box: string; children: ReactNode }) => <svg viewBox={box} fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;

/* ---------- What we did for Sports Garments: four scenes, 480 x 260 ---------- */

/** The shop is set up, and reaches the owner's phone. */
function Store() {
  return (
    <Svg box="0 0 480 260">
      <Line d="M36 230H444" />
      <Pop t={250}>
        <rect x="66" y="92" width="230" height="138" fill={W} stroke={INK} strokeWidth="2.500" />
        <rect x="86" y="130" width="122" height="72" rx="6" fill={PALE} />
        <Shirt x={118} y={167} /><Shirt x={176} y={167} fill={INK} />
        <path d="M230 230v-90a8 8 0 0 1 8-8h34a8 8 0 0 1 8 8v90Z" fill={G} />
        <circle cx="270" cy="184" r="3.500" fill={W} />
      </Pop>
      <Pop t={500}>
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${60 + i * 48.4} 54h48.400v38a24.200 18 0 0 1-48.400 0Z`} fill={i % 2 ? W : G} stroke={INK} strokeWidth="2.500" />)}
      </Pop>
      <Line d="M308 108c18-26 32-30 48-22m-10-8 11 8-10 10" t={900} c={G} />
      <Pop t={1100}>
        <rect x="350" y="98" width="72" height="132" rx="14" fill={INK} />
        <rect x="360" y="114" width="52" height="38" rx="7" fill={PALE} /><Shirt x={386} y={133} k={0.72} />
        <path d="M364 166h30M364 180h20" stroke={MIST} strokeWidth="5" />
        <rect x="360" y="196" width="52" height="18" rx="9" fill={LIME} />
      </Pop>
    </Svg>
  );
}

/** The guide itself: the phone, a voice, and an English caption (a real line from the film). */
function Guide() {
  return (
    <Svg box="0 0 480 260">
      <Pop>
        <rect x="180" y="18" width="120" height="224" rx="20" fill={W} stroke={INK} strokeWidth="2.500" />
        <rect x="196" y="40" width="54" height="9" rx="4.500" fill={INK} />
        <path d="M198 68h84M198 82h58" stroke={PALE} strokeWidth="7" />
        <rect x="196" y="100" width="88" height="30" rx="8" fill={W} stroke={G} strokeWidth="2.500" />
        <rect x="196" y="144" width="88" height="28" rx="14" fill={G} />
      </Pop>
      <Line d="M206 115h40" t={600} c={G} w={5} />
      <Pop t={300}><circle cx="112" cy="92" r="34" fill={LIME} /><path d="m103 77 24 15-24 15Z" fill={INK} stroke={INK} strokeWidth="3" /></Pop>
      <Pop t={500}><path d="M352 48h70a20 20 0 0 1 20 20v36a20 20 0 0 1-20 20h-70l-22 14 2-34V68a20 20 0 0 1 20-20Z" fill={G} /></Pop>
      {[14, 34, 22, 44, 28, 16].map((h, i) => <Line key={i} d={`M${356 + i * 12.5} ${86 - h / 2}v${h}`} t={800 + i * 90} c={W} w={5} />)}
      <Pop t={1200}>
        <rect x="92" y="190" width="296" height="42" rx="12" fill="#08200f" />
        <text x="240" y="217" textAnchor="middle" fill={W} fontSize="18" fontFamily="inherit">Now type your website’s name.</text>
      </Pop>
    </Svg>
  );
}

/** Orders, products and alerts, all from one phone. */
function Controls() {
  return (
    <Svg box="0 0 480 260">
      <Line d="M184 130H152" t={400} c={G} /><Line d="M296 92c18 0 16-18 34-18" t={600} c={G} /><Line d="M296 168c18 0 16 18 34 18" t={800} c={G} />
      <Pop>
        <rect x="184" y="18" width="112" height="224" rx="20" fill={INK} />
        <rect x="200" y="38" width="48" height="9" rx="4.500" fill={W} />
        {[64, 118, 172].map((y, i) => (
          <g key={y}><rect x="196" y={y} width="88" height="44" rx="10" fill="#24592f" /><path d={`M208 ${y + 17}h${i === 1 ? 26 : 34}M208 ${y + 29}h20`} stroke={MIST} strokeWidth="4.500" /></g>
        ))}
        <Tick x={266} y={86} /><path d="M266 133v14m-7-7h14" stroke={LIME} strokeWidth="3" />
        <rect x="253" y="186" width="26" height="16" rx="8" fill={LIME} /><circle cx="271" cy="194" r="5.500" fill={INK} />
      </Pop>
      <Pop t={650}>
        <path d="M44 62a10 10 0 0 1 10-10h88a10 10 0 0 1 10 10v146l-18-12-18 12-18-12-18 12-18-12-18 12Z" fill={W} stroke={INK} strokeWidth="2.500" />
        <path d="M64 80h42M64 104h68M64 124h68M64 144h40" stroke={PALE} strokeWidth="7" /><Tick x={128} y={80} r={13} />
      </Pop>
      <Pop t={850}><rect x="330" y="28" width="108" height="92" rx="16" fill={W} stroke={INK} strokeWidth="2.500" /><Shirt x={384} y={75} k={1.3} /><circle cx="434" cy="32" r="15" fill={LIME} /><path d="M434 25v14m-7-7h14" stroke={INK} strokeWidth="2.500" /></Pop>
      <Pop t={1050}>
        <rect x="330" y="140" width="108" height="92" rx="16" fill={W} stroke={INK} strokeWidth="2.500" />
        <path d="M362 200c6-6 6-12 6-20a16 16 0 0 1 32 0c0 8 0 14 6 20Zm15 7a7.500 7.500 0 0 0 14 0" fill={PALE} stroke={G} strokeWidth="3" />
        <circle cx="402" cy="166" r="8" fill={LIME} stroke={W} strokeWidth="2.500" />
      </Pop>
    </Svg>
  );
}

/** Hosting looked after, a question answered, and the login that can be handed over. */
function OnHand() {
  return (
    <Svg box="0 0 480 260">
      {[0, 1, 2].map((i) => (
        <Pop key={i} t={i * 180}>
          <rect x="48" y={44 + i * 50} width="168" height="42" rx="12" fill={INK} />
          <circle cx="70" cy={65 + i * 50} r="6" fill={LIME} /><path d={`M90 ${65 + i * 50}h56`} stroke="#5f8a68" strokeWidth="5" /><path d={`M178 ${58 + i * 50}v14m12-14v14`} stroke={MIST} strokeWidth="3" />
        </Pop>
      ))}
      <Line d="M132 186v26a10 10 0 0 0 10 10h34" t={600} c={G} />
      <Pop t={850}>
        <circle cx="196" cy="222" r="17" fill={W} stroke={G} strokeWidth="5" /><path d="M213 222h46v13m-15-13v9" stroke={G} strokeWidth="5" /><circle cx="196" cy="222" r="4" fill={G} />
      </Pop>
      <Pop t={500}><path d="M284 34h114a18 18 0 0 1 18 18v34a18 18 0 0 1-18 18H286l-22 14 2-30V52a18 18 0 0 1 18-18Z" fill={W} stroke={INK} strokeWidth="2.500" /></Pop>
      <Line d="M290 60h98" t={800} c={PALE} w={7} /><Line d="M290 80h62" t={950} c={PALE} w={7} />
      <Pop t={1200}><path d="M310 130h110a18 18 0 0 1 18 18v64l-20-14H310a18 18 0 0 1-18-18v-32a18 18 0 0 1 18-18Z" fill={G} /><Tick x={320} y={164} r={14} /></Pop>
      <Line d="M348 156h66" t={1400} c={W} w={6} /><Line d="M348 174h40" t={1500} c={W} w={6} />
    </Svg>
  );
}

/* ---------- Working together: one screen at three moments, on dark, 320 x 260 ---------- */

const screen = { x: 98, y: 14, width: 124, height: 232, rx: 20 };

function Sketch() {
  return (
    <Svg box="0 0 320 260">
      <Line d="M118 14h84a20 20 0 0 1 20 20v192a20 20 0 0 1-20 20h-84a20 20 0 0 1-20-20V34a20 20 0 0 1 20-20Z" c={MIST} />
      <Line d="M116 41h50" t={450} c={MIST} />
      <Line d="M124 60h72a10 10 0 0 1 10 10v50a10 10 0 0 1-10 10h-72a10 10 0 0 1-10-10V70a10 10 0 0 1 10-10Z" t={600} c={MIST} />
      <Line d="m116 122 22-26 16 17 14-13 36 28" t={850} c={MIST} />
      <Line d="M116 148h88M116 164h56" t={1050} c={MIST} />
      <Line d="M130 188h60a16 16 0 0 1 0 32h-60a16 16 0 0 1 0-32Z" t={1200} c={LIME} />
      <Pop t={1350}>
        <path d="m208 196 48-48 14 14-48 48-18 4Z" fill={LIME} stroke="#0d391d" strokeWidth="2.500" /><path d="m246 158 14 14" stroke="#0d391d" strokeWidth="2.500" />
      </Pop>
    </Svg>
  );
}

function Prototype() {
  return (
    <Svg box="0 0 320 260">
      <Pop t={300}><rect x="150" y="34" width="108" height="192" rx="18" fill={MOSS} /></Pop>
      <Pop>
        <rect {...screen} fill="#f4f7ee" />
        <rect x="114" y="36" width="56" height="10" rx="5" fill={INK} />
        <rect x="114" y="60" width="92" height="70" rx="10" fill={PALE} />
        <path d="M118 148h84M118 164h52" stroke={PALE} strokeWidth="8" />
      </Pop>
      <Pop t={450}><Shirt x={160} y={96} k={1.15} /></Pop>
      <Pop t={650}><rect x="114" y="188" width="92" height="32" rx="16" fill={LIME} /></Pop>
      <Pop t={950}><circle cx="184" cy="204" r="11" fill={INK} /></Pop>
      <Line d="M184 180a24 24 0 1 1-.1 0" t={1050} c={W} />
    </Svg>
  );
}

function Finished() {
  return (
    <Svg box="0 0 320 260">
      <Pop><circle cx="160" cy="130" r="122" fill={MOSS} /></Pop>
      <Pop t={200}>
        <rect {...screen} fill={W} />
        <rect x="114" y="36" width="56" height="10" rx="5" fill={INK} /><circle cx="200" cy="41" r="6" fill={G} />
        <rect x="114" y="60" width="92" height="70" rx="10" fill={G} /><Shirt x={160} y={97} k={1.15} fill={W} />
        <path d="M117 148h62M117 163h40" stroke={INK} strokeWidth="6" /><path d="M194 148h10" stroke={G} strokeWidth="6" />
        <rect x="114" y="188" width="92" height="32" rx="16" fill={LIME} /><path d="M142 204h36" stroke={INK} strokeWidth="5" />
      </Pop>
      <Pop t={900}>
        <rect x="50" y="150" width="204" height="44" rx="22" fill={W} stroke="#0d391d" strokeWidth="3" />
        <Tick x={76} y={172} r={13} /><text x="98" y="178" fill={INK} fontSize="17" fontFamily="inherit" fontWeight="500">New order placed</text>
      </Pop>
    </Svg>
  );
}

const art = { store: Store, guide: Guide, controls: Controls, onHand: OnHand, sketch: Sketch, prototype: Prototype, finished: Finished };
export type ArtName = keyof typeof art;
export function Art({ name }: { name: ArtName }) {
  const Drawing = art[name];
  return <Drawing />;
}

import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame} from 'remotion';
import timeline from './timeline.json';

// Paleta VIRTUOSAS (tokens del sitio web)
export const C = {
  cream: '#F8F5F0',
  paper: '#FFFCFA',
  blush: '#F5DCE3',
  rose: '#C9A7C5',
  plum: '#5C3A63',
  brown: '#3E2943',
  sage: '#8C9A7E',
  ink: '#332A35',
  muted: '#776B79',
  line: '#E8DDE8',
  gold: '#D4AF7C',
  hl: '#DCC3DA',
  kraft: '#D9B98F',
  kraftD: '#BF9A6C',
  wall: '#F6EEE7',
  floor: '#E7D8C8',
};

export const F = {
  serif: '"Playfair Display", Georgia, serif',
  sans: '"DM Sans", Arial, sans-serif',
  script: 'Allura, cursive',
  hand: 'Caveat, cursive',
};

export const FPS = 30;
const L: Record<string, {start: number; end: number}> = {};
for (const l of timeline.lines) L[l.id] = l;
/** Fotograma absoluto en que empieza / termina una frase de la voz en off */
export const vs = (id: string) => Math.round(L[id].start * FPS);
export const ve = (id: string) => Math.round(L[id].end * FPS);
/** Fotograma absoluto de una palabra clave de la narración (ver voz/process_voice.py) */
/** Fotograma absoluto de un evento visual/sonoro compartido (ver voz/timeline.py, EVENTS) */
export const vev = (k: string) => Math.round((timeline as unknown as {events: Record<string, number>}).events[k] * FPS);
export const vc = (k: string) => Math.round((timeline as unknown as {cues: Record<string, number>}).cues[k] * FPS);

export const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = (
  f: number,
  a: number,
  b: number,
  from = 0,
  to = 1,
  e: (n: number) => number = Easing.out(Easing.cubic)
) => interpolate(f, [a, b], [from, to], {...CL, easing: e});

export const spr = (f: number, delay: number, damping = 13, stiffness = 140) =>
  spring({frame: f - delay, fps: FPS, config: {damping, stiffness, mass: 0.8}});

/** Parpadeo natural: 0 abierto, 1 cerrado */
export const blink = (f: number, seed = 0) => {
  const b = (f + seed) % 104;
  if (b < 3) return b / 3;
  if (b < 6) return (6 - b) / 3;
  return 0;
};

/** Texto que emerge desde una máscara inferior */
export const Reveal: React.FC<{
  d: number;
  dur?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  pad?: string;
}> = ({d, dur = 14, children, style, pad = '0.08em'}) => {
  const f = useCurrentFrame();
  const p = ease(f, d, d + dur, 0, 1, Easing.out(Easing.exp));
  return (
    <span
      style={{
        display: 'inline-block',
        overflow: 'hidden',
        verticalAlign: 'top',
        padding: `0.06em ${pad} 0.16em`,
        margin: `-0.06em -${pad} -0.16em`,
        ...style,
      }}
    >
      <span style={{display: 'inline-block', transform: `translateY(${(1 - p) * 115}%)`}}>{children}</span>
    </span>
  );
};

/** Frase palabra por palabra */
export const Words: React.FC<{text: string; d: number; stagger?: number; style?: React.CSSProperties}> = ({
  text,
  d,
  stagger = 3,
  style,
}) => (
  <span style={style}>
    {text.split(' ').map((w, i, a) => (
      <React.Fragment key={i}>
        <Reveal d={d + i * stagger}>{w}</Reveal>
        {i < a.length - 1 ? ' ' : ''}
      </React.Fragment>
    ))}
  </span>
);

/** Subrayado tipo resaltador, como en los carruseles */
export const Mark: React.FC<{d: number; children: React.ReactNode; color?: string; dur?: number; h?: number}> = ({
  d,
  children,
  color = C.hl,
  dur = 12,
  h = 0.42,
}) => {
  const f = useCurrentFrame();
  const p = ease(f, d, d + dur, 0, 1, Easing.inOut(Easing.cubic));
  return (
    <span style={{position: 'relative', display: 'inline-block'}}>
      <span
        style={{
          position: 'absolute',
          left: '-0.1em',
          right: '-0.1em',
          bottom: '0.1em',
          height: `${h}em`,
          background: color,
          transformOrigin: 'left center',
          transform: `scaleX(${p}) skewX(-8deg)`,
          borderRadius: 3,
        }}
      />
      <span style={{position: 'relative'}}>{children}</span>
    </span>
  );
};

/** Elipse dibujada a mano */
export const Scribble: React.FC<{
  w: number;
  h: number;
  d: number;
  dur?: number;
  color?: string;
  sw?: number;
  style?: React.CSSProperties;
}> = ({w, h, d, dur = 14, color = C.plum, sw = 5, style}) => {
  const f = useCurrentFrame();
  const p = ease(f, d, d + dur, 0, 1, Easing.inOut(Easing.quad));
  const pts: string[] = [];
  const N = 70;
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI * 2 * 1.1 - 2.6;
    const k = 1 + 0.035 * Math.sin(i * 0.5) - (i / N) * 0.05;
    pts.push(`${(w / 2 + Math.cos(t) * (w / 2 - sw) * k).toFixed(1)},${(h / 2 + Math.sin(t) * (h / 2 - sw) * k).toFixed(1)}`);
  }
  return (
    <svg width={w} height={h} style={{position: 'absolute', overflow: 'visible', ...style}}>
      <polyline
        points={pts.join(' ')}
        fill="none"
        stroke={color}
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - p}
      />
    </svg>
  );
};

/** Trazo SVG que se dibuja */
export const Draw: React.FC<{
  d: string;
  start: number;
  dur?: number;
  color?: string;
  sw?: number;
  fill?: string;
}> = ({d, start, dur = 12, color = C.plum, sw = 5, fill = 'none'}) => {
  const f = useCurrentFrame();
  const p = ease(f, start, start + dur, 0, 1, Easing.inOut(Easing.quad));
  return (
    <path
      d={d}
      fill={fill}
      stroke={color}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={1}
      strokeDasharray={1}
      strokeDashoffset={1 - p}
    />
  );
};

/** Escritura a mano: revela de izquierda a derecha */
export const Write: React.FC<{d: number; dur?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({
  d,
  dur = 18,
  children,
  style,
}) => {
  const f = useCurrentFrame();
  const p = ease(f, d, d + dur, 0, 1, Easing.inOut(Easing.sin));
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '0 0.3em',
        margin: '0 -0.3em',
        clipPath: `inset(-20% ${(1 - p) * 100}% -40% 0)`,
        ...style,
      }}
    >
      {children}
    </span>
  );
};

/** Sello que cae con rebote */
export const Stamp: React.FC<{d: number; children: React.ReactNode; rot?: number; style?: React.CSSProperties}> = ({
  d,
  children,
  rot = -5,
  style,
}) => {
  const f = useCurrentFrame();
  const s = spr(f, d, 11, 180);
  return (
    <div
      style={{
        display: 'inline-block',
        opacity: ease(f, d, d + 4),
        transform: `scale(${1.7 - 0.7 * s}) rotate(${rot}deg)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Capa a pantalla completa */
export const Full: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{position: 'absolute', inset: 0, overflow: 'hidden', ...style}}>{children}</div>
);

/** Hoja rayada tipo cuaderno ("Diario subrayado") */
export const Lined: React.FC<{bg?: string; line?: string; margin?: boolean}> = ({
  bg = C.paper,
  line = '#EDE4EA',
  margin = true,
}) => (
  <Full
    style={{
      background: `${bg} repeating-linear-gradient(to bottom, transparent 0 94px, ${line} 94px 97px)`,
    }}
  >
    {margin ? <div style={{position: 'absolute', left: 118, top: 0, bottom: 0, width: 3, background: C.rose, opacity: 0.7}} /> : null}
  </Full>
);

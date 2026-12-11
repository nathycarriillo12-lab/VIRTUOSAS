import React from 'react';
import {C, F} from './lib';
import {AMIGA1, AMIGA2, PROTA, Seated} from './char';

/** Ramita de olivo (sello visual de la marca) */
export const Sprig: React.FC<{color?: string; scale?: number; rot?: number; x?: number; y?: number; grow?: number}> = ({
  color = C.sage,
  scale = 1,
  rot = 0,
  x = 0,
  y = 0,
  grow = 1,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
    <path d="M0 0 C10 -60 25 -120 50 -190" stroke={color} strokeWidth={5} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - grow} />
    {[
      [8, -40, -50], [18, -80, 40], [26, -110, -45], [36, -145, 35], [46, -175, -30],
    ].map(([lx, ly, r], i) => (
      <ellipse
        key={i}
        cx={lx + (r > 0 ? 22 : -22)}
        cy={ly}
        rx={26 * Math.min(1, Math.max(0, grow * 6 - i))}
        ry={10 * Math.min(1, Math.max(0, grow * 6 - i))}
        fill={color}
        transform={`rotate(${r} ${lx} ${ly})`}
      />
    ))}
  </g>
);

/** Cuadro enmarcado: lámina con ramita y la palabra "hoy" */
export const Frame: React.FC<{w?: number; h?: number}> = ({w = 210, h = 270}) => (
  <g>
    <rect x={-w / 2 + 6} y={10} width={w} height={h} fill="#000" opacity={0.12} rx={4} />
    <rect x={-w / 2} y={0} width={w} height={h} fill={C.gold} rx={4} />
    <rect x={-w / 2 + 14} y={14} width={w - 28} height={h - 28} fill={C.paper} />
    <rect x={-w / 2 + 30} y={30} width={w - 60} height={h - 60} fill={C.blush} />
    <Sprig x={-20} y={h - 55} scale={0.62 * (w / 210)} rot={8} />
    <text x={18} y={h * 0.44} fontFamily={F.script} fontSize={56 * (w / 210)} fill={C.plum} textAnchor="middle">
      hoy.
    </text>
  </g>
);

/** Caja de mudanza (kraft) */
export const Box: React.FC<{w?: number; h?: number; label?: string; open?: number; labelP?: number; tape?: number}> = ({
  w = 300,
  h = 220,
  label,
  open = 0,
  labelP = 1,
  tape = 1,
}) => (
  <g>
    <ellipse cx={0} cy={h + 4} rx={w * 0.56} ry={16} fill="#000" opacity={0.1} />
    {open > 0.02 ? (
      <>
        <rect x={-w / 2 + 6} y={-10} width={w - 12} height={22} fill="#7A5B3C" />
        <polygon
          points={`${-w / 2},0 -4,0 ${-4 - 0.35 * h * open},${-0.55 * h * open} ${-w / 2 - 0.45 * h * open},${-0.5 * h * open}`}
          fill={C.kraftD}
        />
        <polygon
          points={`${w / 2},0 4,0 ${4 + 0.35 * h * open},${-0.55 * h * open} ${w / 2 + 0.45 * h * open},${-0.5 * h * open}`}
          fill="#CCA777"
        />
      </>
    ) : null}
    <rect x={-w / 2} y={0} width={w} height={h} fill={C.kraft} rx={4} />
    <rect x={-w / 2} y={0} width={w} height={h * 0.12} fill={C.kraftD} opacity={0.55} />
    {open < 0.05 ? <rect x={-22} y={0} width={44} height={h * 0.5 * tape} fill="#E6CFA9" opacity={0.9} /> : null}
    {label ? (
      <g>
        <rect x={-w * 0.32} y={h * 0.5} width={w * 0.64} height={h * 0.28} fill={C.paper} rx={3} transform={`rotate(-2 0 ${h * 0.6})`} />
        <text
          x={0}
          y={h * 0.71}
          textAnchor="middle"
          fontFamily={F.hand}
          fontWeight={700}
          fontSize={h * 0.2}
          fill={C.brown}
          transform={`rotate(-2 0 ${h * 0.6})`}
          style={{clipPath: `inset(0 ${(1 - labelP) * 100}% 0 0)`}}
        >
          {label}
        </text>
      </g>
    ) : null}
  </g>
);

/** Taza bonita con borde lila */
export const Teacup: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={120} rx={190} ry={34} fill="#000" opacity={0.08} />
    <ellipse cx={0} cy={108} rx={180} ry={36} fill={C.paper} />
    <ellipse cx={0} cy={104} rx={150} ry={26} fill="none" stroke={C.gold} strokeWidth={4} />
    <path d="M120 -40 C200 -40 200 50 110 50" stroke={C.paper} strokeWidth={26} fill="none" />
    <path d="M120 -40 C200 -40 200 50 110 50" stroke={C.gold} strokeWidth={5} fill="none" />
    <path d="M-140 -80 L140 -80 C136 20 100 100 0 104 C-100 100 -136 20 -140 -80Z" fill={C.paper} />
    <path d="M-140 -80 L140 -80 L138 -56 L-138 -56Z" fill={C.rose} />
    <ellipse cx={0} cy={-80} rx={140} ry={22} fill="#7C5641" />
    <ellipse cx={0} cy={-80} rx={140} ry={22} fill="none" stroke={C.gold} strokeWidth={5} />
    {[-80, -20, 50].map((x, i) => (
      <g key={i} transform={`translate(${x} ${0 + (i % 2) * 18})`}>
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse key={r} cx={0} cy={-11} rx={7} ry={11} fill={C.rose} transform={`rotate(${r})`} />
        ))}
        <circle r={5} fill={C.gold} />
      </g>
    ))}
  </g>
);

/** Plato decorativo */
export const Plate: React.FC<{r?: number}> = ({r = 80}) => (
  <g>
    <circle r={r} fill={C.paper} />
    <circle r={r * 0.82} fill="none" stroke={C.rose} strokeWidth={r * 0.1} strokeDasharray={`${r * 0.12} ${r * 0.08}`} />
    <circle r={r * 0.55} fill="none" stroke={C.gold} strokeWidth={3} />
  </g>
);

/** Ícono de pausa / reproducir */
export const PauseIcon: React.FC<{color?: string; s?: number; morph?: number}> = ({color = C.paper, s = 1, morph = 0}) => (
  <g transform={`scale(${s})`}>
    <g opacity={1 - morph} transform={`scale(${1 - morph * 0.4})`}>
      <rect x={-70} y={-90} width={48} height={180} rx={14} fill={color} />
      <rect x={22} y={-90} width={48} height={180} rx={14} fill={color} />
    </g>
    <g opacity={morph} transform={`scale(${0.6 + morph * 0.4})`}>
      <path d="M-50 -95 L95 0 L-50 95Z" fill={color} strokeLinejoin="round" stroke={color} strokeWidth={22} />
    </g>
  </g>
);

const Window: React.FC<{f: number; x: number; y: number; w: number; h: number}> = ({f, x, y, w, h}) => {
  const sway = Math.sin(f / 28) * 1.6;
  return (
    <g>
      <polygon points={`${x + 30},${y + h} ${x + w - 10},${y + h} ${x + w + 380},1900 ${x - 60},1900`} fill="#FFF4E2" opacity={0.45} />
      <rect x={x - 18} y={y - 18} width={w + 36} height={h + 36} fill={C.paper} rx={6} />
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9D4E4" />
          <stop offset="1" stopColor="#FBEDE3" />
        </linearGradient>
      </defs>
      <rect x={x} y={y} width={w} height={h} fill="url(#sky)" />
      <circle cx={x + w * 0.68} cy={y + h * 0.62} r={44} fill="#FFF6E3" />
      <path d={`M${x} ${y + h * 0.8} Q${x + w * 0.3} ${y + h * 0.7} ${x + w * 0.6} ${y + h * 0.78} T${x + w} ${y + h * 0.74} L${x + w} ${y + h} L${x} ${y + h}Z`} fill="#C9B9C8" opacity={0.6} />
      <rect x={x + w / 2 - 7} y={y} width={14} height={h} fill={C.paper} />
      <rect x={x} y={y + h / 2 - 7} width={w} height={14} fill={C.paper} />
      <g transform={`skewX(${sway}) `} style={{transformOrigin: `${x}px ${y}px`}}>
        <path d={`M${x - 40} ${y - 40} L${x + 70} ${y - 40} C${x + 60} ${y + h * 0.4} ${x + 40} ${y + h * 0.8} ${x + 60} ${y + h + 60} L${x - 40} ${y + h + 60}Z`} fill={C.blush} opacity={0.92} />
      </g>
      <g transform={`skewX(${-sway})`} style={{transformOrigin: `${x + w}px ${y}px`}}>
        <path d={`M${x + w + 40} ${y - 40} L${x + w - 70} ${y - 40} C${x + w - 60} ${y + h * 0.4} ${x + w - 40} ${y + h * 0.8} ${x + w - 60} ${y + h + 60} L${x + w + 40} ${y + h + 60}Z`} fill={C.blush} opacity={0.92} />
      </g>
      <rect x={x - 70} y={y - 52} width={w + 140} height={12} rx={6} fill={C.gold} />
    </g>
  );
};

/** Planta en maceta */
export const Plant: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${Math.sin(f / 35) * 1.5})`}>
      {[-50, -25, 0, 25, 50].map((r, i) => (
        <ellipse key={i} cx={0} cy={-90} rx={22} ry={80} fill={i % 2 ? C.sage : '#7D8C70'} transform={`rotate(${r} 0 0)`} />
      ))}
    </g>
    <path d="M-60 -10 L60 -10 L48 90 L-48 90Z" fill="#E8CFC0" />
    <rect x={-66} y={-20} width={132} height={22} rx={6} fill="#DDBBA8" />
  </g>
);

/**
 * Sala de la protagonista en plano general (lienzo 1080x1920).
 * after=true: misma sala transformada (cuadro colgado, sin cajas, amigas).
 */
export const Room: React.FC<{f: number; after?: boolean; alone?: boolean; mood?: 'pensive' | 'neutral' | 'smile' | 'soft'; look?: [number, number]; shrug?: number; tilt?: number; hold?: 'mug' | 'bible'}> = ({
  f,
  after = false,
  alone = false,
  mood = 'pensive',
  look = [-6, -2],
  shrug = 0,
  tilt = -4,
  hold = 'mug',
}) => {
  const S = 0.43;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
      <rect width={1080} height={1320} fill={C.wall} />
      <rect y={1300} width={1080} height={620} fill={C.floor} />
      <rect y={1290} width={1080} height={18} fill="#EADDD0" />
      <Window f={f} x={90} y={300} w={300} h={560} />
      {/* clavo vacío / cuadro colgado */}
      {after ? (
        <g transform="translate(700 520)">
          <path d="M0 0 L-80 40 M0 0 L80 40" stroke="#9C8268" strokeWidth={3} />
          <g transform="translate(0 40)">
            <Frame w={230} h={290} />
          </g>
        </g>
      ) : (
        <g>
          <circle cx={700} cy={520} r={6} fill="#7A6A60" />
          <ellipse cx={703} cy={526} rx={8} ry={4} fill="#000" opacity={0.08} />
        </g>
      )}
      <ellipse cx={600} cy={1560} rx={470} ry={90} fill="#E2CBD3" opacity={0.75} />
      {/* sofá */}
      <g>
        <rect x={230} y={960} width={780} height={300} rx={60} fill="#7E8B71" />
        <rect x={262} y={990} width={350} height={220} rx={40} fill={C.sage} />
        <rect x={628} y={990} width={350} height={220} rx={40} fill={C.sage} />
        <rect x={240} y={1170} width={760} height={110} rx={36} fill="#97A489" />
        <rect x={200} y={1080} width={110} height={220} rx={45} fill="#7E8B71" />
        <rect x={930} y={1080} width={110} height={220} rx={45} fill="#7E8B71" />
        <rect x={270} y={1290} width={22} height={50} rx={6} fill="#6B5446" />
        <rect x={950} y={1290} width={22} height={50} rx={6} fill="#6B5446" />
        <rect x={300} y={1020} width={110} height={110} rx={24} fill={C.blush} transform="rotate(-8 355 1075)" />
      </g>
      {after && alone ? (
        <>
          <g transform={`translate(615 ${1185 - 560 * S}) scale(${S})`}>
            <Seated l={PROTA} f={f} mood={mood} look={look} tilt={tilt} shrug={shrug} hold={hold} />
          </g>
          <Plant x={130} y={1560} s={1.1} f={f} />
        </>
      ) : after ? (
        <>
          <g transform={`translate(390 ${1185 - 560 * S}) scale(${S})`}>
            <Seated l={AMIGA1} f={f} mood="laugh" look={[5, 0]} seed={31} tilt={4} mug="#F5DCE3" />
          </g>
          <g transform={`translate(840 ${1185 - 560 * S}) scale(${S})`}>
            <Seated l={AMIGA2} f={f} mood="smile" look={[-5, 0]} seed={57} tilt={-4} />
          </g>
          <g transform={`translate(615 ${1185 - 560 * S}) scale(${S})`}>
            <Seated l={PROTA} f={f} mood="laugh" look={[-4, 0]} tilt={-3} />
          </g>
          <Plant x={130} y={1560} s={1.1} f={f} />
          <g transform="translate(830 1660)">
            <Box w={260} h={140} open={1} />
            <rect x={-80} y={-36} width={150} height={30} fill={C.plum} rx={3} transform="rotate(-4)" />
            <rect x={-70} y={-64} width={130} height={28} fill={C.rose} rx={3} transform="rotate(3)" />
          </g>
        </>
      ) : (
        <>
          <g transform={`translate(640 ${1185 - 560 * S}) scale(${S})`}>
            <Seated l={PROTA} f={f} mood={mood} look={[-6, -2]} tilt={-4} />
          </g>
          {/* cuadro apoyado en el piso */}
          <g transform="translate(170 1150) rotate(-6)">
            <Frame w={200} h={250} />
          </g>
          {/* cajas */}
          <g transform="translate(860 1640)">
            <Box w={330} h={230} label="TEMPORAL" />
          </g>
          <g transform="translate(880 1452) rotate(2)">
            <Box w={270} h={190} label="cocina" />
          </g>
          <g transform="translate(200 1720) rotate(-3)">
            <Box w={260} h={170} />
          </g>
        </>
      )}
    </svg>
  );
};

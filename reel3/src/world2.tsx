import React from 'react';
import {PROTA} from './char';
import {C, F} from './lib';
import {Notice, Walker} from './world';

/*
 * Composiciones nuevas de la reedición del Reel 3 (mismo estilo vectorial y paleta de la serie).
 * La protagonista siempre es <Walker l={PROTA}/> o <Bust l={PROTA}/>: mismos rasgos, ropa y proporciones.
 */

// ───────── Teléfono con publicaciones de amigas ─────────
const PostIcon: React.FC<{k: number}> = ({k}) => {
  if (k === 0)
    return (
      <g>
        <circle r={60} fill="none" stroke={C.gold} strokeWidth={16} />
        <path d="M-22 -82 L0 -56 L22 -82 L0 -104Z" fill="#F4F0FA" stroke="#D8CFE6" strokeWidth={3} />
      </g>
    );
  if (k === 1)
    return (
      <g>
        <circle cx={-30} r={44} fill="none" stroke={C.gold} strokeWidth={9} />
        <circle cx={30} r={44} fill="none" stroke={C.gold} strokeWidth={9} />
      </g>
    );
  if (k === 2)
    return (
      <g>
        <path d="M-80 10 L0 -60 L80 10Z" fill={C.plum} />
        <rect x={-62} y={10} width={124} height={80} fill={C.paper} />
        <rect x={-16} y={40} width={32} height={50} fill={C.rose} />
      </g>
    );
  return (
    <g>
      <path d="M-90 -10 L0 -55 L90 -10 L0 35Z" fill={C.brown} />
      <rect x={-44} y={10} width={88} height={44} rx={10} fill={C.brown} />
      <path d="M72 -6 L76 56" stroke={C.gold} strokeWidth={6} />
      <circle cx={76} cy={62} r={9} fill={C.gold} />
    </g>
  );
};

export const PhoneFeed: React.FC<{f: number; scroll: number}> = ({f, scroll}) => {
  const posts = [
    {name: 'Ana', c: '#E9C2CE', cap: '¡Dijo que sí!'},
    {name: 'Lucía', c: C.rose, cap: 'Nuestra boda'},
    {name: 'Sofía', c: C.sage, cap: '¡Casa nueva!'},
    {name: 'Marta', c: C.gold, cap: '¡Me gradué!'},
  ];
  return (
    <g>
      <rect x={-312} y={-612} width={624} height={1224} rx={78} fill="#000" opacity={0.18} transform="translate(18 26)" />
      <rect x={-312} y={-612} width={624} height={1224} rx={78} fill="#2B1E26" />
      <defs>
        <clipPath id="screen">
          <rect x={-286} y={-586} width={572} height={1172} rx={56} />
        </clipPath>
      </defs>
      <g clipPath="url(#screen)">
        <rect x={-286} y={-586} width={572} height={1172} fill={C.cream} />
        <g transform={`translate(0 ${-scroll})`}>
          {posts.map((p, i) => (
            <g key={i} transform={`translate(0 ${-430 + i * 560})`}>
              <circle cx={-220} cy={-40} r={30} fill={p.c} />
              <rect x={-176} y={-58} width={150} height={16} rx={8} fill={C.brown} opacity={0.75} />
              <rect x={-176} y={-32} width={100} height={12} rx={6} fill={C.muted} opacity={0.4} />
              <rect x={-262} y={10} width={524} height={330} rx={18} fill={C.blush} />
              <g transform="translate(0 175)">
                <PostIcon k={i} />
              </g>
              <path d="M-240 398 C-262 382 -266 364 -254 356 C-246 350 -240 356 -240 360 C-240 356 -234 350 -226 356 C-214 364 -218 382 -240 398Z" fill="#D98BA5" />
              <rect x={-196} y={372} width={70} height={14} rx={7} fill={C.muted} opacity={0.5} />
              <text x={-262} y={446} fontFamily={F.sans} fontSize={28} fill={C.brown}>
                {p.cap}
              </text>
            </g>
          ))}
        </g>
        <rect x={-286} y={-586} width={572} height={96} fill={C.paper} />
        <text x={-240} y={-522} fontFamily={F.serif} fontSize={40} fill={C.brown}>
          Inicio
        </text>
        <rect x={-286} y={-492} width={572} height={2} fill={C.line} />
      </g>
      <rect x={-60} y={-600} width={120} height={18} rx={9} fill="#2B1E26" />
      <rect x={-286} y={-586} width={572} height={1172} rx={56} fill="url(#glare)" opacity={0.15 + 0.05 * Math.sin(f / 20)} />
      <defs>
        <linearGradient id="glare" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.4" stopColor="#FFFFFF" stopOpacity={0} />
        </linearGradient>
      </defs>
    </g>
  );
};

// ───────── Manos sosteniendo la carta sobre una mesa ─────────
const Hand: React.FC<{side: 1 | -1}> = ({side}) => {
  const l = PROTA;
  return (
    <g transform={`scale(${side} 1)`}>
      <path d="M-40 300 C-50 200 -60 120 -50 40 L70 40 C80 120 90 200 100 300Z" fill={l.sweater} />
      <path d="M-50 40 L70 40 L66 64 L-46 64Z" fill={l.sweaterShade} />
      <ellipse cx={10} cy={-10} rx={70} ry={58} fill={l.skin} />
      <ellipse cx={-38} cy={-58} rx={26} ry={44} fill={l.skin} transform="rotate(-24 -38 -58)" />
      <path d="M-18 -40 C-4 -30 14 -30 30 -40" stroke={l.skinShade} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M-50 -84 C-44 -92 -36 -96 -28 -94" stroke={l.skinShade} strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );
};

export const HandsLetter: React.FC<{f: number; stamp: number}> = ({f, stamp}) => {
  const br = Math.sin(f / 18) * 4;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
      <rect width={1080} height={1920} fill="#E6D2BC" />
      {Array.from({length: 12}).map((_, i) => (
        <path key={i} d={`M-20 ${120 + i * 160} C 300 ${100 + i * 160}, 700 ${150 + i * 160}, 1100 ${118 + i * 160}`} stroke="#D7BFA6" strokeWidth={4} fill="none" opacity={0.7} />
      ))}
      <ellipse cx={880} cy={380} rx={130} ry={130} fill="#F4EBE1" />
      <ellipse cx={880} cy={380} rx={92} ry={92} fill="#7C5641" />
      <g transform={`translate(540 ${1000 + br}) rotate(-3)`}>
        <Notice stamp={stamp} w={820} />
        <g transform="translate(-360 240) scale(1.45)">
          <Hand side={1} />
        </g>
        <g transform="translate(360 240) scale(1.45)">
          <Hand side={-1} />
        </g>
      </g>
    </svg>
  );
};

// ───────── Pájaros (ambiente de la calle) ─────────
export const Birds: React.FC<{f: number}> = ({f}) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const x = ((f * (3 + i * 0.6) + i * 260) % 1500) - 200;
      const y = 380 + i * 60 + Math.sin((f + i * 30) / 25) * 20;
      const flap = Math.sin(f / 3 + i) * 10;
      return <path key={i} d={`M${x - 22} ${y - flap} Q ${x - 8} ${y - 6} ${x} ${y} Q ${x + 8} ${y - 6} ${x + 22} ${y - flap}`} stroke="#6E5A74" strokeWidth={4} fill="none" strokeLinecap="round" />;
    })}
  </g>
);

// ───────── Regar una planta que florece (algo significativo para ella) ─────────
export const WaterPlant: React.FC<{f: number; bloom: number; pour: number}> = ({f, bloom, pour}) => {
  const s = 0.66;
  const hx = 300 + 230 * s;
  const hy = 1610 - 1120 * s + 400 * s;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
      <rect width={1080} height={1920} fill={C.wall} />
      <g transform="translate(560 220)">
        <path d="M0 760 L0 230 A 230 230 0 0 1 460 230 L460 760Z" fill="#FFF3DE" />
        <path d="M0 760 L0 230 A 230 230 0 0 1 460 230 L460 760Z" fill="none" stroke={C.paper} strokeWidth={30} />
        <rect x={222} y={0} width={16} height={760} fill={C.paper} />
        <circle cx={330} cy={300} r={70} fill="#FFE2B0" opacity={0.8} />
      </g>
      <polygon points="560,980 1020,980 1080,1920 360,1920" fill="#FFF4DE" opacity={0.35} />
      <rect y={1560} width={1080} height={360} fill={C.floor} />
      <rect y={1550} width={1080} height={16} fill="#EADDD0" />
      {/* planta */}
      <g transform="translate(790 1640)">
        <path d="M-110 -40 L110 -40 L90 150 L-90 150Z" fill="#E8CFC0" />
        <rect x={-122} y={-62} width={244} height={30} rx={8} fill="#DDBBA8" />
        <g transform={`rotate(${Math.sin(f / 30) * 1.5})`}>
          {[-55, -30, -8, 14, 36, 58].map((r, i) => (
            <ellipse key={i} cx={0} cy={-200} rx={34} ry={150} fill={i % 2 ? C.sage : '#7D8C70'} transform={`rotate(${r} 0 -40)`} />
          ))}
          {[[-140, -300], [-40, -380], [80, -350], [150, -250], [-90, -220]].map(([x, y], i) => {
            const k = Math.min(1, Math.max(0, bloom * 6 - i));
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
                {[0, 72, 144, 216, 288].map((r) => (
                  <ellipse key={r} cx={0} cy={-22} rx={15} ry={24} fill={i % 2 ? C.rose : '#E9C2CE'} transform={`rotate(${r})`} />
                ))}
                <circle r={11} fill={C.gold} />
              </g>
            );
          })}
        </g>
      </g>
      {/* agua */}
      {pour > 0
        ? Array.from({length: 7}).map((_, i) => {
            const p = ((f * 0.07 + i / 7) % 1);
            const x = hx + 120 + p * 260;
            const y = hy - 60 + p * p * 360 - p * 120;
            return <ellipse key={i} cx={x} cy={y} rx={6} ry={10} fill="#A9C4D0" opacity={pour * 0.9} />;
          })
        : null}
      {/* protagonista con la regadera */}
      <g transform={`translate(300 ${1610 - 1120 * s}) scale(${s})`}>
        <Walker l={PROTA} f={f} hold="give" mood="smile" look={[8, 4]}>
          <g transform={`translate(170 410) rotate(${-pour * 12})`}>
            <path d="M-90 -60 L90 -60 L80 90 L-80 90Z" fill={C.sage} />
            <path d="M-90 -60 L90 -60 L86 -36 L-86 -36Z" fill="#7D8C70" />
            <path d="M80 0 L210 -90" stroke={C.sage} strokeWidth={22} strokeLinecap="round" />
            <ellipse cx={214} cy={-94} rx={22} ry={12} fill="#7D8C70" transform="rotate(-35 214 -94)" />
            <path d="M-80 -40 C-150 -40 -150 60 -80 60" stroke="#7D8C70" strokeWidth={16} fill="none" />
          </g>
        </Walker>
      </g>
    </svg>
  );
};

/** Biblia abierta en primer plano (con una línea resaltada opcional) */
export const BiblePages: React.FC<{verse?: string; mark?: number}> = ({verse, mark = 0}) => {
  const lines = (x: number, skip?: number) =>
    Array.from({length: 24}).map((_, i) => (i === skip ? null : <rect key={i} x={x} y={-600 + i * 50} width={i % 6 === 5 ? 230 : 390} height={10} rx={5} fill="#E2D6C6" />));
  return (
    <g>
      <rect x={-520} y={-690} width={1040} height={1380} rx={18} fill="#000" opacity={0.1} transform="translate(14 22)" />
      <rect x={-520} y={-690} width={1040} height={1380} rx={18} fill={C.plum} />
      <rect x={-490} y={-670} width={490} height={1340} fill="#FBF5EA" />
      <rect x={0} y={-670} width={490} height={1340} fill="#F7EFE2" />
      <rect x={-10} y={-670} width={20} height={1340} fill="#E7DACA" />
      {lines(-450)}
      {lines(40, 12)}
      {verse ? (
        <g>
          <rect x={30} y={-6} width={430 * mark} height={70} fill="rgba(212,175,124,0.55)" />
          <text x={40} y={44} fontFamily={F.serif} fontSize={30} fontStyle="italic" fill={C.brown}>
            {verse}
          </text>
        </g>
      ) : null}
      <rect x={-96} y={-650} width={14} height={320} fill={C.gold} />
    </g>
  );
};

import React from 'react';
import {blink} from './lib';

/**
 * Personajes en vector plano. La protagonista ("Sofi") usa siempre los mismos
 * valores de PROTA para conservar rasgos, vestuario y proporciones en cada toma.
 */
export type Look = {
  skin: string;
  skinShade: string;
  hair: string;
  hairHi: string;
  style: 'long' | 'curly' | 'bun' | 'veil' | 'short' | 'paul';
  veil?: string;
  veilShade?: string;
  /** rasgos masculinos: cejas más gruesas, sin rubor ni pestañas */
  male?: boolean;
  beard?: string;
  glasses?: boolean;
  skirt?: string;
  shoes?: string;
  sweater: string;
  sweaterShade: string;
  pants: string;
  socks: string;
  earrings?: boolean;
};

export const PROTA: Look = {
  skin: '#E5B898',
  skinShade: '#D29E80',
  hair: '#3A2530',
  hairHi: '#5A3B4B',
  style: 'long',
  sweater: '#C9A7C5',
  sweaterShade: '#B08CAD',
  pants: '#5E5470',
  socks: '#F4ECE2',
  earrings: true,
};

export const AMIGA1: Look = {
  skin: '#B47A5A',
  skinShade: '#9E6648',
  hair: '#2A1D22',
  hairHi: '#47323A',
  style: 'curly',
  sweater: '#E9C2CE',
  sweaterShade: '#D7A9B8',
  pants: '#7B6A5E',
  socks: '#F4ECE2',
  earrings: true,
};

export const AMIGA2: Look = {
  skin: '#F0CDB4',
  skinShade: '#DDB297',
  hair: '#8A4A39',
  hairHi: '#A8604B',
  style: 'bun',
  sweater: '#E6D3AE',
  sweaterShade: '#D3BC92',
  pants: '#4F5A4B',
  socks: '#F4ECE2',
};

/** Agar (Génesis 16): mujer egipcia, cabello cubierto con manto de lino, túnica en ciruela apagado */
export const AGAR: Look = {
  skin: '#A8714F',
  skinShade: '#8E5C3E',
  hair: '#1F1519',
  hairHi: '#3A2830',
  style: 'veil',
  veil: '#E3D2B6',
  veilShade: '#CDB892',
  sweater: '#7D5A84',
  sweaterShade: '#684A6F',
  pants: '#7D5A84',
  socks: '#7D5A84',
};

export type Mood = 'neutral' | 'pensive' | 'soft' | 'smile' | 'laugh' | 'rest';
const INK = '#2B1E26';
const LIP = '#A0505F';

export const HairBack: React.FC<{l: Look}> = ({l}) => {
  if (l.style === 'short' || l.style === 'paul')
    return <path d="M-104 -20 C-112 -140 112 -140 104 -20 C104 20 96 50 90 60 L-90 60 C-96 50 -104 20 -104 -20Z" fill={l.hair} />;
  if (l.style === 'veil')
    return (
      <path
        d="M-130 -20 C-150 -190 150 -190 130 -20 C140 80 150 170 190 260 L-190 260 C-150 170 -140 80 -130 -20Z"
        fill={l.veil}
      />
    );
  if (l.style === 'long')
    return (
      <path
        d="M-122 -30 C-140 -175 140 -175 122 -30 C130 60 128 150 150 250 C120 268 80 262 60 255 L-60 255 C-80 262 -120 268 -150 250 C-128 150 -130 60 -122 -30Z"
        fill={l.hair}
      />
    );
  if (l.style === 'curly')
    return (
      <g fill={l.hair}>
        {[
          [-110, -70, 62], [-60, -125, 66], [10, -140, 66], [75, -118, 64], [118, -60, 60],
          [125, 10, 56], [-125, 10, 56], [110, 70, 50], [-110, 70, 50], [0, -100, 80],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} />
        ))}
      </g>
    );
  return (
    <g fill={l.hair}>
      <circle cx={0} cy={-168} r={52} />
      <path d="M-112 -20 C-125 -160 125 -160 112 -20 C110 30 100 60 92 70 L-92 70 C-100 60 -110 30 -112 -20Z" />
    </g>
  );
};

const HairFront: React.FC<{l: Look}> = ({l}) => {
  if (l.style === 'short')
    return (
      <path d="M-102 -10 C-110 -110 -50 -140 6 -134 C70 -130 112 -100 102 -10 C92 -70 60 -92 20 -96 C-10 -84 -60 -84 -102 -10Z" fill={l.hair} />
    );
  if (l.style === 'paul')
    return (
      <g fill={l.hair}>
        <path d="M-102 10 C-108 -50 -96 -86 -72 -100 C-80 -70 -88 -30 -90 14Z" />
        <path d="M102 10 C108 -50 96 -86 72 -100 C80 -70 88 -30 90 14Z" />
        <path d="M-46 -112 C-20 -120 20 -120 46 -112 C20 -114 -20 -114 -46 -112Z" opacity={0.7} />
      </g>
    );
  if (l.style === 'veil')
    return (
      <g>
        <path d="M-96 -40 C-90 -110 90 -110 96 -40 C70 -78 30 -88 0 -86 C-30 -88 -70 -78 -96 -40Z" fill={l.hair} />
        <path
          d="M-150 40 C-160 -120 -80 -175 0 -172 C80 -175 160 -120 150 40 C140 100 128 150 120 190 L100 190 C110 120 116 40 104 -30 C96 -96 50 -116 0 -116 C-50 -116 -96 -96 -104 -30 C-116 40 -110 120 -100 190 L-120 190 C-128 150 -140 100 -150 40Z"
          fill={l.veil}
        />
        <path d="M-120 -70 C-80 -140 80 -140 120 -70" stroke={l.veilShade} strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d="M-128 60 C-122 110 -118 150 -112 186" stroke={l.veilShade} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M128 60 C122 110 118 150 112 186" stroke={l.veilShade} strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
    );
  if (l.style === 'long')
    return (
      <g>
        <path
          d="M-6 -124 C-48 -112 -86 -78 -98 -20 C-104 30 -100 90 -112 150 C-126 160 -140 150 -138 130 C-136 40 -142 -60 -112 -112 C-84 -150 -30 -152 -6 -124Z"
          fill={l.hair}
        />
        <path
          d="M-6 -124 C40 -118 90 -86 100 -26 C104 30 100 90 112 150 C126 160 140 150 138 130 C136 40 142 -60 112 -112 C84 -150 30 -152 -6 -124Z"
          fill={l.hair}
        />
        <path d="M-30 -128 C-70 -116 -96 -80 -104 -30" stroke={l.hairHi} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
        <path d="M30 -126 C70 -110 94 -76 104 -24" stroke={l.hairHi} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
      </g>
    );
  if (l.style === 'curly')
    return (
      <g fill={l.hair}>
        {[
          [-70, -100, 40], [-20, -118, 40], [32, -116, 40], [78, -94, 38], [-104, -50, 30], [106, -48, 30],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} />
        ))}
      </g>
    );
  return (
    <path
      d="M-104 -30 C-110 -120 -40 -150 0 -132 C40 -150 110 -120 104 -30 C80 -90 30 -100 0 -96 C-30 -100 -80 -90 -104 -30Z"
      fill={l.hair}
    />
  );
};

/** Cabeza centrada en (0,0). Cara ~ 200 x 255 unidades. */
export const Head: React.FC<{
  l: Look;
  f: number;
  mood?: Mood;
  look?: [number, number];
  seed?: number;
  withBack?: boolean;
}> = ({l, f, mood = 'neutral', look = [0, 0], seed = 0, withBack = true}) => {
  const b = blink(f, seed);
  const happy = mood === 'smile' || mood === 'laugh';
  const eye = (x: number) => (
    <g transform={`translate(${x} 6)`}>
      {happy && b < 0.5 ? (
        <>
          <ellipse cx={look[0]} cy={look[1]} rx={8.5} ry={10} fill={INK} />
          <circle cx={look[0] + 3} cy={look[1] - 4} r={2.8} fill="#fff" />
          <path d="M-15 -5 Q0 -15 15 -5" stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />
          <path d="M-12 12 Q0 6 12 12" stroke={l.skinShade} strokeWidth={3} fill="none" strokeLinecap="round" />
        </>
      ) : b > 0.5 || mood === 'rest' ? (
        <path d="M-14 2 Q0 10 14 2" stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      ) : (
        <>
          <g transform={`scale(1 ${1 - b})`}>
            <ellipse cx={look[0]} cy={look[1]} rx={8.5} ry={10.5} fill={INK} />
            <circle cx={look[0] + 3} cy={look[1] - 4} r={2.8} fill="#fff" />
          </g>
          <path d="M-16 -6 Q0 -16 16 -6" stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />
          {l.male ? null : <path d={x < 0 ? 'M-16 -6 L-21 -10' : 'M16 -6 L21 -10'} stroke={INK} strokeWidth={3.5} strokeLinecap="round" />}
        </>
      )}
    </g>
  );
  const brow = mood === 'pensive' ? ['M-62 -36 Q-46 -44 -26 -46', 'M62 -36 Q46 -44 26 -46'] : ['M-62 -36 Q-44 -48 -24 -40', 'M62 -36 Q44 -48 24 -40'];
  const mouth =
    mood === 'laugh' ? (
      <path d="M-26 64 Q0 102 26 64 Q0 72 -26 64Z" fill={LIP} />
    ) : mood === 'smile' ? (
      <path d="M-22 68 Q0 90 22 68" stroke={LIP} strokeWidth={5} fill="none" strokeLinecap="round" />
    ) : mood === 'soft' || mood === 'rest' ? (
      <path d="M-15 72 Q0 82 15 72" stroke={LIP} strokeWidth={5} fill="none" strokeLinecap="round" />
    ) : mood === 'pensive' ? (
      <path d="M-13 77 Q0 73 13 77" stroke={LIP} strokeWidth={5} fill="none" strokeLinecap="round" />
    ) : (
      <path d="M-14 74 Q0 79 14 74" stroke={LIP} strokeWidth={5} fill="none" strokeLinecap="round" />
    );
  return (
    <g>
      {withBack ? <HairBack l={l} /> : null}
      <path
        d="M-98 -20 C-100 -112 100 -112 98 -20 C96 58 52 126 0 129 C-52 126 -96 58 -98 -20Z"
        fill={l.skin}
      />
      <path d="M-98 -20 C-96 58 -52 126 0 129 C-40 118 -78 70 -86 -10Z" fill={l.skinShade} opacity={0.35} />
      {l.male ? null : (
        <>
          <ellipse cx={-60} cy={44} rx={20} ry={12} fill="#E9919A" opacity={0.33} />
          <ellipse cx={60} cy={44} rx={20} ry={12} fill="#E9919A" opacity={0.33} />
        </>
      )}
      {eye(-42)}
      {eye(42)}
      <path d={brow[0]} stroke={l.beard ?? l.hair} strokeWidth={l.male ? 9 : 6} fill="none" strokeLinecap="round" />
      <path d={brow[1]} stroke={l.beard ?? l.hair} strokeWidth={l.male ? 9 : 6} fill="none" strokeLinecap="round" />
      <path d="M4 18 Q12 38 -2 44" stroke={l.skinShade} strokeWidth={4} fill="none" strokeLinecap="round" />
      {mouth}
      {l.beard ? (
        <g>
          <path d="M-96 0 C-96 70 -60 150 0 158 C60 150 96 70 96 0 C86 40 70 70 40 82 C20 70 -20 70 -40 82 C-70 70 -86 40 -96 0Z" fill={l.beard} />
          <path d="M-34 64 C-20 54 20 54 34 64 C20 62 -20 62 -34 64Z" fill={l.beard} />
          <path d="M-30 62 Q0 52 30 62" stroke={l.beard} strokeWidth={10} fill="none" strokeLinecap="round" />
          <path d="M-12 92 Q0 96 12 92" stroke="#8E5A5E" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
      <HairFront l={l} />
      {l.glasses ? (
        <g stroke="#7A6470" strokeWidth={4} fill="none">
          <rect x={-70} y={-12} width={52} height={40} rx={16} />
          <rect x={18} y={-12} width={52} height={40} rx={16} />
          <path d="M-18 4 Q0 -4 18 4" />
        </g>
      ) : null}
      {l.earrings ? (
        <g stroke="#C99A55" strokeWidth={4} fill="none">
          <circle cx={-97} cy={78} r={9} />
          <circle cx={97} cy={78} r={9} />
        </g>
      ) : null}
    </g>
  );
};

/** Plano medio / primer plano (busto). Origen en el centro de la cara. */
export const Bust: React.FC<{l: Look; f: number; mood?: Mood; look?: [number, number]; seed?: number}> = ({
  l,
  f,
  mood,
  look,
  seed,
}) => {
  const br = 1 + 0.006 * Math.sin(f / 22);
  return (
    <g>
      <HairBack l={l} />
      <g transform={`translate(0 175) scale(1 ${br}) translate(0 -175)`}>
        <rect x={-34} y={90} width={68} height={100} rx={20} fill={l.skin} />
        <path d="M-34 110 Q0 150 34 110 L34 150 Q0 170 -34 150Z" fill={l.skinShade} opacity={0.5} />
        <path
          d="M-230 470 C-232 300 -190 205 -70 180 Q0 210 70 180 C190 205 232 300 230 470Z"
          fill={l.sweater}
        />
        <path d="M-70 180 Q0 214 70 180 Q0 236 -70 180Z" fill={l.sweaterShade} />
        <path d="M-150 300 C-140 360 -150 420 -160 470" stroke={l.sweaterShade} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M150 300 C140 360 150 420 160 470" stroke={l.sweaterShade} strokeWidth={6} fill="none" strokeLinecap="round" />
        {l.style === 'veil' ? (
          <g fill={l.veil}>
            <path d="M-120 150 C-190 190 -230 280 -236 470 L-150 470 C-150 360 -120 260 -96 190Z" />
            <path d="M120 150 C190 190 230 280 236 470 L150 470 C150 360 120 260 96 190Z" />
          </g>
        ) : null}
        {l.style === 'long' ? (
          <g fill={l.hair}>
            <path d="M-112 140 C-130 220 -118 300 -96 360 C-120 350 -150 300 -150 230 C-150 190 -140 160 -112 140Z" />
            <path d="M112 140 C130 220 118 300 96 360 C120 350 150 300 150 230 C150 190 140 160 112 140Z" />
          </g>
        ) : null}
      </g>
      <Head l={l} f={f} mood={mood} look={look} seed={seed} withBack={false} />
    </g>
  );
};

/** Figura sentada de frente sosteniendo una taza. Origen en el centro de la cara. */
export const Seated: React.FC<{
  l: Look;
  f: number;
  mood?: Mood;
  look?: [number, number];
  seed?: number;
  mug?: string;
  tilt?: number;
  /** 0 = postura normal · 1 = hombros encogidos y cabeza hundida (desánimo) */
  shrug?: number;
  /** qué sostiene: taza (por defecto) o Biblia abierta sobre las piernas */
  hold?: 'mug' | 'bible' | 'pray' | 'phone' | 'lap';
}> = ({l, f, mood = 'neutral', look, seed = 0, mug = '#FFFCFA', tilt = 0, shrug = 0, hold = 'mug'}) => {
  const br = 1 + 0.008 * Math.sin((f + seed) / 20);
  const sh = 22 * shrug;
  return (
    <g>
      {/* piernas */}
      <rect x={-112} y={540} width={106} height={110} rx={50} fill={l.pants} />
      <rect x={6} y={540} width={106} height={110} rx={50} fill={l.pants} />
      <path d="M-100 615 L-96 880 L-30 880 L-22 615Z" fill={l.pants} />
      <path d="M100 615 L96 880 L30 880 L22 615Z" fill={l.pants} />
      <path d="M-60 640 L-58 870" stroke="#000" strokeOpacity={0.08} strokeWidth={10} />
      <path d="M60 640 L58 870" stroke="#000" strokeOpacity={0.08} strokeWidth={10} />
      <rect x={-98} y={850} width={70} height={44} rx={12} fill={l.socks} />
      <rect x={28} y={850} width={70} height={44} rx={12} fill={l.socks} />
      <ellipse cx={-70} cy={900} rx={46} ry={20} fill={l.socks} />
      <ellipse cx={70} cy={900} rx={46} ry={20} fill={l.socks} />
      {/* torso */}
      <g transform={`translate(0 560) scale(1 ${br}) translate(0 -560)`}>
        {l.style === 'long' ? <HairBack l={l} /> : null}
        <rect x={-30} y={95} width={60} height={90} rx={18} fill={l.skin} />
        <path
          d={`M-160 580 C-176 420 -180 ${260 - sh} -150 ${210 - sh} C-120 ${185 - sh} -90 ${180 - sh * 0.5} -62 178 Q0 205 62 178 C90 ${180 - sh * 0.5} 120 ${185 - sh} 150 ${210 - sh} C180 ${260 - sh} 176 420 160 580Z`}
          fill={l.sweater}
        />
        <path d="M-62 178 Q0 210 62 178 Q0 228 -62 178Z" fill={l.sweaterShade} />
        <path d="M-158 560 L158 560" stroke={l.sweaterShade} strokeWidth={14} strokeLinecap="round" />
        {l.style === 'long' ? (
          <g fill={l.hair}>
            <path d="M-110 140 C-124 220 -116 290 -98 340 C-122 330 -146 290 -146 230 C-146 190 -136 160 -110 140Z" />
            <path d="M110 140 C124 220 116 290 98 340 C122 330 146 290 146 230 C146 190 136 160 110 140Z" />
          </g>
        ) : null}
        {/* brazos */}
        <path d={hold === 'pray' ? `M-145 ${225 - sh} C-182 ${300 - sh} -170 420 -110 420 C-70 420 -40 380 -22 330` : hold === 'bible' ? `M-145 ${225 - sh} C-182 ${300 - sh} -200 420 -205 520` : `M-145 ${225 - sh} C-182 ${300 - sh} -186 380 -150 440 C-120 480 -80 490 -42 478`} stroke={l.sweater} strokeWidth={70} fill="none" strokeLinecap="round" />
        <path d={hold === 'pray' ? `M145 ${225 - sh} C182 ${300 - sh} 170 420 110 420 C70 420 40 380 22 330` : hold === 'bible' ? `M145 ${225 - sh} C182 ${300 - sh} 186 420 150 500 C130 530 110 540 95 545` : `M145 ${225 - sh} C182 ${300 - sh} 186 380 150 440 C120 480 80 490 42 478`} stroke={l.sweater} strokeWidth={70} fill="none" strokeLinecap="round" />
        <path d="M-160 300 C-170 360 -165 400 -146 432" stroke={l.sweaterShade} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M160 300 C170 360 165 400 146 432" stroke={l.sweaterShade} strokeWidth={6} fill="none" strokeLinecap="round" />
        {hold === 'bible' ? (
          <g transform="translate(0 545)">
            <path d="M-190 -40 Q-100 -64 0 -38 L0 50 Q-100 26 -190 50Z" fill="#FBF5EA" stroke="#E2D6C6" strokeWidth={3} />
            <path d="M190 -40 Q100 -64 0 -38 L0 50 Q100 26 190 50Z" fill="#F7EFE2" stroke="#E2D6C6" strokeWidth={3} />
            <path d="M-194 50 Q-100 30 0 56 Q100 30 194 50 L194 62 Q100 42 0 68 Q-100 42 -194 62Z" fill={C_PLUM} />
            {[-150, -120, -90, -60].map((x, i) => (
              <path key={i} d={`M${x} ${-30 + i * 2} Q${x + 60} ${-40 + i * 2} ${x + 120} ${-24 + i * 2}`} stroke="#DCCFBF" strokeWidth={5} fill="none" opacity={0.8} transform={`translate(0 ${i * 14})`} />
            ))}
            <rect x={-6} y={-36} width={8} height={110} fill={C_GOLD} />
            <ellipse cx={95} cy={4} rx={34} ry={24} fill={l.skin} />
            <path d="M70 -6 L118 -8 M68 6 L120 6 M72 18 L116 18" stroke={l.skinShade} strokeWidth={3} strokeLinecap="round" />
            <ellipse cx={-205} cy={22} rx={24} ry={30} fill={l.skin} />
          </g>
        ) : null}
        {hold === 'pray' ? (
          <g transform={`translate(0 ${300 - sh * 0.5})`}>
            <ellipse cx={-14} cy={0} rx={22} ry={44} fill={l.skin} transform="rotate(10 -14 0)" />
            <ellipse cx={14} cy={0} rx={22} ry={44} fill={l.skinShade} transform="rotate(-10 14 0)" />
            <path d="M0 -40 L0 40" stroke={l.skinShade} strokeWidth={3} />
          </g>
        ) : null}
        {hold === 'phone' ? (
          <g transform="translate(0 452)">
            <rect x={-40} y={-66} width={80} height={140} rx={14} fill="#2B1E26" />
            <rect x={-32} y={-56} width={64} height={116} rx={8} fill="#CFE0F0" opacity={0.85} />
            <ellipse cx={-48} cy={18} rx={22} ry={27} fill={l.skin} />
            <ellipse cx={48} cy={18} rx={22} ry={27} fill={l.skin} />
          </g>
        ) : null}
        {hold === 'lap' ? (
          <g transform="translate(0 470)">
            <ellipse cx={-40} cy={18} rx={26} ry={22} fill={l.skin} />
            <ellipse cx={40} cy={18} rx={26} ry={22} fill={l.skin} />
          </g>
        ) : null}
        {/* taza */}
        <g transform="translate(0 452)" opacity={hold === 'mug' ? 1 : 0}>
          <path d="M44 -10 C80 -10 80 36 44 36" stroke={mug} strokeWidth={11} fill="none" />
          <path d="M-44 -34 L44 -34 L38 52 C36 62 28 66 18 66 L-18 66 C-28 66 -36 62 -38 52Z" fill={mug} />
          <path d="M-44 -34 L44 -34 L43 -20 L-43 -20Z" fill={C_RIM} />
          <ellipse cx={-48} cy={18} rx={22} ry={27} fill={l.skin} />
          <ellipse cx={48} cy={18} rx={22} ry={27} fill={l.skin} />
          <path d="M-58 4 L-36 4 M-60 18 L-34 18 M-58 32 L-36 32" stroke={l.skinShade} strokeWidth={3} strokeLinecap="round" />
          <path d="M58 4 L36 4 M60 18 L34 18 M58 32 L36 32" stroke={l.skinShade} strokeWidth={3} strokeLinecap="round" />
        </g>
      </g>
      <g transform={`translate(0 ${sh * 0.55}) rotate(${tilt} 0 120)`}>
        <Head l={l} f={f} mood={mood} look={look} seed={seed} withBack={l.style !== 'long'} />
      </g>
    </g>
  );
};
const C_RIM = '#C9A7C5';
const C_PLUM = '#5C3A63';
const C_GOLD = '#D4AF7C';

/** Figura de cuerpo entero con manto (Agar en el desierto). Mira a la derecha; back=true de espaldas. Origen en los pies. */
export const Robed: React.FC<{f: number; l?: Look; walk?: boolean; back?: boolean}> = ({f, l = AGAR, walk = false, back = false}) => {
  const bob = walk ? Math.abs(Math.sin(f / 5)) * -5 : 0;
  const sway = walk ? Math.sin(f / 5) * 2.2 : Math.sin(f / 30) * 0.8;
  const SASH = '#B98B52';
  return (
    <g transform={`translate(0 ${bob})`}>
      <ellipse cx={0} cy={4} rx={80} ry={12} fill="#000" opacity={0.12} />
      {/* túnica */}
      <g transform={`skewX(${sway})`}>
        <path d="M-52 -330 C-64 -250 -76 -130 -92 0 L92 0 C76 -130 64 -250 52 -330Z" fill={l.sweater} />
        <path d="M-92 0 C-60 -10 -30 4 0 -6 C30 4 60 -10 92 0 L88 -14 L-88 -14Z" fill={l.sweaterShade} />
        <path d="M-30 -190 C-36 -120 -42 -60 -48 -6" stroke={l.sweaterShade} strokeWidth={5} fill="none" />
        <path d="M22 -190 C28 -120 34 -60 40 -6" stroke={l.sweaterShade} strokeWidth={4} fill="none" />
        <path d="M-60 -212 L60 -212 L58 -190 L-58 -190Z" fill={SASH} />
        <path d="M20 -192 L28 -120 L16 -120Z" fill={SASH} />
      </g>
      {/* mangas */}
      <path d="M-56 -320 C-80 -280 -84 -230 -70 -190 L-46 -192 C-52 -240 -48 -280 -40 -310Z" fill={l.sweaterShade} />
      <path d="M56 -320 C80 -280 84 -230 70 -190 L46 -192 C52 -240 48 -280 40 -310Z" fill={l.sweaterShade} />
      {back ? (
        <g>
          <path d="M-40 -420 C-58 -404 -64 -370 -66 -340 C-70 -300 -74 -260 -70 -228 L70 -228 C74 -260 70 -300 66 -340 C64 -370 58 -404 40 -420 C20 -436 -20 -436 -40 -420Z" fill={l.veil} />
          <path d="M-46 -360 C-48 -320 -52 -280 -54 -232" stroke={l.veilShade} strokeWidth={4} fill="none" />
          <path d="M0 -430 C-4 -380 -2 -300 0 -232" stroke={l.veilShade} strokeWidth={3} fill="none" opacity={0.6} />
        </g>
      ) : (
        <g>
          <path d="M-46 -380 C-60 -350 -68 -300 -66 -250 L66 -250 C68 -300 60 -350 46 -380Z" fill={l.veil} />
          <ellipse cx={8} cy={-372} rx={26} ry={32} fill={l.skin} />
          <path d="M-18 -380 C-16 -404 30 -408 38 -384 C26 -394 0 -396 -18 -380Z" fill={l.hair} />
          <path d="M-36 -350 C-42 -400 -18 -434 12 -434 C44 -434 60 -406 52 -366 C48 -398 32 -412 10 -412 C-12 -410 -26 -390 -36 -350Z" fill={l.veil} />
          <path d="M-36 -350 C-38 -320 -44 -290 -50 -252" stroke={l.veilShade} strokeWidth={4} fill="none" />
          <circle cx={22} cy={-374} r={3} fill="#2B1E26" />
          <path d="M24 -358 Q30 -356 32 -360" stroke={l.skinShade} strokeWidth={2} fill="none" />
        </g>
      )}
    </g>
  );
};

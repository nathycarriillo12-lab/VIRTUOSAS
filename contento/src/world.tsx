import React from 'react';
import {AMIGA1, AMIGA2, HairBack, Head, Look, Mood, PROTA, Seated} from './char';
import {C, F} from './lib';
import {Sprig} from './props';

/*
 * Universo nuevo del Reel 3 (vectores SVG, misma paleta, sombreado y texturas de la serie).
 * Todos los personajes reutilizan <Head/> de char.tsx: mismos ojos, cejas, boca y proporciones.
 */

// ───────────────────────── Personajes secundarios ─────────────────────────
export const SENORA: Look = {
  skin: '#E2B596',
  skinShade: '#CC9C7E',
  hair: '#C9C0C4',
  hairHi: '#E2DCDF',
  style: 'bun',
  sweater: '#A08AA6',
  sweaterShade: '#8C7692',
  pants: '#6E5E72',
  socks: '#F4ECE2',
  skirt: '#6E5E72',
  shoes: '#5A4652',
  glasses: true,
};
export const PABLO: Look = {
  skin: '#C99A78',
  skinShade: '#B08262',
  hair: '#6E6460',
  hairHi: '#8A807B',
  beard: '#7C726C',
  style: 'paul',
  male: true,
  sweater: '#D9C6A4', // túnica de lino
  sweaterShade: '#C5AF88',
  pants: '#D9C6A4',
  socks: '#D9C6A4',
};
export const SOLDADO: Look = {
  skin: '#B98463',
  skinShade: '#A0704F',
  hair: '#2E2326',
  hairHi: '#47363B',
  style: 'short',
  male: true,
  sweater: '#94505E', // túnica militar en rojo vino apagado
  sweaterShade: '#7C4150',
  pants: '#94505E',
  socks: '#94505E',
};

// ───────────────────────── Figura de pie / caminando ─────────────────────────
type Hold = 'free' | 'envelope' | 'card' | 'bag' | 'give' | 'receive';
/**
 * Figura de cuerpo entero, de frente. Origen en el centro de la cara; los pies quedan en y≈1120.
 * walk: amplitud del paso (0 = de pie). phase: desfase del ciclo.
 */
export const Walker: React.FC<{
  l: Look;
  f: number;
  walk?: number;
  phase?: number;
  mood?: Mood;
  look?: [number, number];
  seed?: number;
  hold?: Hold;
  tote?: boolean;
  headDrop?: number;
  children?: React.ReactNode;
}> = ({l, f, walk = 0, phase = 0, mood = 'neutral', look = [0, 0], seed = 0, hold = 'free', tote = false, headDrop = 0, children}) => {
  const t = (f + phase) / 6.5;
  const sw = Math.sin(t) * 13 * walk;
  const bob = -Math.abs(Math.cos(t)) * 10 * walk;
  const shoe = l.shoes ?? '#4A3A44';
  const leg = (x: number, a: number) => (
    <g transform={`rotate(${a} ${x} 600)`}>
      <rect x={x - 40} y={590} width={80} height={480} rx={36} fill={l.pants} />
      <path d={`M${x - 8} 640 L${x - 6} 1040`} stroke="#000" strokeOpacity={0.07} strokeWidth={10} />
      <ellipse cx={x + 6} cy={1080} rx={54} ry={26} fill={shoe} />
    </g>
  );
  const sleeve = (d: string) => <path d={d} stroke={l.sweater} strokeWidth={64} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
  const hand = (x: number, y: number, r = 24) => <ellipse cx={x} cy={y} rx={r} ry={r * 1.15} fill={l.skin} />;
  const aL = hold === 'free' || hold === 'envelope' || hold === 'card' ? -sw * 0.8 : 0;
  return (
    <g transform={`translate(0 ${bob})`}>
      <ellipse cx={0} cy={1110 - bob} rx={150} ry={22} fill="#000" opacity={0.1} />
      {l.skirt ? (
        <>
          {leg(-34, sw * 0.4)}
          {leg(34, -sw * 0.4)}
          <path d="M-150 560 L150 560 L190 900 Q0 930 -190 900Z" fill={l.skirt} />
        </>
      ) : (
        <>
          {leg(-46, sw)}
          {leg(46, -sw)}
        </>
      )}
      {l.style === 'long' ? <HairBack l={l} /> : null}
      <rect x={-30} y={95} width={60} height={95} rx={18} fill={l.skin} />
      {/* bolsa de tela al hombro */}
      {tote ? <path d="M-120 200 L120 610" stroke="#D9C8B4" strokeWidth={12} /> : null}
      <path
        d="M-152 640 C-160 450 -170 260 -142 210 C-116 188 -88 182 -62 178 Q0 205 62 178 C88 182 116 188 142 210 C170 260 160 450 152 640Z"
        fill={l.sweater}
      />
      <path d="M-62 178 Q0 210 62 178 Q0 228 -62 178Z" fill={l.sweaterShade} />
      <path d="M-150 622 L150 622" stroke={l.sweaterShade} strokeWidth={16} strokeLinecap="round" />
      {l.style === 'long' ? (
        <g fill={l.hair}>
          <path d="M-110 140 C-124 220 -116 290 -98 340 C-122 330 -146 290 -146 230 C-146 190 -136 160 -110 140Z" />
          <path d="M110 140 C124 220 116 290 98 340 C122 330 146 290 146 230 C146 190 136 160 110 140Z" />
        </g>
      ) : null}
      {tote ? (
        <g transform="translate(150 600) rotate(-6)">
          <rect x={-70} y={-20} width={150} height={170} rx={10} fill="#EADCC8" />
          <path d="M-70 -20 L80 -20" stroke="#D9C8B4" strokeWidth={10} />
          <Sprig x={-10} y={130} scale={0.42} rot={10} />
        </g>
      ) : null}
      {/* brazo izquierdo (lado del espectador) */}
      <g transform={`rotate(${aL} -140 225)`}>
        {hold === 'bag' || hold === 'give' ? (
          <>
            {sleeve('M-140 225 C-170 330 -150 420 -60 440 L60 430')}
            {hand(70, 430)}
          </>
        ) : hold === 'receive' ? (
          <>
            {sleeve('M-140 225 C-176 330 -190 400 -240 430')}
            {hand(-262, 432)}
          </>
        ) : (
          <>
            {sleeve('M-140 225 C-168 330 -170 450 -166 560')}
            {hand(-166, 596)}
          </>
        )}
      </g>
      {/* brazo derecho */}
      <g transform={`rotate(${hold === 'free' ? sw * 0.8 : 0} 140 225)`}>
        {hold === 'envelope' || hold === 'card' ? (
          <>
            {sleeve('M140 225 C176 330 170 410 90 440')}
            {hand(70, 440)}
          </>
        ) : hold === 'bag' || hold === 'give' ? (
          <>
            {sleeve('M140 225 C176 330 200 420 250 430')}
            {hand(268, 432)}
          </>
        ) : hold === 'receive' ? (
          <>
            {sleeve('M140 225 C170 330 160 400 120 430')}
            {hand(100, 436)}
          </>
        ) : (
          <>
            {sleeve('M140 225 C168 330 170 450 166 560')}
            {hand(166, 596)}
          </>
        )}
      </g>
      {children}
      <g transform={`translate(0 ${headDrop * 10}) rotate(${headDrop * -3} 0 120)`}>
        <Head l={l} f={f} mood={mood} look={look} seed={seed} withBack={l.style !== 'long'} />
      </g>
    </g>
  );
};

// ───────────────────────── Papelería: sobre y tarjeta ─────────────────────────
export const Envelope: React.FC<{open?: number; w?: number}> = ({open = 0, w = 200}) => {
  const h = w * 0.62;
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="#F3E9DC" stroke="#E0D2C0" strokeWidth={3} />
      <path d={`M${-w / 2} ${-h / 2} L0 ${h * 0.08} L${w / 2} ${-h / 2}`} fill="none" stroke="#E0D2C0" strokeWidth={3} />
      <path d={`M${-w / 2} ${-h / 2} L0 ${-h / 2 - h * 0.55 * open} L${w / 2} ${-h / 2}Z`} fill="#EBDDCB" opacity={open > 0.05 ? 1 : 0} />
      <circle cx={0} cy={h * 0.08} r={w * 0.06} fill={C.plum} opacity={1 - open} />
    </g>
  );
};

/** Tarjeta de rechazo: «Lo sentimos…» + sello NO SELECCIONADA (stamp 0→1) */
export const Notice: React.FC<{stamp?: number; w?: number}> = ({stamp = 1, w = 640}) => {
  const h = w * 0.68;
  return (
    <g>
      <rect x={-w / 2 + 10} y={-h / 2 + 16} width={w} height={h} fill="#000" opacity={0.12} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={C.paper} />
      <text x={-w / 2 + 50} y={-h / 2 + 110} fontFamily={F.serif} fontStyle="italic" fontSize={w * 0.11} fill={C.brown}>
        Lo sentimos…
      </text>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={-w / 2 + 50} y={-h / 2 + 160 + i * 42} width={i === 2 ? w * 0.4 : w * 0.78} height={12} rx={6} fill="#E7DCD4" />
      ))}
      <g transform={`translate(${w * 0.12} ${h * 0.25}) rotate(-9) scale(${1.5 - 0.5 * stamp})`} opacity={stamp}>
        <rect x={-w * 0.37} y={-46} width={w * 0.74} height={92} rx={8} fill="none" stroke="#9C4F64" strokeWidth={7} />
        <text x={0} y={16} textAnchor="middle" fontFamily={F.sans} fontWeight={600} fontSize={w * 0.065} letterSpacing={4} fill="#9C4F64">
          NO SELECCIONADA
        </text>
      </g>
    </g>
  );
};

// ───────────────────────── Calle en capas ─────────────────────────
/** Calle al atardecer: 4 capas con parallax. pan desplaza las capas a distinta velocidad; glow 0..1 luz dorada. */
export const Street: React.FC<{f: number; pan?: number; glow?: number}> = ({f, pan = 0, glow = 0.5}) => {
  const facade = (x: number, w: number, h: number, c: string, i: number) => (
    <g key={i} transform={`translate(${x} ${1360 - h})`}>
      <rect width={w} height={h} fill={c} />
      <rect y={-14} width={w} height={18} fill="#000" opacity={0.08} />
      {Array.from({length: Math.floor((h - 360) / 150)}).map((_, r) =>
        [0.2, 0.6].map((k, j) => (
          <g key={`${r}-${j}`}>
            <path d={`M${w * k} ${142 + r * 150} L${w * k} ${78 + r * 150} A ${w * 0.11} ${w * 0.11} 0 0 1 ${w * (k + 0.22)} ${78 + r * 150} L${w * (k + 0.22)} ${142 + r * 150}Z`} fill="#FBEFE6" opacity={0.9} />
            <rect x={w * k + w * 0.105} y={60 + r * 150} width={4} height={82} fill={c} />
            <rect x={w * k - 8} y={140 + r * 150} width={w * 0.22 + 16} height={16} rx={4} fill="#B98F86" />
            {[0.2, 0.5, 0.8].map((q) => (
              <circle key={q} cx={w * k + w * 0.22 * q} cy={134 + r * 150} r={9} fill={(r + j) % 2 ? C.rose : C.sage} />
            ))}
          </g>
        ))
      )}
      {/* planta baja con arco y toldo */}
      <path d={`M${w * 0.12} ${h} L${w * 0.12} ${h - 200} A ${w * 0.38} ${w * 0.38} 0 0 1 ${w * 0.88} ${h - 200} L${w * 0.88} ${h}Z`} fill="#4E3A52" opacity={0.85} />
      <path d={`M${w * 0.16} ${h} L${w * 0.16} ${h - 196} A ${w * 0.34} ${w * 0.34} 0 0 1 ${w * 0.84} ${h - 196} L${w * 0.84} ${h}Z`} fill="#F6DDBF" opacity={0.55 + 0.35 * glow} />
      <path d={`M${w * 0.06} ${h - 330} L${w * 0.94} ${h - 330} L${w * 1.0} ${h - 260} L${w * 0.0} ${h - 260}Z`} fill={i % 2 ? C.rose : C.blush} />
      {Array.from({length: 6}).map((_, k) => (
        <path key={k} d={`M${(w / 6) * k} ${h - 260} q ${w / 12} 26 ${w / 6} 0`} fill={i % 2 ? C.rose : C.blush} />
      ))}
      {Array.from({length: 3}).map((_, k) => (
        <rect key={k} x={w * 0.06 + (w * 0.88 * (2 * k + 1)) / 6 - 10} y={h - 330} width={20} height={70} fill={C.paper} opacity={0.5} />
      ))}
    </g>
  );
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
      <defs>
        <linearGradient id="stsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B892B4" />
          <stop offset="0.55" stopColor="#F0C9C6" />
          <stop offset="1" stopColor="#FBE3C9" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1500} fill="url(#stsky)" />
      <circle cx={760} cy={720} r={120 + 20 * glow} fill="#FFF0D6" opacity={0.6 + 0.35 * glow} />
      {/* capa 1: siluetas lejanas */}
      <g transform={`translate(${pan * 0.15} 0)`} opacity={0.6}>
        {[[-200, 300], [60, 420], [300, 340], [560, 470], [820, 380], [1060, 440]].map(([x, h], i) => (
          <g key={i}>
            <rect x={x} y={1100 - h} width={260} height={h + 300} fill="#A884A6" />
            {i % 2 ? <path d={`M${x + 80} ${1100 - h} q 50 -80 100 0Z`} fill="#A884A6" /> : null}
          </g>
        ))}
      </g>
      {/* capa 2: fachadas con arcos y toldos */}
      <g transform={`translate(${pan * 0.45} 0)`}>
        {[
          [-420, 380, 760, '#E8CFC8'],
          [-40, 360, 860, '#F1DCD2'],
          [320, 400, 720, '#E3C4CC'],
          [720, 380, 900, '#EFD6C6'],
          [1100, 360, 780, '#E8CFC8'],
        ].map(([x, w, h, c], i) => facade(x as number, w as number, h as number, c as string, i))}
      </g>
      {/* acera y calzada */}
      <rect y={1360} width={1080} height={560} fill="#D9C3B8" />
      <rect y={1360} width={1080} height={24} fill="#C9B0A6" />
      <g transform={`translate(${(pan * 0.9) % 180} 0)`} opacity={0.5}>
        {Array.from({length: 9}).map((_, i) => (
          <path key={i} d={`M${-180 + i * 180} 1384 L${-260 + i * 180} 1920`} stroke="#C7AFA4" strokeWidth={4} />
        ))}
      </g>
      {/* capa 4: farol y macetas en primer plano */}
      <g transform={`translate(${pan * 1.4} 0)`}>
        <g transform="translate(980 0)">
          <rect x={-10} y={900} width={20} height={760} fill="#4E3A52" />
          <path d="M-46 900 L46 900 L30 820 L-30 820Z" fill="#4E3A52" />
          <rect x={-28} y={828} width={56} height={66} fill="#FFE7BE" opacity={0.7 + 0.3 * glow} />
          <circle cx={0} cy={860} r={90} fill="#FFE7BE" opacity={0.18 * (0.5 + glow)} />
        </g>
        <g transform="translate(-30 1700)">
          <rect x={-90} y={-30} width={200} height={160} rx={14} fill="#C9A27A" />
          {[-60, -20, 20, 60, 90].map((x, i) => (
            <ellipse key={i} cx={x} cy={-40 - (i % 2) * 30} rx={40} ry={56} fill={i % 2 ? C.sage : '#7D8C70'} transform={`rotate(${Math.sin(f / 30 + i) * 3} ${x} 0)`} />
          ))}
          {[-50, 10, 70].map((x, i) => (
            <circle key={i} cx={x} cy={-90 - i * 10} r={16} fill={C.rose} />
          ))}
        </g>
      </g>
    </svg>
  );
};

// ───────────────────────── Casa romana alquilada (Hechos 28) ─────────────────────────
/** Habitación sencilla del siglo I: estuco con franjas pintadas, vigas, baldosas, ventana y vano en arco al patio. */
export const RomanRoom: React.FC<{f: number; light?: number}> = ({f, light = 1}) => {
  const sway = Math.sin(f / 40) * 12;
  return (
    <g>
      <rect width={1080} height={1920} fill="#EADBC6" />
      {/* franjas pintadas (zócalo y friso) */}
      <rect y={1150} width={1080} height={260} fill="#B98576" />
      <rect y={1140} width={1080} height={14} fill="#8E5E58" />
      <rect y={300} width={1080} height={40} fill="#C9A27A" />
      {[120, 420, 720].map((x) => (
        <rect key={x} x={x} y={1180} width={220} height={200} fill="none" stroke="#E2C4B0" strokeWidth={5} opacity={0.7} />
      ))}
      {/* vigas */}
      <rect width={1080} height={240} fill="#7E5F4E" />
      {[60, 300, 540, 780, 1020].map((x) => (
        <rect key={x} x={x - 30} y={0} width={60} height={250} fill="#6A4D3F" />
      ))}
      {/* vano en arco al patio */}
      <g transform="translate(70 0)">
        <path d="M0 1410 L0 640 A 190 190 0 0 1 380 640 L380 1410Z" fill="#F5E2C8" />
        <rect x={0} y={900} width={380} height={510} fill="#E9D3B2" />
        {[60, 320].map((x) => (
          <g key={x}>
            <rect x={x - 22} y={720} width={44} height={560} fill="#FBF1E1" />
            <rect x={x - 34} y={700} width={68} height={26} fill="#EADBC6" />
          </g>
        ))}
        <ellipse cx={190} cy={1240} rx={70} ry={26} fill="#9DB4B1" />
        <g transform="translate(330 1250)">
          <path d="M-40 0 L40 0 L30 70 L-30 70Z" fill="#B98576" />
          {[-30, 0, 30].map((x) => (
            <circle key={x} cx={x} cy={-20 - Math.abs(x) * -0.3} r={34} fill={C.sage} />
          ))}
        </g>
        <path d="M0 1410 L0 640 A 190 190 0 0 1 380 640 L380 1410" fill="none" stroke="#D2B79A" strokeWidth={26} />
      </g>
      {/* ventana con luz cálida */}
      <g transform="translate(640 470)">
        <rect x={-10} y={-10} width={300} height={330} fill="#8E6A55" />
        <rect x={0} y={0} width={280} height={310} fill="#FFE9C4" />
        <rect x={0} y={0} width={280} height={310} fill="#FFF7E6" opacity={0.5 * light} />
        <rect x={132} y={0} width={16} height={310} fill="#8E6A55" />
        <path d="M-70 -10 L-10 -10 L-10 320 L-70 300Z" fill="#9A7560" />
      </g>
      {/* haz de luz que se mueve lentamente */}
      <polygon points={`${650 + sway},780 ${920 + sway},780 ${720 + sway * 2},1920 ${240 + sway * 2},1920`} fill="#FFF0D0" opacity={0.28 * light} />
      {/* baldosas */}
      <rect y={1410} width={1080} height={510} fill="#C99A72" />
      {Array.from({length: 7}).map((_, r) =>
        Array.from({length: 9}).map((_, c) => (
          <rect key={`${r}-${c}`} x={-60 + c * 140 + (r % 2) * 70} y={1410 + r * 76} width={136} height={72} fill={(r + c) % 3 ? '#C38F68' : '#CFA27C'} />
        ))
      )}
      {Array.from({length: 4}).map((_, i) => {
        const p = ((f * 0.6 + i * 90) % 360) / 360;
        return <circle key={i} cx={680 + i * 40 + Math.sin(f / 20 + i) * 20} cy={900 + p * 700} r={4} fill="#FFF7E6" opacity={0.6 * Math.sin(p * Math.PI) * light} />;
      })}
    </g>
  );
};

/** Cadena entre dos puntos (eslabones a lo largo de una curva que cuelga) */
export const Chain: React.FC<{x1: number; y1: number; x2: number; y2: number; sag?: number; s?: number}> = ({x1, y1, x2, y2, sag = 160, s = 1}) => {
  const N = Math.max(8, Math.round(Math.hypot(x2 - x1, y2 - y1) / (26 * s)));
  const cx = (x1 + x2) / 2;
  const cy = Math.max(y1, y2) + sag;
  const links = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2;
    const dx = 2 * (1 - t) * (cx - x1) + 2 * t * (x2 - cx);
    const dy = 2 * (1 - t) * (cy - y1) + 2 * t * (y2 - cy);
    const a = (Math.atan2(dy, dx) * 180) / Math.PI;
    links.push(
      <ellipse key={i} cx={x} cy={y} rx={15 * s} ry={(i % 2 ? 5 : 9) * s} fill="none" stroke="#6F6670" strokeWidth={5 * s} transform={`rotate(${a} ${x} ${y})`} />
    );
  }
  return (
    <g>
      <g transform="translate(3 5)" opacity={0.15}>
        {links}
      </g>
      {links}
    </g>
  );
};

/** Pablo sentado escribiendo (detrás de la mesa). Origen en el centro de la cara. write: ciclo de la mano. */
export const PabloWriting: React.FC<{f: number; write?: boolean}> = ({f, write = true}) => {
  const l = PABLO;
  const wx = write ? Math.sin(f / 2.4) * 16 + ((f % 48) / 48) * 70 : 0;
  const wy = write ? Math.abs(Math.sin(f / 2.4)) * -10 + Math.sin(f / 9) * 4 : 0;
  return (
    <g>
      <HairBack l={l} />
      <rect x={-32} y={95} width={64} height={95} rx={18} fill={l.skin} />
      <path d="M-170 640 C-190 420 -180 260 -150 210 C-120 188 -88 182 -62 178 Q0 205 62 178 C88 182 120 188 150 210 C180 260 190 420 170 640Z" fill={l.sweater} />
      <path d="M-62 178 Q0 214 62 178 Q0 232 -62 178Z" fill={l.sweaterShade} />
      {/* manto sobre el hombro izquierdo */}
      <path d="M-175 640 C-190 420 -186 260 -150 210 C-110 186 -76 186 -50 200 C-10 260 40 360 70 460 C90 540 100 600 110 640Z" fill="#9C7E70" />
      <path d="M-120 240 C-80 300 -40 380 -10 470 M-150 330 C-120 400 -90 480 -70 560" stroke="#86695C" strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* brazo que escribe (derecho del espectador) */}
      <path d={`M150 230 C190 330 200 420 ${140 + wx} ${500 + wy}`} stroke={l.sweater} strokeWidth={70} fill="none" strokeLinecap="round" />
      <g transform={`translate(${118 + wx} ${510 + wy})`}>
        <ellipse cx={0} cy={0} rx={30} ry={24} fill={l.skin} />
        <path d="M-14 -6 L44 -62" stroke="#5A4234" strokeWidth={6} strokeLinecap="round" />
        <path d="M-22 4 L-6 -10" stroke={l.skinShade} strokeWidth={4} strokeLinecap="round" />
      </g>
      {/* brazo izquierdo apoyado, con grillete */}
      <path d="M-150 230 C-190 330 -200 430 -120 500" stroke={l.sweater} strokeWidth={70} fill="none" strokeLinecap="round" />
      <ellipse cx={-96} cy={512} rx={32} ry={22} fill={l.skin} />
      <rect x={-136} y={482} width={22} height={56} rx={6} fill="#6F6670" transform="rotate(20 -125 510)" />
      <Head l={l} f={f} mood="soft" look={[4, 8]} seed={7} withBack={false} />
    </g>
  );
};

/** Soldado romano de guardia, de pie. Origen en el centro de la cara; pies en y≈1120. */
export const Soldier: React.FC<{f: number}> = ({f}) => {
  const l = SOLDADO;
  return (
    <g>
      <ellipse cx={0} cy={1112} rx={150} ry={22} fill="#000" opacity={0.12} />
      {/* lanza */}
      <rect x={196} y={-260} width={14} height={1370} fill="#7E5F4E" />
      <path d="M190 -260 L203 -350 L216 -260Z" fill="#9A9AA6" />
      {/* piernas con sandalias */}
      {[-46, 46].map((x) => (
        <g key={x}>
          <rect x={x - 34} y={760} width={68} height={330} rx={30} fill={l.skin} />
          {[880, 940, 1000, 1050].map((y) => (
            <rect key={y} x={x - 36} y={y} width={72} height={9} rx={4} fill="#6A4D3F" />
          ))}
          <ellipse cx={x + 4} cy={1090} rx={48} ry={20} fill="#6A4D3F" />
        </g>
      ))}
      <HairBack l={l} />
      <rect x={-32} y={95} width={64} height={95} rx={18} fill={l.skin} />
      {/* túnica corta */}
      <path d="M-150 800 C-160 500 -170 260 -142 210 C-116 188 -88 182 -62 178 Q0 205 62 178 C88 182 116 188 142 210 C170 260 160 500 150 800 Q0 830 -150 800Z" fill={l.sweater} />
      <path d="M-62 178 Q0 210 62 178 Q0 228 -62 178Z" fill={l.sweaterShade} />
      {/* cinturón militar */}
      <rect x={-152} y={560} width={304} height={40} rx={8} fill="#6A4D3F" />
      {[-110, -60, -10, 40, 90].map((x) => (
        <rect key={x} x={x} y={568} width={26} height={24} rx={4} fill="#B9A27A" />
      ))}
      {[-40, -14, 12].map((x) => (
        <rect key={x} x={x} y={600} width={12} height={110} fill="#6A4D3F" />
      ))}
      {/* capa sobre el hombro */}
      <path d="M-150 220 C-210 320 -220 560 -200 780 L-130 790 C-140 560 -120 360 -60 250Z" fill="#7A3E4A" />
      {/* brazos */}
      <path d="M140 225 C176 320 190 360 200 360" stroke={l.sweater} strokeWidth={64} fill="none" strokeLinecap="round" />
      <path d="M190 360 L206 360" stroke={l.skin} strokeWidth={48} strokeLinecap="round" />
      <ellipse cx={203} cy={360} rx={26} ry={30} fill={l.skin} />
      <path d="M-140 225 C-170 330 -172 450 -150 540" stroke={l.sweater} strokeWidth={64} fill="none" strokeLinecap="round" />
      <path d="M-150 540 L-146 610" stroke={l.skin} strokeWidth={48} strokeLinecap="round" />
      <ellipse cx={-146} cy={630} rx={26} ry={30} fill={l.skin} />
      <rect x={-170} y={588} width={48} height={22} rx={6} fill="#6F6670" />
      <Head l={l} f={f} mood="neutral" look={[-6, 4]} seed={23} withBack={false} />
    </g>
  );
};

/** Mesa sencilla con papiro, tintero y cálamo de repuesto (vista desde enfrente). */
export const Table: React.FC<{w?: number}> = ({w = 760}) => (
  <g>
    <rect x={-w / 2} y={0} width={w} height={40} rx={6} fill="#8A6A55" />
    <rect x={-w / 2 + 40} y={40} width={30} height={420} fill="#6A4D3F" />
    <rect x={w / 2 - 70} y={40} width={30} height={420} fill="#6A4D3F" />
    <rect x={-w / 2} y={40} width={w} height={20} fill="#000" opacity={0.1} />
    <path d={`M${-w * 0.12} -6 L${w * 0.34} -6 L${w * 0.36} 8 L${-w * 0.1} 8Z`} fill="#E9D7B0" />
    <g transform={`translate(${-w * 0.3} -30)`}>
      <ellipse cx={0} cy={34} rx={34} ry={10} fill="#000" opacity={0.15} />
      <path d="M-26 34 L-30 -4 Q0 -14 30 -4 L26 34Z" fill="#5A4652" />
      <ellipse cx={0} cy={-4} rx={30} ry={8} fill="#2B1E26" />
    </g>
  </g>
);

/** Papiro / pergamino antiguo en primer plano: bordes rotos, tono envejecido, manchas y fibras sutiles. */
export const Papyrus: React.FC<{w?: number; h?: number}> = ({w = 940, h = 1160}) => {
  const edge: string[] = [];
  const jit = (i: number, k: number) => Math.sin(i * 12.9898 + k * 78.233) * 0.5 + Math.sin(i * 4.1 + k) * 0.5;
  const P = 26;
  for (let i = 0; i <= P; i++) edge.push(`${-w / 2 + (w * i) / P},${-h / 2 + jit(i, 1) * 10}`);
  for (let i = 0; i <= P; i++) edge.push(`${w / 2 + jit(i, 2) * 9},${-h / 2 + (h * i) / P}`);
  for (let i = P; i >= 0; i--) edge.push(`${-w / 2 + (w * i) / P},${h / 2 + jit(i, 3) * 12}`);
  for (let i = P; i >= 0; i--) edge.push(`${-w / 2 + jit(i, 4) * 9},${-h / 2 + (h * i) / P}`);
  const pts = edge.join(' ');
  return (
    <g>
      <defs>
        <radialGradient id="pap-age" cx="50%" cy="45%" r="70%">
          <stop offset="0" stopColor="#EED9AE" />
          <stop offset="0.65" stopColor="#E2C896" />
          <stop offset="1" stopColor="#C9A56E" />
        </radialGradient>
      </defs>
      <polygon points={pts} fill="#000" opacity={0.2} transform="translate(16 24)" />
      <polygon points={pts} fill="url(#pap-age)" />
      {Array.from({length: 22}).map((_, i) => (
        <path
          key={`f${i}`}
          d={`M${-w / 2 + 10} ${-h / 2 + 30 + i * (h / 22)} C ${-w / 6} ${-h / 2 + 24 + i * (h / 22) + jit(i, 5) * 6}, ${w / 6} ${-h / 2 + 36 + i * (h / 22) + jit(i, 6) * 6}, ${w / 2 - 10} ${-h / 2 + 30 + i * (h / 22)}`}
          stroke="#B8945E"
          strokeWidth={1.5 + (i % 3)}
          fill="none"
          opacity={0.1 + (i % 4) * 0.03}
        />
      ))}
      {Array.from({length: 5}).map((_, i) => (
        <rect key={`v${i}`} x={-w / 2 + 120 + i * 170 + jit(i, 7) * 30} y={-h / 2 + 8} width={2} height={h - 16} fill="#B8945E" opacity={0.06} />
      ))}
      {[[-260, -300, 120, 70], [240, 180, 160, 90], [-120, 380, 200, 60], [330, -420, 90, 60], [-380, 120, 70, 110]].map(([x, y, rx, ry], i) => (
        <ellipse key={`m${i}`} cx={x} cy={y} rx={rx} ry={ry} fill="#A9824F" opacity={0.08 + (i % 2) * 0.04} />
      ))}
      <polygon points={pts} fill="none" stroke="#A07A4E" strokeWidth={14} opacity={0.28} />
    </g>
  );
};

// ───────────────────────── Cocina por la mañana ─────────────────────────
export const Kitchen: React.FC<{f: number; mood?: Mood}> = ({f, mood = 'soft'}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
    <rect width={1080} height={1920} fill="#F4E6DA" />
    {/* ventana en arco */}
    <g transform="translate(560 260)">
      <path d="M0 760 L0 230 A 230 230 0 0 1 460 230 L460 760Z" fill="#FFF3DE" />
      <path d="M0 760 L0 230 A 230 230 0 0 1 460 230 L460 760Z" fill="none" stroke={C.paper} strokeWidth={30} />
      <rect x={222} y={0} width={16} height={760} fill={C.paper} />
      <rect x={0} y={420} width={460} height={14} fill={C.paper} />
      <circle cx={330} cy={300} r={70} fill="#FFE2B0" opacity={0.8} />
      <path d="M0 640 Q120 600 240 630 T460 610 L460 760 L0 760Z" fill="#C9D2BE" />
    </g>
    <polygon points="560,1020 1020,1020 1080,1920 300,1920" fill="#FFF4DE" opacity={0.35} />
    {/* estante con plantas */}
    <rect x={60} y={620} width={380} height={20} fill="#C9A27A" />
    {[110, 230, 360].map((x, i) => (
      <g key={x} transform={`translate(${x} 620)`}>
        <path d="M-34 0 L34 0 L28 -64 L-28 -64Z" fill={i === 1 ? C.rose : '#E8CFC0'} />
        {[-30, 0, 30].map((r) => (
          <ellipse key={r} cx={0} cy={-110} rx={16} ry={48} fill={C.sage} transform={`rotate(${r + Math.sin(f / 30 + i) * 3} 0 -64)`} />
        ))}
      </g>
    ))}
    {/* protagonista con su taza (parte superior; la encimera la cubre) */}
    <g transform="translate(360 760) scale(1.05)">
      <Seated l={PROTA} f={f} mood={mood} look={[7, -5]} tilt={4} mug="#FFFCFA" />
    </g>
    {Array.from({length: 3}).map((_, i) => {
      const p = ((f + i * 14) % 42) / 42;
      return (
        <path key={i} d={`M${335 + i * 26} 1180 c -14 -20 14 -40 0 -60`} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.75 * Math.sin(p * Math.PI)} transform={`translate(0 ${-p * 40})`} />
      );
    })}
    {/* encimera */}
    <rect x={0} y={1390} width={1080} height={60} fill="#E8D8C8" />
    <rect x={0} y={1450} width={1080} height={470} fill="#C9A7C5" />
    {[0, 270, 540, 810].map((x) => (
      <rect key={x} x={x + 20} y={1490} width={230} height={380} rx={10} fill="#BE98BA" />
    ))}
    {/* frasco con flores, pan y cafetera */}
    <g transform="translate(830 1390)">
      <rect x={-40} y={-120} width={80} height={120} rx={14} fill="#DDEBEA" opacity={0.85} />
      {[-30, 0, 30].map((x, i) => (
        <g key={i}>
          <path d={`M${x / 2} -110 L${x} -220`} stroke="#7D8C70" strokeWidth={6} />
          <circle cx={x} cy={-230} r={26} fill={[C.rose, C.blush, '#F4D9A6'][i]} />
          <circle cx={x} cy={-230} r={9} fill={C.gold} />
        </g>
      ))}
    </g>
    <g transform="translate(640 1390)">
      <ellipse cx={0} cy={-44} rx={110} ry={48} fill="#D9A76E" />
      {[-50, 0, 50].map((x) => (
        <path key={x} d={`M${x - 16} -70 L${x + 16} -40`} stroke="#B8854F" strokeWidth={6} strokeLinecap="round" />
      ))}
    </g>
    <g transform="translate(120 1390)">
      <path d="M-50 0 L-40 -150 L40 -150 L50 0Z" fill="#5A4652" />
      <path d="M40 -120 C90 -120 90 -40 46 -40" stroke="#5A4652" strokeWidth={12} fill="none" />
      <rect x={-46} y={-170} width={92} height={24} rx={8} fill="#6E5A68" />
    </g>
  </svg>
);

// ───────────────────────── Mesa comunitaria ─────────────────────────
export const Community: React.FC<{f: number; give?: number}> = ({f, give = 0}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
    <rect width={1080} height={1920} fill="#F3E3D6" />
    <rect y={1240} width={1080} height={680} fill="#E3CDBE" />
    {/* muro con ventanales en arco */}
    {[90, 420, 750].map((x) => (
      <g key={x}>
        <path d={`M${x} 1000 L${x} 520 A 120 120 0 0 1 ${x + 240} 520 L${x + 240} 1000Z`} fill="#FBEFE2" />
        <path d={`M${x} 1000 L${x} 520 A 120 120 0 0 1 ${x + 240} 520 L${x + 240} 1000`} fill="none" stroke="#E5CDBB" strokeWidth={14} />
      </g>
    ))}
    {/* banderines de papel */}
    {[0, 1].map((row) => (
      <g key={row}>
        <path d={`M-20 ${300 + row * 120} Q540 ${420 + row * 120} 1100 ${300 + row * 120}`} stroke="#B48FAD" strokeWidth={3} fill="none" />
        {Array.from({length: 11}).map((_, i) => {
          const t = i / 10;
          const x = -20 + t * 1120;
          const y = 300 + row * 120 + 4 * 120 * t * (1 - t) * 1.0;
          return <path key={i} d={`M${x - 34} ${y} L${x + 34} ${y} L${x} ${y + 70}Z`} fill={[C.rose, C.blush, C.gold, C.sage, '#E9C2CE'][(i + row * 2) % 5]} transform={`rotate(${Math.sin(f / 18 + i) * 4} ${x} ${y})`} />;
        })}
      </g>
    ))}
    {/* personajes */}
    <g transform="translate(300 860) scale(0.78)">
      <Walker l={PROTA} f={f} mood="smile" look={[8, 2]} hold="give" />
    </g>
    <g transform="translate(820 890) scale(0.74)">
      <Walker l={SENORA} f={f} mood="smile" look={[-8, 2]} hold="receive" seed={40} />
    </g>
    {/* bolsa de víveres entre las dos */}
    <g transform={`translate(${520 + give * 90} ${1290 - Math.sin(give * Math.PI) * 30})`}>
      <path d="M-80 -110 L80 -110 L96 110 L-96 110Z" fill="#C9A27A" />
      <path d="M-80 -110 L-60 -140 L60 -140 L80 -110Z" fill="#B98F68" />
      <circle cx={-30} cy={-150} r={30} fill="#D96B6B" />
      <path d="M20 -200 L40 -120" stroke="#7D8C70" strokeWidth={22} strokeLinecap="round" />
      <ellipse cx={46} cy={-160} rx={42} ry={22} fill="#E8B866" transform="rotate(-30 46 -160)" />
    </g>
    {/* mesa con mantel */}
    <rect x={0} y={1400} width={1080} height={46} fill="#F7EBDD" />
    <path d={`M0 1446 ${Array.from({length: 13}).map((_, i) => `Q${i * 90 + 45} 1490 ${(i + 1) * 90} 1446`).join(' ')} L1080 1760 L0 1760Z`} fill={C.blush} />
    <rect x={0} y={1760} width={1080} height={160} fill="#D9BFB4" />
    {/* cajas con víveres */}
    {[[130, 1400], [950, 1400]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        <rect x={-110} y={-110} width={220} height={110} fill="#C49E70" />
        {[-70, -25, 20, 65].map((cx, j) => (
          <circle key={j} cx={cx} cy={-120} r={26} fill={i ? '#E8B866' : '#D96B6B'} />
        ))}
      </g>
    ))}
  </svg>
);

// ───────────────────────── Oración nocturna con Biblia abierta ─────────────────────────
export const PrayerRoom: React.FC<{f: number}> = ({f}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
    <rect width={1080} height={1920} fill="#3A2E4C" />
    {/* ventana nocturna con cortinas */}
    <g transform="translate(120 240)">
      <rect x={0} y={0} width={840} height={760} rx={10} fill="#2B2340" />
      <circle cx={620} cy={200} r={60} fill="#F3E9D6" />
      <circle cx={646} cy={186} r={56} fill="#2B2340" />
      {[[120, 120], [260, 300], [480, 90], [740, 420], [380, 520], [160, 600]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={4} fill="#F3E9D6" opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 15 + i))} />
      ))}
      <rect x={412} y={0} width={16} height={760} fill="#4A3B5E" />
      <rect x={0} y={372} width={840} height={16} fill="#4A3B5E" />
    </g>
    <path d="M60 180 L230 180 C220 500 200 800 240 1080 L60 1080Z" fill="#8E6A92" />
    <path d="M1020 180 L850 180 C860 500 880 800 840 1080 L1020 1080Z" fill="#8E6A92" />
    {/* banco junto a la ventana */}
    <rect x={40} y={1300} width={1000} height={120} rx={20} fill="#6E5480" />
    <rect x={40} y={1420} width={1000} height={500} fill="#2E243C" />
    {/* lámpara cálida */}
    <g transform="translate(900 1150)">
      <rect x={-10} y={0} width={20} height={150} fill="#5A4652" />
      <path d="M-80 0 L80 0 L50 -110 L-50 -110Z" fill="#F4D9A6" />
    </g>
    <defs>
      <radialGradient id="lampglow">
        <stop offset="0" stopColor="#FFE2B4" stopOpacity={0.5} />
        <stop offset="1" stopColor="#FFE2B4" stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={800} cy={1180} r={620} fill="url(#lampglow)" />
    <g transform="translate(520 880) scale(0.95)">
      <Seated l={PROTA} f={f} mood="soft" look={[3, -8]} tilt={3} hold="bible" />
    </g>
  </svg>
);

// ───────────────────────── Jardín con arcos ─────────────────────────
export const Garden: React.FC<{f: number; walkY?: number; near?: number; amp?: number}> = ({f, walkY = 0, near = 0, amp = 0.7}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
    <defs>
      <linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#E7C9D6" />
        <stop offset="1" stopColor="#FCEBD6" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#gsky)" />
    <circle cx={540} cy={700} r={180} fill="#FFF3DC" opacity={0.85} />
    {/* arcos lejanos */}
    {[-1, 0, 1].map((k) => {
      const x = 540 + k * 330;
      return (
        <g key={k} opacity={0.75}>
          <path d={`M${x - 150} 1250 L${x - 150} 820 A 150 150 0 0 1 ${x + 150} 820 L${x + 150} 1250`} fill="none" stroke="#E8D6C4" strokeWidth={46} />
        </g>
      );
    })}
    <rect y={1180} width={1080} height={740} fill="#B9C2A6" />
    <path d="M420 1180 L660 1180 L1000 1920 L80 1920Z" fill="#EBDCC8" />
    {Array.from({length: 8}).map((_, i) => (
      <path key={i} d={`M${430 - i * 46} ${1200 + i * 92} L${650 + i * 46} ${1200 + i * 92}`} stroke="#DCC9B2" strokeWidth={3} />
    ))}
    {/* setos */}
    <rect x={0} y={1160} width={360} height={110} rx={40} fill={C.sage} />
    <rect x={720} y={1160} width={360} height={110} rx={40} fill={C.sage} />
    {/* amigas caminando hacia la cámara */}
    <g transform={`translate(0 ${walkY})`}>
      <g transform={`translate(${330 - near * 40} ${1170 + near * 60}) scale(${0.42 * (1 + 0.3 * near)})`}>
        <Walker l={AMIGA1} f={f} walk={amp} phase={10} mood="laugh" look={[6, 0]} seed={31} />
      </g>
      <g transform={`translate(${750 + near * 40} ${1170 + near * 60}) scale(${0.42 * (1 + 0.3 * near)})`}>
        <Walker l={AMIGA2} f={f} walk={amp} phase={4} mood="smile" look={[-6, 0]} seed={57} />
      </g>
      <g transform={`translate(540 ${1185 + near * 70}) scale(${0.44 * (1 + 0.3 * near)})`}>
        <Walker l={PROTA} f={f} walk={amp} mood="smile" look={[0, -2]} />
      </g>
    </g>
    {/* arcos cercanos con rosales trepadores */}
    {[0, 1].map((k) => {
      const x = k ? 1020 : 60;
      return (
        <g key={k}>
          <rect x={x - 60} y={500} width={120} height={1420} fill="#EADBC8" />
          <rect x={x - 60} y={500} width={120} height={1420} fill="#000" opacity={0.05} />
          {Array.from({length: 9}).map((_, i) => (
            <g key={i}>
              <ellipse cx={x + Math.sin(i * 1.7) * 50} cy={560 + i * 120} rx={46} ry={26} fill={i % 2 ? C.sage : '#7D8C70'} />
              <circle cx={x + Math.cos(i * 1.3) * 50} cy={590 + i * 120} r={22} fill={i % 3 ? C.rose : '#E9C2CE'} />
              <circle cx={x + Math.cos(i * 1.3) * 50} cy={590 + i * 120} r={8} fill="#B07EA6" />
            </g>
          ))}
        </g>
      );
    })}
    <path d="M60 520 A 480 300 0 0 1 1020 520" fill="none" stroke="#EADBC8" strokeWidth={90} />
    {Array.from({length: 10}).map((_, i) => {
      const t = i / 9;
      const x = 60 + t * 960;
      const y = 520 - Math.sin(t * Math.PI) * 300;
      return <circle key={i} cx={x} cy={y} r={26} fill={i % 2 ? C.rose : '#E9C2CE'} />;
    })}
    {/* pétalos */}
    {Array.from({length: 10}).map((_, i) => {
      const p = ((f * 1.2 + i * 70) % 700) / 700;
      return <ellipse key={i} cx={(i * 113) % 1080 + Math.sin(f / 20 + i) * 40} cy={300 + p * 1500} rx={10} ry={6} fill={C.rose} opacity={0.8 * Math.sin(p * Math.PI)} transform={`rotate(${f * 3 + i * 40} ${(i * 113) % 1080} ${300 + p * 1500})`} />;
    })}
  </svg>
);

// ───────────────────────── Arco de papel del gancho ─────────────────────────
export const PaperArch: React.FC<{grow?: number}> = ({grow = 1}) => {
  const layer = (inset: number, c: string, sh: number) => (
    <path
      d={`M${120 + inset} 1720 L${120 + inset} ${760 + inset} A ${420 - inset} ${420 - inset} 0 0 1 ${960 - inset} ${760 + inset} L${960 - inset} 1720Z`}
      fill={c}
      style={{filter: `drop-shadow(0 ${sh}px ${sh * 1.4}px rgba(62,41,67,0.22))`}}
    />
  );
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(540 1720) scale(${grow}) translate(-540 -1720)`}>
        {layer(0, C.rose, 10)}
        {layer(40, C.blush, 8)}
        {layer(84, C.paper, 6)}
        <Sprig x={170} y={1700} scale={1.4} rot={-14} grow={grow} />
        <Sprig x={900} y={1700} scale={1.1} rot={196} grow={grow} color="#9EAB90" />
      </g>
    </svg>
  );
};

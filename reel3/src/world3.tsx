import React from 'react';
import {interpolateColors} from 'remotion';
import {AMIGA1, AMIGA2, Bust, Look, Mood, PROTA, Seated} from './char';
import {C, F} from './lib';
import {Sprig} from './props';
import {PABLO, SENORA, Walker} from './world';

/*
 * Universo propio del Reel 3 (v4): «la estación de la espera».
 * Ningún escenario se comparte con el video anterior de contentamiento:
 * andén con tren, tablero de salidas, Roma de noche, la mano de Pablo, rollo de pergamino,
 * taller de alfarería, puesto de flores, porche nocturno, manta bajo las estrellas y playa al amanecer.
 * Personajes: los mismos de la serie (PROTA, amigas, señora, Pablo) para conservar la identidad.
 */

const SVG: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
    {bg ? <rect width={1080} height={1920} fill={bg} /> : null}
    {children}
  </svg>
);
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// ═════════════════════════ ESTACIÓN ═════════════════════════
const TRAIN_Y = 820;
/** Vagón con ventanas iluminadas y pasajeros en silueta. x = borde izquierdo del convoy. */
const Train: React.FC<{x: number; blur?: number}> = ({x, blur = 0}) => {
  const cars = 3;
  const W = 1300;
  return (
    <g transform={`translate(${x} ${TRAIN_Y})`}>
      {Array.from({length: cars}).map((_, c) => (
        <g key={c} transform={`translate(${c * (W + 30)} 0)`}>
          <rect width={W} height={430} rx={60} fill="#6E4C78" />
          <rect y={300} width={W} height={36} fill={C.gold} opacity={0.85} />
          <rect y={350} width={W} height={80} fill="#5A3D63" />
          {Array.from({length: 5}).map((_, k) => {
            const wx = 70 + k * 245;
            const who = (c * 5 + k) % 3;
            return (
              <g key={k}>
                <rect x={wx} y={70} width={190} height={190} rx={26} fill="#FFE6C2" />
                {who !== 2 ? (
                  <g fill="#8A6A8E" opacity={0.85}>
                    <circle cx={wx + 70 + who * 40} cy={150} r={34} />
                    <path d={`M${wx + 20 + who * 40} 262 C${wx + 26 + who * 40} 200 ${wx + 114 + who * 40} 200 ${wx + 120 + who * 40} 262Z`} />
                  </g>
                ) : (
                  <g>
                    {/* globo y gorro: celebraciones que «avanzan» */}
                    <path d={`M${wx + 120} 180 L${wx + 110} 262`} stroke="#8A6A8E" strokeWidth={3} />
                    <ellipse cx={wx + 120} cy={150} rx={30} ry={36} fill={C.rose} />
                  </g>
                )}
              </g>
            );
          })}
          <rect x={W / 2 - 40} y={60} width={80} height={290} rx={10} fill="#5A3D63" />
        </g>
      ))}
      {blur > 0
        ? Array.from({length: 10}).map((_, i) => (
            <rect key={i} x={-400 + rnd(i) * 3600} y={30 + rnd(i + 9) * 380} width={300 + rnd(i + 3) * 400} height={5} rx={3} fill="#FFF3E4" opacity={0.5 * blur} />
          ))
        : null}
    </g>
  );
};

/** Árbol tras la valla que cambia de estación (0 primavera · 1 verano · 2 otoño · 3 invierno) */
const SeasonTree: React.FC<{f: number; season: number; x: number; y: number}> = ({f, season, x, y}) => {
  const s = ((season % 4) + 4) % 4;
  const col = interpolateColors(s, [0, 1, 2, 3, 4], ['#F2C6D6', '#9AAA8A', '#DE9C5E', '#DE9C5E', '#F2C6D6']);
  const leaf = s < 2.6 ? 1 : s < 3.2 ? 1 - (s - 2.6) / 0.6 : s > 3.7 ? (s - 3.7) / 0.3 : 0;
  const snow = s > 2.9 && s < 3.9 ? Math.min(1, (s - 2.9) / 0.3, (3.9 - s) / 0.2) : 0;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-26 0 L-16 -330 L16 -330 L26 0Z" fill="#7A5A62" />
      <path d="M-6 -250 L-120 -390 M4 -280 L110 -420 M0 -330 L-30 -470" stroke="#7A5A62" strokeWidth={18} strokeLinecap="round" />
      <g opacity={leaf}>
        {[[-120, -420, 120], [100, -450, 130], [-10, -520, 140], [-170, -330, 90], [170, -350, 95], [10, -380, 120]].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={col} opacity={0.92} />
        ))}
      </g>
      {snow > 0 ? <path d="M-140 -398 L-110 -390 M90 -428 L120 -420 M-40 -474 L-20 -470" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" opacity={snow} /> : null}
      {/* lo que cae: pétalos, hojas o nieve */}
      {Array.from({length: 14}).map((_, i) => {
        const p = ((f * 0.006 + rnd(i)) % 1);
        const px = -260 + rnd(i + 20) * 520 + Math.sin(f / 18 + i) * 30;
        const py = -560 + p * 760;
        const kind = s < 0.8 || s > 3.8 ? 'petal' : s > 1.6 && s < 2.9 ? 'leaf' : snow > 0.2 ? 'snow' : null;
        if (!kind) return null;
        return kind === 'snow' ? (
          <circle key={i} cx={px} cy={py} r={7} fill="#FFFFFF" opacity={0.9} />
        ) : (
          <ellipse key={i} cx={px} cy={py} rx={9} ry={5} fill={kind === 'leaf' ? '#C9824A' : '#F5C9D6'} transform={`rotate(${f * 3 + i * 40} ${px} ${py})`} />
        );
      })}
    </g>
  );
};

const Clock: React.FC<{x: number; y: number; t: number; r?: number}> = ({x, y, t, r = 90}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-6} y={-r - 120} width={12} height={120} fill="#4A3550" />
    <circle r={r + 14} fill="#4A3550" />
    <circle r={r} fill="#FFF8EC" />
    {Array.from({length: 12}).map((_, i) => (
      <rect key={i} x={-3} y={-r + 8} width={6} height={i % 3 ? 10 : 18} fill="#4A3550" transform={`rotate(${i * 30})`} />
    ))}
    <rect x={-5} y={-r * 0.5} width={10} height={r * 0.5} rx={5} fill="#3E2943" transform={`rotate(${t / 12})`} />
    <rect x={-3} y={-r * 0.78} width={6} height={r * 0.78} rx={3} fill="#3E2943" transform={`rotate(${t})`} />
    <circle r={8} fill={C.gold} />
  </g>
);

/** Banco del andén (se dibuja detrás de la figura sentada). seatY = altura del asiento. */
export const Bench: React.FC<{x: number; seatY: number; w?: number}> = ({x, seatY, w = 640}) => (
  <g transform={`translate(${x} ${seatY})`}>
    {[-1, 1].map((k) => (
      <rect key={k} x={k * (w / 2 - 60) - 12} y={-230} width={24} height={480} fill="#4A3550" />
    ))}
    {[0, 1, 2].map((i) => (
      <rect key={i} x={-w / 2} y={-220 + i * 62} width={w} height={42} rx={10} fill="#B98F6A" />
    ))}
    <rect x={-w / 2 - 10} y={-10} width={w + 20} height={46} rx={10} fill="#A77D5A" />
  </g>
);

/**
 * Andén de la estación al atardecer. Capas: cielo → ciudad → árbol de estaciones → vía y tren → andén → marquesina.
 * train: x del convoy (null = sin tren). clock: ángulo del minutero. dusk: 0 día cálido · 1 anochecer.
 */
export const Station: React.FC<{f: number; train?: number | null; blur?: number; season?: number; clock?: number | null; dusk?: number; children?: React.ReactNode}> = ({
  f,
  train = null,
  blur = 0,
  season = 1,
  clock = 0,
  dusk = 0.5,
  children,
}) => {
  const sky1 = interpolateColors(dusk, [0, 1], ['#EBC8D4', '#7E6390']);
  const sky2 = interpolateColors(dusk, [0, 1], ['#FBE6D2', '#E8B7B4']);
  return (
    <SVG>
      <defs>
        <linearGradient id="stn-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky1} />
          <stop offset="1" stopColor={sky2} />
        </linearGradient>
        <radialGradient id="stn-lamp">
          <stop offset="0" stopColor="#FFE7BE" stopOpacity={0.55} />
          <stop offset="1" stopColor="#FFE7BE" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1400} fill="url(#stn-sky)" />
      <circle cx={300} cy={700} r={110} fill="#FFF0D6" opacity={0.75} />
      {/* ciudad lejana */}
      <g fill="#B497B8" opacity={0.7}>
        {[[-40, 260], [140, 380], [300, 300], [470, 430], [640, 330], [800, 400], [960, 290]].map(([x, h], i) => (
          <g key={i}>
            <rect x={x} y={1080 - h} width={170} height={h + 200} />
            {i % 3 === 0 ? <path d={`M${x + 40} ${1080 - h} q 45 -70 90 0Z`} /> : null}
          </g>
        ))}
      </g>
      <SeasonTree f={f} season={season} x={790} y={1150} />
      {/* valla */}
      <g stroke="#8E7393" strokeWidth={8}>
        <path d="M0 1010 L1080 1010 M0 1080 L1080 1080" />
        {Array.from({length: 19}).map((_, i) => (
          <path key={i} d={`M${i * 60} 990 L${i * 60} 1160`} />
        ))}
      </g>
      {/* vía */}
      <rect y={1160} width={1080} height={140} fill="#8C7A86" />
      {Array.from({length: 14}).map((_, i) => (
        <rect key={i} x={i * 84 - ((train != null ? 0 : 0) % 84)} y={1220} width={44} height={70} fill="#6F5E6B" />
      ))}
      <rect y={1210} width={1080} height={10} fill="#C7BAC2" />
      <rect y={1262} width={1080} height={10} fill="#C7BAC2" />
      {train != null ? <Train x={train} blur={blur} /> : null}
      {/* andén */}
      <rect y={1300} width={1080} height={620} fill="#E7D8CC" />
      <rect y={1300} width={1080} height={28} fill="#E8C770" />
      {Array.from({length: 36}).map((_, i) => (
        <rect key={i} x={(i % 9) * 120 + (Math.floor(i / 9) % 2) * 60} y={1328 + Math.floor(i / 9) * 150} width={4} height={150} fill="#D7C5B8" />
      ))}
      {[1478, 1628, 1778].map((y) => (
        <rect key={y} y={y} width={1080} height={4} fill="#D7C5B8" />
      ))}
      {/* columnas, marquesina y faroles */}
      {[70, 1010].map((x) => (
        <g key={x}>
          <rect x={x - 18} y={300} width={36} height={1040} fill="#4A3550" />
          <rect x={x - 34} y={1320} width={68} height={40} rx={8} fill="#3E2943" />
        </g>
      ))}
      <path d="M-40 0 L1120 0 L1120 300 Q 820 200 540 300 Q 260 200 -40 300Z" fill="#5C3A63" />
      <path d="M-40 300 Q 260 200 540 300 Q 820 200 1120 300" stroke="#4A3550" strokeWidth={26} fill="none" />
      {Array.from({length: 9}).map((_, i) => (
        <path key={i} d={`M${i * 135} 0 L${i * 135} ${300 - 70 * Math.sin((Math.PI * ((i * 135) % 540)) / 540)}`} stroke="#4A3550" strokeWidth={10} />
      ))}
      {clock != null ? <Clock x={540} y={500} t={clock} r={78} /> : null}
      {[300, 780].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={410} r={170} fill="url(#stn-lamp)" opacity={0.6 + 0.4 * dusk} />
          <path d={`M${x} 300 L${x} 380`} stroke="#4A3550" strokeWidth={6} />
          <path d={`M${x - 34} 380 L${x + 34} 380 L${x + 22} 430 L${x - 22} 430Z`} fill="#FFE7BE" opacity={0.7 + 0.3 * Math.sin(f / 20 + i) ** 2} />
        </g>
      ))}
      {children}
    </SVG>
  );
};

/** Figura sentada en el banco del andén. Pies en footY. */
export const OnBench: React.FC<{f: number; x?: number; footY?: number; s?: number; mood?: Mood; look?: [number, number]; hold?: 'mug' | 'bible' | 'pray' | 'phone' | 'lap'; shrug?: number; tilt?: number; suitcase?: boolean}> = ({
  f,
  x = 540,
  footY = 1720,
  s = 0.72,
  mood,
  look,
  hold = 'phone',
  shrug = 0,
  tilt = 0,
  suitcase = false,
}) => {
  const faceY = footY - 900 * s;
  return (
    <g>
      <Bench x={x} seatY={faceY + 600 * s} w={760 * s} />
      {suitcase ? (
        <g transform={`translate(${x + 330 * s} ${footY - 330 * s}) scale(${s})`}>
          <rect x={-40} y={-70} width={80} height={80} rx={20} fill="none" stroke="#5A3D63" strokeWidth={14} />
          <rect x={-150} y={0} width={300} height={330} rx={30} fill={C.rose} />
          <rect x={-150} y={140} width={300} height={30} fill="#B08CAD" />
          <rect x={-60} y={60} width={70} height={46} rx={6} fill={C.paper} transform="rotate(-8)" />
        </g>
      ) : null}
      <g transform={`translate(${x} ${faceY}) scale(${s})`}>
        <Seated l={PROTA} f={f} mood={mood} look={look} hold={hold} shrug={shrug} tilt={tilt} />
      </g>
    </g>
  );
};

/** Tablero de salidas en contrapicado; ella abajo, en el banco, con las manos juntas. */
export const DepartureBoard: React.FC<{f: number; blinkOn?: boolean}> = ({f}) => {
  const rows: [string, string][] = [
    ['RESPUESTA', 'EN ESPERA'],
    ['NUEVO COMIENZO', 'RETRASADO'],
    ['ESA ORACIÓN', 'EN ESPERA'],
    ['MI PLAN', 'EN ESPERA'],
  ];
  const on = Math.floor(f / 14) % 2 === 0;
  return (
    <SVG bg="#3B2D4A">
      <defs>
        <radialGradient id="db-glow" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#7E6390" />
          <stop offset="1" stopColor="#3B2D4A" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#db-glow)" />
      {Array.from({length: 7}).map((_, i) => (
        <path key={i} d={`M${-200 + i * 260} 0 L${540 + (i - 3) * 60} 700`} stroke="#4A3550" strokeWidth={14} opacity={0.8} />
      ))}
      <g transform="translate(540 760) rotate(-2)">
        <rect x={-6} y={-760} width={12} height={360} fill="#2B1E26" />
        <rect x={-470} y={-420} width={940} height={640} rx={26} fill="#2B1E26" />
        <rect x={-440} y={-390} width={880} height={580} rx={14} fill="#1F1720" />
        <text x={-400} y={-320} fontFamily={F.sans} fontWeight={700} fontSize={36} letterSpacing={6} fill={C.gold}>
          SALIDAS
        </text>
        {rows.map(([a, b], i) => (
          <g key={i} transform={`translate(0 ${-230 + i * 110})`}>
            <rect x={-410} y={-56} width={820} height={86} rx={8} fill="#2E2430" />
            <path d="M-410 -13 L410 -13" stroke="#1F1720" strokeWidth={3} />
            <text x={-385} y={2} fontFamily={F.sans} fontWeight={600} fontSize={34} letterSpacing={2} fill="#F4ECE2">
              {a}
            </text>
            <text x={385} y={2} textAnchor="end" fontFamily={F.sans} fontWeight={700} fontSize={32} letterSpacing={2} fill={i === 2 ? (on ? '#FFC879' : '#8E6E4A') : '#E8B7B4'}>
              {b}
            </text>
          </g>
        ))}
      </g>
      {/* suelo del andén y ella, pequeña, abajo */}
      <rect y={1560} width={1080} height={360} fill="#4F3E5A" />
      <rect y={1560} width={1080} height={14} fill="#B89A4E" opacity={0.7} />
      <OnBench f={f} x={540} footY={1860} s={0.46} hold="pray" mood="rest" />
      <circle cx={540} cy={760} r={600} fill="#FFC879" opacity={0.05} />
    </SVG>
  );
};

/** Ella de pie en el andén con su boleto (escena 6): lo guarda y deja de esperar. */
export const PlatformTicket: React.FC<{f: number; put: number; walk: number}> = ({f, put, walk}) => {
  const s = 0.78;
  return (
    <Station f={f} season={0} dusk={0.15} clock={f * 0.6}>
      <g transform={`translate(${540 + walk * 40} ${1840 - 1120 * s + walk * 30}) scale(${s * (1 + walk * 0.08)})`}>
        <Walker l={PROTA} f={f} hold={put < 0.95 ? 'card' : 'free'} walk={walk > 0.05 ? 0.7 : 0} tote mood={put > 0.5 ? 'smile' : 'soft'} look={put > 0.5 ? [0, -2] : [2, 9]}>
          {put < 0.95 ? (
            <g transform={`translate(70 ${440 + put * 140}) rotate(${-8 + put * 40}) scale(${1 - put * 0.5})`} opacity={1 - put}>
              <rect x={-90} y={-56} width={180} height={112} rx={10} fill={C.paper} />
              <rect x={-90} y={-56} width={180} height={30} rx={10} fill={C.rose} />
              <circle cx={56} cy={20} r={12} fill="#E7D8CC" />
              <rect x={-70} y={4} width={90} height={8} rx={4} fill="#D9CCD6" />
              <rect x={-70} y={24} width={60} height={8} rx={4} fill="#D9CCD6" />
            </g>
          ) : null}
        </Walker>
      </g>
    </Station>
  );
};

// ═════════════════════════ ROMA, SIGLO I ═════════════════════════
/** Exterior nocturno de la casa alquilada en Roma (Hechos 28:30), ventana encendida y guardia en la puerta. */
export const RomeNight: React.FC<{f: number}> = ({f}) => {
  const fl = 0.85 + 0.15 * Math.sin(f / 3.1) * Math.sin(f / 5.3);
  return (
    <SVG>
      <defs>
        <linearGradient id="rn-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A2340" />
          <stop offset="1" stopColor="#5A4466" />
        </linearGradient>
        <radialGradient id="rn-win">
          <stop offset="0" stopColor="#FFD08A" stopOpacity={0.7} />
          <stop offset="1" stopColor="#FFD08A" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#rn-sky)" />
      {Array.from({length: 40}).map((_, i) => (
        <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 50) * 700} r={2 + rnd(i + 7) * 3} fill="#FFF3D8" opacity={0.4 + 0.5 * Math.abs(Math.sin(f / 20 + i))} />
      ))}
      <circle cx={830} cy={300} r={70} fill="#F6E7C8" />
      <circle cx={858} cy={284} r={64} fill="#2E2644" />
      {/* tejados lejanos y ciprés */}
      <g fill="#3E3150">
        <path d="M-20 900 L160 800 L340 900Z M300 860 L470 760 L640 860Z M820 880 L980 790 L1120 880Z" />
        <rect x={-20} y={890} width={1140} height={200} />
      </g>
      <path d="M940 1300 C900 1100 920 900 960 760 C1000 900 1020 1100 980 1300Z" fill="#2F3A33" />
      {/* casa: muro ocre, tejado de terracota */}
      <path d="M60 820 L540 640 L1020 820Z" fill="#9C4E3C" />
      {Array.from({length: 12}).map((_, i) => (
        <path key={i} d={`M${100 + i * 78} ${800 - Math.abs(540 - (100 + i * 78)) * -0 - (i < 6 ? i * 26 : (11 - i) * 26)} l 0 22`} stroke="#7E3D30" strokeWidth={6} />
      ))}
      <rect x={120} y={820} width={840} height={760} fill="#C99A6A" />
      <rect x={120} y={820} width={840} height={40} fill="#B3845A" />
      {/* ventana arqueada encendida */}
      <circle cx={680} cy={1080} r={300} fill="url(#rn-win)" opacity={fl} />
      <path d="M560 1260 L560 1020 A 120 120 0 0 1 800 1020 L800 1260Z" fill="#FFD08A" opacity={0.92 * fl} />
      {/* Pablo en silueta, inclinado escribiendo */}
      <g fill="#6B4A3A" opacity={0.9}>
        <circle cx={650} cy={1100} r={34} />
        <path d="M600 1260 C600 1170 640 1140 680 1150 C720 1160 740 1200 760 1260Z" />
        <rect x={700} y={1170} width={80} height={10} rx={4} transform="rotate(-20 700 1170)" />
      </g>
      <path d="M560 1260 L560 1020 A 120 120 0 0 1 800 1020 L800 1260Z" fill="none" stroke="#8E6A4A" strokeWidth={18} />
      <rect x={540} y={1256} width={280} height={24} fill="#8E6A4A" />
      {/* puerta y guardia */}
      <path d="M220 1580 L220 1260 A 100 100 0 0 1 420 1260 L420 1580Z" fill="#6B4A3A" />
      <g fill="#2B2138" transform="translate(470 1580)">
        <rect x={-34} y={-300} width={68} height={300} rx={20} />
        <circle cx={0} cy={-340} r={40} />
        <path d="M-44 -360 Q0 -420 44 -360Z" />
        <path d="M-10 -400 Q0 -450 34 -440 Q14 -420 6 -396Z" fill="#6E3A44" />
        <rect x={40} y={-470} width={8} height={480} />
        <path d="M44 -500 L58 -466 L30 -466Z" />
      </g>
      {/* calle empedrada */}
      <rect y={1580} width={1080} height={340} fill="#6A5468" />
      {Array.from({length: 30}).map((_, i) => (
        <ellipse key={i} cx={(i % 10) * 116 + (Math.floor(i / 10) % 2) * 58} cy={1640 + Math.floor(i / 10) * 100} rx={50} ry={22} fill="#7A6478" />
      ))}
      <rect y={1580} width={1080} height={340} fill="#FFD08A" opacity={0.06 * fl} />
    </SVG>
  );
};

/** Garabatos de escritura antigua que se revelan (0→1) */
const InkLines: React.FC<{p: number; lines?: number; w?: number}> = ({p, lines = 7, w = 620}) => (
  <g>
    {Array.from({length: lines}).map((_, i) => {
      let d = `M0 ${i * 74}`;
      for (let x = 0; x <= w; x += 22) d += ` q 6 ${-14 - rnd(i * 40 + x) * 12} 11 0 q 5 ${10 + rnd(x + i) * 8} 11 0`;
      const lp = Math.max(0, Math.min(1, p * lines - i));
      if (lp <= 0) return null;
      return (
        <g key={i}>
          <clipPath id={`ink${i}`}>
            <rect x={-20} y={i * 74 - 40} width={(w + 40) * lp} height={80} />
          </clipPath>
          <path d={d} stroke="#3A2830" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} clipPath={`url(#ink${i})`} />
        </g>
      );
    })}
  </g>
);

/** Primer plano: la mano de Pablo escribe con cálamo junto a una lámpara de aceite; grillete y cadena en la muñeca. */
export const PaulHand: React.FC<{f: number; p: number; jig?: number}> = ({f, p, jig = 0}) => {
  const fl = 0.85 + 0.15 * Math.sin(f / 2.7) * Math.sin(f / 4.1);
  const lines = 7;
  const li = Math.min(lines - 1, Math.floor(p * lines));
  const lp = p * lines - li;
  const px = 220 + lp * 600;
  const py = 820 + li * 74;
  const l: Look = PABLO;
  return (
    <SVG bg="#5E3F30">
      <defs>
        <radialGradient id="ph-lamp" cx="0.2" cy="0.25" r="0.75">
          <stop offset="0" stopColor="#FFD08A" stopOpacity={0.55} />
          <stop offset="1" stopColor="#FFD08A" stopOpacity={0} />
        </radialGradient>
      </defs>
      {Array.from({length: 14}).map((_, i) => (
        <path key={i} d={`M-20 ${i * 150 + 40} C 300 ${i * 150 + 20}, 700 ${i * 150 + 70}, 1100 ${i * 150 + 30}`} stroke="#533628" strokeWidth={5} fill="none" />
      ))}
      {/* pergamino */}
      <g transform="rotate(-4 540 1000)">
        <path d="M150 640 Q540 610 930 640 L950 1480 Q540 1510 130 1480Z" fill="#EAD7B1" />
        <path d="M150 640 Q540 610 930 640 L935 680 Q540 650 148 680Z" fill="#D9C092" />
        <g transform="translate(220 820)">
          <InkLines p={p} lines={lines} />
        </g>
      </g>
      {/* lámpara de aceite */}
      <g transform="translate(200 470)">
        <ellipse cx={0} cy={60} rx={150} ry={40} fill="#000" opacity={0.15} />
        <path d="M-130 20 Q-120 80 0 80 Q120 80 130 20 Q160 0 190 -10 L130 -20 Q0 -50 -130 20Z" fill="#B86E4A" />
        <ellipse cx={-20} cy={10} rx={40} ry={12} fill="#7E4530" />
        <path d={`M190 -14 C ${170 + Math.sin(f / 2) * 6} -60 ${200 + Math.sin(f / 3) * 8} -110 ${196 + Math.sin(f / 2.3) * 10} -150 C 230 -100 222 -50 196 -14Z`} fill="#FFC56E" opacity={fl} />
        <path d="M194 -18 C 186 -48 198 -72 198 -92 C 212 -66 210 -40 200 -18Z" fill="#FFF1C8" opacity={fl} />
      </g>
      <rect width={1080} height={1920} fill="url(#ph-lamp)" opacity={fl} />
      {/* mano y antebrazo con cálamo */}
      <g transform={`translate(${px} ${py + Math.sin(f / 2.2) * 3}) rotate(-12)`}>
        <path d="M40 30 C 200 120 360 260 560 420 L 700 300 C 520 160 360 40 150 -40Z" fill={l.sweater} />
        <path d="M120 -10 L 210 70" stroke={l.sweaterShade} strokeWidth={10} />
        {/* grillete y cadena */}
        <g transform={`translate(${190} ${40}) rotate(40)`}>
          <rect x={-30} y={-90} width={60} height={180} rx={18} fill="#6E6872" />
          <rect x={-30} y={-90} width={60} height={180} rx={18} fill="none" stroke="#4E4852" strokeWidth={6} />
        </g>
        {Array.from({length: 9}).map((_, i) => {
          const cx = 230 + i * 60 + Math.sin(i + jig) * 8 * (1 + jig);
          const cy = 90 + i * 70 + i * i * 4;
          return <ellipse key={i} cx={cx} cy={cy} rx={30} ry={18} fill="none" stroke="#5A5460" strokeWidth={12} transform={`rotate(${i % 2 ? 50 : -10} ${cx} ${cy})`} />;
        })}
        <ellipse cx={20} cy={-10} rx={110} ry={80} fill={l.skin} />
        <ellipse cx={-70} cy={-20} rx={40} ry={26} fill={l.skin} transform="rotate(30 -70 -20)" />
        <path d="M-30 -60 C 0 -40 40 -40 70 -60" stroke={l.skinShade} strokeWidth={5} fill="none" strokeLinecap="round" />
        {/* cálamo */}
        <rect x={-150} y={-150} width={14} height={260} rx={6} fill="#A07A4E" transform="rotate(-40 -143 -20)" />
      </g>
    </SVG>
  );
};

/** Rollo de pergamino vertical que se desenrolla (open 0→1) */
export const Scroll: React.FC<{open: number}> = ({open}) => {
  const top = 360;
  const bot = top + 80 + open * 1120;
  const rod = (y: number) => (
    <g transform={`translate(0 ${y})`}>
      <rect x={-490} y={-30} width={980} height={60} rx={30} fill="#7A4E32" />
      <rect x={-470} y={-22} width={940} height={14} rx={7} fill="#9A6A48" />
      <circle cx={-500} cy={0} r={38} fill="#5E3A24" />
      <circle cx={500} cy={0} r={38} fill="#5E3A24" />
    </g>
  );
  return (
    <g transform="translate(540 0)">
      <rect x={-420} y={top + 20} width={860} height={bot - top - 20} fill="#000" opacity={0.14} transform="translate(16 20)" />
      <path d={`M-430 ${top} L430 ${top} L436 ${bot} L-436 ${bot}Z`} fill="#EBD8B2" />
      <path d={`M-430 ${top} L-400 ${top} L-404 ${bot} L-436 ${bot}Z`} fill="#DCC394" />
      <path d={`M430 ${top} L400 ${top} L404 ${bot} L436 ${bot}Z`} fill="#DCC394" />
      {rod(top)}
      {rod(bot)}
    </g>
  );
};

// ═════════════════════════ TALLER DE ALFARERÍA ═════════════════════════
const vase = (form: number, cx: number, base: number, sc = 1) => {
  // de terrón irregular (0) a vasija de cuello fino (1)
  const k = form;
  const h = (180 + 220 * k) * sc;
  const wB = (150 - 30 * k) * sc;
  const wM = (170 + 10 * k) * sc;
  const wN = (150 - 90 * k) * sc;
  const wL = (150 - 60 * k) * sc;
  const lump = (1 - k) * 18 * sc;
  return `M${cx - wB} ${base} C${cx - wM - lump} ${base - h * 0.35} ${cx - wM + lump} ${base - h * 0.6} ${cx - wN} ${base - h * 0.85} C${cx - wN} ${base - h * 0.92} ${cx - wL} ${base - h} ${cx - wL} ${base - h} L${cx + wL} ${base - h} C${cx + wL} ${base - h} ${cx + wN} ${base - h * 0.92} ${cx + wN} ${base - h * 0.85} C${cx + wM - lump} ${base - h * 0.6} ${cx + wM + lump} ${base - h * 0.35} ${cx + wB} ${base}Z`;
};
const CLAY = '#C98A68';
const CLAY_D = '#B0745A';

/** Plano medio: ella en el torno, con delantal, mientras el barro toma forma */
export const PotteryStudio: React.FC<{f: number; form: number; mood?: Mood; look?: [number, number]}> = ({f, form, mood = 'soft', look = [0, 10]}) => {
  const sp = f * 0.9;
  return (
    <SVG bg="#F3E7DA">
      <defs>
        <linearGradient id="ps-light" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF1D6" stopOpacity={0.8} />
          <stop offset="0.6" stopColor="#FFF1D6" stopOpacity={0} />
        </linearGradient>
      </defs>
      {/* ventana alta y estantes con piezas */}
      <rect x={90} y={180} width={360} height={460} rx={20} fill="#FFF6E6" />
      <rect x={262} y={180} width={16} height={460} fill="#E8D5C2" />
      <rect x={90} y={402} width={360} height={16} fill="#E8D5C2" />
      {[340, 640].map((y, r) => (
        <g key={y}>
          <rect x={560} y={y} width={460} height={18} rx={6} fill="#B98F6A" />
          {[0, 1, 2, 3].map((i) => {
            const c = [C.rose, C.sage, C.plum, C.gold][(i + r) % 4];
            const x = 610 + i * 110;
            return <path key={i} d={vase(0.5 + ((i + r) % 3) * 0.25, x, y, 0.22)} fill={c} opacity={0.9} />;
          })}
        </g>
      ))}
      <rect width={1080} height={1920} fill="url(#ps-light)" />
      {/* ella detrás del torno */}
      <g transform="translate(540 820) scale(1.15)">
        <Bust l={PROTA} f={f} mood={mood} look={look} />
        {/* delantal */}
        <path d="M-120 250 L120 250 L150 470 L-150 470Z" fill="#D9C8B4" />
        <path d="M-120 250 L-70 180 M120 250 L70 180" stroke="#C7B39C" strokeWidth={12} />
      </g>
      {/* brazos hacia el barro */}
      {[-1, 1].map((k) => (
        <path key={k} d={`M${540 + k * 230} ${1100} C${540 + k * 280} 1260 ${540 + k * 230} 1380 ${540 + k * 150} 1400`} stroke={PROTA.sweater} strokeWidth={78} fill="none" strokeLinecap="round" />
      ))}
      {/* mesa y torno */}
      <rect x={-20} y={1500} width={1120} height={440} fill="#A77D5A" />
      <rect x={-20} y={1500} width={1120} height={24} fill="#8E6648" />
      <ellipse cx={540} cy={1500} rx={330} ry={60} fill="#7E8C8E" />
      <ellipse cx={540} cy={1490} rx={300} ry={50} fill="#9AA6A8" />
      {Array.from({length: 6}).map((_, i) => {
        const a = ((sp * 8 + i * 60) % 360) * (Math.PI / 180);
        return <ellipse key={i} cx={540 + Math.cos(a) * 250} cy={1490 + Math.sin(a) * 40} rx={18} ry={6} fill="#B8C2C4" opacity={Math.sin(a) > 0 ? 0.9 : 0.3} />;
      })}
      <path d={vase(form, 540, 1490, 0.75)} fill={CLAY} />
      {Array.from({length: 4}).map((_, i) => {
        const y = 1470 - i * 50 * (0.6 + form * 0.6);
        const o = (sp * 3 + i * 40) % 200;
        return <path key={i} d={`M${440 + o * 0.3} ${y} q 60 8 120 0`} stroke={CLAY_D} strokeWidth={5} fill="none" opacity={0.6} />;
      })}
      {/* manos en el barro */}
      {[-1, 1].map((k) => (
        <ellipse key={k} cx={540 + k * (118 - form * 20)} cy={1400 - form * 20} rx={40} ry={56} fill={PROTA.skin} />
      ))}
    </SVG>
  );
};

/** Primer plano: manos que forman la vasija en el torno */
export const PotteryHands: React.FC<{f: number; form: number}> = ({f, form}) => {
  const base = 1500;
  const h = (180 + 220 * form) * 1.9;
  return (
    <SVG bg="#E9D3C0">
      <rect y={1500} width={1080} height={420} fill="#9AA6A8" />
      <ellipse cx={540} cy={1500} rx={760} ry={120} fill="#B8C2C4" />
      <path d={vase(form, 540, base, 1.9)} fill={CLAY} />
      {Array.from({length: 9}).map((_, i) => {
        const y = base - 40 - i * (h / 10);
        const o = (f * 9 + i * 37) % 120;
        return <path key={i} d={`M${330 + o} ${y} q 70 10 140 0`} stroke={CLAY_D} strokeWidth={6} fill="none" opacity={0.5} />;
      })}
      <path d={vase(form, 540, base, 1.9)} fill="none" stroke="#FFF1E4" strokeWidth={6} opacity={0.25} />
      {/* agua que brilla */}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={470 + i * 60} cy={base - h * (0.3 + i * 0.2)} r={7} fill="#FFF8F0" opacity={0.7} />
      ))}
      {/* manos acompañando la forma */}
      {[-1, 1].map((k) => {
        const y = base - h * 0.5 + Math.sin(f / 9) * 30;
        const x = 540 + k * ((170 + 10 * form) * 1.9 + 30);
        return (
          <g key={k} transform={`translate(${x} ${y}) scale(${k} 1)`}>
            <path d="M40 -60 C 200 -80 400 -40 600 0 L 600 220 C 400 200 200 150 60 110Z" fill={PROTA.sweater} />
            <ellipse cx={30} cy={30} rx={90} ry={120} fill={PROTA.skin} />
            {[-70, -25, 20, 65].map((dy, i) => (
              <ellipse key={i} cx={-40} cy={30 + dy} rx={46} ry={22} fill={PROTA.skin} />
            ))}
            <path d="M-20 -40 L-20 120" stroke={PROTA.skinShade} strokeWidth={4} opacity={0.6} />
          </g>
        );
      })}
    </SVG>
  );
};

// ═════════════════════════ PUESTO DE FLORES ═════════════════════════
export const FlowerStall: React.FC<{f: number; give: number}> = ({f, give}) => {
  const s = 0.66;
  const bucket = (x: number, y: number, c: string, i: number) => (
    <g key={i} transform={`translate(${x} ${y})`}>
      {Array.from({length: 7}).map((_, k) => {
        const a = -60 + k * 20;
        const fx = Math.sin((a * Math.PI) / 180) * 120;
        const fy = -Math.cos((a * Math.PI) / 180) * 120 - 40;
        return (
          <g key={k}>
            <path d={`M0 0 L${fx} ${fy}`} stroke="#7D8C70" strokeWidth={6} />
            <circle cx={fx} cy={fy + Math.sin(f / 25 + k) * 3} r={24} fill={k % 2 ? c : C.paper} />
            <circle cx={fx} cy={fy + Math.sin(f / 25 + k) * 3} r={8} fill={C.gold} />
          </g>
        );
      })}
      <path d="M-80 0 L80 0 L64 140 L-64 140Z" fill="#9AA6A8" />
      <rect x={-86} y={-6} width={172} height={18} rx={6} fill="#B8C2C4" />
    </g>
  );
  return (
    <SVG>
      <defs>
        <linearGradient id="fs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F9E3D4" />
          <stop offset="1" stopColor="#FFF4E6" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#fs-sky)" />
      {/* plaza: muro de azulejos */}
      <rect y={700} width={1080} height={900} fill="#EBDCE6" />
      {Array.from({length: 54}).map((_, i) => (
        <rect key={i} x={(i % 9) * 120 + 10} y={720 + Math.floor(i / 9) * 140} width={100} height={120} rx={8} fill="#E2CFDC" />
      ))}
      {/* guirnalda de luces */}
      <path d="M-20 360 Q 540 520 1100 360" stroke="#6E5A74" strokeWidth={4} fill="none" />
      {Array.from({length: 11}).map((_, i) => {
        const x = i * 108;
        const y = 360 + 160 * (1 - ((x - 540) / 560) ** 2) * 0.97;
        return <circle key={i} cx={x} cy={y + 16} r={14} fill="#FFE2A8" opacity={0.6 + 0.4 * Math.sin(f / 10 + i) ** 2} />;
      })}
      {/* toldo a rayas */}
      <g transform="translate(0 560)">
        {Array.from({length: 9}).map((_, i) => (
          <path key={i} d={`M${i * 124 - 20} 0 L${i * 124 + 104} 0 L${i * 124 + 104} 150 Q ${i * 124 + 42} 190 ${i * 124 - 20} 150Z`} fill={i % 2 ? C.paper : C.sage} />
        ))}
        <rect x={-20} y={-24} width={1120} height={30} fill="#6E7C62" />
      </g>
      <rect x={60} y={700} width={26} height={860} fill="#6E7C62" />
      <rect x={994} y={700} width={26} height={860} fill="#6E7C62" />
      {/* señora detrás del puesto */}
      <g transform={`translate(740 ${1560 - 1120 * s}) scale(${s})`}>
        <Walker l={SENORA} f={f} hold={give > 0.5 ? 'receive' : 'free'} mood="smile" look={[-8, 2]} seed={13} />
      </g>
      {/* mostrador con cubetas */}
      <rect x={380} y={1320} width={720} height={320} fill="#B98F6A" />
      <rect x={380} y={1320} width={720} height={30} fill="#A77D5A" />
      {bucket(500, 1240, C.rose, 0)}
      {bucket(700, 1260, '#E9C2CE', 1)}
      {bucket(910, 1240, C.gold, 2)}
      <rect y={1600} width={1080} height={320} fill="#D9C3B8" />
      {/* ella recibe el ramo */}
      <g transform={`translate(330 ${1840 - 1120 * s * 1.08}) scale(${s * 1.08})`}>
        <Walker l={PROTA} f={f} hold="give" tote mood={give > 0.4 ? 'laugh' : 'smile'} look={[8, -2]}>
          <g transform={`translate(${210 - give * 120} ${380}) rotate(${-14 + give * 10})`}>
            {[-40, -10, 20, 50].map((x, i) => (
              <g key={i}>
                <path d={`M0 120 L${x} -40`} stroke="#7D8C70" strokeWidth={8} />
                <circle cx={x} cy={-50} r={30} fill={i % 2 ? C.rose : '#E9C2CE'} />
                <circle cx={x} cy={-50} r={10} fill={C.gold} />
              </g>
            ))}
            <path d="M-50 40 L50 40 L20 150 L-20 150Z" fill={C.paper} />
          </g>
        </Walker>
      </g>
    </SVG>
  );
};

// ═════════════════════════ NOCHE ═════════════════════════
const Fireflies: React.FC<{f: number; n?: number; area?: [number, number, number, number]}> = ({f, n = 16, area = [0, 700, 1080, 1300]}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const x = area[0] + rnd(i) * area[2] + Math.sin(f / (30 + i) + i) * 40;
      const y = area[1] + rnd(i + 30) * area[3] + Math.cos(f / (40 + i) + i) * 30;
      const o = 0.3 + 0.7 * Math.abs(Math.sin(f / 14 + i * 1.7));
      return (
        <g key={i}>
          <circle cx={x} cy={y} r={22} fill="#FFE7A0" opacity={0.15 * o} />
          <circle cx={x} cy={y} r={6} fill="#FFF3C4" opacity={o} />
        </g>
      );
    })}
  </g>
);

/** Porche de noche: ella en los escalones, con las manos juntas, entre luciérnagas */
export const Porch: React.FC<{f: number}> = ({f}) => {
  const s = 0.74;
  return (
    <SVG>
      <defs>
        <linearGradient id="po-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2B2440" />
          <stop offset="1" stopColor="#544268" />
        </linearGradient>
        <radialGradient id="po-door">
          <stop offset="0" stopColor="#FFD9A0" stopOpacity={0.5} />
          <stop offset="1" stopColor="#FFD9A0" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#po-sky)" />
      {Array.from({length: 30}).map((_, i) => (
        <circle key={i} cx={rnd(i + 3) * 1080} cy={rnd(i + 80) * 520} r={2 + rnd(i) * 3} fill="#FFF3D8" opacity={0.5 + 0.4 * Math.sin(f / 18 + i)} />
      ))}
      {/* fachada de madera */}
      <rect x={0} y={520} width={1080} height={1000} fill="#5E4A6E" />
      {Array.from({length: 12}).map((_, i) => (
        <rect key={i} x={0} y={540 + i * 80} width={1080} height={4} fill="#4E3C5E" />
      ))}
      <path d="M-40 560 L540 360 L1120 560Z" fill="#3E2F4E" />
      {/* puerta con luz cálida */}
      <circle cx={540} cy={1000} r={460} fill="url(#po-door)" />
      <rect x={400} y={720} width={280} height={560} rx={12} fill="#FFD9A0" opacity={0.9} />
      <rect x={400} y={720} width={280} height={560} rx={12} fill="none" stroke="#3E2F4E" strokeWidth={20} />
      <rect x={532} y={720} width={16} height={560} fill="#3E2F4E" />
      <rect x={400} y={950} width={280} height={14} fill="#3E2F4E" />
      {/* faro de pared */}
      <rect x={760} y={820} width={50} height={80} rx={8} fill="#FFE7BE" />
      <circle cx={785} cy={860} r={90} fill="#FFE7BE" opacity={0.18} />
      {/* escalones */}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={140 - i * 70} y={1280 + i * 130} width={800 + i * 140} height={130} fill={['#8A7090', '#7A6282', '#6C5574'][i]} />
      ))}
      {/* macetas */}
      {[120, 960].map((x, i) => (
        <g key={x} transform={`translate(${x} 1280)`}>
          <path d="M-70 0 L70 0 L56 -130 L-56 -130Z" fill="#B87A60" transform="scale(1 -1)" />
          {[-40, 0, 40].map((dx, k) => (
            <ellipse key={k} cx={dx} cy={-60} rx={34} ry={80} fill={k % 2 ? '#6E7C62' : '#5E6C54'} transform={`rotate(${dx / 2 + Math.sin(f / 30 + i) * 2} ${dx} 0)`} />
          ))}
        </g>
      ))}
      {/* ella sentada en el escalón, manos juntas */}
      <g transform={`translate(540 ${1690 - 900 * s}) scale(${s})`}>
        <Seated l={PROTA} f={f} hold="pray" mood="rest" tilt={-3} />
      </g>
      <rect y={1690} width={1080} height={230} fill="#3E3150" />
      <path d="M0 1700 Q 270 1660 540 1700 T 1080 1700 L1080 1920 L0 1920Z" fill="#3A4A3E" />
      <Fireflies f={f} n={18} area={[0, 1100, 1080, 760]} />
    </SVG>
  );
};

/** Plano cenital: ella descansa sobre una manta en el césped, de noche, con un farol y su Biblia cerrada */
export const Blanket: React.FC<{f: number}> = ({f}) => {
  const s = 0.74;
  return (
    <SVG bg="#2F3D36">
      {Array.from({length: 220}).map((_, i) => {
        const x = rnd(i) * 1080;
        const y = rnd(i + 400) * 1920;
        return <path key={i} d={`M${x} ${y} l ${-6 + rnd(i + 9) * 12} -26`} stroke={i % 3 ? '#3D5045' : '#46594D'} strokeWidth={5} strokeLinecap="round" />;
      })}
      <g transform="rotate(-8 540 980)">
        {/* manta a cuadros */}
        <rect x={190} y={330} width={700} height={1300} rx={20} fill="#E9DCEA" />
        {Array.from({length: 6}).map((_, i) => (
          <rect key={`v${i}`} x={230 + i * 120} y={330} width={50} height={1300} fill={C.rose} opacity={0.5} />
        ))}
        {Array.from({length: 11}).map((_, i) => (
          <rect key={`h${i}`} x={190} y={370 + i * 120} width={700} height={50} fill={C.rose} opacity={0.4} />
        ))}
        {/* cabello extendido sobre la manta */}
        <path d="M440 520 C430 420 650 420 640 520 C660 600 650 700 620 760 L460 760 C430 700 420 600 440 520Z" fill={PROTA.hair} />
        <g transform={`translate(540 ${560}) scale(${s})`}>
          <Walker l={PROTA} f={f} mood="rest" />
        </g>
        {/* Biblia cerrada a su lado */}
        <g transform="translate(790 1060) rotate(12)">
          <rect x={-70} y={-96} width={140} height={192} rx={10} fill={C.plum} />
          <rect x={-60} y={-90} width={10} height={180} fill={C.gold} />
        </g>
      </g>
      {/* farol */}
      <g transform="translate(160 1520)">
        <circle r={260} fill="#FFD9A0" opacity={0.16} />
        <rect x={-50} y={-70} width={100} height={140} rx={16} fill="#4A3550" />
        <rect x={-36} y={-56} width={72} height={112} rx={10} fill="#FFE2A8" opacity={0.85 + 0.15 * Math.sin(f / 4)} />
      </g>
      <Fireflies f={f} n={14} area={[0, 0, 1080, 1920]} />
      <rect width={1080} height={1920} fill="#2B2440" opacity={0.18} />
    </SVG>
  );
};

// ═════════════════════════ PLAYA AL AMANECER ═════════════════════════
export const Beach: React.FC<{f: number; walkY?: number; near?: number}> = ({f, walkY = 0, near = 0}) => {
  const s = 0.6 + near * 0.12;
  const wave = (y: number, amp: number, ph: number, c: string, o = 1) => {
    let d = `M-40 ${y}`;
    for (let x = -40; x <= 1120; x += 60) d += ` Q ${x + 30} ${y + Math.sin((x + f * 3 + ph) / 60) * amp} ${x + 60} ${y}`;
    return <path d={`${d} L1120 ${y + 600} L-40 ${y + 600}Z`} fill={c} opacity={o} />;
  };
  const foam = 1320 + Math.sin(f / 22) * 26;
  return (
    <SVG>
      <defs>
        <linearGradient id="bc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D9B8D6" />
          <stop offset="0.7" stopColor="#F8D7CF" />
          <stop offset="1" stopColor="#FFE9D2" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1000} fill="url(#bc-sky)" />
      <circle cx={540} cy={930} r={150} fill="#FFF0D6" />
      <circle cx={540} cy={930} r={220} fill="#FFF0D6" opacity={0.3} />
      {/* gaviotas */}
      {[0, 1, 2].map((i) => {
        const x = ((f * (2 + i * 0.5) + i * 330) % 1400) - 160;
        const y = 300 + i * 90 + Math.sin((f + i * 20) / 20) * 16;
        const fl = Math.sin(f / 4 + i) * 12;
        return <path key={i} d={`M${x - 26} ${y - fl} Q ${x - 10} ${y - 8} ${x} ${y} Q ${x + 10} ${y - 8} ${x + 26} ${y - fl}`} stroke="#7E6390" strokeWidth={4} fill="none" strokeLinecap="round" />;
      })}
      {wave(940, 6, 0, '#B9A4C9')}
      {wave(1010, 8, 90, '#A991BD')}
      {wave(1100, 10, 180, '#C4B2D2')}
      <rect y={1000} width={1080} height={40} fill="#FFF0D6" opacity={0.35} />
      {/* arena mojada y espuma */}
      <path d={`M-40 ${foam} Q 270 ${foam - 40} 540 ${foam} T 1120 ${foam} L1120 1920 L-40 1920Z`} fill="#EBCFB8" />
      <path d={`M-40 ${foam} Q 270 ${foam - 40} 540 ${foam} T 1120 ${foam}`} stroke="#FFFCFA" strokeWidth={16} fill="none" opacity={0.9} />
      <path d={`M-40 ${foam + 160} Q 300 ${foam + 120} 600 ${foam + 170} T 1120 ${foam + 150} L1120 1920 L-40 1920Z`} fill="#F3DCC4" />
      {/* huellas */}
      {Array.from({length: 10}).map((_, i) => (
        <ellipse key={i} cx={(i % 2 ? 560 : 520) + (i % 3) * 4} cy={1300 + i * 14} rx={10} ry={6} fill="#D9B9A0" opacity={0.6} />
      ))}
      {/* tres amigas caminando hacia la cámara */}
      {[
        [AMIGA2, 230, 0, 9],
        [AMIGA1, 850, 20, 21],
        [PROTA, 540, 40, 0],
      ].map(([l, x, ph, seed], i) => (
        <g key={i} transform={`translate(${x} ${1820 - 1120 * s + walkY - (i === 2 ? 0 : 20)}) scale(${s * (i === 2 ? 1.05 : 0.97)})`}>
          <Walker l={l as Look} f={f} walk={0.85} phase={ph as number} mood="laugh" look={i === 0 ? [8, 0] : i === 1 ? [-8, 0] : [0, -2]} seed={seed as number} />
        </g>
      ))}
      {/* hierba de duna en primer plano */}
      <Sprig x={60} y={1900} scale={1.3} rot={-12} color="#9EAB90" />
      <Sprig x={1020} y={1910} scale={1.1} rot={14} color="#8C9A7E" />
    </SVG>
  );
};

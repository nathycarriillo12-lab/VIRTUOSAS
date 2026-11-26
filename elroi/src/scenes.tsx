import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {AGAR, AMIGA2, Bust, PROTA, Robed} from './char';
import {C, CL, Draw, ease, F, Full, Lined, Mark, Reveal, Scribble, spr, Stamp, vc, vs, ve, Words, Write} from './lib';
import {Room, Sprig} from './props';

type P = {from: number};
const abs: React.CSSProperties = {position: 'absolute'};
const T = (top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({...abs, left: 110, right: 100, top, ...extra});
const H = {fontFamily: F.serif, color: C.brown, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.06};
const kicker: React.CSSProperties = {fontFamily: F.sans, fontWeight: 600, letterSpacing: '0.3em', fontSize: 34, color: C.plum};
const NIGHT = '#2B2138';
const rel = (k: string, from: number) => vc(k) - from;

const Sparkle: React.FC<{x: number; y: number; d: number; s?: number; color?: string}> = ({x, y, d, s = 1, color = C.gold}) => {
  const f = useCurrentFrame();
  const k = spr(f, d, 9, 200) * (1 - ease(f, d + 30, d + 45));
  return (
    <g transform={`translate(${x} ${y}) scale(${k * s}) rotate(${f * 2})`}>
      <path d="M0 -30 Q4 -4 30 0 Q4 4 0 30 Q-4 4 -30 0 Q-4 -4 0 -30Z" fill={color} />
    </g>
  );
};

/** Tira de papel recortado (collage) que cae como sello */
const Strip: React.FC<{d: number; children: React.ReactNode; bg?: string; color?: string; rot?: number; size?: number; font?: string; style?: React.CSSProperties}> = ({
  d,
  children,
  bg = C.paper,
  color = C.brown,
  rot = -3,
  size = 96,
  font = F.serif,
  style,
}) => {
  const f = useCurrentFrame();
  const s = spr(f, d, 11, 190);
  return (
    <div
      style={{
        display: 'inline-block',
        background: bg,
        color,
        fontFamily: font,
        fontSize: size,
        fontWeight: 500,
        lineHeight: 1.1,
        padding: '0.12em 0.35em 0.18em',
        boxShadow: '0 14px 26px rgba(43,33,56,0.22)',
        clipPath: 'polygon(0 4%, 3% 0, 97% 3%, 100% 0, 99% 96%, 96% 100%, 4% 97%, 0 100%)',
        transform: `rotate(${rot}deg) scale(${1.6 - 0.6 * s})`,
        opacity: ease(f, d, d + 3),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Hoja de diario con la pregunta escrita a mano */
const Diary: React.FC<{d: number; te: number; mi: number; drop?: number}> = ({d, te, mi, drop = 9999}) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        position: 'relative',
        width: 900,
        padding: '70px 70px 90px 110px',
        background: `${C.paper} repeating-linear-gradient(to bottom, transparent 0 78px, #E9DFE6 78px 81px)`,
        boxShadow: '0 30px 60px rgba(0,0,0,0.35)',
        clipPath: 'polygon(0 2%, 6% 0, 14% 2%, 22% 0, 31% 2%, 40% 0, 52% 2%, 63% 0, 74% 2%, 85% 0, 93% 2%, 100% 0, 100% 100%, 0 100%)',
      }}
    >
      <div style={{...abs, left: 70, top: 0, bottom: 0, width: 3, background: C.rose, opacity: 0.7}} />
      <div style={{fontFamily: F.script, fontSize: 150, color: C.plum, lineHeight: 1}}>
        <Write d={d} dur={18}>Dios…</Write>
      </div>
      <div style={{...H, fontSize: 116, marginTop: 20}}>
        <Reveal d={te}>¿te olvidaste</Reveal>
      </div>
      <div style={{...H, fontSize: 150, fontStyle: 'italic', color: C.plum}}>
        <Reveal d={mi}>
          <Mark d={mi + 6} dur={14}>
            de mí?
          </Mark>
        </Reveal>
      </div>
      <div
        style={{
          ...abs,
          right: 130,
          bottom: 60,
          width: 54,
          height: 64,
          borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
          background: 'radial-gradient(circle at 40% 40%, rgba(160,140,190,0.45), rgba(120,100,160,0.18))',
          opacity: ease(f, drop, drop + 10),
          transform: `scale(${0.6 + 0.4 * ease(f, drop, drop + 10)})`,
        }}
      />
    </div>
  );
};

// ───────────── Escenarios ─────────────
const Desert: React.FC<{f: number; pan?: number; dusk?: number}> = ({f, pan = 0, dusk = 0}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{...abs, inset: 0}}>
    <defs>
      <linearGradient id="dsky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={dusk ? '#5E4569' : '#8A6A92'} />
        <stop offset="0.45" stopColor={dusk ? '#A97E9B' : '#CDA2B6'} />
        <stop offset="0.8" stopColor="#F2D2C2" />
        <stop offset="1" stopColor="#F7E4D0" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1400} fill="url(#dsky)" />
    <circle cx={740 + pan * 0.05} cy={1010} r={130} fill="#FBE6C8" opacity={0.92} />
    <g transform={`translate(${pan * 0.15} 0)`}>
      <path d="M-300 1120 L-120 1010 L40 1080 L230 960 L420 1070 L600 990 L820 1090 L1000 1000 L1380 1110 L1380 1250 L-300 1250Z" fill="#A9869F" opacity={0.65} />
    </g>
    <g transform={`translate(${pan * 0.35} 0)`}>
      <path d="M-400 1200 C-150 1110 120 1160 360 1150 C600 1140 800 1080 1080 1130 C1250 1160 1400 1140 1500 1150 L1500 1400 L-400 1400Z" fill="#E7C7A1" />
      <path d="M200 1160 C320 1180 420 1200 520 1240" stroke="#D2AC82" strokeWidth={10} fill="none" opacity={0.6} />
    </g>
    <g transform={`translate(${pan * 0.65} 0)`}>
      <path d="M-400 1340 C-100 1250 200 1300 480 1290 C760 1280 900 1230 1180 1270 C1300 1290 1420 1290 1500 1300 L1500 1600 L-400 1600Z" fill="#DBB088" />
      <path d="M560 1295 C680 1320 760 1360 860 1420" stroke="#C69A6E" strokeWidth={12} fill="none" opacity={0.55} />
    </g>
    <g transform={`translate(${pan} 0)`}>
      <path d="M-400 1520 C-60 1430 300 1500 600 1480 C860 1462 1100 1420 1500 1470 L1500 1920 L-400 1920Z" fill="#CC9E72" />
      <path d="M-200 1600 C100 1580 300 1620 520 1700" stroke="#B88A5E" strokeWidth={14} fill="none" opacity={0.5} />
      {[[-120, 1530], [930, 1480], [1240, 1500]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse cx={0} cy={0} rx={46} ry={22} fill="#8C9A7E" />
          <ellipse cx={30} cy={-8} rx={30} ry={18} fill="#7D8C70" />
        </g>
      ))}
    </g>
    <g opacity={0.35}>
      {[0, 1, 2].map((i) => {
        const x = ((f * 9 + i * 420) % 1600) - 300;
        return <path key={i} d={`M${x} ${1250 + i * 90} q 60 -12 120 0 t 120 0`} stroke="#FFF6E8" strokeWidth={4} fill="none" strokeLinecap="round" />;
      })}
    </g>
  </svg>
);

const Spring: React.FC<{f: number}> = ({f}) => (
  <g>
    <ellipse cx={540} cy={1560} rx={360} ry={86} fill="#B8A07E" />
    <ellipse cx={540} cy={1552} rx={320} ry={70} fill="#9DB4B1" />
    <ellipse cx={500} cy={1540} rx={180} ry={26} fill="#C4D6D2" opacity={0.7} />
    {[0, 1, 2].map((i) => {
      const p = ((f + i * 20) % 60) / 60;
      return <ellipse key={i} cx={600} cy={1556} rx={40 + p * 200} ry={8 + p * 40} fill="none" stroke="#EAF3F1" strokeWidth={4} opacity={0.8 * (1 - p)} />;
    })}
    {[[230, 1560], [850, 1570], [300, 1610], [790, 1615]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx={46} ry={24} fill={i % 2 ? '#A8987F' : '#BBAA90'} />
    ))}
    {[200, 230, 260, 840, 870].map((x, i) => (
      <path key={x} d={`M${x} 1560 C ${x + 6} 1480, ${x - 10} 1420, ${x + (i % 2 ? 18 : -14)} 1360`} stroke="#7D8C70" strokeWidth={8} fill="none" strokeLinecap="round" />
    ))}
    <g transform={`translate(880 1530) rotate(${Math.sin(f / 30) * 1.2})`}>
      <path d="M0 0 C -20 -160 10 -300 40 -420" stroke="#8A6E55" strokeWidth={26} fill="none" strokeLinecap="round" />
      {[-60, -20, 20, 60, 100, 140].map((r) => (
        <ellipse key={r} cx={40} cy={-420} rx={120} ry={22} fill={r % 40 ? '#8C9A7E' : '#7D8C70'} transform={`rotate(${r} 40 -420) translate(100 0)`} />
      ))}
    </g>
  </g>
);

const Bible: React.FC<{rot: number; k: number; title?: string}> = ({rot, k, title}) => {
  const lines = (x: number) =>
    Array.from({length: 22}).map((_, i) => <rect key={i} x={x} y={-560 + i * 52} width={i % 5 === 4 ? 230 : 380} height={10} rx={5} fill="#E2D6C6" />);
  return (
    <g transform={`translate(540 1000) rotate(${rot}) scale(${k})`}>
      <rect x={-500} y={-660} width={1000} height={1320} rx={18} fill="#000" opacity={0.08} transform="translate(14 22)" />
      <rect x={-500} y={-660} width={1000} height={1320} rx={18} fill={C.plum} />
      <rect x={-470} y={-640} width={470} height={1280} fill="#FBF5EA" />
      <rect x={0} y={-640} width={470} height={1280} fill="#F7EFE2" />
      <rect x={-8} y={-640} width={16} height={1280} fill="#E7DACA" />
      {lines(-430)}
      {lines(40)}
      {title ? (
        <text x={-235} y={-575} textAnchor="middle" fontFamily={F.serif} fontSize={40} letterSpacing={6} fill={C.plum}>
          {title}
        </text>
      ) : null}
      <rect x={-90} y={-620} width={14} height={300} fill={C.gold} />
    </g>
  );
};

const Night: React.FC<{o?: number}> = ({o = 1}) => (
  <>
    <Full style={{background: 'rgba(43,33,70,0.62)', mixBlendMode: 'multiply', opacity: o}} />
    <Full style={{background: 'radial-gradient(circle at 85% 62%, rgba(255,214,150,0.38) 0%, transparent 38%)', mixBlendMode: 'screen', opacity: o}} />
  </>
);

// ═════════════ 1. GANCHO: «¡Qué felicidad, amiga!» ═════════════
export const Hook: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const q = rel('a1_que', from);
  const conf = Array.from({length: 22}).map((_, i) => {
    const x = (i * 197) % 1080;
    const y = -80 + ((f * (5 + (i % 4)) + i * 140) % 2000);
    return <rect key={i} x={x} y={y} width={22} height={34} rx={3} fill={[C.rose, C.gold, C.blush, C.plum, C.sage][i % 5]} transform={`rotate(${f * (3 + (i % 5)) + i * 40} ${x + 11} ${y + 17})`} opacity={0.85} />;
  });
  const k = interpolate(f, [0, 60], [1.12, 1.0], {...CL, easing: Easing.out(Easing.cubic)});
  return (
    <Full style={{background: `radial-gradient(circle at 50% 75%, #FFF2E4 0%, ${C.blush} 55%, #EBC6D2 100%)`}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(540 ${1420}) scale(${2.1 * k})`}>
          <Bust l={AMIGA2} f={f + from} mood="laugh" look={[-3, -2]} seed={20} />
        </g>
        <g transform={`translate(860 ${1180 - 18 * Math.sin(f / 10)}) rotate(-10) scale(${spr(f, 4, 10, 160)})`}>
          <rect x={-90} y={-30} width={180} height={110} rx={18} fill={C.plum} />
          <path d="M-90 -30 L90 -30 L80 -100 L-80 -100Z" fill="#6E4A76" />
          <circle cx={0} cy={-92} r={44} fill="none" stroke={C.gold} strokeWidth={12} />
          <path d="M-18 -150 L0 -128 L18 -150 L0 -170Z" fill="#F4F0FA" stroke="#D8CFE6" strokeWidth={3} />
        </g>
        {conf}
        <Sparkle x={200} y={1150} d={q + 6} />
        <Sparkle x={930} y={980} d={q + 12} s={0.8} />
      </svg>
      <div style={T(170)}>
        <div style={kicker}>
          <Reveal d={0}>LE DIJISTE:</Reveal>
        </div>
        <div style={{marginTop: 34, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 18}}>
          <Strip d={q - 2} rot={-4} size={130} bg={C.plum} color={C.paper}>
            ¡Qué
          </Strip>
          <Strip d={q + 5} rot={2} size={130}>
            <i>felicidad,</i>
          </Strip>
          <Strip d={q + 12} rot={-2} size={130} bg={C.gold} color={C.brown}>
            amiga!
          </Strip>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 2. «y lo dijiste en serio.» ═════════════
export const Serio: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const s = rel('a2_serio', from);
  return (
    <Full style={{background: `radial-gradient(circle at 30% 70%, #FFF4E6 0%, ${C.blush} 60%)`}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(540 1360) scale(${interpolate(f, [0, 50], [2.25, 2.15], CL)})`}>
          <Bust l={PROTA} f={f + from} mood="laugh" look={[3, -1]} />
        </g>
        <Sparkle x={220} y={980} d={4} />
        <Sparkle x={880} y={900} d={10} s={0.7} />
      </svg>
      <div style={T(240)}>
        <div style={{...H, fontSize: 104}}>
          <Words text="y lo dijiste" d={0} />
        </div>
        <div style={{fontFamily: F.hand, fontWeight: 700, fontSize: 170, color: C.plum, lineHeight: 1, marginTop: 10, position: 'relative', display: 'inline-block'}}>
          <Write d={s - 6} dur={14}>en serio.</Write>
          <svg width={560} height={60} style={{...abs, left: 0, top: 160, overflow: 'visible'}}>
            <Draw d="M0 30 Q140 10 280 26 T 540 20" start={s + 6} dur={10} sw={8} color={C.rose} />
          </svg>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 3. «Pero esa noche, ya sola,» ═════════════
export const Noche: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const n = rel('b1_noche', from);
  const night = ease(f, 0, 14, 0, 1, Easing.inOut(Easing.cubic));
  const k = 1.0 + f * 0.0012;
  return (
    <Full style={{background: C.wall}}>
      <div style={{...abs, inset: 0, transformOrigin: '600px 1100px', transform: `scale(${k})`}}>
        <Room f={f + from} after alone mood="pensive" look={[-4, 2]} />
        <Night o={night} />
        <svg width={1080} height={1920} style={{...abs, inset: 0, opacity: night}}>
          <rect x={90} y={300} width={300} height={560} fill="#3A2E52" opacity={0.85} />
          <circle cx={290} cy={440} r={46} fill="#F3E9D6" />
          <circle cx={312} cy={428} r={44} fill="#3A2E52" opacity={0.85} />
          {[[150, 380], [210, 560], [340, 640], [130, 700]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={4} fill="#F3E9D6" opacity={0.8} />
          ))}
          <rect x={90 + 143} y={300} width={14} height={560} fill="#CFC6D6" opacity={0.7} />
          <rect x={90} y={300 + 273} width={300} height={14} fill="#CFC6D6" opacity={0.7} />
        </svg>
      </div>
      <div style={T(150, {textAlign: 'right', right: 80})}>
        <div style={{...H, fontSize: 110, color: C.paper}}>
          <Reveal d={2}>Pero</Reveal> <Reveal d={n - 3}>esa noche,</Reveal>
        </div>
        <div style={{fontFamily: F.script, fontSize: 170, color: C.blush, lineHeight: 1.1}}>
          <Write d={rel('b1_sola', from) - 6} dur={16}>ya sola…</Write>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 4. «te salió una pregunta que no le has contado a nadie:» ═════════════
export const Pregunta: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const p = rel('b2_pregunta', from);
  const nd = rel('b2_nadie', from);
  return (
    <Full style={{background: `radial-gradient(circle at 80% 65%, #5A4570 0%, ${NIGHT} 60%)`}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0, filter: 'brightness(0.78) saturate(0.8)'}}>
        <g transform={`translate(540 ${1340}) scale(${interpolate(f, [0, 90], [2.2, 2.35], CL)})`}>
          <Bust l={PROTA} f={f + from} mood="pensive" look={[-6, 4]} />
        </g>
      </svg>
      <Full style={{background: 'radial-gradient(circle at 88% 70%, rgba(255,210,150,0.35) 0%, transparent 35%)', mixBlendMode: 'screen'}} />
      <div style={T(190)}>
        <div style={{...H, fontSize: 84, color: C.paper}}>
          <Words text="te salió" d={0} />
        </div>
        <div style={{...H, fontSize: 130, color: C.blush, fontStyle: 'italic'}}>
          <Reveal d={p - 3}>una pregunta</Reveal>
        </div>
        <div style={{...H, fontSize: 74, color: C.paper, marginTop: 24}}>
          <Words text="que no le has contado" d={p + 12} stagger={2} />
        </div>
        <div style={{...H, fontSize: 120, color: C.paper}}>
          <Reveal d={nd - 3}>
            <Mark d={nd + 4} color="rgba(201,167,197,0.55)">a nadie.</Mark>
          </Reveal>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 5. «Dios… ¿te olvidaste de mí?» ═════════════
export const Olvidaste: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const d = vs('c1') - from;
  const k = interpolate(f, [0, 110], [1.0, 1.1], CL);
  return (
    <Full style={{background: `radial-gradient(circle at 50% 45%, #4A3A5C 0%, ${NIGHT} 55%, #1C1526 100%)`}}>
      <div style={{...abs, left: 90, top: 470, transform: `rotate(-3deg) scale(${k})`, transformOrigin: '450px 400px'}}>
        <Diary d={d} te={rel('c1_te', from) - 3} mi={rel('c1_mi', from) - 3} drop={ve('c1') - from + 6} />
      </div>
      <Full style={{background: 'radial-gradient(circle at 50% 40%, rgba(255,220,170,0.16) 0%, transparent 50%)', mixBlendMode: 'screen'}} />
    </Full>
  );
};

// ═════════════ 6. «Sentirlo no te hace mala persona.» ═════════════
export const Sentirlo: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const m = rel('d1_mala', from);
  return (
    <Full>
      <Lined bg={C.blush} line="#EBC9D4" />
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(540 ${1450}) scale(1.9)`}>
          <Bust l={PROTA} f={f + from} mood="soft" look={[0, 0]} />
        </g>
      </svg>
      <div style={T(240)}>
        <div style={{...H, fontSize: 150, color: C.plum}}>
          <Reveal d={0}>Sentirlo</Reveal>
        </div>
        <div style={{...H, fontSize: 96, marginTop: 10}}>
          <Words text="no te hace" d={6} />
        </div>
        <div style={{...H, fontSize: 110, fontStyle: 'italic', position: 'relative', display: 'inline-block'}}>
          <Reveal d={m - 3}>mala persona.</Reveal>
          <svg width={640} height={60} style={{...abs, left: -10, top: 50, overflow: 'visible'}}>
            <Draw d="M0 34 Q300 14 620 26" start={m + 14} dur={8} sw={10} color={C.plum} />
          </svg>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 7. «Y no eres la primera.» ═════════════
const Silhouette: React.FC<{c: string; hair: string}> = ({c, hair}) => (
  <g>
    <circle cx={0} cy={-260} r={58} fill={hair} />
    <path d="M-60 -210 C-90 -120 -100 -40 -110 0 L110 0 C100 -40 90 -120 60 -210 C30 -190 -30 -190 -60 -210Z" fill={c} />
  </g>
);
export const Primera: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const pr = rel('d2_primera', from);
  const people = [
    ['#B79AB3', '#8E7690'], ['#D9C3A8', '#A88B6A'], ['#C9A7C5', '#3A2530'], ['#E9C2CE', '#2A1D22'], ['#7D5A84', '#E3D2B6'],
  ];
  return (
    <Full style={{background: C.cream}}>
      <Lined bg={C.cream} line="#EEE5E8" />
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        {people.map(([c, h], i) => {
          const s = spr(f, 2 + i * 4, 11, 150);
          return (
            <g key={i} transform={`translate(${150 + i * 195} ${1500 + (1 - s) * 400}) scale(${i === 2 ? 1.12 : 0.95})`} opacity={i === 2 ? 1 : 0.75}>
              <Silhouette c={c} hair={h} />
            </g>
          );
        })}
      </svg>
      <div style={T(380)}>
        <div style={{...H, fontSize: 120}}>
          <Words text="Y no eres" d={0} />
        </div>
        <div style={{position: 'relative', display: 'inline-block'}}>
          <div style={{...H, fontSize: 160, fontStyle: 'italic', color: C.plum}}>
            <Reveal d={pr - 4}>la primera.</Reveal>
          </div>
          <Scribble w={760} h={230} d={pr + 4} sw={7} style={{left: -40, top: -20}} />
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 8. «En Génesis 16 encontramos a Agar,» ═════════════
export const Genesis: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const g = rel('e1_genesis', from);
  const a = rel('e1_agar', from);
  return (
    <Full style={{background: '#E4E8DF'}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <Bible rot={interpolate(f, [0, 70], [-6, -2], CL)} k={interpolate(f, [0, 70], [1.0, 1.12], CL)} title="GÉNESIS" />
      </svg>
      <div style={{...abs, left: 80, right: 80, top: 600, textAlign: 'center'}}>
        <Strip d={g - 2} rot={-2} size={64} font={F.sans} bg={C.plum} color={C.paper} style={{letterSpacing: '0.25em', fontWeight: 600}}>
          GÉNESIS 16
        </Strip>
        <div style={{fontFamily: F.script, fontSize: 290, color: C.plum, lineHeight: 1.2, marginTop: 30, textShadow: '0 0 30px rgba(255,252,250,0.9)'}}>
          <Write d={a - 4} dur={16}>Agar</Write>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 9. «una mujer extranjera, maltratada y huyendo hacia el desierto.» ═════════════
export const Desierto: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const pan = interpolate(f, [0, 140], [120, -120], CL);
  const walkX = interpolate(f, [0, 140], [820, 520], CL);
  return (
    <Full>
      <Desert f={f + from} pan={pan} />
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(${walkX} 1640) scale(-0.95 0.95)`}>
          <Robed f={f + from} walk />
        </g>
      </svg>
      <div style={T(190, {display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 22})}>
        <div style={{...H, fontSize: 64, color: C.paper}}>
          <Words text="una mujer" d={0} />
        </div>
        <Strip d={rel('e2_extranjera', from) - 3} rot={-3} size={96}>
          extranjera,
        </Strip>
        <Strip d={rel('e2_maltratada', from) - 3} rot={2} size={96} bg={C.blush}>
          maltratada
        </Strip>
        <Strip d={rel('e2_huyendo', from) - 3} rot={-2} size={96} bg={C.plum} color={C.paper}>
          <i>y huyendo</i>
        </Strip>
        <div style={{fontFamily: F.script, fontSize: 110, color: C.paper, marginLeft: 10, textShadow: '0 4px 18px rgba(62,41,67,0.45)'}}>
          <Write d={rel('e2_desierto', from) - 8} dur={14}>hacia el desierto</Write>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 10. «Nadie sale a buscarla.» ═════════════
export const Nadie: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const n = rel('e3_nadie', from);
  const k = interpolate(f, [0, 70], [1.35, 1.0], {...CL, easing: Easing.out(Easing.cubic)});
  return (
    <Full>
      <div style={{...abs, inset: 0, transformOrigin: '540px 1500px', transform: `scale(${k})`, filter: 'saturate(0.7)'}}>
        <Desert f={f + from} dusk={1} pan={-40} />
        <svg width={1080} height={1920} style={{...abs, inset: 0}}>
          {Array.from({length: 9}).map((_, i) => (
            <ellipse key={i} cx={930 - i * 46} cy={1700 - i * 22 + (i % 2) * 10} rx={10 - i * 0.6} ry={5} fill="#A9805A" opacity={0.6 - i * 0.05} />
          ))}
          <g transform="translate(520 1500) scale(0.32)">
            <Robed f={f + from} back />
          </g>
        </svg>
      </div>
      <div style={{...abs, left: 0, right: 0, top: 330, textAlign: 'center'}}>
        <div style={{...H, fontSize: 230, color: C.paper, textShadow: '0 6px 30px rgba(43,33,56,0.35)'}}>
          <Reveal d={n - 3}>Nadie</Reveal>
        </div>
        <div style={{...H, fontSize: 86, color: C.paper, fontStyle: 'italic', marginTop: 10}}>
          <Words text="sale a buscarla." d={n + 8} />
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 11. «Pero Dios sí.» ═════════════
export const DiosSi: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const d = rel('f1_dios', from);
  const si = rel('f1_si', from);
  const light = ease(f, si - 4, si + 14);
  return (
    <Full style={{background: `radial-gradient(circle at 50% 30%, #8A6792 0%, ${C.plum} 50%, #432A49 100%)`}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(540 -80) rotate(${Math.sin(f / 40) * 3})`} opacity={0.2 + light * 0.35}>
          {Array.from({length: 9}).map((_, i) => (
            <path key={i} d="M0 0 L-60 2200 L60 2200Z" fill={C.gold} transform={`rotate(${-36 + i * 9})`} />
          ))}
        </g>
        <path d="M-50 1700 C200 1640 500 1680 760 1660 C900 1650 1000 1640 1130 1660 L1130 1920 L-50 1920Z" fill="#CC9E72" opacity={0.9} />
        <g transform="translate(540 1690) scale(0.42)">
          <Robed f={f + from} back />
        </g>
        <circle cx={540} cy={1560} r={200 * light} fill="#FFE6B8" opacity={0.25 * light} />
      </svg>
      <div style={{...abs, left: 0, right: 0, top: 420, textAlign: 'center'}}>
        <div style={{...H, color: C.paper, fontSize: 120}}>
          <Reveal d={0}>Pero</Reveal>
        </div>
        <div style={{...H, color: C.paper, fontSize: 250, marginTop: 10}}>
          <Reveal d={d - 3}>Dios</Reveal>{' '}
          <Reveal d={si - 3}>
            <i style={{color: '#F4D9A6'}}>sí.</i>
          </Reveal>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 12. «La encuentra junto a una fuente,» ═════════════
export const Fuente: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const fu = rel('f2_fuente', from);
  return (
    <Full>
      <Desert f={f + from} pan={0} />
      <Full style={{background: 'radial-gradient(circle at 45% 70%, rgba(255,236,200,0.45) 0%, transparent 45%)', mixBlendMode: 'screen'}} />
      <svg width={1080} height={1920} style={{...abs, inset: 0, transformOrigin: '540px 1550px', transform: `scale(${interpolate(f, [0, 70], [1.0, 1.06], CL)})`}}>
        <Spring f={f + from} />
        <g transform="translate(150 1600) scale(0.66)">
          <Robed f={f + from} />
        </g>
      </svg>
      <div style={T(230)}>
        <div style={{...H, fontSize: 96, color: C.paper}}>
          <Words text="La encuentra" d={0} />
        </div>
        <div style={{...H, fontSize: 96, color: C.paper}}>
          <Words text="junto a una" d={8} />
        </div>
        <div style={{fontFamily: F.script, fontSize: 210, color: '#FBE6C8', lineHeight: 1.05, textShadow: '0 4px 24px rgba(62,41,67,0.4)'}}>
          <Write d={fu - 5} dur={14}>fuente,</Write>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 13. «conoce su situación y la llama por su nombre.» ═════════════
export const Nombre: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const n4 = vs('f4') - from;
  const nm = rel('f4_nombre', from);
  const glow = ease(f, nm - 6, nm + 12);
  return (
    <Full style={{background: `radial-gradient(circle at 70% 20%, #FFF1D8 0%, #EED3C4 40%, #C79FAF 100%)`}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(860 -60)`} opacity={0.35 + glow * 0.3}>
          {Array.from({length: 6}).map((_, i) => (
            <path key={i} d="M0 0 L-70 1500 L40 1500Z" fill="#FFF3DA" transform={`rotate(${18 + i * 7})`} />
          ))}
        </g>
        <g transform={`translate(540 ${1380}) scale(${interpolate(f, [0, 100], [2.2, 2.32], CL)})`}>
          <Bust l={AGAR} f={f + from} mood={f > nm ? 'soft' : 'pensive'} look={[5, -6]} seed={44} />
        </g>
      </svg>
      <div style={T(200)}>
        <div style={{...H, fontSize: 78}}>
          <Words text="conoce su situación" d={0} />
        </div>
        <div style={{...H, fontSize: 78, marginTop: 6}}>
          <Words text="y la llama por su nombre:" d={n4} stagger={2} />
        </div>
        <div
          style={{
            fontFamily: F.script,
            fontSize: 250,
            color: C.plum,
            lineHeight: 1.1,
            marginTop: 10,
            textShadow: `0 0 ${40 * glow}px rgba(255,226,170,${0.9 * glow})`,
          }}
        >
          <Write d={nm + 2} dur={16}>Agar</Write>
        </div>
        <div style={{...kicker, fontSize: 28, opacity: ease(f, nm + 14, nm + 22)}}>GÉNESIS 16:8</div>
      </div>
    </Full>
  );
};

// ═════════════ 14. «Y Agar reconoce algo que cambiaría su manera de mirar aquel encuentro:» ═════════════
export const Mirar: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const m = rel('g1_mirar', from);
  const cut = m - 16;
  const B = f >= cut;
  const fe = f - cut;
  return (
    <Full style={{background: B ? C.cream : `radial-gradient(circle at 70% 20%, #FFF1D8 0%, #EED3C4 45%, #C79FAF 100%)`}}>
      {!B ? (
        <>
          <svg width={1080} height={1920} style={{...abs, inset: 0}}>
            <g transform={`translate(${interpolate(f, [0, cut], [600, 520], CL)} 1300) scale(1.7)`}>
              <Bust l={AGAR} f={f + from} mood="soft" look={[2, -7]} seed={44} />
            </g>
          </svg>
          <div style={T(260)}>
            <div style={{...H, fontSize: 100}}>
              <Words text="Y Agar reconoce" d={0} />
            </div>
            <div style={{...H, fontSize: 100, fontStyle: 'italic', color: C.plum}}>
              <Words text="algo…" d={12} />
            </div>
          </div>
        </>
      ) : (
        <>
          <Lined bg={C.cream} line="#EEE5E8" />
          <svg width={1080} height={1920} style={{...abs, inset: 0}}>
            <g transform="translate(540 1280)">
              <circle r={150 * ease(fe, 10, 26)} fill="#F4D9A6" opacity={0.5} />
              <Draw d="M-380 0 C-220 -230 220 -230 380 0 C220 230 -220 230 -380 0Z" start={cut + 0} dur={14} sw={10} />
              <circle r={110 * ease(fe, 8, 18, 0, 1, Easing.out(Easing.back(1.6)))} fill={C.plum} />
              <circle r={44 * ease(fe, 12, 20)} fill={C.gold} />
              <circle cx={30} cy={-34} r={16 * ease(fe, 14, 20)} fill="#FFFCFA" />
              {Array.from({length: 8}).map((_, i) => (
                <g key={i} transform={`rotate(${-70 + i * 20})`} opacity={ease(fe, 16 + i, 22 + i)}>
                  <path d="M0 -250 L0 -300" stroke={C.plum} strokeWidth={8} strokeLinecap="round" />
                </g>
              ))}
            </g>
          </svg>
          <div style={T(250)}>
            <div style={{...H, fontSize: 84}}>
              <Words text="que cambiaría su manera de" d={0} stagger={2} />
            </div>
            <div style={{fontFamily: F.script, fontSize: 230, color: C.plum, lineHeight: 1.05}}>
              <Write d={m - cut - 4} dur={14}>mirar</Write>
            </div>
            <div style={{...H, fontSize: 70, fontStyle: 'italic', color: C.muted}}>
              <Words text="aquel encuentro:" d={rel('g1_encuentro', from) - cut - 3} />
            </div>
          </div>
        </>
      )}
    </Full>
  );
};

// ═════════════ 15. «Dios la había visto.» ═════════════
export const Visto: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const v = rel('g2_visto', from);
  const lit = ease(f, v - 2, v + 14);
  return (
    <Full style={{background: `radial-gradient(circle at 50% 72%, rgba(255,230,180,${0.4 + 0.5 * lit}) 0%, ${C.cream} 50%)`}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <ellipse cx={540} cy={1660} rx={260 + 60 * lit} ry={60 + 14 * lit} fill="#F4D9A6" opacity={0.6} />
        <g transform="translate(540 1660) scale(0.82)">
          <Robed f={f + from} />
        </g>
        <Sparkle x={300} y={1300} d={v + 4} />
        <Sparkle x={800} y={1220} d={v + 9} s={0.8} />
      </svg>
      <div style={{...abs, left: 0, right: 0, top: 360, textAlign: 'center'}}>
        <div style={{...H, fontSize: 120}}>
          <Words text="Dios la había" d={0} />
        </div>
        <div style={{position: 'relative', display: 'inline-block', marginTop: 10}}>
          <Stamp d={v - 3} rot={-3}>
            <div style={{...H, fontSize: 230, fontStyle: 'italic', color: C.plum}}>visto.</div>
          </Stamp>
          <Scribble w={700} h={300} d={v + 6} sw={8} style={{left: -60, top: -20}} />
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 16. «Por eso lo llama "El-Roi": el Dios que me ve.» ═════════════
export const ElRoi: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const er = rel('h1_elroi', from);
  const h2 = vs('h2') - from;
  return (
    <Full style={{background: '#E4E8DF'}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0, opacity: 0.55}}>
        <Bible rot={-4} k={1.05} />
      </svg>
      <div
        style={{
          ...abs,
          left: 70,
          right: 70,
          top: 520,
          background: C.paper,
          padding: '60px 60px 70px',
          boxShadow: '0 24px 50px rgba(62,41,67,0.18)',
          transform: `rotate(-1.5deg) translateY(${interpolate(spr(f, 0, 14, 120), [0, 1], [90, 0])}px)`,
          textAlign: 'center',
        }}
      >
        <div style={{...kicker, fontSize: 30}}>GÉNESIS 16:13</div>
        <div style={{...H, fontSize: 70, marginTop: 30}}>
          <Words text="Por eso lo llama" d={0} />
        </div>
        <div style={{marginTop: 16}}>
          <Stamp d={er - 3} rot={-2}>
            <div style={{...H, fontSize: 210, color: C.plum, letterSpacing: '-0.01em'}}>«El-Roi»</div>
          </Stamp>
        </div>
        <div style={{width: 120, height: 4, background: C.gold, margin: '26px auto', transform: `scaleX(${ease(f, er + 6, er + 16)})`}} />
        <div style={{fontFamily: F.script, fontSize: 124, color: C.plum, lineHeight: 1.05, whiteSpace: 'nowrap'}}>
          <Mark d={rel('h2_ve', from) - 2} dur={14} h={0.36}>
            <Write d={h2 - 2} dur={22}>el Dios que me ve</Write>
          </Mark>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 17. «Su historia no se resolvió en ese momento.» ═════════════
export const Historia: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const mo = rel('i1_momento', from);
  return (
    <Full>
      <div style={{...abs, inset: 0, filter: 'saturate(0.85)'}}>
        <Desert f={f + from} dusk={1} pan={interpolate(f, [0, 90], [-60, 40], CL)} />
      </div>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(540 1700) scale(${interpolate(f, [0, 90], [1.0, 1.06], CL)})`}>
          <Robed f={f + from} back />
        </g>
      </svg>
      <div style={T(240)}>
        <div style={{...H, fontSize: 100, color: C.paper}}>
          <Words text="Su historia" d={0} />
        </div>
        <div style={{...H, fontSize: 100, color: C.paper, fontStyle: 'italic'}}>
          <Words text="no se resolvió" d={8} />
        </div>
        <div style={{...H, fontSize: 80, color: C.blush, marginTop: 6}}>
          <Words text="en ese momento." d={mo - 8} />
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 18. «Pero en medio de su aflicción descubrió que no era invisible para Dios.» ═════════════
export const Invisible: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const iv = rel('i2_invisible', from);
  const fill = ease(f, iv - 2, iv + 16, 0, 1, Easing.inOut(Easing.cubic));
  return (
    <Full style={{background: `radial-gradient(circle at 50% 68%, rgba(244,217,166,${0.2 + 0.6 * fill}) 0%, ${C.cream} 55%)`}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform="translate(540 1700) scale(0.95)">
          <g opacity={fill}>
            <Robed f={f + from} />
          </g>
          <g opacity={1 - fill} style={{filter: 'grayscale(1) brightness(1.55) contrast(0.6)'}}>
            <g opacity={0.35}>
              <Robed f={f + from} />
            </g>
          </g>
        </g>
        <Sparkle x={290} y={1330} d={iv + 10} />
        <Sparkle x={810} y={1260} d={iv + 14} s={0.8} />
      </svg>
      <div style={T(200)}>
        <div style={{...H, fontSize: 70}}>
          <span style={{fontSize: 60}}><Words text="Pero en medio de su aflicción" d={0} stagger={2} /></span>
        </div>
        <div style={{...H, fontSize: 70, marginTop: 6}}>
          <Words text="descubrió que no era" d={rel('i2_afliccion', from) + 14} stagger={2} />
        </div>
        <div
          style={{
            ...H,
            fontSize: 190,
            fontStyle: 'italic',
            marginTop: 10,
            color: `rgba(92,58,99,${fill})`,
            WebkitTextStroke: `3px rgba(92,58,99,${1 - fill * 0.7})`,
            opacity: ease(f, iv - 10, iv - 4),
          }}
        >
          invisible
        </div>
        <div style={{...H, fontSize: 96, color: C.plum}}>
          <Words text="para Dios." d={iv + 10} />
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 19. «Que la vida de otras avance de otra forma» ═════════════
const Polaroid: React.FC<{x: number; y: number; rot: number; children: React.ReactNode; caption: string}> = ({x, y, rot, children, caption}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-170} y={-200} width={340} height={410} fill="#000" opacity={0.12} transform="translate(10 16)" />
    <rect x={-170} y={-200} width={340} height={410} fill={C.paper} />
    <rect x={-145} y={-175} width={290} height={290} fill={C.blush} />
    {children}
    <text x={0} y={175} textAnchor="middle" fontFamily={F.hand} fontWeight={700} fontSize={44} fill={C.plum}>
      {caption}
    </text>
  </g>
);
export const Otras: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const slide = interpolate(f, [0, 80], [380, -260], CL);
  return (
    <Full>
      <Lined bg={C.cream} line="#EEE5E8" />
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(${slide} 0)`}>
          <Polaroid x={300} y={1300} rot={-6} caption="¡me comprometí!">
            <g transform="translate(0 -30)">
              <circle r={70} fill="none" stroke={C.gold} strokeWidth={18} />
              <path d="M-26 -96 L0 -66 L26 -96 L0 -122Z" fill="#F4F0FA" stroke="#D8CFE6" strokeWidth={3} />
            </g>
          </Polaroid>
          <Polaroid x={700} y={1220} rot={5} caption="nos casamos">
            <g transform="translate(0 -30)">
              <circle cx={-34} cy={0} r={50} fill="none" stroke={C.gold} strokeWidth={10} />
              <circle cx={34} cy={0} r={50} fill="none" stroke={C.gold} strokeWidth={10} />
            </g>
          </Polaroid>
          <Polaroid x={1100} y={1330} rot={-3} caption="¡nuestra casa!">
            <g transform="translate(0 -20)">
              <path d="M-90 0 L0 -80 L90 0Z" fill={C.plum} />
              <rect x={-70} y={0} width={140} height={100} fill={C.paper} />
              <rect x={-20} y={40} width={40} height={60} fill={C.rose} />
            </g>
          </Polaroid>
        </g>
      </svg>
      <div style={T(240)}>
        <div style={{...H, fontSize: 80}}>
          <Words text="Que la vida" d={0} />
        </div>
        <div style={{...H, fontSize: 150, fontStyle: 'italic', color: C.plum}}>
          <Reveal d={rel('j1_otras', from) - 8}>de otras</Reveal>
        </div>
        <div style={{...H, fontSize: 80, marginTop: 6}}>
          <Words text="avance de otra" d={rel('j1_otras', from) + 4} />{' '}
          <Reveal d={rel('j1_forma', from) - 3}>
            <Mark d={rel('j1_forma', from) + 2}>forma</Mark>
          </Reveal>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 20. «no significa que Dios haya dejado de verte a ti.» ═════════════
export const Verte: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const vt = rel('j2_verte', from);
  const lit = ease(f, vt - 6, vt + 14);
  return (
    <Full style={{background: `radial-gradient(circle at 75% 15%, rgba(255,236,200,${0.5 + 0.5 * lit}) 0%, ${C.blush} 50%, #E7C3D0 100%)`}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform="translate(900 -80)" opacity={0.25 + 0.35 * lit}>
          {Array.from({length: 5}).map((_, i) => (
            <path key={i} d="M0 0 L-70 1600 L40 1600Z" fill="#FFF3DA" transform={`rotate(${20 + i * 8})`} />
          ))}
        </g>
        <g transform={`translate(540 1400) scale(${interpolate(f, [0, 90], [2.15, 2.3], CL)})`}>
          <Bust l={PROTA} f={f + from} mood={f > vt ? 'smile' : 'soft'} look={[5, -6]} />
        </g>
      </svg>
      <div style={T(210)}>
        <div style={{...H, fontSize: 66}}>
          <Words text="no significa que" d={0} />
        </div>
        <div style={{...H, fontSize: 66}}>
          <Words text="Dios haya dejado de" d={rel('j2_dios', from) - 3} stagger={2} />
        </div>
        <div style={{...H, fontSize: 170, fontStyle: 'italic', color: C.plum, marginTop: 6}}>
          <Reveal d={vt - 3}>
            <Mark d={vt + 6} dur={14}>verte a ti.</Mark>
          </Reveal>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 21. «Puede que nadie haya escuchado esa pregunta de anoche.» ═════════════
export const Anoche: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const nd = rel('k1_nadie', from);
  const an = rel('k1_anoche', from);
  return (
    <Full style={{background: `radial-gradient(circle at 50% 60%, #4A3A5C 0%, ${NIGHT} 55%, #1C1526 100%)`}}>
      <div style={{...abs, left: 90, top: 820, transform: `rotate(-3deg) scale(0.8)`, transformOrigin: '450px 300px', opacity: 0.9}}>
        <Diary d={-100} te={-100} mi={-100} drop={-100} />
      </div>
      <div style={T(200)}>
        <div style={{...H, fontSize: 84, color: C.paper}}>
          <Words text="Puede que" d={0} />{' '}
          <Reveal d={nd - 3}>
            <Mark d={nd + 4} color="rgba(201,167,197,0.55)">nadie</Mark>
          </Reveal>
        </div>
        <div style={{...H, fontSize: 84, color: C.paper}}>
          <Words text="haya escuchado" d={nd + 8} />
        </div>
        <div style={{...H, fontSize: 84, color: C.blush, fontStyle: 'italic'}}>
          <Words text="esa pregunta de anoche." d={an - 14} />
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 22. «Dios sí.» ═════════════
export const Final: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const si = rel('k2_si', from);
  const dawn = ease(f, 0, 30, 0, 1, Easing.inOut(Easing.cubic));
  return (
    <Full style={{background: NIGHT}}>
      <Full style={{background: `radial-gradient(circle at 50% 40%, #FFF3DA 0%, #F4D9A6 22%, ${C.blush} 50%, #C9A7C5 100%)`, opacity: dawn}} />
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(540 760) rotate(${f * 0.3})`} opacity={0.3 * dawn}>
          {Array.from({length: 16}).map((_, i) => (
            <path key={i} d="M0 0 L-40 -1400 L40 -1400Z" fill="#FFFFFF" transform={`rotate(${i * 22.5})`} />
          ))}
        </g>
      </svg>
      <div style={{...abs, left: 90, top: 1060, transform: `rotate(-3deg) scale(0.72)`, transformOrigin: '450px 300px', opacity: 1 - 0.35 * dawn}}>
        <Diary d={-100} te={-100} mi={-100} drop={-100} />
      </div>
      <div style={{...abs, left: 0, right: 0, top: 380, textAlign: 'center'}}>
        <div style={{...H, fontSize: 250, color: C.plum, lineHeight: 1}}>
          <Reveal d={-2}>Dios</Reveal>
        </div>
        <div style={{fontFamily: F.script, fontSize: 330, color: C.plum, lineHeight: 0.9, textShadow: '0 0 40px rgba(255,243,218,0.9)'}}>
          <Write d={si - 3} dur={14}>sí.</Write>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 23. Cierre de marca ═════════════
export const Logo: React.FC<P> = () => {
  const f = useCurrentFrame();
  const s = spr(f, 0, 16, 110);
  return (
    <Full>
      <Lined bg={C.cream} line="#EEE5E8" />
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <Sprig x={150} y={1620} scale={1.2} rot={-20} grow={ease(f, 0, 22)} />
        <Sprig x={950} y={460} scale={0.85} rot={160} grow={ease(f, 4, 26)} color="#9EAB90" />
      </svg>
      <div style={{...abs, left: 0, right: 0, top: 690, textAlign: 'center'}}>
        <Img src={staticFile('logo.png')} style={{width: 840, opacity: Math.min(1, s * 1.3), transform: `scale(${0.92 + 0.08 * s})`}} />
        <div style={{...H, fontSize: 64, fontStyle: 'italic', color: C.plum, marginTop: 36}}>
          <Words text="El-Roi · el Dios que me ve" d={6} stagger={2} />
        </div>
        <div style={{fontFamily: F.sans, fontSize: 36, color: C.muted, marginTop: 30, opacity: ease(f, 14, 24)}}>
          Únete a la comunidad · <span style={{color: C.plum, fontWeight: 600}}>enlace en el perfil</span>
        </div>
      </div>
    </Full>
  );
};

import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Bust, PROTA} from './char';
import {C, Circled, CL, Draw, ease, F, Full, Lined, Mark, Reveal, spr, Stamp, textWidth, vc, vev, vs, Words, Write} from './lib';
import {Room, Sprig} from './props';
import {Chain, Community, Envelope, Garden, Kitchen, Notice, PabloWriting, Papyrus, PrayerRoom, RomanRoom, Soldier, Street, Table, Walker} from './world';

/*
 * VIRTUOSAS · Reel 3 — «Contentamiento no es resignación» (guion definitivo, voz VIRTUOSAS_03_v2)
 * Misma identidad de la serie: Playfair Display / DM Sans / Allura / Caveat, paleta lavanda–crema, vector plano,
 * resaltador, círculo manuscrito, sellos y tiras de papel. Cada animación se ancla a la narración real (src/timeline.json).
 */
type P = {from: number};
const abs: React.CSSProperties = {position: 'absolute'};
const T = (top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({...abs, left: 96, right: 90, top, ...extra});
const H = {fontFamily: F.serif, color: C.brown, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.08};
const kicker: React.CSSProperties = {fontFamily: F.sans, fontWeight: 600, letterSpacing: '0.3em', fontSize: 30, color: C.plum};
const E = (k: string, from: number) => vev(k) - from;
const L = (id: string, from: number) => vs(id) - from;
const Q = (k: string, from: number) => vc(k) - from;
const GLOW = '0 0 26px rgba(255,248,236,0.95)';
/** tamaño de fuente para que un texto quepa en una línea dentro de `width` px (medido con la fuente ya cargada) */
const lineSize = (text: string, font: string, max: number, width: number) => Math.min(max, Math.floor((100 * width) / Math.max(1, textWidth(text, font.replace('{s}', '100')))));

const Sparkle: React.FC<{x: number; y: number; d: number; s?: number; color?: string}> = ({x, y, d, s = 1, color = C.gold}) => {
  const f = useCurrentFrame();
  const k = spr(f, d, 9, 200) * (1 - ease(f, d + 30, d + 45));
  return (
    <g transform={`translate(${x} ${y}) scale(${k * s}) rotate(${f * 2})`}>
      <path d="M0 -30 Q4 -4 30 0 Q4 4 0 30 Q-4 4 -30 0 Q-4 -4 0 -30Z" fill={color} />
    </g>
  );
};

/** Tira de papel recortado (recurso de la serie) */
const Strip: React.FC<{d: number; children: React.ReactNode; bg?: string; color?: string; rot?: number; size?: number; font?: string; weight?: number; style?: React.CSSProperties}> = ({
  d,
  children,
  bg = C.paper,
  color = C.brown,
  rot = -2,
  size = 64,
  font = F.serif,
  weight = 500,
  style,
}) => {
  const f = useCurrentFrame();
  const s = spr(f, d, 12, 170);
  return (
    <div
      style={{
        display: 'inline-block',
        background: bg,
        color,
        fontFamily: font,
        fontSize: size,
        fontWeight: weight,
        lineHeight: 1.15,
        padding: '0.14em 0.42em 0.2em',
        boxShadow: '0 12px 22px rgba(43,33,56,0.18)',
        clipPath: 'polygon(0 4%, 3% 0, 97% 3%, 100% 0, 99% 96%, 96% 100%, 4% 97%, 0 100%)',
        transform: `rotate(${rot}deg) scale(${1.4 - 0.4 * s})`,
        opacity: ease(f, d, d + 4),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const Card: React.FC<{d: number; top: number; children: React.ReactNode; rot?: number}> = ({d, top, children, rot = -1.5}) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        ...abs,
        left: 70,
        right: 70,
        top,
        background: C.paper,
        boxShadow: '0 24px 50px rgba(62,41,67,0.2)',
        padding: '46px 44px 52px',
        transform: `rotate(${rot}deg) translateY(${interpolate(spr(f, d, 14, 120), [0, 1], [-240, 0])}px)`,
        opacity: ease(f, d, d + 6),
      }}
    >
      {children}
    </div>
  );
};

const Desat: React.FC<{o: number}> = ({o}) => (o > 0.001 ? <Full style={{background: '#9A9098', mixBlendMode: 'saturation', opacity: o}} /> : null);

const TornBand: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  if (f < at - 7 || f > at + 7) return null;
  const p = interpolate(f, [at - 7, at + 7], [-1700, 1700], {...CL, easing: Easing.inOut(Easing.sin)});
  return (
    <div style={{...abs, left: -400, top: 560, width: 1900, height: 820, background: C.blush, transform: `translateX(${p}px) rotate(-14deg)`, clipPath: 'polygon(2% 0, 98% 4%, 100% 50%, 97% 100%, 3% 96%, 0 50%)', boxShadow: '0 30px 60px rgba(0,0,0,0.25)'}}>
      <div style={{...abs, inset: 30, background: C.paper, opacity: 0.6, clipPath: 'polygon(1% 6%, 99% 0, 100% 94%, 0 100%)'}} />
    </div>
  );
};

const Polaroid: React.FC<{x: number; y: number; rot: number; s?: number; caption: string; children: React.ReactNode}> = ({x, y, rot, s = 1, caption, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-170} y={-200} width={340} height={410} fill="#000" opacity={0.12} transform="translate(10 16)" />
    <rect x={-170} y={-200} width={340} height={410} fill={C.paper} />
    <rect x={-145} y={-175} width={290} height={290} fill={C.blush} />
    {children}
    <text x={0} y={175} textAnchor="middle" fontFamily={F.hand} fontWeight={700} fontSize={46} fill={C.plum}>
      {caption}
    </text>
  </g>
);

// ═════════════ 1 · EL GANCHO (fotos de amigas celebrando) ═════════════
export const Gancho: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const q2 = E('g_q2', from);
  const q3 = E('g_q3', from);
  const fade = ease(f, q3, q3 + 20);
  const pol = (i: number) => spr(f, 2 + i * 7, 12, 120);
  const drift = (i: number) => Math.sin((f + i * 20) / 30) * 8;
  return (
    <Full style={{background: `radial-gradient(circle at 50% 70%, #FFF3E6 0%, ${C.blush} 55%, #E8C5D2 100%)`}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g opacity={1 - 0.45 * fade}>
          <g transform={`translate(0 ${(1 - pol(0)) * 400 + drift(0)})`} opacity={Math.min(1, pol(0) * 1.4)}>
            <Polaroid x={190} y={830} rot={-8 - fade * 4} s={0.62} caption="¡me comprometí!">
              <g transform="translate(0 -30)">
                <circle r={70} fill="none" stroke={C.gold} strokeWidth={18} />
                <path d="M-26 -96 L0 -66 L26 -96 L0 -122Z" fill="#F4F0FA" stroke="#D8CFE6" strokeWidth={3} />
              </g>
            </Polaroid>
          </g>
          <g transform={`translate(0 ${(1 - pol(1)) * 400 + drift(1)})`} opacity={Math.min(1, pol(1) * 1.4)}>
            <Polaroid x={420} y={760} rot={5} s={0.62} caption="nos casamos">
              <g transform="translate(0 -30)">
                <circle cx={-34} r={50} fill="none" stroke={C.gold} strokeWidth={10} />
                <circle cx={34} r={50} fill="none" stroke={C.gold} strokeWidth={10} />
              </g>
            </Polaroid>
          </g>
          <g transform={`translate(0 ${(1 - pol(2)) * 400 + drift(2)})`} opacity={Math.min(1, pol(2) * 1.4)}>
            <Polaroid x={660} y={820} rot={-4} s={0.62} caption="¡nuestra casa!">
              <g transform="translate(0 -20)">
                <path d="M-90 0 L0 -80 L90 0Z" fill={C.plum} />
                <rect x={-70} y={0} width={140} height={100} fill={C.paper} />
                <rect x={-20} y={40} width={40} height={60} fill={C.rose} />
              </g>
            </Polaroid>
          </g>
          <g transform={`translate(0 ${(1 - pol(3)) * 400 + drift(3)})`} opacity={Math.min(1, pol(3) * 1.4)}>
            <Polaroid x={890} y={760} rot={7 + fade * 4} s={0.62} caption="¡me gradué!">
              <g transform="translate(0 -30)">
                <path d="M-100 -10 L0 -60 L100 -10 L0 40Z" fill={C.brown} />
                <rect x={-50} y={10} width={100} height={50} rx={10} fill={C.brown} />
                <path d="M80 -6 L84 60" stroke={C.gold} strokeWidth={6} />
                <circle cx={84} cy={66} r={10} fill={C.gold} />
              </g>
            </Polaroid>
          </g>
        </g>
        <g transform={`translate(540 ${1520 + 10 * Math.sin(f / 40)}) scale(${interpolate(f, [0, 130], [2.05, 2.15], CL)})`}>
          <Bust l={PROTA} f={f + from} mood={f < q2 ? 'smile' : f < q3 ? 'soft' : 'pensive'} look={f < q3 ? [-3, -6] : [-2, 4]} />
        </g>
        <Sparkle x={300} y={640} d={10} s={0.7} />
        <Sparkle x={780} y={620} d={22} s={0.6} />
      </svg>
      <div style={T(150)}>
        <div style={{...H, fontSize: 84}}>
          <Words text="¿Alguna vez has sentido" d={E('g_q1', from)} stagger={4} />
        </div>
        <div style={{...H, fontSize: 92, fontStyle: 'italic', color: C.plum, marginTop: 4}}>
          <Words text="que todos avanzan…" d={q2} stagger={4} />
        </div>
        <div style={{fontFamily: F.script, fontSize: 190, color: C.plum, lineHeight: 1.05, marginTop: 2}}>
          <Write d={q3} dur={20}>menos tú?</Write>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 2 · LAS ESPERAS QUE DUELEN ═════════════
export const Esperas: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const medio = E('e_medio', from);
  const rostro = E('e_rostro', from);
  if (f >= rostro) {
    const g = f - rostro;
    return (
      <Full style={{background: 'radial-gradient(circle at 70% 25%, #FFF1E2 0%, #EBD9E0 50%, #D9C6D2 100%)'}}>
        <svg width={1080} height={1920} style={{...abs, inset: 0}}>
          <g transform={`translate(540 ${1400 + g * 0.6}) scale(${interpolate(g, [0, 90], [2.3, 2.42], CL)})`}>
            <Bust l={PROTA} f={f + from} mood="pensive" look={[-5, 5]} />
          </g>
        </svg>
        <Desat o={0.35} />
        <div style={T(230)}>
          <div style={{...H, fontSize: 80}}>
            <Words text="Una oración que parece" d={rostro + 4} stagger={4} />
          </div>
          <div style={{...H, fontSize: 92, fontStyle: 'italic', color: C.plum}}>
            <Reveal d={Q('s2_respuesta', from) - 14}>seguir esperando</Reveal>
          </div>
          <div style={{...H, fontSize: 92, fontStyle: 'italic', color: C.plum}}>
            <Reveal d={Q('s2_respuesta', from) - 4}>
              <Mark d={Q('s2_respuesta', from) + 4} color="#E2D3DE">
                respuesta.
              </Mark>
            </Reveal>
          </div>
        </div>
      </Full>
    );
  }
  if (f >= medio) {
    const g = f - medio;
    const drop = ease(g, 4, 26, 0, 0.7, Easing.inOut(Easing.cubic));
    return (
      <Full>
        <div style={{...abs, inset: 0, transformOrigin: '520px 1000px', transform: `scale(${interpolate(g, [0, 60], [1.5, 1.58], CL)})`}}>
          <Street f={f + from} pan={-60} glow={0.45} />
          <svg width={1080} height={1920} style={{...abs, inset: 0}}>
            <g transform={`translate(470 ${1580 - 1120 * 0.64}) scale(0.64)`}>
              <Walker l={PROTA} f={f + from} hold="card" tote mood="pensive" look={[2, 8]} headDrop={drop}>
                <g transform={`translate(70 ${420 + drop * 60}) rotate(${-6 + drop * 10}) scale(0.42)`}>
                  <Notice stamp={1} />
                </g>
              </Walker>
            </g>
          </svg>
        </div>
        <Desat o={ease(g, 4, 30, 0.1, 0.4)} />
        <div style={T(170)}>
          <Strip d={medio + 2} rot={-2} size={74} style={{fontStyle: 'italic', whiteSpace: 'nowrap'}}>
            Una puerta que se cerró.
          </Strip>
        </div>
      </Full>
    );
  }
  const st = E('e_stamp', from);
  return (
    <Full style={{background: C.cream}}>
      <Lined bg={C.cream} line="#EEE5E8" margin={false} />
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(540 1080) rotate(${-4 + f * 0.03}) scale(${interpolate(f, [0, 60], [0.96, 1.04], CL)})`}>
          <Notice stamp={Math.min(1, spr(f, st, 11, 220))} w={900} />
        </g>
      </svg>
      <div style={T(240)}>
        <Strip d={L('s2a', from)} rot={-2} size={70} style={{fontStyle: 'italic', whiteSpace: 'nowrap'}}>
          Una respuesta que no llegó.
        </Strip>
      </div>
    </Full>
  );
};

// ═════════════ 3 · LA VIDA NO ESTÁ EN PAUSA (camina; de la frustración a la reflexión) ═════════════
export const Pausa: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const vida = E('p_vida', from);
  const com = E('p_comienza', from);
  const dur = vs('s4a') - from;
  const x = interpolate(f, [0, dur], [-120, 960], CL);
  const up = ease(f, vida - 10, vida + 20, 0, 1, Easing.inOut(Easing.cubic));
  const color = ease(f, vida - 10, com + 20, 0, 1, Easing.inOut(Easing.cubic));
  const k = interpolate(f, [0, dur], [1.18, 1.08], CL);
  const camX = interpolate(x, [-120, 960], [220, -220]);
  return (
    <Full>
      <div style={{...abs, inset: 0, transformOrigin: '540px 1150px', transform: `scale(${k}) translateX(${camX * 0.35}px)`}}>
        <Street f={f + from} pan={-x * 0.35} glow={0.25 + 0.75 * color} />
        <svg width={1080} height={1920} style={{...abs, inset: 0}}>
          <g transform={`translate(${x} ${1580 - 1120 * 0.64}) scale(0.64)`}>
            <Walker l={PROTA} f={f + from} walk={0.9} tote mood={up > 0.5 ? 'soft' : 'pensive'} look={up > 0.5 ? [4, -5] : [3, 7]} headDrop={0.7 * (1 - up)} />
          </g>
        </svg>
      </div>
      <Desat o={0.5 * (1 - color)} />
      <Full style={{background: `radial-gradient(circle at 75% 30%, rgba(255,226,170,${0.3 * color}) 0%, transparent 55%)`}} />
      <div style={T(170)}>
        <div style={{...H, fontSize: 70}}>
          <Words text="Y sin darnos cuenta, podemos vivir" d={4} stagger={3} />
        </div>
        <div style={{...H, fontSize: 96, fontStyle: 'italic', color: C.plum, marginTop: 6}}>
          <Words text="esperando que algo cambie" d={Q('s3_esperando', from) - 6} stagger={4} />
        </div>
        <div style={{...H, fontSize: 64, marginTop: 18, opacity: ease(f, vida - 6, vida + 4)}}>para sentir que nuestra vida</div>
        <div style={{fontFamily: F.script, fontSize: lineSize('finalmente comienza.', '400 {s}px Allura', 140, 880), color: C.plum, lineHeight: 1.1, textShadow: GLOW, whiteSpace: 'nowrap'}}>
          <Write d={com - 4} dur={22}>finalmente comienza.</Write>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 4 · PABLO Y FILIPENSES 4:11 ═════════════
const RomanScene: React.FC<{f: number; clink: number}> = ({f, clink}) => {
  const s = 0.62;
  const jig = f >= clink && f < clink + 14 ? Math.sin((f - clink) * 1.6) * 28 * (1 - (f - clink) / 14) : 0;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{...abs, inset: 0}}>
      <RomanRoom f={f} />
      <g transform={`translate(250 ${1720 - 1120 * s}) scale(${s})`}>
        <Soldier f={f} />
      </g>
      <g transform={`translate(720 ${1380 - 540 * s}) scale(${s})`}>
        <PabloWriting f={f} />
      </g>
      <g transform="translate(720 1380)">
        <Table w={560} />
      </g>
      <Chain x1={720 - 96 * s} y1={1380 - 28 * s} x2={250 - 146 * s} y2={1720 - 1120 * s + 600 * s} sag={300 + jig} s={0.9} />
    </svg>
  );
};

const PapyrusVerse: React.FC<{f: number; from: number; markAt: number; wordsAt: number; secondAt: number}> = ({f, markAt, wordsAt, secondAt}) => {
  const sweep = interpolate(f, [0, 150], [-400, 1300], CL);
  return (
    <Full style={{background: '#7E5F4E'}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(540 980) rotate(-3) scale(${interpolate(f, [0, 150], [1.06, 1.12], CL)})`}>
          <Papyrus />
        </g>
        <g transform={`translate(${880 + Math.sin(f / 3.2) * 6} ${1700 + Math.abs(Math.sin(f / 3.2)) * -4}) rotate(-28)`}>
          <rect x={-8} y={-520} width={16} height={520} rx={6} fill="#5A4234" />
          <path d="M-8 -520 L0 -560 L8 -520Z" fill="#2B1E26" />
        </g>
      </svg>
      <Full style={{background: `linear-gradient(100deg, transparent ${sweep - 300}px, rgba(255,240,208,0.28) ${sweep}px, transparent ${sweep + 300}px)`}} />
      <div style={{...abs, left: 130, right: 120, top: 560, transform: 'rotate(-3deg)'}}>
        <div style={{...kicker, fontSize: 30, color: '#6E4E3E'}}>
          <Reveal d={wordsAt}>FILIPENSES 4:11 · RVR1960</Reveal>
        </div>
        <div style={{...H, fontSize: 86, lineHeight: 1.2, marginTop: 34, color: '#3A2830'}}>
          <Reveal d={wordsAt + 2}>«…</Reveal>
          <Reveal d={wordsAt + 4}>
            <Mark d={markAt} dur={16} h={0.5} color="rgba(212,175,124,0.6)">
              he aprendido
            </Mark>
          </Reveal>{' '}
          <Words text="a contentarme," d={wordsAt + 10} stagger={4} />{' '}
          <Words text="cualquiera que sea mi situación»." d={secondAt} stagger={4} />
        </div>
      </div>
    </Full>
  );
};

export const Pablo: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const med = E('pa_medio', from);
  const pap = E('pa_papiro', from);
  if (f >= pap) {
    return <PapyrusVerse f={f - pap} from={from} wordsAt={0} markAt={Q('s4_aprendido', from) - pap} secondAt={Q('s4_cualquiera', from) - pap - 4} />;
  }
  if (f >= med) {
    const g = f - med;
    return (
      <Full>
        <div style={{...abs, inset: 0, transformOrigin: '740px 1240px', transform: `scale(${interpolate(g, [0, 60], [1.9, 2.05], CL)})`}}>
          <RomanScene f={f + from} clink={-999} />
        </div>
        <Full style={{background: `radial-gradient(circle at ${72 + Math.sin(g / 26) * 8}% 18%, rgba(255,236,196,0.42) 0%, transparent 52%)`}} />
        <div style={T(190)}>
          <div style={{fontFamily: F.script, fontSize: 150, color: C.plum, lineHeight: 1.05, textShadow: GLOW}}>
            <Write d={2} dur={22}>y aun así, escribió…</Write>
          </div>
        </div>
      </Full>
    );
  }
  const k = interpolate(f, [0, med], [1.0, 1.2], {...CL, easing: Easing.inOut(Easing.quad)});
  return (
    <Full>
      <div style={{...abs, inset: 0, transformOrigin: '640px 1250px', transform: `scale(${k}) translateX(${interpolate(f, [0, med], [-40, 0], CL)}px)`}}>
        <RomanScene f={f + from} clink={E('pa_preso', from)} />
      </div>
      <div style={T(290)}>
        <div style={{...kicker, textShadow: GLOW}}>
          <Reveal d={4}>PABLO TAMBIÉN CONOCIÓ</Reveal>
        </div>
        <div style={{...H, fontSize: 96, fontStyle: 'italic', color: C.plum, marginTop: 14, textShadow: GLOW}}>
          <Words text="circunstancias difíciles." d={Q('s4_dificiles', from) - 18} stagger={4} />
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 5 · EL APRENDIZAJE (de la carta de Pablo a su Biblia) ═════════════
export const Aprende: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const bib = E('a_biblia', from);
  const ap = E('a_aprendido', from);
  const tit = E('a_titulo', from);
  const papOut = ease(f, 0, bib, 0, 1, Easing.inOut(Easing.cubic));
  const swap = ease(f, tit - 8, tit + 4);
  return (
    <Full style={{background: C.wall}}>
      <div style={{...abs, inset: 0, transformOrigin: '615px 1150px', transform: `scale(${interpolate(f, [0, 300], [1.32, 1.16], CL)})`}}>
        <Room f={f + from} after alone hold="bible" mood={f > tit ? 'smile' : 'soft'} look={f > tit ? [2, -4] : [0, 8]} />
      </div>
      <Full style={{background: 'radial-gradient(circle at 25% 30%, rgba(255,232,190,0.32) 0%, transparent 55%)'}} />
      {/* la carta de Pablo se transforma en su Biblia */}
      {papOut < 1 ? (
        <Full style={{opacity: 1 - papOut, transform: `scale(${1 + papOut * 0.5}) translateY(${papOut * 300}px)`, transformOrigin: '540px 1300px'}}>
          <PapyrusVerse f={150 + f} from={from} wordsAt={-100} markAt={-100} secondAt={-100} />
        </Full>
      ) : null}
      <div style={{...abs, left: 0, right: 0, top: 0, opacity: 1 - swap}}>
        <Card d={L('s5a', from) - 4} top={120}>
          <div style={{...H, fontSize: 66}}>
            <Words text="No dijo que todo fuera fácil." d={L('s5a', from)} stagger={3} />
          </div>
          <div style={{...H, fontSize: 80, fontStyle: 'italic', color: C.plum, marginTop: 14}}>
            <Words text="Dijo que había" d={L('s5b', from)} stagger={3} />
          </div>
          <div style={{...H, fontSize: 88, fontStyle: 'italic', color: C.plum, padding: '64px 0 30px 40px'}}>
            <Circled text="aprendido." font='italic 500 88px "Playfair Display"' lineHeight={95} d={ap} dur={18} sw={5} seed={7}>
              <Reveal d={ap - 8}>aprendido.</Reveal>
            </Circled>
          </div>
        </Card>
      </div>
      <div style={{...abs, left: 0, right: 0, top: 0, opacity: swap}}>
        <Card d={tit} top={120}>
          <div style={{...H, fontWeight: 600, fontSize: 92, color: C.plum, letterSpacing: '-0.01em'}}>
            <Reveal d={tit + 2}>El contentamiento</Reveal>
          </div>
          <div style={{fontFamily: F.script, fontSize: lineSize('también se aprende', '400 {s}px Allura', 160, 830), color: C.plum, lineHeight: 1.12, whiteSpace: 'nowrap'}}>
            <Write d={tit + 12} dur={24}>también se aprende</Write>
          </div>
          <div style={{width: 120, height: 4, background: C.gold, margin: '16px 0 18px', transform: `scaleX(${ease(f, E('a_confiar', from), E('a_confiar', from) + 12)})`, transformOrigin: 'left'}} />
          <div style={{...H, fontSize: 52, fontStyle: 'italic', color: C.muted}}>
            <Words text="se forma mientras aprendemos a confiar en Dios." d={E('a_confiar', from)} stagger={3} />
          </div>
        </Card>
      </div>
    </Full>
  );
};

// ═════════════ 6 · VIVIR CON PROPÓSITO (cuaderno · servicio · momento sencillo) ═════════════
const Notebook: React.FC<{f: number; d: number}> = ({f, d}) => {
  const lines: [string, number][] = [
    ['Lo que anhelo:', 0],
    ['que Dios guíe mis pasos', 26],
    ['Lo que hoy tengo:', 58],
    ['mi fe, mi familia, mis amigas', 84],
  ];
  const lastEnd = d + 84 + 30;
  const writing = Math.max(0, lines.filter(([, o]) => f >= d + o).length - 1);
  const lineStart = d + lines[writing][1]; const lineEnd = d + (lines[writing + 1]?.[1] ?? 114);
  const px = 200 + Math.min(1, Math.max(0, (f - lineStart) / Math.max(1, lineEnd - lineStart))) * 560 + Math.sin(f / 2.2) * 14;
  const py = 900 + writing * 150 + Math.abs(Math.sin(f / 2.2)) * -8;
  return (
    <Full>
      <Lined bg={C.paper} line="#E9DFE6" />
      <div style={{...abs, left: 170, right: 80, top: 820}}>
        {lines.map(([t, o], i) => (
          <div key={i} style={{fontFamily: F.hand, fontWeight: i % 2 ? 600 : 700, fontSize: i % 2 ? 76 : 70, color: i % 2 ? C.brown : C.plum, lineHeight: '150px', height: 150}}>
            <Write d={d + o} dur={i % 2 ? 26 : 18}>{t}</Write>
          </div>
        ))}
      </div>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(${px} ${py}) rotate(-38)`} opacity={f < lastEnd + 10 ? 1 : 0}>
          <rect x={-10} y={-300} width={20} height={300} rx={4} fill={C.gold} />
          <rect x={-10} y={-300} width={20} height={36} fill={C.rose} />
          <path d="M-10 0 L0 34 L10 0Z" fill="#E8D3B6" />
          <path d="M-3 24 L0 34 L3 24Z" fill={C.brown} />
        </g>
      </svg>
    </Full>
  );
};

export const Proposito: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const sv = E('v_servir', from);
  const cf = E('v_cafe', from);
  let shot: React.ReactNode;
  if (f < sv) {
    shot = (
      <>
        <div style={{...abs, inset: 0, transformOrigin: '540px 1100px', transform: `scale(${interpolate(f, [0, sv], [1.0, 1.06], CL)}) rotate(-1deg)`}}>
          <Notebook f={f} d={8} />
        </div>
        <div style={T(200)}>
          <div style={{...H, fontSize: 74}}>
            <Words text="No significa dejar de anhelar," d={4} stagger={3} />
          </div>
          <div style={{...H, fontSize: 74, fontStyle: 'italic', color: C.plum}}>
            <Words text="ni fingir que nada duele." d={Q('s6_duele', from) - 22} stagger={3} />
          </div>
        </div>
      </>
    );
  } else if (f < cf) {
    shot = (
      <>
        <div style={{...abs, inset: 0, transform: `translateX(${interpolate(f, [sv, cf], [-20, 20], CL)}px) scale(1.04)`}}>
          <Community f={f + from} give={ease(f, E('v_dar', from), E('v_dar', from) + 22, 0, 1, Easing.inOut(Easing.cubic))} />
        </div>
        <div style={T(120)}>
          <Strip d={sv + 4} rot={-2} size={62}>
            Significa no permitir que
          </Strip>
          <div style={{marginTop: 14}}>
            <Strip d={sv + 14} rot={1.5} size={74} color={C.plum} style={{fontStyle: 'italic'}}>
              lo que todavía no llega…
            </Strip>
          </div>
        </div>
      </>
    );
  } else {
    shot = (
      <>
        <div style={{...abs, inset: 0, transformOrigin: '360px 1100px', transform: `scale(${interpolate(f, [cf, cf + 120], [1.0, 1.08], CL)})`}}>
          <Kitchen f={f + from} mood="smile" />
        </div>
        <div style={T(130)}>
          <div style={{...H, fontSize: 70, textShadow: GLOW}}>
            <Words text="…te impida vivir lo que Dios ya puso" d={cf + 4} stagger={3} />
          </div>
          <div style={{fontFamily: F.script, fontSize: 150, color: C.plum, lineHeight: 1.05, textShadow: GLOW}}>
            <Write d={E('v_delante', from)} dur={18}>delante de ti.</Write>
          </div>
        </div>
      </>
    );
  }
  return (
    <Full>
      {shot}
      <TornBand at={sv} />
      <TornBand at={cf} />
    </Full>
  );
};

// ═════════════ 7 · CONFIANZA (Biblia junto a la ventana) ═════════════

export const Confianza: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const t1 = E('c_titulo', from);
  const t2 = E('c_espera', from);
  const s2 = lineSize('también durante la espera', '400 {s}px Allura', 130, 900);
  return (
    <Full>
      <div style={{...abs, inset: 0, transformOrigin: '540px 1300px', transform: `scale(${interpolate(f, [0, 280], [1.0, 1.08], CL)})`}}>
        <PrayerRoom f={f + from} />
      </div>
      <div style={{...abs, left: 80, right: 80, top: 96}}>
        <div style={{...H, fontSize: 108, color: C.paper, position: 'relative', display: 'inline-block'}}>
          <Words text="Confía en Dios" d={t1} stagger={4} />
          <svg width={78} height={72} viewBox="0 0 120 110" style={{...abs, right: -100, top: 28, overflow: 'visible'}}>
            <Draw d="M60 100 C20 70 4 46 8 28 C12 8 40 2 60 26 C80 2 108 8 112 28 C116 46 100 70 60 100Z" start={E('c_descansar', from)} dur={14} sw={8} color={C.gold} />
          </svg>
        </div>
        <div style={{whiteSpace: 'nowrap', fontFamily: F.script, fontSize: s2, color: C.blush, lineHeight: 1.2, marginTop: 4}}>
          <Write d={t2} dur={28}>también durante la espera</Write>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 8 · CIERRE: AQUÍ CAMINAMOS JUNTAS · COMENTA COMUNIDAD ═════════════
export const Cierre: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const lg = E('f_logo', from);
  const cta = E('f_cta', from);
  if (f < lg) {
    return (
      <Full>
        <div style={{...abs, inset: 0, transformOrigin: '540px 1300px', transform: `scale(${interpolate(f, [0, lg], [1.0, 1.14], {...CL, easing: Easing.inOut(Easing.quad)})})`}}>
          <Garden f={f + from} amp={1.3} walkY={interpolate(f, [0, lg], [0, 50], CL)} near={interpolate(f, [0, lg], [0, 0.9], CL)} />
        </div>
        <Full style={{background: 'radial-gradient(ellipse at 50% 34%, rgba(255,248,236,0.78) 0%, transparent 44%)'}} />
        <div style={{...abs, left: 90, right: 90, top: 470, textAlign: 'center'}}>
          <div style={{...H, fontSize: 66}}>
            <Words text="No necesitas todo lo que anhelas" d={6} stagger={3} />
          </div>
          <div style={{...H, fontSize: 66, marginTop: 4}}>
            <Words text="para comenzar a" d={E('f_proposito', from) - 26} stagger={3} />
          </div>
          <div style={{fontFamily: F.script, fontSize: 140, color: C.plum, lineHeight: 1.05}}>
            <Write d={E('f_proposito', from) - 6} dur={20}>vivir con propósito.</Write>
          </div>
          <div style={{marginTop: 26}}>
            <Stamp d={E('f_juntas', from)} rot={-2}>
              <div style={{...H, fontWeight: 600, fontSize: 78, color: C.plum, whiteSpace: 'nowrap'}}>
                <Mark d={E('f_juntas', from) + 6} dur={12}>Aquí caminamos juntas.</Mark>
              </div>
            </Stamp>
          </div>
        </div>
      </Full>
    );
  }
  const g = f - lg;
  const s = spr(f, lg, 16, 110);
  return (
    <Full>
      <Lined bg={C.cream} line="#EEE5E8" />
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <Draw d="M150 1600 L150 760 A 390 390 0 0 1 930 760 L930 1600" start={lg} dur={30} sw={5} color={C.gold} />
        <Sprig x={170} y={1720} scale={1.25} rot={-20} grow={ease(g, 0, 24)} />
        <Sprig x={930} y={430} scale={0.9} rot={160} grow={ease(g, 4, 28)} color="#9EAB90" />
      </svg>
      <div style={{...abs, left: 0, right: 0, top: 600, textAlign: 'center'}}>
        <Img src={staticFile('logo.png')} style={{width: 760, height: 'auto', opacity: Math.min(1, s * 1.3), transform: `scale(${0.92 + 0.08 * s})`}} />
        <div style={{fontFamily: F.script, fontSize: lineSize('Aquí caminamos juntas', '400 {s}px Allura', 112, 820), color: C.plum, marginTop: 30, lineHeight: 1.1, whiteSpace: 'nowrap'}}>
          <Write d={4} dur={20}>Aquí caminamos juntas</Write>
        </div>
        <div style={{width: 120, height: 4, background: C.gold, margin: '28px auto 30px', transform: `scaleX(${ease(g, 18, 28)})`}} />
        <div style={{fontFamily: F.hand, fontWeight: 700, fontSize: 82, color: C.brown, opacity: ease(f, cta - 8, cta)}}>Comenta</div>
        <div style={{marginTop: 2}}>
          <Stamp d={cta} rot={-2}>
            <div style={{...H, fontWeight: 600, fontSize: 126, color: C.plum, letterSpacing: '0.02em'}}>
              <Mark d={cta + 5} dur={10}>COMUNIDAD</Mark>
            </div>
          </Stamp>
        </div>
      </div>
    </Full>
  );
};

export const _vs = Envelope;

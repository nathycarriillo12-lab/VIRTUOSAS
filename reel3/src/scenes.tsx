import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Bust, PROTA} from './char';
import {C, Circled, CL, Draw, ease, F, Full, Lined, Mark, Reveal, spr, Stamp, textWidth, vc, vev, vs, Words, Write} from './lib';
import {Room, Sprig} from './props';
import {Chain, Community, Garden, Kitchen, Notice, PabloWriting, Papyrus, PrayerRoom, RomanRoom, Soldier, Street, Table, Walker} from './world';
import {BiblePages, Birds, HandsLetter, PhoneFeed, WaterPlant} from './world2';
import timeline from './timeline.json';

/*
 * VIRTUOSAS · Reel 3 — reedición visual (v2). Guion y voz intactos.
 * Cada escena tiene una función narrativa distinta, planos variados y UNA frase destacada.
 * Regla de escritura: todo texto animado termina ≥ HOLD fotogramas antes del corte de su plano (ver fit()).
 */
type P = {from: number};
const abs: React.CSSProperties = {position: 'absolute'};
const H = {fontFamily: F.serif, color: C.brown, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.08};
const kicker: React.CSSProperties = {fontFamily: F.sans, fontWeight: 600, letterSpacing: '0.3em', fontSize: 30, color: C.plum};
const GLOW = '0 0 26px rgba(255,248,236,0.95)';
const E = (k: string, from: number) => vev(k) - from;
const L = (id: string, from: number) => vs(id) - from;
const Q = (k: string, from: number) => vc(k) - from;
const HOLD = 12; // 0,4 s de texto completo antes de cualquier corte
/** Inicio de una animación de texto que garantiza terminarla antes de `end` (nunca se acelera: si no cabe, empieza antes). */
const fit = (d: number, dur: number, end: number) => Math.max(0, Math.min(d, end - HOLD - dur));
/** duración (fotogramas) de la escena que empieza en `from` */
const sceneLen = (from: number) => {
  const S = timeline.scenes;
  const i = S.findIndex((s) => Math.round(s.start * 30) === from);
  return Math.round((i + 1 < S.length ? S[i + 1].start : timeline.duration) * 30) - from;
};
/** tamaño de fuente para que un texto quepa en una línea dentro de `width` px */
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
const Strip: React.FC<{d: number; children: React.ReactNode; size?: number; rot?: number; style?: React.CSSProperties}> = ({d, children, size = 74, rot = -2, style}) => {
  const f = useCurrentFrame();
  const s = spr(f, d, 12, 170);
  return (
    <div style={{display: 'inline-block', background: C.paper, color: C.brown, fontFamily: F.serif, fontSize: size, fontStyle: 'italic', lineHeight: 1.15, padding: '0.14em 0.42em 0.2em', boxShadow: '0 12px 22px rgba(43,33,56,0.18)', clipPath: 'polygon(0 4%, 3% 0, 97% 3%, 100% 0, 99% 96%, 96% 100%, 4% 97%, 0 100%)', transform: `rotate(${rot}deg) scale(${1.4 - 0.4 * s})`, opacity: ease(f, d, d + 4), whiteSpace: 'nowrap', ...style}}>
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
/** Cámara: escala/desplazamiento suaves sobre un plano */
const Cam: React.FC<{k: number; x?: number; y?: number; origin: string; children: React.ReactNode}> = ({k, x = 0, y = 0, origin, children}) => (
  <div style={{...abs, inset: 0, transformOrigin: origin, transform: `translate(${x}px, ${y}px) scale(${k})`}}>{children}</div>
);

// ═════════════ 1 · LA COMPARACIÓN: teléfono → rostro ═════════════
export const Gancho: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const len = sceneLen(from);
  const ro = E('g_rostro', from);
  const q3 = fit(E('g_q3', from), 20, len);
  const text = (
    <div style={{...abs, left: 90, right: 90, top: 150}}>
      <div style={{...H, fontSize: 82, color: f < ro ? C.brown : C.paper, textShadow: f < ro ? GLOW : '0 4px 24px rgba(43,33,56,0.5)'}}>
        <Words text="¿Alguna vez has sentido que todos avanzan…" d={E('g_q1', from)} stagger={3} />
      </div>
      <div style={{fontFamily: F.script, fontSize: 190, color: f < ro ? C.plum : C.blush, lineHeight: 1.05, marginTop: 4}}>
        <Write d={q3} dur={20}>menos tú?</Write>
      </div>
    </div>
  );
  if (f < ro) {
    return (
      <Full style={{background: `radial-gradient(circle at 50% 60%, #FFF3E6 0%, ${C.blush} 60%, #E8C5D2 100%)`}}>
        <svg width={1080} height={1920} style={{...abs, inset: 0}}>
          <g transform={`translate(540 ${1180 - f * 0.8}) rotate(${-5 + f * 0.03}) scale(${interpolate(f, [0, ro], [0.98, 1.06], CL)})`}>
            <PhoneFeed f={f} scroll={interpolate(f, [0, ro], [0, 820], {...CL, easing: Easing.inOut(Easing.quad)})} />
          </g>
        </svg>
        {text}
      </Full>
    );
  }
  const g = f - ro;
  return (
    <Full style={{background: `radial-gradient(circle at 50% 75%, #6E5480 0%, #3A2E4C 70%)`}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(540 ${1330 + g * 0.5}) scale(${interpolate(g, [0, 60], [2.35, 2.45], CL)})`}>
          <Bust l={PROTA} f={f + from} mood={f < E('g_q3', from) ? 'smile' : 'pensive'} look={[0, 9]} />
        </g>
        <rect x={250} y={1760} width={580} height={200} rx={40} fill="#2B1E26" />
      </svg>
      <Full style={{background: 'radial-gradient(ellipse at 50% 100%, rgba(220,230,255,0.45) 0%, transparent 45%)', mixBlendMode: 'screen'}} />
      {text}
    </Full>
  );
};

// ═════════════ 2 · LAS ESPERAS: manos con la carta → reacción ═════════════
export const Esperas: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const re = E('e_reaccion', from);
  if (f < re) {
    return (
      <Full>
        <Cam k={interpolate(f, [0, re], [1.0, 1.12], {...CL, easing: Easing.inOut(Easing.quad)})} origin="540px 1000px">
          <HandsLetter f={f + from} stamp={Math.min(1, spr(f, E('e_stamp', from), 11, 220))} />
        </Cam>
        <div style={{...abs, left: 90, right: 90, top: 230}}>
          <Strip d={fit(E('e_frase', from), 12, re)}>Una puerta que se cerró.</Strip>
        </div>
      </Full>
    );
  }
  const g = f - re;
  const drop = ease(g, 6, 34, 0, 1, Easing.inOut(Easing.cubic));
  return (
    <Full>
      <Cam k={interpolate(g, [0, 90], [1.42, 1.55], CL)} origin="520px 1000px">
        <Street f={f + from} pan={-60} glow={0.4} />
        <svg width={1080} height={1920} style={{...abs, inset: 0}}>
          <g transform={`translate(470 ${1580 - 1120 * 0.64}) scale(0.64)`}>
            <Walker l={PROTA} f={f + from} hold="card" tote mood="pensive" look={[2, 7 + drop * 2]} headDrop={0.2 + 0.6 * drop}>
              <g transform={`translate(70 ${420 + drop * 90}) rotate(${-6 + drop * 16}) scale(0.42)`}>
                <Notice stamp={1} />
              </g>
            </Walker>
          </g>
        </svg>
      </Cam>
      <Desat o={ease(g, 6, 40, 0.1, 0.55)} />
    </Full>
  );
};

// ═════════════ 3 · LA VIDA NO ESTÁ EN PAUSA: travelling por la calle ═════════════
export const Pausa: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const len = sceneLen(from);
  const x = interpolate(f, [0, len], [-120, 960], CL);
  const color = ease(f, len * 0.45, len * 0.85, 0, 1, Easing.inOut(Easing.cubic));
  const up = ease(f, len * 0.5, len * 0.7, 0, 1, Easing.inOut(Easing.cubic));
  const fr = fit(E('p_frase', from), 28, len);
  const cerca = Q('s3_vida', from) - 10; // «…nuestra vida finalmente comienza» → travelling cercano que la acompaña
  return (
    <Full>
      <Cam k={f < cerca ? interpolate(f, [0, cerca], [1.22, 1.1], CL) : interpolate(f, [cerca, len], [1.75, 1.85], CL)} x={f < cerca ? interpolate(x, [-120, 960], [70, -70]) : 540 - x} y={f < cerca ? interpolate(f, [0, len], [-40, 30], CL) : 120} origin={f < cerca ? '540px 1150px' : '540px 1000px'}>
        <Street f={f + from} pan={-x * 0.35} glow={0.3 + 0.7 * color} />
        <svg width={1080} height={1920} style={{...abs, inset: 0}}>
          <Birds f={f + from} />
          <g transform={`translate(${x} ${1580 - 1120 * 0.64}) scale(0.64)`}>
            <Walker l={PROTA} f={f + from} walk={0.95} tote mood={up > 0.5 ? 'soft' : 'pensive'} look={up > 0.5 ? [4, -5] : [3, 7]} headDrop={0.6 * (1 - up)} />
          </g>
        </svg>
      </Cam>
      <Desat o={0.45 * (1 - color)} />
      <Full style={{background: `radial-gradient(circle at 75% 30%, rgba(255,226,170,${0.3 * color}) 0%, transparent 55%)`}} />
      <div style={{...abs, left: 90, right: 90, top: 200}}>
        <div style={{...H, fontSize: 100, fontStyle: 'italic', color: C.plum, textShadow: GLOW}}>
          <Words text="esperando que algo cambie…" d={fr} stagger={6} />
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 4 · PABLO (gradación cálida, contexto histórico) ═════════════
const Sepia: React.FC = () => (
  <>
    <Full style={{background: '#E8C79A', mixBlendMode: 'multiply', opacity: 0.32}} />
    <Full style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(90,58,40,0.28) 100%)'}} />
  </>
);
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
const PapyrusVerse: React.FC<{f: number; markAt: number; wordsAt: number; secondAt: number}> = ({f, markAt, wordsAt, secondAt}) => {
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
      <div style={{...abs, left: 130, right: 120, top: 600, transform: 'rotate(-3deg)'}}>
        <div style={{...kicker, color: '#6E4E3E'}}>
          <Reveal d={wordsAt}>FILIPENSES 4:11 · RVR1960</Reveal>
        </div>
        <div style={{...H, fontSize: 88, lineHeight: 1.2, marginTop: 34, color: '#3A2830'}}>
          <Reveal d={wordsAt + 2}>«…</Reveal>
          <Reveal d={wordsAt + 4}>
            <Mark d={markAt} dur={16} h={0.5} color="rgba(212,175,124,0.6)">
              he aprendido
            </Mark>
          </Reveal>{' '}
          <Words text="a contentarme," d={wordsAt + 10} stagger={4} /> <Words text="cualquiera que sea mi situación»." d={secondAt} stagger={4} />
        </div>
      </div>
    </Full>
  );
};
export const Pablo: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const med = E('pa_medio', from);
  const pap = E('pa_papiro', from);
  let shot: React.ReactNode;
  if (f >= pap) {
    shot = <PapyrusVerse f={f - pap} wordsAt={0} markAt={Q('s4_aprendido', from) - pap} secondAt={Q('s4_cualquiera', from) - pap - 4} />;
  } else if (f >= med) {
    const g = f - med;
    shot = (
      <>
        <Cam k={interpolate(g, [0, 60], [1.9, 2.08], CL)} origin="760px 1300px">
          <RomanScene f={f + from} clink={-999} />
        </Cam>
        <Full style={{background: `radial-gradient(circle at ${72 + Math.sin(g / 26) * 8}% 18%, rgba(255,236,196,0.42) 0%, transparent 52%)`}} />
      </>
    );
  } else {
    shot = (
      <Cam k={interpolate(f, [0, med], [1.0, 1.2], {...CL, easing: Easing.inOut(Easing.quad)})} x={interpolate(f, [0, med], [-40, 0], CL)} origin="640px 1250px">
        <RomanScene f={f + from} clink={E('pa_preso', from)} />
      </Cam>
    );
  }
  return (
    <Full>
      {shot}
      <Sepia />
    </Full>
  );
};

// ═════════════ 5 · EL APRENDIZAJE: el papiro se funde en su Biblia → sala ═════════════
export const Aprende: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const len = sceneLen(from);
  const sala = E('a_sala', from);
  const tit = E('a_titulo', from);
  if (f < sala) {
    const mix = ease(f, 0, 26, 0, 1, Easing.inOut(Easing.cubic));
    return (
      <Full style={{background: '#E9DCCF'}}>
        <svg width={1080} height={1920} style={{...abs, inset: 0}}>
          <g transform={`translate(540 1000) rotate(${-3 + 3 * mix}) scale(${interpolate(f, [0, sala], [1.25, 1.12], CL)})`}>
            <BiblePages verse="he aprendido a contentarme" mark={ease(f, 22, 40)} />
          </g>
        </svg>
        <Full style={{opacity: 1 - mix}}>
          <PapyrusVerse f={150 + f} wordsAt={-100} markAt={-100} secondAt={-100} />
          <Sepia />
        </Full>
      </Full>
    );
  }
  const g = f - sala;
  const t1 = fit(tit, 6, len);
  const cerca = L('s5d', from) - 4; // «se forma mientras aprendemos a confiar en Dios» → plano más cercano
  const camK = f < cerca ? interpolate(g, [0, cerca - sala], [1.08, 1.3], {...CL, easing: Easing.inOut(Easing.quad)}) : interpolate(f, [cerca, len], [1.95, 2.1], CL);
  return (
    <Full style={{background: C.wall}}>
      <Cam k={camK} y={f < cerca ? interpolate(g, [0, cerca - sala], [0, -30], CL) : 120} origin={f < cerca ? '615px 1150px' : '615px 1000px'}>
        <Room f={f + from} after alone hold="bible" mood={f > tit + 10 ? 'smile' : 'soft'} look={f > tit + 10 ? [2, -4] : [0, 8]} />
      </Cam>
      <Full style={{background: `radial-gradient(circle at 25% 28%, rgba(255,232,190,${0.25 + 0.2 * ease(f, tit, tit + 30)}) 0%, transparent 55%)`}} />
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <Sparkle x={830} y={1020} d={tit + 30} s={0.8} />
      </svg>
      <div style={{...abs, left: 80, right: 80, top: 140, background: C.paper, boxShadow: '0 24px 50px rgba(62,41,67,0.18)', padding: '44px 46px 50px', transform: `rotate(-1.5deg) translateY(${interpolate(spr(f, t1 - 6, 14, 120), [0, 1], [-260, 0])}px)`, opacity: ease(f, t1 - 6, t1)}}>
        <div style={{...H, fontWeight: 600, fontSize: 92, color: C.plum}}>
          <Reveal d={t1}>El contentamiento</Reveal>
        </div>
        <div style={{fontFamily: F.script, fontSize: lineSize('también se aprende', '400 {s}px Allura', 160, 830), color: C.plum, lineHeight: 1.12, whiteSpace: 'nowrap'}}>
          <Write d={fit(t1 + 12, 26, len)} dur={26}>también se aprende</Write>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 6 · VIVIR CON PROPÓSITO: con otras → café → regar la planta ═════════════
export const Proposito: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const len = sceneLen(from);
  const cafe = E('v_cafe', from);
  const pl = E('v_planta', from);
  let shot: React.ReactNode;
  if (f < cafe) {
    shot = (
      <Cam k={interpolate(f, [0, cafe], [1.12, 1.0], CL)} x={interpolate(f, [0, cafe], [-30, 20], CL)} origin="540px 1150px">
        <Community f={f + from} give={ease(f, E('v_dar', from), E('v_dar', from) + 24, 0, 1, Easing.inOut(Easing.cubic))} />
      </Cam>
    );
  } else if (f < pl) {
    shot = (
      <Cam k={interpolate(f, [cafe, pl], [1.0, 1.1], CL)} origin="360px 1100px">
        <Kitchen f={f + from} mood="smile" />
      </Cam>
    );
  } else {
    const g = f - pl;
    const w1 = fit(E('v_frase', from), 14, len);
    const w2 = fit(E('v_delante', from), 20, len);
    shot = (
      <>
        <Cam k={interpolate(g, [0, len - pl], [1.0, 1.08], CL)} origin="640px 1350px">
          <WaterPlant f={f + from} pour={ease(g, 4, 14) * (1 - ease(g, len - pl - 18, len - pl - 6))} bloom={ease(g, 16, 70)} />
        </Cam>
        <div style={{...abs, left: 90, right: 90, top: 130}}>
          <div style={{...H, fontSize: 80, textShadow: GLOW}}>
            <Words text="Lo que Dios ya puso" d={w1} stagger={3} />
          </div>
          <div style={{fontFamily: F.script, fontSize: 150, color: C.plum, lineHeight: 1.05, textShadow: GLOW, whiteSpace: 'nowrap'}}>
            <Write d={w2} dur={20}>delante de ti.</Write>
          </div>
        </div>
      </>
    );
  }
  return (
    <Full>
      {shot}
      <TornBand at={cafe} />
      <TornBand at={pl} />
    </Full>
  );
};

// ═════════════ 7 · CONFIANZA: Biblia bajo la lámpara → rostro → ventana abierta ═════════════
export const Confianza: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const len = sceneLen(from);
  const ro = E('c_rostro', from);
  const ve = E('c_ventana', from);
  if (f < ro) {
    return (
      <Full style={{background: '#2B2138'}}>
        <svg width={1080} height={1920} style={{...abs, inset: 0}}>
          <g transform={`translate(540 1060) rotate(4) scale(${interpolate(f, [0, ro], [0.86, 0.92], CL)})`}>
            <BiblePages />
          </g>
        </svg>
        <Full style={{background: 'rgba(43,33,70,0.45)', mixBlendMode: 'multiply'}} />
        <Full style={{background: 'radial-gradient(circle at 70% 30%, rgba(255,214,150,0.55) 0%, transparent 50%)', mixBlendMode: 'screen'}} />
      </Full>
    );
  }
  if (f < ve) {
    const g = f - ro;
    return (
      <Full style={{background: 'radial-gradient(circle at 80% 40%, #5A4570 0%, #2B2138 60%)'}}>
        <svg width={1080} height={1920} style={{...abs, inset: 0, filter: 'brightness(0.85)'}}>
          <g transform={`translate(${560 - g * 0.3} 1300) scale(${interpolate(g, [0, 70], [2.5, 2.6], CL)})`}>
            <Bust l={PROTA} f={f + from} mood="soft" look={[3, -7]} />
          </g>
        </svg>
        <Full style={{background: 'radial-gradient(circle at 90% 55%, rgba(255,210,150,0.45) 0%, transparent 40%)', mixBlendMode: 'screen'}} />
      </Full>
    );
  }
  const g = f - ve;
  const s2 = lineSize('También durante la espera', '400 {s}px Allura', 130, 880);
  const t1 = fit(E('c_titulo', from), 10, len);
  const t2 = fit(E('c_espera', from), 28, len);
  return (
    <Full>
      <Cam k={interpolate(g, [0, len - ve], [1.22, 1.02], {...CL, easing: Easing.out(Easing.quad)})} origin="540px 1100px">
        <PrayerRoom f={f + from} />
      </Cam>
      <div style={{...abs, left: 80, right: 80, top: 96}}>
        <div style={{...H, fontSize: 108, color: C.paper, position: 'relative', display: 'inline-block'}}>
          <Reveal d={t1}>Confía en Dios</Reveal>
          <svg width={78} height={72} viewBox="0 0 120 110" style={{...abs, right: -100, top: 28, overflow: 'visible'}}>
            <Draw d="M60 100 C20 70 4 46 8 28 C12 8 40 2 60 26 C80 2 108 8 112 28 C116 46 100 70 60 100Z" start={fit(E('c_corazon', from), 14, len)} dur={14} sw={8} color={C.gold} />
          </svg>
        </div>
        <div style={{whiteSpace: 'nowrap', fontFamily: F.script, fontSize: s2, color: C.blush, lineHeight: 1.2, marginTop: 4}}>
          <Write d={t2} dur={28}>También durante la espera</Write>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 8 · COMUNIDAD: amigas caminando → logotipo y CTA ═════════════
export const Cierre: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const lg = E('f_logo', from);
  const cta = E('f_cta', from);
  if (f < lg) {
    return (
      <Full>
        <Cam k={interpolate(f, [0, lg], [1.0, 1.16], {...CL, easing: Easing.inOut(Easing.quad)})} origin="540px 1300px">
          <Garden f={f + from} amp={1.3} walkY={interpolate(f, [0, lg], [0, 50], CL)} near={interpolate(f, [0, lg], [0, 0.9], CL)} />
        </Cam>
        <Full style={{background: 'radial-gradient(ellipse at 50% 34%, rgba(255,248,236,0.7) 0%, transparent 42%)'}} />
        <div style={{...abs, left: 0, right: 0, top: 640, textAlign: 'center'}}>
          <Stamp d={fit(E('f_juntas', from), 10, lg)} rot={-2}>
            <div style={{fontFamily: F.script, fontSize: lineSize('Aquí caminamos juntas.', '400 {s}px Allura', 140, 860), color: C.plum, whiteSpace: 'nowrap', textShadow: GLOW}}>Aquí caminamos juntas.</div>
          </Stamp>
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
      <div style={{...abs, left: 0, right: 0, top: 640, textAlign: 'center'}}>
        <Img src={staticFile('logo.png')} style={{width: 760, height: 'auto', opacity: Math.min(1, s * 1.3), transform: `scale(${0.92 + 0.08 * s})`}} />
        <div style={{fontFamily: F.script, fontSize: lineSize('Aquí caminamos juntas', '400 {s}px Allura', 104, 800), color: C.plum, marginTop: 26, lineHeight: 1.1, whiteSpace: 'nowrap', opacity: ease(g, 2, 12)}}>Aquí caminamos juntas</div>
        <div style={{width: 120, height: 4, background: C.gold, margin: '26px auto 30px', transform: `scaleX(${ease(g, 8, 18)})`}} />
        <div style={{fontFamily: F.hand, fontWeight: 700, fontSize: 82, color: C.brown, opacity: ease(f, cta - 6, cta)}}>Comenta</div>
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

export const _unused = [Circled];

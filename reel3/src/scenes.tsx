import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';

import {C, Circled, CL, Draw, ease, F, Full, Lined, Mark, Reveal, spr, Stamp, textWidth, vc, vev, vs, Words, Write} from './lib';
import {Sprig} from './props';
import {BiblePages, HandsLetter, PhoneFeed, WaterPlant} from './world2';
import {Beach, Blanket, DepartureBoard, FlowerStall, OnBench, PaulHand, PlatformTicket, Porch, PotteryHands, PotteryStudio, RomeNight, Scroll, Station} from './world3';
import timeline from './timeline.json';

/*
 * VIRTUOSAS · Reel 3 — v4: escenarios propios (la estación de la espera). Guion, voz y tiempos intactos.
 * La v2/v3 se conserva en scenes_v2.tsx.txt.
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

// ═════════════ 1 · LA COMPARACIÓN: teléfono → el tren se va y ella se queda en el andén ═════════════
export const Gancho: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const len = sceneLen(from);
  const ro = E('g_rostro', from);
  const q3 = fit(E('g_q3', from), 20, len);
  const text = (
    <div style={{...abs, left: 90, right: 90, top: 150}}>
      <div style={{...H, fontSize: 82, color: f < ro ? C.brown : C.paper, textShadow: f < ro ? GLOW : '0 4px 24px rgba(43,33,56,0.6)'}}>
        <Words text="¿Alguna vez has sentido que todos avanzan…" d={E('g_q1', from)} stagger={3} />
      </div>
      <div style={{fontFamily: F.script, fontSize: 190, color: f < ro ? C.plum : C.blush, lineHeight: 1.05, marginTop: 4, textShadow: f < ro ? 'none' : '0 4px 24px rgba(43,33,56,0.6)'}}>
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
  const tr = -2700 + 4200 * Math.pow(Math.min(1, g / (len - ro)), 1.5);
  return (
    <Full>
      <Cam k={interpolate(g, [0, len - ro], [1.04, 1.12], CL)} origin="540px 1150px">
        <Station f={f + from} train={tr} blur={0.4 + 0.6 * Math.min(1, g / 30)} season={2.2} dusk={0.85} clock={null}>
          <OnBench f={f + from} hold="phone" mood="pensive" look={[0, 10]} shrug={0.4} />
        </Station>
      </Cam>
      <Full style={{background: 'linear-gradient(180deg, rgba(43,33,56,0.55) 0%, transparent 35%)'}} />
      {text}
    </Full>
  );
};

// ═════════════ 2 · LAS ESPERAS: manos con la carta → tablero de salidas «EN ESPERA» ═════════════
export const Esperas: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const re = E('e_reaccion', from);
  const len = sceneLen(from);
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
  return (
    <Full>
      <Cam k={interpolate(g, [0, len - re], [1.18, 1.0], {...CL, easing: Easing.out(Easing.quad)})} y={interpolate(g, [0, len - re], [120, 0], CL)} origin="540px 700px">
        <DepartureBoard f={f + from} />
      </Cam>
    </Full>
  );
};

// ═════════════ 3 · VIVIR ESPERANDO: pasan los trenes y las estaciones del año; ella sigue en el banco ═════════════
export const Pausa: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const len = sceneLen(from);
  const fr = fit(E('p_frase', from), 28, len);
  const cerca = Q('s3_vida', from) - 10; // «…nuestra vida finalmente comienza» → plano cercano, luz que vuelve
  const season = interpolate(f, [0, cerca], [0, 3.4], CL) + interpolate(f, [cerca, len], [0, 0.6], CL);
  const pass = (a: number) => (f >= a && f < a + 34 ? -3800 + ((f - a) / 34) * 5200 : null);
  const train = pass(14) ?? pass(78) ?? pass(132);
  const warm = ease(f, cerca, len, 0, 1, Easing.inOut(Easing.cubic));
  const station = (
    <Station f={f + from} train={train} blur={1} season={season} dusk={0.7 - 0.55 * warm} clock={f * 14}>
      <OnBench f={f + from} hold="lap" suitcase mood={warm > 0.4 ? 'soft' : 'pensive'} look={warm > 0.4 ? [3, -8] : [2, 10]} shrug={0.5 * (1 - warm)} />
    </Station>
  );
  return (
    <Full>
      {f < cerca ? (
        <Cam k={interpolate(f, [0, cerca], [1.0, 1.1], CL)} origin="540px 1300px">
          {station}
        </Cam>
      ) : (
        <Cam k={interpolate(f, [cerca, len], [2.0, 2.12], CL)} y={140} origin="540px 1080px">
          {station}
        </Cam>
      )}
      <Desat o={0.35 * (1 - warm)} />
      <Full style={{background: `radial-gradient(circle at 30% 35%, rgba(255,226,170,${0.35 * warm}) 0%, transparent 55%)`}} />
      <Full style={{background: 'linear-gradient(0deg, rgba(43,33,56,0.6) 0%, transparent 32%)'}} />
      <div style={{...abs, left: 90, right: 90, top: 1500}}>
        <div style={{...H, fontSize: 100, fontStyle: 'italic', color: C.paper, textShadow: '0 4px 26px rgba(43,33,56,0.75)'}}>
          <Words text="esperando que algo cambie…" d={fr} stagger={6} />
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 4 · PABLO: Roma de noche → su mano encadenada escribe → el rollo se abre ═════════════
const Sepia: React.FC<{o?: number}> = ({o = 1}) => (
  <>
    <Full style={{background: '#E8C79A', mixBlendMode: 'multiply', opacity: 0.3 * o}} />
    <Full style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(60,38,28,0.35) 100%)'}} />
  </>
);
const ScrollVerse: React.FC<{f: number; markAt: number; wordsAt: number; secondAt: number}> = ({f, markAt, wordsAt, secondAt}) => {
  const open = ease(f, 0, 18, 0, 1, Easing.out(Easing.cubic));
  return (
    <Full style={{background: '#5E3F30'}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        {Array.from({length: 14}).map((_, i) => (
          <path key={i} d={`M-20 ${i * 150 + 40} C 300 ${i * 150 + 20}, 700 ${i * 150 + 70}, 1100 ${i * 150 + 30}`} stroke="#533628" strokeWidth={5} fill="none" />
        ))}
        <g transform={`translate(540 960) scale(${interpolate(f, [0, 150], [1.0, 1.05], CL)}) translate(-540 -960)`}>
          <Scroll open={open} />
        </g>
      </svg>
      <div style={{...abs, left: 150, right: 140, top: 560, opacity: ease(f, 10, 18)}}>
        <div style={{...kicker, color: '#6E4E3E'}}>
          <Reveal d={wordsAt}>FILIPENSES 4:11 · RVR1960</Reveal>
        </div>
        <div style={{...H, fontSize: 86, lineHeight: 1.2, marginTop: 34, color: '#3A2830'}}>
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
  const mano = E('pa_preso', from);
  const pap = E('pa_papiro', from);
  if (f >= pap) {
    const g = f - pap;
    return (
      <Full>
        <ScrollVerse f={g} wordsAt={Math.max(12, 0)} markAt={Math.max(20, Q('s4_aprendido', from) - pap)} secondAt={Q('s4_cualquiera', from) - pap - 4} />
        <Sepia o={0.6} />
      </Full>
    );
  }
  if (f >= mano) {
    const g = f - mano;
    return (
      <Full>
        <Cam k={interpolate(g, [0, pap - mano], [1.08, 1.0], CL)} origin="540px 1000px">
          <PaulHand f={f + from} p={interpolate(g, [0, pap - mano], [0.05, 0.75], CL)} jig={g < 14 ? (14 - g) / 4 : 0} />
        </Cam>
        <Sepia />
      </Full>
    );
  }
  return (
    <Full>
      <Cam k={interpolate(f, [0, mano], [1.0, 1.45], {...CL, easing: Easing.inOut(Easing.quad)})} origin="680px 1120px">
        <RomeNight f={f + from} />
      </Cam>
      <Full style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(20,14,30,0.4) 100%)'}} />
    </Full>
  );
};

// ═════════════ 5 · EL APRENDIZAJE: el rollo se funde en su Biblia → taller de alfarería («se forma») ═════════════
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
          <ScrollVerse f={150 + f} wordsAt={-100} markAt={-100} secondAt={-100} />
          <Sepia o={0.6} />
        </Full>
      </Full>
    );
  }
  const g = f - sala;
  const t1 = fit(tit, 6, len);
  const cerca = L('s5d', from) - 4; // «se forma mientras aprendemos a confiar en Dios» → las manos dan forma al barro
  const shot =
    f < cerca ? (
      <Cam k={interpolate(g, [0, cerca - sala], [1.0, 1.12], {...CL, easing: Easing.inOut(Easing.quad)})} origin="540px 1300px">
        <PotteryStudio f={f + from} form={interpolate(g, [0, cerca - sala], [0, 0.45], CL)} mood={f > tit + 10 ? 'smile' : 'soft'} look={f > tit + 10 ? [0, 4] : [0, 12]} />
      </Cam>
    ) : (
      <Cam k={interpolate(f, [cerca, len], [1.0, 1.06], CL)} origin="540px 1200px">
        <PotteryHands f={f + from} form={interpolate(f, [cerca, len - 10], [0.45, 1], {...CL, easing: Easing.inOut(Easing.cubic)})} />
      </Cam>
    );
  return (
    <Full style={{background: C.wall}}>
      {shot}
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <Sparkle x={830} y={1120} d={cerca + 40} s={0.8} />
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

// ═════════════ 6 · VIVIR CON PROPÓSITO: guarda el boleto → puesto de flores → riega su planta ═════════════
export const Proposito: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const len = sceneLen(from);
  const cafe = E('v_cafe', from);
  const pl = E('v_planta', from);
  const dar = E('v_dar', from);
  let shot: React.ReactNode;
  if (f < cafe) {
    const put = ease(f, dar, dar + 22, 0, 1, Easing.inOut(Easing.cubic));
    shot = (
      <Cam k={interpolate(f, [0, cafe], [1.35, 1.12], CL)} origin="540px 1200px">
        <PlatformTicket f={f + from} put={put} walk={ease(f, dar + 18, cafe, 0, 1)} />
      </Cam>
    );
  } else if (f < pl) {
    shot = (
      <Cam k={interpolate(f, [cafe, pl], [1.0, 1.1], CL)} x={interpolate(f, [cafe, pl], [20, -20], CL)} origin="500px 1300px">
        <FlowerStall f={f + from} give={ease(f, cafe + 18, cafe + 44, 0, 1, Easing.inOut(Easing.cubic))} />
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

// ═════════════ 7 · CONFIANZA: ora en el porche → primer plano → descansa bajo las estrellas (cenital) ═════════════
export const Confianza: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const len = sceneLen(from);
  const ro = E('c_rostro', from);
  const ve = E('c_ventana', from);
  if (f < ro) {
    return (
      <Full>
        <Cam k={interpolate(f, [0, ro], [1.0, 1.1], CL)} origin="540px 1250px">
          <Porch f={f + from} />
        </Cam>
      </Full>
    );
  }
  if (f < ve) {
    return (
      <Full>
        <Cam k={interpolate(f, [ro, ve], [2.3, 2.42], CL)} x={0} y={260} origin="540px 1050px">
          <Porch f={f + from} />
        </Cam>
      </Full>
    );
  }
  const g = f - ve;
  const s2 = lineSize('también durante la espera', '400 {s}px Allura', 130, 880);
  const t1 = fit(E('c_titulo', from), 10, len);
  const t2 = fit(E('c_espera', from), 28, len);
  return (
    <Full style={{background: '#2F3D36'}}>
      <div style={{...abs, inset: 0, transformOrigin: '540px 1000px', transform: `rotate(${interpolate(g, [0, len - ve], [4, -2], CL)}deg) scale(${interpolate(g, [0, len - ve], [1.3, 1.08], {...CL, easing: Easing.out(Easing.quad)})})`}}>
        <Blanket f={f + from} />
      </div>
      <Full style={{background: 'linear-gradient(180deg, rgba(30,26,46,0.7) 0%, transparent 30%)'}} />
      <div style={{...abs, left: 80, right: 80, top: 96}}>
        <div style={{...H, fontSize: 108, color: C.paper, position: 'relative', display: 'inline-block'}}>
          <Reveal d={t1}>Confía en Dios</Reveal>
          <svg width={78} height={72} viewBox="0 0 120 110" style={{...abs, right: -100, top: 28, overflow: 'visible'}}>
            <Draw d="M60 100 C20 70 4 46 8 28 C12 8 40 2 60 26 C80 2 108 8 112 28 C116 46 100 70 60 100Z" start={fit(E('c_corazon', from), 14, len)} dur={14} sw={8} color={C.gold} />
          </svg>
        </div>
        <div style={{whiteSpace: 'nowrap', fontFamily: F.script, fontSize: s2, color: C.blush, lineHeight: 1.2, marginTop: 4}}>
          <Write d={t2} dur={28}>también durante la espera</Write>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 8 · COMUNIDAD: amigas por la orilla al amanecer → logotipo y CTA ═════════════
export const Cierre: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const lg = E('f_logo', from);
  const cta = E('f_cta', from);
  if (f < lg) {
    return (
      <Full>
        <Cam k={interpolate(f, [0, lg], [1.0, 1.16], {...CL, easing: Easing.inOut(Easing.quad)})} origin="540px 1300px">
          <Beach f={f + from} walkY={interpolate(f, [0, lg], [0, 40], CL)} near={interpolate(f, [0, lg], [0, 1], CL)} />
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

import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Bust, PROTA} from './char';
import {C, CL, Draw, ease, F, Full, Lined, Mark, Reveal, Scribble, spr, Stamp, vc, vev, vs, Words, Write} from './lib';
import {Sprig} from './props';
import {Chain, Community, Envelope, Garden, Kitchen, Notice, PabloWriting, PaperArch, Papyrus, PrayerRoom, RomanRoom, Soldier, Street, Table, Walker} from './world';

/*
 * VIRTUOSAS · Reel 3 — «Contentamiento no es resignación»
 * Montaje de las 8 escenas aprobadas. Mismo lenguaje de la serie (Playfair / DM Sans / Allura / Caveat,
 * resaltador, círculos, trazos, escritura, sellos, tiras de papel, texturas) sobre los escenarios nuevos de world.tsx.
 * Cada animación se ancla a un evento compartido con los efectos de sonido (voz/timeline.py → EVENTS).
 */
type P = {from: number};
const abs: React.CSSProperties = {position: 'absolute'};
const T = (top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({...abs, left: 100, right: 90, top, ...extra});
const H = {fontFamily: F.serif, color: C.brown, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.06};
const kicker: React.CSSProperties = {fontFamily: F.sans, fontWeight: 600, letterSpacing: '0.3em', fontSize: 32, color: C.plum};
const E = (k: string, from: number) => vev(k) - from;
const L = (id: string, from: number) => vs(id) - from;
const Q = (k: string, from: number) => vc(k) - from;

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
  rot = -3,
  size = 80,
  font = F.serif,
  weight = 500,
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
        fontWeight: weight,
        lineHeight: 1.12,
        padding: '0.12em 0.4em 0.18em',
        boxShadow: '0 12px 22px rgba(43,33,56,0.2)',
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

/** Desaturación ligera de todo el encuadre (capa de mezcla, sin filtros por fotograma) */
const Desat: React.FC<{o: number}> = ({o}) => (o > 0.001 ? <Full style={{background: '#9A9098', mixBlendMode: 'saturation', opacity: o}} /> : null);

// ═════════════ 1 · GANCHO (4 s) ═════════════
const ripPoly = (top: boolean) =>
  top
    ? 'polygon(0 0, 100% 0, 100% 50%, 92% 56%, 84% 47%, 75% 55%, 66% 46%, 57% 56%, 48% 47%, 39% 55%, 30% 46%, 21% 56%, 12% 47%, 0 54%)'
    : 'polygon(0 54%, 12% 47%, 21% 56%, 30% 46%, 39% 55%, 48% 47%, 57% 56%, 66% 46%, 75% 55%, 84% 47%, 92% 56%, 100% 50%, 100% 100%, 0 100%)';

export const Hook: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const inS = E('hook_strip', from);
  const st = E('hook_strike', from);
  const rip = E('hook_rip', from);
  const ti = E('hook_title', from);
  const drop = spr(f, inS, 12, 190);
  const hit = f >= inS + 5 && f < inS + 12 ? Math.sin((f - inS - 5) * 2.4) * 12 * (1 - (f - inS - 5) / 7) : 0;
  const away = ease(f, rip, rip + 20, 0, 1, Easing.in(Easing.cubic));
  const arch = spr(f, rip + 2, 13, 120);
  const strip = (top: boolean) => (
    <div
      style={{
        ...abs,
        left: 40,
        right: 40,
        top: 700,
        height: 300,
        clipPath: ripPoly(top),
        transform: top
          ? `translate(${-away * 260}px, ${-away * 900}px) rotate(${-4 - away * 22}deg)`
          : `translate(${away * 240}px, ${away * 1100}px) rotate(${-4 + away * 18}deg)`,
      }}
    >
      <div style={{...abs, inset: 0, background: C.paper, boxShadow: '0 30px 60px rgba(0,0,0,0.3)'}} />
      <div style={{...abs, inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{...H, fontWeight: 600, fontSize: 128, letterSpacing: '0.01em'}}>RESIGNACIÓN</div>
      </div>
      <svg width={1000} height={300} viewBox="0 0 1000 300" style={{...abs, inset: 0}}>
        <Draw d="M40 168 C260 130 520 182 760 140 S 960 150 980 136" start={st} dur={6} sw={20} color={C.plum} />
      </svg>
    </div>
  );
  return (
    <Full style={{background: `radial-gradient(circle at 50% 45%, #75507D 0%, ${C.plum} 55%, #432A49 100%)`}}>
      <div style={{...abs, inset: 0, transform: `translateX(${hit}px) scale(${interpolate(f, [0, 120], [1.05, 1], CL)})`}}>
        <div style={{...abs, inset: 0, opacity: f > rip ? 1 : 0}}>
          <PaperArch grow={arch} />
          <div style={{...abs, left: 150, right: 150, top: 930, textAlign: 'center'}}>
            <Stamp d={ti} rot={-2}>
              <div style={{...H, fontWeight: 600, fontSize: 82, color: C.plum, letterSpacing: '0.01em'}}>CONTENTAMIENTO</div>
            </Stamp>
            <div style={{fontFamily: F.script, fontSize: 150, color: C.plum, lineHeight: 1.1}}>
              <Write d={ti + 6} dur={12}>no es</Write>
            </div>
            <div style={{position: 'relative', display: 'inline-block'}}>
              <div style={{...H, fontWeight: 600, fontSize: 66, color: C.muted, letterSpacing: '0.02em'}}>
                <Reveal d={ti + 12}>RESIGNACIÓN</Reveal>
              </div>
              <svg width={560} height={40} style={{...abs, left: -14, top: 26, overflow: 'visible'}}>
                <Draw d="M0 22 C160 8 360 30 540 12" start={ti + 20} dur={6} sw={8} color={C.plum} />
              </svg>
            </div>
          </div>
        </div>
        <div style={{...abs, inset: 0, transform: `translateY(${(1 - drop) * -1200}px) rotate(${(1 - drop) * -10}deg)`, opacity: away > 0.98 ? 0 : 1}}>
          {strip(true)}
          {strip(false)}
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 2 · LA RESIGNACIÓN (7 s) ═════════════
const EnvelopeBack: React.FC = () => (
  <svg width={1000} height={700} viewBox="0 0 1000 700" style={{...abs, inset: 0}}>
    <rect x={0} y={0} width={1000} height={700} rx={14} fill="#F3E9DC" />
    <path d="M0 0 L500 360 L1000 0" fill="#EBDDCB" stroke="#E0D2C0" strokeWidth={4} />
    <path d="M0 700 L420 330 M1000 700 L580 330" stroke="#E0D2C0" strokeWidth={4} />
  </svg>
);

export const Resignacion: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const card = E('s2_card', from);
  const back = E('s2_back', from);
  const rinde = E('s2_rinde', from);
  const stop = card - 14;
  // 2d · rostro
  if (f >= rinde) {
    const g = f - rinde;
    return (
      <Full style={{background: 'radial-gradient(circle at 50% 70%, #EFE4E2 0%, #D3C6CC 100%)'}}>
        <svg width={1080} height={1920} style={{...abs, inset: 0}}>
          <g transform={`translate(540 ${1380 + g * 0.8}) scale(${interpolate(g, [0, 60], [2.3, 2.42], CL)})`}>
            <Bust l={PROTA} f={f + from} mood="pensive" look={[-4, 7]} />
          </g>
        </svg>
        <Desat o={0.8} />
        <div style={T(260)}>
          <div style={{...H, fontSize: 150, color: '#5E5562'}}>
            <Reveal d={rinde + 2}>Se rinde</Reveal>
          </div>
          <div style={{...H, fontSize: 150, fontStyle: 'italic', color: '#5E5562'}}>
            <Reveal d={Q('b3_dentro', from) - 4}>
              <Mark d={Q('b3_dentro', from) + 4} color="#D5CDD3">
                por dentro.
              </Mark>
            </Reveal>
          </div>
        </div>
      </Full>
    );
  }
  // 2c · reverso del sobre con la frase escrita a mano
  if (f >= back) {
    const g = f - back;
    return (
      <Full>
        <div style={{...abs, inset: 0, transform: 'scale(1.6)', transformOrigin: '520px 1000px'}}>
          <Street f={f + from} pan={-80} glow={0.1} />
        </div>
        <Full style={{background: 'rgba(60,48,66,0.35)'}} />
        <Desat o={0.85} />
        <div style={{...abs, left: 40, top: 560, width: 1000, height: 700, transform: `rotate(${interpolate(g, [0, 70], [-5, -2], CL)}deg) scale(${interpolate(spr(f, back, 13, 130), [0, 1], [1.25, 1])})`, boxShadow: '0 40px 70px rgba(0,0,0,0.35)'}}>
          <EnvelopeBack />
          <div style={{...abs, left: 70, right: 60, top: 150, fontFamily: F.hand, fontWeight: 700, color: '#4A4250', lineHeight: 1.08}}>
            <div style={{fontSize: 118}}>
              <Write d={E('s2_q1', from)} dur={16}>«Ya ni modo,</Write>
            </div>
            <div style={{fontSize: 96, marginTop: 10}}>
              <Write d={E('s2_q2', from)} dur={26}>esto es lo que me tocó».</Write>
            </div>
          </div>
        </div>
      </Full>
    );
  }
  // 2b · la tarjeta con el sello
  if (f >= card) {
    const g = f - card;
    const stp = spr(f, E('s2_stamp', from), 11, 220);
    return (
      <Full style={{background: C.cream}}>
        <Lined bg={C.cream} line="#EEE5E8" margin={false} />
        <svg width={1080} height={1920} style={{...abs, inset: 0}}>
          <g transform={`translate(540 960) rotate(${-4 + g * 0.04}) scale(${interpolate(g, [0, 40], [1.0, 1.08], CL)})`}>
            <Notice stamp={Math.min(1, stp)} w={920} />
          </g>
        </svg>
        <Desat o={ease(f, E('s2_stamp', from), E('s2_stamp', from) + 12, 0, 0.5)} />
      </Full>
    );
  }
  // 2a · calle: camina leyendo el sobre y se detiene
  const x = interpolate(f, [0, stop], [-160, 470], {...CL, easing: Easing.out(Easing.quad)});
  const walk = interpolate(f, [stop - 10, stop], [0.85, 0], CL);
  const open = ease(f, stop - 4, stop + 6);
  return (
    <Full>
      <div style={{...abs, inset: 0, transformOrigin: '540px 1200px', transform: `scale(${interpolate(f, [0, card], [1.0, 1.12], CL)})`}}>
        <Street f={f + from} pan={interpolate(f, [0, card], [80, -80], CL)} glow={0.6} />
        <svg width={1080} height={1920} style={{...abs, inset: 0}}>
          <g transform={`translate(${x} ${1580 - 1120 * 0.64}) scale(0.64)`}>
            <Walker l={PROTA} f={f + from} walk={walk} hold="envelope" tote mood="neutral" look={[3, 6]}>
              <g transform="translate(60 430) rotate(-10)">
                <Envelope w={210} open={open} />
              </g>
            </Walker>
          </g>
        </svg>
      </div>
      <Desat o={ease(f, stop, card, 0, 0.35)} />
      <div style={T(170)}>
        <Strip d={L('b1', from) - 2} rot={-2} size={40} font={F.sans} weight={600} color={C.plum} style={{letterSpacing: '0.28em'}}>
          LA RESIGNACIÓN DICE:
        </Strip>
      </div>
    </Full>
  );
};

// ═════════════ 3 · EL CONTENTAMIENTO (5 s) ═════════════
export const Contento: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const lift = E('s3_lift', from);
  const aq = E('s3_aqui', from);
  const di = E('s3_dios', from);
  const go = E('s3_walk', from);
  const up = ease(f, lift, lift + 16, 0, 1, Easing.inOut(Easing.cubic));
  const color = ease(f, lift, lift + 30, 0, 1, Easing.inOut(Easing.cubic));
  const fold = ease(f, lift - 8, lift + 10, 0, 1, Easing.inOut(Easing.cubic));
  const k = interpolate(f, [0, lift + 30], [1.5, 1.04], {...CL, easing: Easing.inOut(Easing.cubic)});
  const ty = interpolate(f, [0, lift + 30], [0, 220], {...CL, easing: Easing.inOut(Easing.cubic)});
  const x = interpolate(f, [go, go + 60], [470, 900], {...CL, easing: Easing.in(Easing.quad)});
  const walk = f > go ? 0.85 : 0;
  return (
    <Full>
      <div style={{...abs, inset: 0, transformOrigin: '520px 1100px', transform: `translateY(${ty}px) scale(${k})`}}>
        <Street f={f + from} pan={-80 - Math.max(0, f - go) * 1.2} glow={0.15 + 0.85 * color} />
        <svg width={1080} height={1920} style={{...abs, inset: 0}}>
          <g transform={`translate(${x} ${1580 - 1120 * 0.64}) scale(0.64)`}>
            <Walker l={PROTA} f={f + from} walk={walk} hold={fold < 1 ? 'card' : 'free'} tote mood={f > aq ? 'smile' : up > 0.5 ? 'soft' : 'pensive'} look={up > 0.5 ? [3, -6] : [2, 9]} headDrop={1 - up}>
              {fold < 1 ? (
                <g transform={`translate(${70 + fold * 90} ${420 + fold * 230}) rotate(${-6 + fold * 30}) scale(${0.42 * (1 - fold)})`}>
                  <Notice stamp={1} />
                </g>
              ) : null}
            </Walker>
          </g>
        </svg>
      </div>
      <Desat o={0.85 * (1 - color)} />
      <Full style={{background: `radial-gradient(circle at 70% 30%, rgba(255,226,170,${0.35 * color}) 0%, transparent 55%)`}} />
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <Sparkle x={220} y={640} d={aq + 4} />
        <Sparkle x={880} y={560} d={aq + 9} s={0.75} />
      </svg>
      <div style={T(150)}>
        <Strip d={L('c1', from) - 2} rot={-2} size={40} font={F.sans} weight={600} color={C.plum} style={{letterSpacing: '0.28em'}}>
          EL CONTENTAMIENTO DICE:
        </Strip>
        <div style={{marginTop: 34}}>
          <Stamp d={aq} rot={-2}>
            <div style={{...H, fontWeight: 600, fontSize: 96, color: C.plum, letterSpacing: '0.01em', whiteSpace: 'nowrap'}}>
              <Mark d={aq + 5} dur={10}>
                «AQUÍ TAMBIÉN
              </Mark>
            </div>
          </Stamp>
        </div>
        <div style={{fontFamily: F.script, fontSize: 130, color: C.plum, lineHeight: 1.1, whiteSpace: 'nowrap', textShadow: '0 0 26px rgba(255,248,236,0.9)'}}>
          <Write d={di} dur={18}>Dios está obrando»</Write>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 4 · PABLO BAJO CUSTODIA — Hechos 28 (10 s) ═════════════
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

export const Pablo: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const med = E('s4_med', from);
  const pap = E('s4_pap', from);
  const clink = E('s4_preso', from);
  // 4c · papiro en primer plano
  if (f >= pap) {
    const g = f - pap;
    const sweep = interpolate(g, [0, 120], [-400, 1300], CL);
    return (
      <Full style={{background: '#7E5F4E'}}>
        <svg width={1080} height={1920} style={{...abs, inset: 0}}>
          <g transform={`translate(540 980) rotate(-3) scale(${interpolate(g, [0, 120], [1.06, 1.12], CL)})`}>
            <Papyrus />
          </g>
          <g transform={`translate(${880 + Math.sin(g / 3.2) * 6} ${1700 + Math.abs(Math.sin(g / 3.2)) * -4}) rotate(-28)`}>
            <rect x={-8} y={-520} width={16} height={520} rx={6} fill="#5A4234" />
            <path d="M-8 -520 L0 -560 L8 -520Z" fill="#2B1E26" />
          </g>
        </svg>
        <Full style={{background: `linear-gradient(100deg, transparent ${sweep - 300}px, rgba(255,240,208,0.28) ${sweep}px, transparent ${sweep + 300}px)`}} />
        <div style={{...abs, left: 130, right: 120, top: 560, transform: 'rotate(-3deg)'}}>
          <div style={{...kicker, fontSize: 30, color: '#6E4E3E'}}>
            <Reveal d={2}>FILIPENSES 4:11 · RVR1960</Reveal>
          </div>
          <div style={{...H, fontSize: 86, lineHeight: 1.2, marginTop: 34, color: '#3A2830'}}>
            <Reveal d={4}>«…</Reveal>
            <Reveal d={5}>
              <Mark d={E('s4_mark', from) - pap} dur={16} h={0.5} color="rgba(212,175,124,0.6)">
                he aprendido
              </Mark>
            </Reveal>{' '}
            <Words text="a contentarme," d={7} stagger={2} />{' '}
            <Words text="cualquiera que sea mi situación»." d={Q('d2_cualquiera', from) - pap - 3} stagger={3} />
          </div>
        </div>
      </Full>
    );
  }
  // 4b · plano medio: Pablo escribiendo
  if (f >= med) {
    const g = f - med;
    return (
      <Full>
        <div style={{...abs, inset: 0, transformOrigin: '700px 1200px', transform: `scale(${interpolate(g, [0, 110], [1.85, 2.05], CL)})`}}>
          <RomanScene f={f + from} clink={-999} />
        </div>
        <div style={T(170)}>
          <div style={{...H, fontSize: 92, color: '#3A2830', textShadow: '0 0 24px rgba(255,244,226,0.95)'}}>
            <Reveal d={L('d2', from) - 3}>«…he aprendido</Reveal>
          </div>
          <div style={{...H, fontSize: 92, fontStyle: 'italic', color: C.plum, textShadow: '0 0 24px rgba(255,244,226,0.95)'}}>
            <Words text="a contentarme…»" d={Q('d2_aprendido', from) + 12} />
          </div>
        </div>
      </Full>
    );
  }
  // 4a · plano general con travelling de entrada
  const k = interpolate(f, [0, med], [1.0, 1.24], {...CL, easing: Easing.inOut(Easing.quad)});
  return (
    <Full>
      <div style={{...abs, inset: 0, transformOrigin: '640px 1250px', transform: `scale(${k}) translateX(${interpolate(f, [0, med], [-50, 0], CL)}px)`}}>
        <RomanScene f={f + from} clink={clink} />
      </div>
      <div style={T(300)}>
        <div style={{...H, fontSize: 96, textShadow: '0 0 24px rgba(255,244,226,0.95)'}}>
          <Words text="Pablo lo escribió" d={L('d1', from)} />
        </div>
        <div style={{...H, fontSize: 96, fontStyle: 'italic', color: C.plum, position: 'relative', display: 'inline-block', textShadow: '0 0 24px rgba(255,244,226,0.95)'}}>
          <Reveal d={clink - 5}>estando preso.</Reveal>
          <svg width={600} height={40} style={{...abs, left: 0, top: 128, overflow: 'visible'}}>
            {Array.from({length: 7}).map((_, i) => (
              <ellipse key={i} cx={30 + i * 78} cy={14} rx={30} ry={13} fill="none" stroke="#6F6670" strokeWidth={6} opacity={ease(f, clink + 2 + i * 2, clink + 6 + i * 2)} />
            ))}
          </svg>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 5 · APRENDIDO → gota de tinta (5 s) ═════════════
export const Aprendido: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const w = E('s5_word', from);
  const un = E('s5_under', from);
  const ci = E('s5_circle', from);
  const dr = E('s5_drop', from);
  const lift = spr(f, w, 12, 140);
  const fall = ease(f, dr, dr + 7, 0, 1, Easing.in(Easing.quad));
  const splat = ease(f, dr + 7, dr + 22, 0, 1, Easing.out(Easing.cubic));
  return (
    <Full style={{background: '#7E5F4E'}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(540 980) rotate(-3) scale(${interpolate(f, [0, 150], [1.12, 1.2], CL)})`}>
          <Papyrus />
        </g>
      </svg>
      <div style={{...abs, left: 120, top: 330, transform: 'rotate(-4deg)', fontFamily: F.hand, fontWeight: 700, fontSize: 86, color: '#4A3528'}}>
        <Write d={L('e1', from)} dur={16}>No nació sabiendo.</Write>
      </div>
      <div style={{...abs, left: 0, right: 0, top: 720, textAlign: 'center'}}>
        <div style={{position: 'relative', display: 'inline-block', transform: `translate(${(1 - lift) * -180}px, ${(1 - lift) * 140}px) scale(${0.4 + 0.6 * lift})`}}>
          <div style={{...H, fontWeight: 600, fontSize: 162, color: C.plum, letterSpacing: '0.01em'}}>APRENDIDO</div>
          <svg width={920} height={70} style={{...abs, left: -6, top: 176, overflow: 'visible'}}>
            <Draw d="M10 34 C200 14 420 46 640 24 S 880 30 910 18" start={un} dur={9} sw={18} color={C.plum} />
          </svg>
          <Scribble w={1020} h={360} d={ci} dur={14} sw={9} style={{left: -56, top: -76, transform: 'scaleY(-1)'}} />
        </div>
      </div>
      <div style={{...abs, right: 110, top: 1150, transform: 'rotate(3deg)', fontFamily: F.hand, fontWeight: 700, fontSize: 104, color: '#4A3528'}}>
        <Reveal d={L('e2', from) - 2}>
          <Mark d={un + 2} color="rgba(212,175,124,0.55)">
            Lo aprendió.
          </Mark>
        </Reveal>
      </div>
      {/* gota de tinta que se expande y abre el mundo actual */}
      {f >= dr ? (
        <svg width={1080} height={1920} style={{...abs, inset: 0}}>
          <circle cx={540} cy={interpolate(fall, [0, 1], [-60, 1180])} r={26 + 2400 * splat} fill={C.plum} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={540 + Math.cos(i * 1.05) * (60 + 400 * splat)} cy={1180 + Math.sin(i * 1.05) * (60 + 400 * splat)} r={18 * (1 - splat) * (f > dr + 7 ? 1 : 0)} fill={C.plum} />
          ))}
        </svg>
      ) : null}
      {f >= dr + 12 ? (
        <div style={{...abs, left: 90, right: 90, top: 760, textAlign: 'center'}}>
          <div style={{fontFamily: F.script, fontSize: 170, color: C.blush, lineHeight: 1.05}}>
            <Write d={Math.max(L('e3', from), dr + 12)} dur={14}>Y tú también</Write>
          </div>
          <div style={{...H, fontSize: 96, fontStyle: 'italic', color: C.paper, marginTop: 16}}>
            <Words text="puedes aprenderlo." d={Math.max(L('e3', from), dr + 12) + 12} />
          </div>
        </div>
      ) : null}
    </Full>
  );
};

// ═════════════ 6 · APLICACIÓN PRÁCTICA — tres microescenas (8 s) ═════════════
const TornBand: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at - 6, at + 6], [-1700, 1700], CL);
  if (f < at - 6 || f > at + 6) return null;
  return (
    <div
      style={{
        ...abs,
        left: -400,
        top: 560,
        width: 1900,
        height: 820,
        background: C.blush,
        transform: `translateX(${p}px) rotate(-14deg)`,
        clipPath: 'polygon(2% 0, 98% 4%, 100% 50%, 97% 100%, 3% 96%, 0 50%)',
        boxShadow: '0 30px 60px rgba(0,0,0,0.25)',
      }}
    >
      <div style={{...abs, inset: 30, background: C.paper, opacity: 0.6, clipPath: 'polygon(1% 6%, 99% 0, 100% 94%, 0 100%)'}} />
    </div>
  );
};

export const Practica: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const b = E('s6_b', from);
  const c = E('s6_c', from);
  const ti = E('s6_tienes', from);
  const hz = E('s6_corazon', from);
  let shot: React.ReactNode;
  if (f < b) {
    shot = (
      <>
        <div style={{...abs, inset: 0, transformOrigin: '360px 1100px', transform: `scale(${interpolate(f, [0, b], [1.0, 1.1], CL)})`}}>
          <Kitchen f={f + from} />
        </div>
        <svg width={1080} height={1920} style={{...abs, inset: 0}}>
          <Sparkle x={830} y={1120} d={ti + 2} s={0.8} />
          <Sparkle x={650} y={1280} d={ti + 6} s={0.6} />
          <Sparkle x={880} y={520} d={ti + 10} s={0.7} />
        </svg>
        <div style={T(130)}>
          <div style={{fontFamily: F.script, fontSize: 170, color: C.plum, lineHeight: 1, textShadow: '0 0 26px rgba(255,248,236,0.9)'}}>
            <Write d={L('f1', from)} dur={14}>Agradece</Write>
          </div>
          <div style={{...H, fontSize: 80, marginTop: 6, textShadow: '0 0 26px rgba(255,248,236,0.9)'}}>
            <Words text="lo que" d={L('f1', from) + 8} />{' '}
            <Reveal d={ti - 6}>
              <Mark d={ti} dur={12}>
                <i>hoy sí tienes.</i>
              </Mark>
            </Reveal>
          </div>
        </div>
      </>
    );
  } else if (f < c) {
    shot = (
      <>
        <div style={{...abs, inset: 0, transform: `translateX(${interpolate(f, [b, c], [-24, 24], CL)}px) scale(1.04)`}}>
          <Community f={f + from} />
        </div>
        <div style={T(130, {display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14})}>
          <Strip d={E('s6_sirve', from)} rot={-3} size={140} weight={600} color={C.plum}>
            SIRVE
          </Strip>
          <Strip d={E('s6_sirve', from) + 7} rot={2} size={78} style={{fontStyle: 'italic'}}>
            donde hoy estás.
          </Strip>
        </div>
      </>
    );
  } else {
    shot = (
      <>
        <div style={{...abs, inset: 0, transformOrigin: '540px 1300px', transform: `scale(${interpolate(f, [c, c + 120], [1.0, 1.08], CL)})`}}>
          <PrayerRoom f={f + from} />
        </div>
        <div style={T(110)}>
          <div style={{...H, fontSize: 96, color: C.paper}}>
            <Words text="Confía a Dios" d={L('f3', from)} />
          </div>
          <div style={{fontFamily: F.script, fontSize: 124, color: C.blush, lineHeight: 1.1, position: 'relative', display: 'inline-block', whiteSpace: 'nowrap'}}>
            <Write d={hz - 14} dur={20}>lo que hay en tu corazón</Write>
            <svg width={120} height={110} viewBox="0 0 120 110" style={{...abs, right: -100, top: -40, overflow: 'visible'}}>
              <Draw d="M60 100 C20 70 4 46 8 28 C12 8 40 2 60 26 C80 2 108 8 112 28 C116 46 100 70 60 100Z" start={hz + 4} dur={12} sw={7} color={C.gold} />
            </svg>
          </div>
        </div>
      </>
    );
  }
  return (
    <Full>
      {shot}
      <TornBand at={b} />
      <TornBand at={c} />
    </Full>
  );
};

// ═════════════ 7 · JARDÍN — mensaje central (9 s) ═════════════
export const Jardin: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const ds = E('s7_descansar', from);
  const ti = E('s7_tiempos', from);
  const g1 = L('g1', from);
  return (
    <Full>
      <div style={{...abs, inset: 0, transformOrigin: '540px 1250px', transform: `scale(${interpolate(f, [0, 270], [1.0, 1.12], CL)})`}}>
        <Garden f={f + from} walkY={interpolate(f, [0, 270], [0, 70], CL)} />
      </div>
      <Full style={{background: 'radial-gradient(ellipse at 50% 34%, rgba(255,248,236,0.75) 0%, transparent 42%)'}} />
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <Sparkle x={200} y={760} d={ds + 3} />
        <Sparkle x={880} y={840} d={ti + 3} s={0.8} />
      </svg>
      <div style={{...abs, left: 90, right: 90, top: 450, textAlign: 'center'}}>
        <div style={{...H, fontSize: 74}}>
          <Words text="Confiar en Dios también es" d={g1 + 6} stagger={3} />
        </div>
        <div style={{marginTop: 12}}>
          <Stamp d={ds} rot={-2}>
            <div style={{...H, fontWeight: 600, fontSize: 132, color: C.plum, letterSpacing: '0.01em'}}>
              <Mark d={ds + 5} dur={10}>
                DESCANSAR
              </Mark>
            </div>
          </Stamp>
        </div>
        <div style={{...H, fontSize: 70, marginTop: 8}}>
          <Words text="cuando no entiendo" d={ds + 12} stagger={3} />
        </div>
        <div style={{fontFamily: F.script, fontSize: 150, color: C.plum, lineHeight: 1.05, position: 'relative', display: 'inline-block'}}>
          <Write d={ti} dur={16}>sus tiempos.</Write>
          <svg width={620} height={40} style={{...abs, left: 0, top: 150, overflow: 'visible'}}>
            <Draw d="M0 20 Q150 4 300 18 T 600 12" start={ti + 12} dur={9} sw={8} color={C.gold} />
          </svg>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 8 · CIERRE DE MARCA (4 s) ═════════════
export const Cierre: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const lg = E('s8_logo', from);
  const hoy = E('s8_hoy', from);
  const cm = E('s8_comunidad', from);
  const s = spr(f, lg, 16, 110);
  return (
    <Full>
      <Lined bg={C.cream} line="#EEE5E8" />
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <Draw d="M150 1560 L150 760 A 390 390 0 0 1 930 760 L930 1560" start={lg} dur={30} sw={5} color={C.gold} />
        <Sprig x={170} y={1700} scale={1.25} rot={-20} grow={ease(f, lg, lg + 24)} />
        <Sprig x={930} y={430} scale={0.9} rot={160} grow={ease(f, lg + 4, lg + 28)} color="#9EAB90" />
      </svg>
      <div style={{...abs, left: 0, right: 0, top: 560, textAlign: 'center'}}>
        <Img src={staticFile('logo.png')} style={{width: 780, opacity: Math.min(1, s * 1.3), transform: `scale(${0.9 + 0.1 * s})`}} />
        <div style={{...H, fontSize: 70, fontStyle: 'italic', color: C.plum, marginTop: 34}}>
          <Words text="Una vida plena en Cristo," d={L('h1', from)} stagger={3} />{' '}
          <span style={{fontFamily: F.script, fontStyle: 'normal', fontSize: 124}}>
            <Write d={hoy} dur={12}>hoy.</Write>
          </span>
        </div>
        <div style={{width: 120, height: 4, background: C.gold, margin: '34px auto 36px', transform: `scaleX(${ease(f, hoy + 6, hoy + 16)})`}} />
        <div style={{fontFamily: F.hand, fontWeight: 700, fontSize: 80, color: C.brown, opacity: ease(f, cm - 6, cm)}}>Comenta</div>
        <div style={{marginTop: 2}}>
          <Stamp d={cm} rot={-2}>
            <div style={{...H, fontWeight: 600, fontSize: 124, color: C.plum, letterSpacing: '0.02em'}}>
              <Mark d={cm + 5} dur={10}>
                COMUNIDAD
              </Mark>
            </div>
          </Stamp>
        </div>
      </div>
    </Full>
  );
};

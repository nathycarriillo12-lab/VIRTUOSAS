import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Bust, PROTA} from './char';
import {C, CL, Draw, ease, F, Full, Lined, Mark, Reveal, Scribble, spr, Stamp, vc, vev, vs, ve, Words, Write} from './lib';
import {Room, Sprig} from './props';

/*
 * VIRTUOSAS · Episodio 4 — «Contentamiento no es resignación»
 * Mismo lenguaje que los episodios anteriores: Playfair (titulares), DM Sans (antetítulos),
 * Allura (palabras en cursiva elegante), Caveat (notas a mano), papel rayado, resaltador,
 * círculos y tachados dibujados, sellos con rebote, notas adhesivas, la protagonista y su sala.
 * Todas las animaciones se anclan a eventos compartidos con los SFX (voz/timeline.py → EVENTS).
 */
type P = {from: number};
const abs: React.CSSProperties = {position: 'absolute'};
const T = (top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({...abs, left: 110, right: 100, top, ...extra});
const H = {fontFamily: F.serif, color: C.brown, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.06};
const kicker: React.CSSProperties = {fontFamily: F.sans, fontWeight: 600, letterSpacing: '0.3em', fontSize: 34, color: C.plum};
const E = (k: string, from: number) => vev(k) - from;

const Sparkle: React.FC<{x: number; y: number; d: number; s?: number; color?: string}> = ({x, y, d, s = 1, color = C.gold}) => {
  const f = useCurrentFrame();
  const k = spr(f, d, 9, 200) * (1 - ease(f, d + 30, d + 45));
  return (
    <g transform={`translate(${x} ${y}) scale(${k * s}) rotate(${f * 2})`}>
      <path d="M0 -30 Q4 -4 30 0 Q4 4 0 30 Q-4 4 -30 0 Q-4 -4 0 -30Z" fill={color} />
    </g>
  );
};

/** Tira de papel recortado (collage), mismo recurso del episodio «El-Roi» */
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
        fontWeight: 600,
        lineHeight: 1.1,
        padding: '0.1em 0.35em 0.16em',
        boxShadow: '0 14px 26px rgba(43,33,56,0.2)',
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

/** Tarjeta de papel (como el cierre del episodio 1) */
const Card: React.FC<{d: number; top: number; h?: number; rot?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({d, top, h, rot = -1.5, children, style}) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        ...abs,
        left: 70,
        right: 70,
        top,
        height: h,
        background: C.paper,
        boxShadow: '0 24px 50px rgba(62,41,67,0.2)',
        padding: '52px 60px',
        transform: `rotate(${rot}deg) translateY(${interpolate(spr(f, d, 14, 120), [0, 1], [-260, 0])}px)`,
        opacity: ease(f, d, d + 5),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Hoja de cuaderno con perforaciones (como el carrusel de la serie) */
const NotebookPage: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div
    style={{
      ...abs,
      left: 60,
      top: 230,
      width: 960,
      height: 1450,
      background: `${C.paper} repeating-linear-gradient(to bottom, transparent 0 86px, #EDE4EA 86px 89px)`,
      boxShadow: '0 30px 60px rgba(62,41,67,0.25)',
      ...style,
    }}
  >
    <div style={{...abs, left: 110, top: 0, bottom: 0, width: 3, background: C.rose, opacity: 0.75}} />
    {Array.from({length: 9}).map((_, i) => (
      <div key={i} style={{...abs, left: 36, top: 80 + i * 155, width: 34, height: 34, borderRadius: 17, background: C.plum}} />
    ))}
    {children}
  </div>
);

const Bible: React.FC<{rot: number; k: number; y?: number}> = ({rot, k, y = 1000}) => {
  const lines = (x: number) =>
    Array.from({length: 22}).map((_, i) => <rect key={i} x={x} y={-560 + i * 52} width={i % 5 === 4 ? 230 : 380} height={10} rx={5} fill="#E2D6C6" />);
  return (
    <g transform={`translate(540 ${y}) rotate(${rot}) scale(${k})`}>
      <rect x={-500} y={-660} width={1000} height={1320} rx={18} fill="#000" opacity={0.08} transform="translate(14 22)" />
      <rect x={-500} y={-660} width={1000} height={1320} rx={18} fill={C.plum} />
      <rect x={-470} y={-640} width={470} height={1280} fill="#FBF5EA" />
      <rect x={0} y={-640} width={470} height={1280} fill="#F7EFE2" />
      <rect x={-8} y={-640} width={16} height={1280} fill="#E7DACA" />
      {lines(-430)}
      {lines(40)}
      <rect x={-90} y={-620} width={14} height={300} fill={C.gold} />
    </g>
  );
};

// ═════════════ 1. GANCHO — «Contentarte no es resignarte» ═════════════
export const Hook: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const st = E('hook_strike', from);
  const ti = E('hook_title', from);
  const inn = spr(f, 0, 13, 170);
  const shake = f >= st && f < st + 7 ? Math.sin((f - st) * 2.6) * 10 * (1 - (f - st) / 7) : 0;
  const shrink = ease(f, ti, ti + 12, 0, 1, Easing.inOut(Easing.cubic));
  return (
    <Full style={{background: C.blush}}>
      <div style={{...abs, inset: 0, transform: `translateY(${(1 - inn) * 900}px) rotate(${(1 - inn) * 8 - 1.5}deg) translateX(${shake}px) scale(${interpolate(f, [0, 120], [1.04, 1], CL)})`}}>
        <NotebookPage>
          {/* palabra escrita a mano y tachada */}
          <div
            style={{
              ...abs,
              left: 150,
              top: interpolate(shrink, [0, 1], [560, 700]),
              fontFamily: F.hand,
              fontWeight: 700,
              fontSize: interpolate(shrink, [0, 1], [128, 96]),
              color: C.brown,
              opacity: 1 - 0.35 * shrink,
              whiteSpace: 'nowrap',
            }}
          >
            <Write d={E('hook_write', from)} dur={16}>
              RESIGNACIÓN
            </Write>
            <svg width={900} height={120} viewBox="0 0 900 120" preserveAspectRatio="none" style={{...abs, left: -20, top: '32%', width: '108%', height: '40%', overflow: 'visible'}}>
              <Draw d="M0 70 C200 40 420 80 620 46 S 860 60 900 40" start={st} dur={6} sw={16} color={C.plum} />
              <Draw d="M30 92 C260 66 520 96 880 64" start={st + 3} dur={5} sw={9} color={C.plum} />
            </svg>
          </div>
          {/* titular de la serie */}
          <div style={{...abs, left: 150, right: 60, top: 150}}>
            <Stamp d={ti} rot={-2}>
              <div style={{...H, fontWeight: 600, fontSize: 76, color: C.plum, letterSpacing: '0.01em', whiteSpace: 'nowrap'}}>CONTENTAMIENTO</div>
            </Stamp>
            <div style={{fontFamily: F.script, fontSize: 130, color: C.plum, lineHeight: 1, margin: '6px 0 0 40px'}}>
              <Write d={ti + 6} dur={12}>no es</Write>
            </div>
            <div style={{...H, fontWeight: 600, fontSize: 76, marginTop: 6, whiteSpace: 'nowrap'}}>
              <Reveal d={ti + 12}>
                <Mark d={ti + 18} dur={10}>RESIGNACIÓN</Mark>
              </Reveal>
            </div>
          </div>
        </NotebookPage>
      </div>
    </Full>
  );
};

// ═════════════ 2. LA RESIGNACIÓN ═════════════
export const Resignacion: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const q1 = E('s2_q1', from);
  const q2 = E('s2_q2', from);
  const cut = E('s2_rinde', from);
  const shrug = Math.min(1, spr(f, q1 - 4, 9, 150)) * (1 - 0.3 * ease(f, q1 + 12, q1 + 30));
  if (f >= cut) {
    const g = f - cut;
    return (
      <Full style={{background: 'radial-gradient(circle at 50% 70%, #E9E2E6 0%, #CFC6CC 100%)'}}>
        <svg width={1080} height={1920} style={{...abs, inset: 0, filter: 'saturate(0.25)'}}>
          <g transform={`translate(540 ${1380 + g * 0.6}) scale(${interpolate(g, [0, 60], [2.3, 2.42], CL)})`}>
            <Bust l={PROTA} f={f + from} mood="pensive" look={[-4, 7]} />
          </g>
        </svg>
        <div style={T(260)}>
          <div style={{...H, fontSize: 150, color: '#5E5562'}}>
            <Reveal d={cut + 2}>Se rinde</Reveal>
          </div>
          <div style={{...H, fontSize: 150, fontStyle: 'italic', color: '#5E5562'}}>
            <Reveal d={vc('b3_dentro') - from - 4}>
              <Mark d={vc('b3_dentro') - from + 4} color="#D5CDD3">
                por dentro.
              </Mark>
            </Reveal>
          </div>
        </div>
      </Full>
    );
  }
  const k = interpolate(f, [0, cut], [1.0, 1.22], {...CL, easing: Easing.inOut(Easing.quad)});
  return (
    <Full style={{background: C.wall}}>
      <div style={{...abs, inset: 0, transformOrigin: '615px 1050px', transform: `scale(${k}) translateX(${interpolate(f, [0, cut], [-20, 10], CL)}px)`, filter: 'saturate(0.25) brightness(0.97)'}}>
        <Room f={f + from} after alone mood="pensive" look={[-5, 6]} shrug={shrug} tilt={-9} />
      </div>
      <div style={T(150)}>
        <div style={kicker}>
          <Reveal d={2}>LA RESIGNACIÓN DICE:</Reveal>
        </div>
        <div style={{marginTop: 34, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16}}>
          <Strip d={q1} rot={-3} size={100} font={F.hand} color="#4A4250">
            «Ya ni modo,
          </Strip>
          <Strip d={q2} rot={2} size={86} font={F.hand} color="#4A4250">
            esto es lo que me tocó».
          </Strip>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 3. EL CONTENTAMIENTO ═════════════
export const Contento: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const col = E('s3_color', from);
  const aq = E('s3_aqui', from);
  const di = E('s3_dios', from);
  const sat = interpolate(f, [col, col + 26], [0.25, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  const up = spr(f, col + 4, 14, 110);
  const c2 = vs('c2') - from;
  const k = interpolate(f, [0, c2, c2 + 24], [1.28, 1.34, 1.62], {...CL, easing: Easing.inOut(Easing.cubic)});
  const ox = interpolate(f, [0, c2 + 24], [-40, 30], CL);
  return (
    <Full style={{background: C.wall}}>
      <div style={{...abs, inset: 0, transformOrigin: '615px 1000px', transform: `scale(${k}) translateX(${ox}px)`, filter: `saturate(${sat})`}}>
        <Room f={f + from} after alone mood={f >= aq ? 'smile' : f >= col + 10 ? 'soft' : 'pensive'} look={f >= col + 10 ? [3, -6] : [-5, 6]} shrug={1 - up} tilt={interpolate(up, [0, 1], [-9, 2])} />
      </div>
      <Full style={{background: `radial-gradient(circle at 25% 30%, rgba(255,232,190,${0.32 * sat}) 0%, transparent 55%)`}} />
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <Sparkle x={330} y={1020} d={aq + 4} />
        <Sparkle x={860} y={930} d={aq + 9} s={0.75} />
      </svg>
      <Card d={col + 2} top={110} h={560}>
        <div style={kicker}>
          <Reveal d={col + 6}>EL CONTENTAMIENTO DICE:</Reveal>
        </div>
        <div style={{marginTop: 30}}>
          <Stamp d={aq} rot={-2}>
            <div style={{...H, fontWeight: 600, fontSize: 90, color: C.plum, letterSpacing: '0.01em', whiteSpace: 'nowrap'}}>
              <Mark d={aq + 5} dur={10}>
                «AQUÍ TAMBIÉN
              </Mark>
            </div>
          </Stamp>
        </div>
        <div style={{fontFamily: F.script, fontSize: 128, color: C.plum, lineHeight: 1.1, marginTop: 8, whiteSpace: 'nowrap'}}>
          <Write d={di} dur={18}>Dios está obrando»</Write>
        </div>
      </Card>
    </Full>
  );
};

// ═════════════ 4. FUNDAMENTO BÍBLICO — Filipenses 4:11 ═════════════
export const Biblia: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const card = E('s4_card', from);
  const mk = E('s4_mark', from);
  const inn = spr(f, 0, 14, 110);
  const k = interpolate(f, [0, card, card + 60], [1.0, 1.06, 1.18], {...CL, easing: Easing.inOut(Easing.quad)});
  const pr = vc('d1_preso') - from;
  return (
    <Full style={{background: '#E4E8DF'}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <Bible rot={interpolate(inn, [0, 1], [-14, -3])} k={k} y={interpolate(inn, [0, 1], [2100, 1080])} />
      </svg>
      <div style={T(150, {opacity: 1 - 0.5 * ease(f, card, card + 10)})}>
        <div style={{...H, fontSize: 92}}>
          <Words text="Pablo lo escribió" d={0} />
        </div>
        <div style={{...H, fontSize: 92, fontStyle: 'italic', color: C.plum, position: 'relative', display: 'inline-block'}}>
          <Reveal d={pr - 6}>estando preso.</Reveal>
          <svg width={600} height={40} style={{...abs, left: 0, top: 142, overflow: 'visible'}}>
            {Array.from({length: 7}).map((_, i) => (
              <ellipse key={i} cx={30 + i * 78} cy={14} rx={30} ry={13} fill="none" stroke={C.muted} strokeWidth={6} opacity={ease(f, pr + 4 + i * 2, pr + 8 + i * 2)} />
            ))}
          </svg>
        </div>
      </div>
      <div
        style={{
          ...abs,
          left: 70,
          right: 70,
          top: 620,
          background: C.paper,
          padding: '54px 58px 64px',
          boxShadow: '0 24px 50px rgba(62,41,67,0.18)',
          transform: `rotate(-1.5deg) translateY(${interpolate(spr(f, card, 14, 120), [0, 1], [700, 0])}px)`,
        }}
      >
        <div style={{...kicker, fontSize: 30}}>FILIPENSES 4:11 · RVR1960</div>
        <div style={{...H, fontSize: 80, marginTop: 28, lineHeight: 1.2}}>
          <Reveal d={mk - 6}>«…</Reveal>
          <Reveal d={mk - 4}>
            <Mark d={mk} dur={16} h={0.5}>
              he aprendido
            </Mark>
          </Reveal>{' '}
          <Words text="a contentarme," d={mk + 10} stagger={3} />{' '}
          <Words text="cualquiera que sea mi situación»." d={vc('d2_cualquiera') - from - 3} stagger={3} />
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 5. LA PALABRA CLAVE — APRENDIDO ═════════════
export const Aprendido: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const w = E('s5_word', from);
  const un = E('s5_under', from);
  const ci = E('s5_circle', from);
  const pulse = 1 + 0.05 * Math.max(0, Math.sin(Math.min(1, Math.max(0, (f - un) / 8)) * Math.PI)) + 0.04 * Math.max(0, Math.sin(Math.min(1, Math.max(0, (f - ci) / 8)) * Math.PI));
  return (
    <Full>
      <Lined bg={C.cream} line="#EEE5E8" />
      <div style={{...abs, inset: 0, transform: `scale(${interpolate(f, [0, 150], [1.0, 1.05], CL)})`}}>
        <div style={T(260)}>
          <div style={{...H, fontSize: 86}}>
            <Words text="No nació sabiendo." d={vs('e1') - from} />
          </div>
        </div>
        <div style={{...abs, left: 0, right: 0, top: 640, textAlign: 'center'}}>
          <div style={{position: 'relative', display: 'inline-block', transform: `scale(${pulse})`}}>
            <Stamp d={w} rot={-3}>
              <div style={{...H, fontWeight: 600, fontSize: 168, color: C.plum, letterSpacing: '0.01em'}}>APRENDIDO</div>
            </Stamp>
            <svg width={940} height={60} style={{...abs, left: -10, top: 190, overflow: 'visible'}}>
              <Draw d="M10 30 C220 12 480 40 700 22 S 900 26 930 18" start={un} dur={9} sw={12} color={C.gold} />
            </svg>
            <Scribble w={1040} h={360} d={ci} dur={14} sw={8} style={{left: -60, top: -70}} />
          </div>
        </div>
        <div style={T(1060)}>
          <div style={{fontFamily: F.hand, fontWeight: 700, fontSize: 108, color: C.brown}}>
            <Reveal d={vs('e2') - from - 2}>
              <Mark d={un + 2}>Lo aprendió.</Mark>
            </Reveal>
          </div>
          <div style={{fontFamily: F.script, fontSize: 120, color: C.plum, lineHeight: 1.15, marginTop: 20}}>
            <Write d={ci + 2} dur={22}>Y tú también</Write>
            <br />
            <Write d={ci + 16} dur={18}>puedes aprenderlo.</Write>
          </div>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 6. APLICACIÓN PRÁCTICA ═════════════
const Item: React.FC<{d: number; check: number; children: React.ReactNode}> = ({d, check, children}) => {
  const f = useCurrentFrame();
  const box = spr(f, d - 2, 11, 200);
  return (
    <div style={{display: 'flex', alignItems: 'flex-start', gap: 34, marginTop: 46, opacity: ease(f, d - 2, d + 2)}}>
      <div style={{position: 'relative', width: 66, height: 66, flex: 'none', marginTop: 14, transform: `scale(${box})`}}>
        <div style={{...abs, inset: 0, border: `6px solid ${C.brown}`, borderRadius: 8}} />
        <svg width={110} height={110} viewBox="0 0 110 110" style={{...abs, left: -10, top: -34, overflow: 'visible'}}>
          <Draw d="M18 62 L44 90 L100 14" start={check} dur={7} sw={13} color={C.plum} />
        </svg>
      </div>
      <div style={{fontFamily: F.hand, fontWeight: 600, fontSize: 84, color: C.brown, lineHeight: 1.1}}>
        <Write d={d} dur={18}>
          {children}
        </Write>
      </div>
    </div>
  );
};

export const Practica: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const n = E('s6_note', from);
  const inn = spr(f, n, 13, 120);
  const l2 = vs('f2') - from;
  const l3 = vs('f3') - from;
  const ty = interpolate(f, [l2, l2 + 20, l3, l3 + 20], [0, -40, -40, -110], {...CL, easing: Easing.inOut(Easing.cubic)});
  return (
    <Full style={{background: C.plum}}>
      <div style={{...abs, inset: 0, transform: `translateY(${ty}px) scale(${interpolate(f, [0, 300], [1.0, 1.04], CL)})`}}>
        <div style={{...abs, left: 640, top: 210, width: 330, height: 330, background: '#E4E8DF', transform: `rotate(${12 * inn}deg) translateY(${(1 - inn) * 1400}px)`, boxShadow: '0 20px 40px rgba(0,0,0,0.25)'}} />
        <div
          style={{
            ...abs,
            left: 80,
            top: 300,
            width: 900,
            minHeight: 1300,
            background: C.blush,
            padding: '80px 70px 90px 80px',
            boxShadow: '0 40px 70px rgba(0,0,0,0.3)',
            transform: `rotate(${-2.5 * inn}deg) translateY(${(1 - inn) * 1500}px)`,
          }}
        >
          <div style={{fontFamily: F.hand, fontWeight: 700, fontSize: 120, color: C.plum, lineHeight: 1}}>
            <Write d={n + 6} dur={12}>Hoy…</Write>
          </div>
          <Item d={vs('f1') - from} check={E('s6_c1', from)}>
            Agradece lo que <Mark d={E('s6_c1', from) + 4} color="#D9B8D4">hoy sí tienes</Mark>.
          </Item>
          <Item d={l2} check={E('s6_c2', from)}>
            Sirve donde <Mark d={E('s6_c2', from) + 4} color="#D9B8D4">hoy estás</Mark>.
          </Item>
          <Item d={l3} check={E('s6_c3', from)}>
            <Mark d={E('s6_c3', from) + 4} color="#D9B8D4">Confía</Mark> a Dios lo que hay en tu corazón.
          </Item>
        </div>
      </div>
    </Full>
  );
};

// ═════════════ 7. MENSAJE CENTRAL ═════════════
export const Central: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const ds = E('s7_descansar', from);
  const ti = E('s7_tiempos', from);
  const g1 = vs('g1') - from;
  const k = interpolate(f, [0, 200], [1.0, 1.14], {...CL, easing: Easing.inOut(Easing.quad)});
  const pop = spr(f, 0, 12, 120);
  return (
    <Full style={{background: C.wall}}>
      <div style={{...abs, inset: 0, transformOrigin: '600px 1150px', transform: `scale(${k * (0.9 + 0.1 * pop)})`}}>
        <Room f={f + from} after />
      </div>
      <Full style={{background: 'radial-gradient(circle at 30% 40%, rgba(255,228,180,0.35) 0%, transparent 60%)'}} />
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <Sparkle x={200} y={1000} d={ds + 3} />
        <Sparkle x={900} y={1080} d={ti + 3} s={0.8} />
      </svg>
      <Card d={g1 + 2} top={90} h={740}>
        <div style={{...H, fontSize: 68, whiteSpace: 'nowrap'}}>
          <Words text="Confiar en Dios también es" d={g1 + 8} stagger={3} />
        </div>
        <div style={{marginTop: 10}}>
          <Stamp d={ds} rot={-2}>
            <div style={{...H, fontWeight: 600, fontSize: 132, color: C.plum, letterSpacing: '0.01em'}}>
              <Mark d={ds + 5} dur={10}>
                DESCANSAR
              </Mark>
            </div>
          </Stamp>
        </div>
        <div style={{...H, fontSize: 76, marginTop: 6}}>
          <Words text="cuando no entiendo" d={ds + 10} stagger={3} />
        </div>
        <div style={{fontFamily: F.script, fontSize: 150, color: C.plum, lineHeight: 1.05, position: 'relative', display: 'inline-block'}}>
          <Write d={ti} dur={16}>sus tiempos.</Write>
          <svg width={620} height={40} style={{...abs, left: 10, top: 150, overflow: 'visible'}}>
            <Draw d="M0 20 Q150 4 300 18 T 600 12" start={ti + 12} dur={9} sw={8} color={C.gold} />
          </svg>
        </div>
      </Card>
    </Full>
  );
};

// ═════════════ 8. CIERRE DE MARCA ═════════════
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
        <Sprig x={150} y={1700} scale={1.25} rot={-20} grow={ease(f, lg, lg + 24)} />
        <Sprig x={950} y={420} scale={0.9} rot={160} grow={ease(f, lg + 4, lg + 28)} color="#9EAB90" />
      </svg>
      <div style={{...abs, left: 0, right: 0, top: 470, textAlign: 'center'}}>
        <Img src={staticFile('logo.png')} style={{width: 860, opacity: Math.min(1, s * 1.3), transform: `scale(${0.9 + 0.1 * s})`}} />
        <div style={{...H, fontSize: 76, fontStyle: 'italic', color: C.plum, marginTop: 40}}>
          <Words text="Una vida plena en Cristo," d={vs('h1') - from} stagger={3} />{' '}
          <span style={{fontFamily: F.script, fontStyle: 'normal', fontSize: 130}}>
            <Write d={hoy} dur={12}>hoy.</Write>
          </span>
        </div>
        <div style={{width: 120, height: 4, background: C.gold, margin: '40px auto 44px', transform: `scaleX(${ease(f, hoy + 6, hoy + 16)})`}} />
        <div style={{fontFamily: F.hand, fontWeight: 700, fontSize: 84, color: C.brown, opacity: ease(f, cm - 6, cm)}}>Comenta</div>
        <div style={{marginTop: 4}}>
          <Stamp d={cm} rot={-2}>
            <div style={{...H, fontWeight: 600, fontSize: 132, color: C.plum, letterSpacing: '0.02em'}}>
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

export const _unused = ve;

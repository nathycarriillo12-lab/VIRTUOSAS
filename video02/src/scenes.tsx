import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Bust, PROTA, AMIGA1, AMIGA2} from './char';
import {C, CL, Draw, ease, F, Full, Lined, Mark, Reveal, Scribble, spr, Stamp, vc, vs, Words, Write} from './lib';
import {Box, Frame, PauseIcon, Plate, Room, Sprig, Teacup} from './props';

type P = {from: number};
const abs: React.CSSProperties = {position: 'absolute'};
const T = (top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({...abs, left: 110, right: 90, top, ...extra});
const H = {fontFamily: F.serif, color: C.brown, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.05};
const kicker: React.CSSProperties = {fontFamily: F.sans, fontWeight: 600, letterSpacing: '0.32em', fontSize: 36, color: C.plum};

const Sparkle: React.FC<{x: number; y: number; d: number; s?: number; color?: string}> = ({x, y, d, s = 1, color = C.gold}) => {
  const f = useCurrentFrame();
  const k = spr(f, d, 9, 200) * (1 - ease(f, d + 30, d + 45));
  return (
    <g transform={`translate(${x} ${y}) scale(${k * s}) rotate(${f * 2})`}>
      <path d="M0 -30 Q4 -4 30 0 Q4 4 0 30 Q-4 4 -30 0 Q-4 -4 0 -30Z" fill={color} />
    </g>
  );
};

/** Barra de reproducción tipo "video" (metáfora de vida en pausa / en marcha) */
const Progress: React.FC<{p: number; y: number; playing: boolean; color?: string; track?: string}> = ({
  p,
  y,
  playing,
  color = C.plum,
  track = 'rgba(92,58,99,0.2)',
}) => (
  <div style={{...abs, left: 110, right: 110, top: y}}>
    <div style={{height: 10, borderRadius: 5, background: track}} />
    <div style={{...abs, left: 0, top: 0, height: 10, borderRadius: 5, width: `${p * 100}%`, background: color}} />
    <div style={{...abs, top: -13, left: `calc(${p * 100}% - 18px)`, width: 36, height: 36, borderRadius: 18, background: color}} />
    <svg width={40} height={40} viewBox="-50 -50 100 100" style={{...abs, top: 34, left: 0, opacity: 0.85}}>
      <PauseIcon color={color} s={0.42} morph={playing ? 1 : 0} />
    </svg>
  </div>
);

// ───────────────────────── 1. GANCHO ─────────────────────────
export const Hook: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 88], [2.9, 2.55], CL);
  const years = ['2024', '2025', '2026'];
  return (
    <Full style={{background: C.wall}}>
      <div style={{...abs, inset: 0, transformOrigin: '0 0', transform: `translate(${540 - 700 * k}px, ${1230 - 520 * k}px) scale(${k})`}}>
        <Room f={f + from} />
      </div>
      <div style={T(300)}>
        <div style={kicker}>
          <Reveal d={1}>LLEVAS</Reveal>
        </div>
        <div style={{...H, fontSize: 250, marginTop: 10}}>
          <Reveal d={5}>
            <Mark d={14}>3 años</Mark>
          </Reveal>
        </div>
        <div style={{fontFamily: F.hand, fontSize: 84, color: C.plum, marginTop: 30, display: 'flex', gap: 46}}>
          {years.map((y, i) => (
            <span key={y} style={{position: 'relative', opacity: ease(f, 24 + i * 12, 30 + i * 12)}}>
              {y}
              {i < 2 ? (
                <svg width={180} height={60} style={{...abs, left: -10, top: 30, overflow: 'visible'}}>
                  <Draw d="M0 30 Q90 18 175 26" start={32 + i * 12} dur={6} sw={6} />
                </svg>
              ) : null}
            </span>
          ))}
        </div>
      </div>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <Draw d="M700 1080 C 720 1150, 640 1180, 560 1200" start={34} dur={10} sw={5} />
        <Draw d="M548 1188 L560 1200 L548 1214" start={44} dur={4} sw={5} />
      </svg>
      <div style={{...abs, left: 680, top: 1010, fontFamily: F.hand, fontSize: 64, color: C.plum}}>
        <Write d={38} dur={14}>un clavo vacío</Write>
      </div>
    </Full>
  );
};

// ───────────────────────── 2. SALA ─────────────────────────
export const RoomScene: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const z = ease(f, 0, 16, 0, 1, Easing.out(Easing.cubic));
  const k = interpolate(z, [0, 1], [2.55, 1.0]) + ease(f, 18, 90, 0, 0.04, Easing.linear);
  const ox = interpolate(z, [0, 1], [540 - 700 * 2.55, 540 - 540 * k]);
  const oy = interpolate(z, [0, 1], [1230 - 520 * 2.55, 960 - 960 * k]);
  const n = vc('a2_ni') - from;
  const cu = vc('a2_cuadro') - from;
  return (
    <Full style={{background: C.wall}}>
      <div style={{...abs, inset: 0, transformOrigin: '0 0', transform: `translate(${ox}px, ${oy}px) scale(${k})`}}>
        <Room f={f + from} />
      </div>
      <div style={T(120, {textAlign: 'right', right: 70})}>
        <div style={{...H, fontSize: 118}}>
          <Reveal d={n - 3}>ni un</Reveal>{' '}
          <Reveal d={cu - 3}>
            <Mark d={cu + 4}>
              <i style={{color: C.plum}}>cuadro.</i>
            </Mark>
          </Reveal>
        </div>
      </div>
      <Scribble w={330} h={380} d={cu + 2} dur={16} sw={7} style={{left: 0, top: 1090}} />
    </Full>
  );
};

// ───────────────────────── 3. "TEMPORAL" ─────────────────────────
export const Temporal: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const d = vs('b1') - from;
  const lab = ease(f, d + 6, d + 26, 0, 1, Easing.inOut(Easing.sin));
  return (
    <Full style={{background: C.wall}}>
      <div style={{...abs, left: 0, right: 0, top: 1500, bottom: 0, background: C.floor}} />
      <svg width={1080} height={1920} style={{...abs, inset: 0, transform: `rotate(${interpolate(f, [0, 60], [-3, 0], CL)}deg) scale(${interpolate(f, [0, 60], [1.1, 1.0], CL)})`}}>
        <g transform="translate(540 870)">
          <Box w={900} h={660} label="TEMPORAL" labelP={lab} />
        </g>
      </svg>
      <div style={T(250)}>
        <div style={{...H, fontSize: 98, fontStyle: 'italic', color: C.plum}}>
          <Words text="«¿Para qué," d={d} />
          <br />
          <Words text="si es temporal?»" d={d + 12} />
        </div>
      </div>
    </Full>
  );
};

// ───────────────────────── 4. "CUANDO LLEGUE ÉL" ─────────────────────────
export const Face: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const d = vs('b2') - from;
  const k = interpolate(f, [0, 80], [1.0, 1.07], CL);
  return (
    <Full style={{background: `radial-gradient(circle at 80% 30%, #FFF4E6 0%, ${C.blush} 55%, #EBC9D4 100%)`}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0, transformOrigin: '540px 1400px', transform: `scale(${k})`}}>
        <g opacity={0.5}>
          <rect x={700} y={120} width={300} height={420} fill="none" stroke={C.paper} strokeWidth={16} />
          <path d="M850 120 L850 540 M700 330 L1000 330" stroke={C.paper} strokeWidth={12} />
        </g>
        <g transform="translate(540 1260) scale(2.35)">
          <Bust l={PROTA} f={f + from} mood="soft" look={[5, -5]} />
        </g>
        <Sparkle x={850} y={830} d={d + 30} />
        <Sparkle x={240} y={760} d={d + 36} s={0.7} />
        <Sparkle x={930} y={1040} d={d + 42} s={0.5} />
      </svg>
      <div style={T(190)}>
        <div style={{fontFamily: F.script, fontSize: 150, color: C.plum, lineHeight: 1, whiteSpace: 'nowrap'}}>
          <Write d={d} dur={22}>cuando llegue él…</Write>
        </div>
        <div style={{...H, fontSize: 92, marginTop: 30}}>
          <Words text="ahí sí empieza" d={vc('b2_ahi') - from - 2} />{' '}
          <Reveal d={vc('b2_todo') - from - 3}>
            <Mark d={vc('b2_todo') - from + 3}>
              <i>todo.</i>
            </Mark>
          </Reveal>
        </div>
      </div>
    </Full>
  );
};

// ───────────────────────── 5. VAJILLA ─────────────────────────
const Sticky: React.FC<{text: string; d: number; x: number; y: number; rot?: number; w?: number; size?: number; color?: string}> = ({
  text,
  d,
  x,
  y,
  rot = -6,
  w = 330,
  size = 84,
  color = '#F2C9D5',
}) => {
  const f = useCurrentFrame();
  const s = spr(f, d, 10, 200);
  return (
    <div
      style={{
        ...abs,
        left: x,
        top: y,
        width: w,
        padding: '34px 20px',
        background: color,
        boxShadow: '0 18px 30px rgba(62,41,67,0.22)',
        transform: `rotate(${rot}deg) scale(${1.6 - 0.6 * s})`,
        opacity: ease(f, d, d + 3),
        textAlign: 'center',
        fontFamily: F.hand,
        fontWeight: 700,
        fontSize: size,
        color: C.brown,
      }}
    >
      {text}
    </div>
  );
};

export const Vajilla: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const d = vs('c1') - from;
  const ty = interpolate(f, [0, 60], [60, 0], CL);
  return (
    <Full style={{background: C.wall}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0, transform: `translateY(${ty}px)`}}>
        <rect x={90} y={560} width={900} height={1300} rx={14} fill="#E3D3C3" />
        <rect x={120} y={590} width={840} height={1240} fill="#F3E9DF" />
        {[880, 1180, 1480].map((y) => (
          <rect key={y} x={120} y={y} width={840} height={20} fill="#D8C4B1" />
        ))}
        {[220, 400, 580, 760].map((x, i) => (
          <g key={x} transform={`translate(${x + 40} ${800})`}>
            <Plate r={i % 2 ? 78 : 84} />
          </g>
        ))}
        {[260, 540, 820].map((x) => (
          <g key={x} transform={`translate(${x} 1120) scale(0.55)`}>
            <Teacup />
          </g>
        ))}
        {[200, 330, 460, 590, 720, 850].map((x) => (
          <g key={x} transform={`translate(${x} 1400)`}>
            <ellipse cx={0} cy={0} rx={52} ry={70} fill={C.paper} />
            <ellipse cx={0} cy={0} rx={40} ry={56} fill="none" stroke={C.rose} strokeWidth={5} />
          </g>
        ))}
        {/* puertas de vidrio */}
        <rect x={120} y={590} width={420} height={1240} fill="#FFFFFF" opacity={0.18} stroke="#E3D3C3" strokeWidth={22} />
        <rect x={540} y={590} width={420} height={1240} fill="#FFFFFF" opacity={0.18} stroke="#E3D3C3" strokeWidth={22} />
        <path d="M180 700 L320 600 M200 800 L420 640" stroke="#fff" strokeWidth={18} opacity={0.55} />
        <path d="M620 760 L800 620" stroke="#fff" strokeWidth={14} opacity={0.5} />
        <circle cx={520} cy={1220} r={12} fill={C.gold} />
        <circle cx={560} cy={1220} r={12} fill={C.gold} />
      </svg>
      <Sticky text="no tocar" d={vc('c1_guardada') - from + 8} x={560} y={1500} rot={7} />
      <div style={T(200)}>
        <div style={{...H, fontSize: 104}}>
          <Words text="La vajilla bonita," d={d} />
        </div>
        <div style={{...H, fontSize: 150, fontStyle: 'italic', color: C.plum, marginTop: 6}}>
          <Reveal d={vc('c1_guardada') - from - 3}>
            <Mark d={vc('c1_guardada') - from + 4}>guardada.</Mark>
          </Reveal>
        </div>
      </div>
    </Full>
  );
};

// ───────────────────────── 6. VIAJE ─────────────────────────
export const Viaje: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const d = vs('c2') - from;
  return (
    <Full style={{background: '#EFE3DA'}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0, transform: `scale(${interpolate(f, [0, 50], [1.06, 1], CL)})`}}>
        <g transform="translate(540 1020) rotate(-5)">
          <rect x={-380} y={-280} width={760} height={540} fill={C.paper} rx={6} />
          <defs>
            <linearGradient id="sunset" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#E7C3D6" />
              <stop offset="1" stopColor="#F8DCC6" />
            </linearGradient>
          </defs>
          <rect x={-350} y={-250} width={700} height={420} fill="url(#sunset)" />
          <circle cx={120} cy={40} r={80} fill="#FBEBD3" />
          <path d="M-350 90 Q-200 60 -50 90 T250 80 T350 90 L350 170 L-350 170Z" fill="#9FA9C7" />
          <path d="M-350 120 Q-150 100 50 125 T350 120 L350 170 L-350 170Z" fill="#8792B6" />
          <path d="M-260 -40 Q-230 -60 -200 -40 M-200 -40 Q-170 -60 -140 -40" stroke={C.plum} strokeWidth={5} fill="none" />
          <text x={-340} y={230} fontFamily={F.script} fontSize={60} fill={C.plum}>
            recuerdos de…
          </text>
          <circle cx={0} cy={-268} r={16} fill={C.plum} />
        </g>
        <g transform="translate(560 1450) rotate(6)">
          <rect x={-330} y={-110} width={660} height={220} rx={16} fill={C.plum} />
          <path d="M150 -110 L150 110" stroke={C.paper} strokeWidth={4} strokeDasharray="12 10" />
          <text x={-290} y={-50} fontFamily={F.sans} fontWeight={600} fontSize={26} letterSpacing={6} fill={C.blush}>
            PASE DE ABORDAR
          </text>
          <text x={-290} y={10} fontFamily={F.sans} fontSize={24} letterSpacing={4} fill={C.rose}>
            DESTINO
          </text>
          <text x={-290} y={70} fontFamily={F.serif} fontStyle="italic" fontSize={64} fill={C.paper}>
            algún día
          </text>
          <path d="M215 -20 L270 0 L215 20 L228 0Z" fill={C.paper} />
        </g>
      </svg>
      <Sticky text="después" d={vc('c2_despues') - from + 8} x={600} y={560} rot={8} w={360} />
      <div style={T(220)}>
        <div style={{...H, fontSize: 108}}>
          <Words text="El viaje," d={d} />
        </div>
        <div style={{...H, fontSize: 108, fontStyle: 'italic', color: C.plum}}>
          <Words text="para después." d={vc('c2_despues') - from - 3} />
        </div>
      </div>
    </Full>
  );
};

// ───────────────────────── 7. SUEÑOS EN UNA CAJA ─────────────────────────
export const Caja: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const d = vs('c3') - from;
  const cj = vc('c3_caja') - from;
  const close = ease(f, cj + 2, cj + 14, 0, 1, Easing.in(Easing.cubic));
  const tape = ease(f, cj + 14, cj + 24);
  const drop = (i: number) => ease(f, d + 2 + i * 6, d + 14 + i * 6, 0, 1, Easing.in(Easing.quad));
  const shake = f > cj + 14 && f < cj + 20 ? Math.sin(f * 3) * 6 : 0;
  return (
    <Full style={{background: C.blush}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(${540 + shake} 1080)`}>
          <g transform={`translate(-150 ${interpolate(drop(0), [0, 1], [-1300, 80])}) rotate(-12)`}>
            <rect x={-90} y={-130} width={180} height={250} rx={8} fill={C.plum} />
            <text x={0} y={0} textAnchor="middle" fontFamily={F.hand} fontWeight={700} fontSize={56} fill={C.blush}>
              sueños
            </text>
          </g>
          <g transform={`translate(120 ${interpolate(drop(1), [0, 1], [-1300, 60])}) rotate(10)`}>
            <rect x={-130} y={-90} width={260} height={180} fill={C.paper} />
            <rect x={-112} y={-72} width={224} height={120} fill="#E7C3D6" />
            <circle cx={30} cy={-10} r={30} fill="#FBEBD3" />
          </g>
          <g transform={`translate(0 ${interpolate(drop(2), [0, 1], [-1300, 40])}) rotate(-30)`}>
            <rect x={-12} y={-170} width={24} height={240} rx={8} fill={C.gold} />
            <path d="M-14 -170 Q0 -240 14 -170Z" fill={C.brown} />
          </g>
          <Box w={760} h={520} open={1 - close} tape={tape} />
          <rect x={-22} y={0} width={44} height={260 * tape} fill="#E6CFA9" />
        </g>
      </svg>
      <div style={T(260)}>
        <div style={{...H, fontSize: 120}}>
          <Words text="Tus sueños…" d={d} />
        </div>
        <div style={{...H, fontSize: 132, fontStyle: 'italic', color: C.plum}}>
          <Reveal d={cj - 3}>
            <Mark d={cj + 6}>en una caja.</Mark>
          </Reveal>
        </div>
      </div>
    </Full>
  );
};

// ───────────────────────── 8. EN PAUSA ─────────────────────────
export const Pausa: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const d = vs('d1') - from;
  const freeze = vc('d1_pausa') - from + 3;
  const ff = Math.min(f, freeze);
  const gray = ease(f, freeze, freeze + 8);
  const k = 1.0 + ff * 0.0012;
  const icon = spr(f, freeze + 2, 12, 160);
  return (
    <Full style={{background: C.wall}}>
      <div style={{...abs, inset: 0, transformOrigin: '540px 1000px', transform: `scale(${k})`, filter: `grayscale(${gray}) brightness(${1 - gray * 0.12})`}}>
        <Room f={ff + from} />
      </div>
      <Full style={{background: `rgba(51,42,53,${gray * 0.28})`}} />
      <div style={T(150)}>
        <div style={{...H, fontSize: 92}}>
          <Words text="Sin darte cuenta," d={d + 2} />
        </div>
        <div style={{...H, fontSize: 92, fontStyle: 'italic', color: C.plum}}>
          <Words text="pusiste tu vida…" d={vc('d1_pusiste') - from - 2} />
        </div>
      </div>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(540 860) scale(${icon})`} opacity={Math.min(1, icon)}>
          <circle r={190} fill={C.paper} opacity={0.92} />
          <PauseIcon color={C.plum} s={0.95} />
        </g>
      </svg>
      <div style={{...abs, left: 0, right: 0, top: 1130, textAlign: 'center'}}>
        <Stamp d={freeze + 6} rot={-4}>
          <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 96, letterSpacing: '0.18em', color: C.paper, background: C.plum, padding: '18px 40px 18px 58px'}}>
            EN PAUSA
          </div>
        </Stamp>
      </div>
      <Progress p={0.12 + ff * 0.0035} y={1500} playing={false} color={gray > 0.5 ? C.paper : C.plum} track={gray > 0.5 ? 'rgba(255,255,255,0.35)' : 'rgba(92,58,99,0.2)'} />
    </Full>
  );
};

// ───────────────────────── 9. PERO DIOS NO ─────────────────────────
export const Dios: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const d = vs('e1') - from;
  const no = vc('e1_no') - from;
  const morph = ease(f, no, no + 10, 0, 1, Easing.inOut(Easing.cubic));
  const k = interpolate(f, [0, 50], [1.08, 1], CL);
  return (
    <Full style={{background: `radial-gradient(circle at 50% 62%, #75507D 0%, ${C.plum} 45%, #432A49 100%)`}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(540 1280) rotate(${f * 0.6})`} opacity={0.18 + morph * 0.12}>
          {Array.from({length: 14}).map((_, i) => (
            <path key={i} d="M0 0 L-40 -1400 L40 -1400Z" fill={C.gold} transform={`rotate(${(i * 360) / 14})`} />
          ))}
        </g>
        <g transform={`translate(540 1300) scale(${0.9 + morph * 0.15})`}>
          <PauseIcon color={C.blush} s={1} morph={morph} />
        </g>
      </svg>
      <div style={{...abs, left: 0, right: 0, top: 380, textAlign: 'center', transform: `scale(${k})`}}>
        <div style={{...H, color: C.paper, fontSize: 120}}>
          <Reveal d={d}>Pero</Reveal>
        </div>
        <div style={{...H, color: C.paper, fontSize: 250, marginTop: 10}}>
          <Reveal d={vc('e1_dios') - from - 3}>Dios</Reveal>{' '}
          <Reveal d={no - 3}>
            <i style={{color: C.blush}}>no.</i>
          </Reveal>
        </div>
      </div>
    </Full>
  );
};

// ───────────────────────── 10. COLOSENSES 2:10 ─────────────────────────
export const Biblia: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const d = vs('f1') - from;
  const rot = interpolate(f, [0, 90], [-7, -2], {...CL, easing: Easing.out(Easing.cubic)});
  const k = interpolate(f, [0, 90], [1.14, 1], {...CL, easing: Easing.out(Easing.cubic)});
  const lines = (x: number) =>
    Array.from({length: 22}).map((_, i) => <rect key={i} x={x} y={-560 + i * 52} width={i % 5 === 4 ? 230 : 380} height={10} rx={5} fill="#E2D6C6" />);
  return (
    <Full style={{background: '#E4E8DF'}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(540 1000) rotate(${rot}) scale(${k})`}>
          <rect x={-500} y={-660} width={1000} height={1320} rx={18} fill="#000" opacity={0.08} transform="translate(14 22)" />
          <rect x={-500} y={-660} width={1000} height={1320} rx={18} fill={C.plum} />
          <rect x={-470} y={-640} width={470} height={1280} fill="#FBF5EA" />
          <rect x={0} y={-640} width={470} height={1280} fill="#F7EFE2" />
          <rect x={-8} y={-640} width={16} height={1280} fill="#E7DACA" />
          {lines(-430)}
          {lines(40)}
          <rect x={-90} y={-620} width={14} height={300} fill={C.gold} />
        </g>
      </svg>
      <div
        style={{
          ...abs,
          left: 80,
          right: 80,
          top: 640,
          background: C.paper,
          padding: '56px 60px 64px',
          boxShadow: '0 24px 50px rgba(62,41,67,0.18)',
          transform: `rotate(${rot * 0.4}deg) translateY(${interpolate(spr(f, d - 2, 14, 120), [0, 1], [80, 0])}px)`,
          opacity: ease(f, d - 2, d + 6),
        }}
      >
        <div style={{...kicker, fontSize: 30}}>COLOSENSES 2:10 · RVR1960</div>
        <div style={{...H, fontSize: 84, marginTop: 28, lineHeight: 1.18}}>
          <Words text="«…y vosotros estáis" d={d + 6} stagger={2} />
          <br />
          <Reveal d={d + 16}>
            <Mark d={vc('f1_completa') - from - 12} dur={18} h={0.5}>
              completos en él…»
            </Mark>
          </Reveal>
        </div>
      </div>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <Draw d="M780 1260 C 820 1200, 800 1150, 760 1120" start={vc('f1_completa') - from + 4} dur={10} sw={6} />
        <Draw d="M742 1140 L760 1120 L784 1132" start={vc('f1_completa') - from + 12} dur={4} sw={6} />
      </svg>
      <div style={{...abs, left: 560, top: 1270, fontFamily: F.hand, fontWeight: 700, fontSize: 76, color: C.plum, transform: 'rotate(-4deg)'}}>
        <Write d={vc('f1_completa') - from + 6} dur={14}>¡eso es para ti!</Write>
      </div>
    </Full>
  );
};

// ───────────────────────── 11. NO A MEDIAS · NO CASI · COMPLETA ─────────────────────────
export const Completa: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const a = vs('f2') - from;
  const b = vs('f3') - from;
  const c = vs('f4') - from;
  const dim = 1 - 0.55 * ease(f, c, c + 8);
  const split = 12 * spr(f, a + 8, 10, 160);
  return (
    <Full>
      <Lined bg={C.blush} line="#EBC9D4" />
      <div style={T(330, {opacity: dim})}>
        <div style={{...H, fontSize: 118}}>
          <Reveal d={a}>No a</Reveal>{' '}
          <span style={{position: 'relative', display: 'inline-block'}}>
            <Reveal d={a + 4}>
              <span style={{position: 'relative', display: 'inline-block'}}>
                <span style={{visibility: 'hidden'}}>medias.</span>
                <span style={{...abs, left: -split, top: 0, clipPath: 'inset(0 0 52% 0)'}}>medias.</span>
                <span style={{...abs, left: split, top: split * 0.5, clipPath: 'inset(50% 0 0 0)'}}>medias.</span>
              </span>
            </Reveal>
          </span>
        </div>
        <div style={{...H, fontSize: 118, marginTop: 50}}>
          <Reveal d={b}>No</Reveal>{' '}
          <span style={{position: 'relative', display: 'inline-block'}}>
            <Reveal d={b + 4}>«casi».</Reveal>
            <svg width={360} height={60} style={{...abs, left: -10, top: 52, overflow: 'visible'}}>
              <Draw d="M0 30 Q180 10 350 24" start={b + 14} dur={7} sw={9} color={C.plum} />
            </svg>
          </span>
        </div>
      </div>
      <div style={{...abs, left: 0, right: 0, top: 900, textAlign: 'center'}}>
        <div style={{position: 'relative', display: 'inline-block'}}>
          <Stamp d={c} rot={-3}>
            <div style={{...H, fontSize: 230, fontStyle: 'italic', color: C.plum}}>Completa.</div>
          </Stamp>
          <Scribble w={1000} h={360} d={c + 8} dur={14} sw={8} style={{left: -50, top: -40}} />
        </div>
      </div>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <Sparkle x={150} y={900} d={c + 14} s={1.1} />
        <Sparkle x={960} y={1250} d={c + 18} s={0.8} />
        <Sparkle x={900} y={860} d={c + 22} s={0.6} color={C.plum} />
      </svg>
      <div style={{...abs, left: 110, top: 1380, fontFamily: F.hand, fontSize: 68, color: C.plum, opacity: ease(f, c + 20, c + 26)}}>
        <Write d={c + 20} dur={14}>— en Cristo, hoy.</Write>
      </div>
    </Full>
  );
};

// ───────────────────────── 12. DESEAR CASARTE ES BUENO ─────────────────────────
const Invitation: React.FC = () => (
  <g>
    <rect x={-330} y={-420} width={660} height={840} fill="#000" opacity={0.1} transform="translate(12 20)" />
    <rect x={-330} y={-420} width={660} height={840} fill={C.paper} />
    <rect x={-300} y={-390} width={600} height={780} fill="none" stroke={C.gold} strokeWidth={4} />
    <Sprig x={-40} y={-180} scale={0.7} rot={-10} />
    <Sprig x={40} y={-180} scale={0.7} rot={190} color="#9EAB90" />
    <text x={0} y={40} textAnchor="middle" fontFamily={F.script} fontSize={120} fill={C.plum}>
      Nos casamos
    </text>
    <text x={0} y={130} textAnchor="middle" fontFamily={F.sans} fontSize={28} letterSpacing={8} fill={C.muted}>
      ACOMPÁÑANOS
    </text>
    <circle cx={-26} cy={260} r={34} fill="none" stroke={C.gold} strokeWidth={8} />
    <circle cx={26} cy={260} r={34} fill="none" stroke={C.gold} strokeWidth={8} />
  </g>
);

export const Deseo: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const d = vs('g1') - from;
  return (
    <Full>
      <Lined />
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(540 ${1180 - 30 * spr(f, 0, 14, 90)}) rotate(${4 - 2 * ease(f, 0, 50)})`}>
          <Invitation />
        </g>
      </svg>
      <div style={T(200)}>
        <div style={{...H, fontSize: 116}}>
          <Words text="Desear casarte" d={d} />
        </div>
        <div style={{...H, fontSize: 116, marginTop: 6}}>
          <Reveal d={d + 14}>es</Reveal>{' '}
          <span style={{position: 'relative', display: 'inline-block'}}>
            <Reveal d={d + 18}>
              <i style={{color: C.plum}}>bueno.</i>
            </Reveal>
            <Scribble w={380} h={170} d={d + 24} sw={6} style={{left: -22, top: -8}} />
          </span>
        </div>
      </div>
    </Full>
  );
};

// ───────────────────────── 13. TU PROPÓSITO · YA EMPEZÓ ─────────────────────────
export const Proposito: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const d = vs('g2') - from;
  const g = vs('g3') - from;
  const bo = vc('g2_boda') - from;
  const away = ease(f, bo - 10, bo + 8, 0, 1, Easing.in(Easing.cubic));
  const rise = spr(f, bo - 4, 14, 90);
  const swap = ease(f, g - 4, g + 2);
  const glow = ease(f, g, g + 16);
  return (
    <Full>
      <Lined />
      <Full style={{background: `radial-gradient(circle at 50% 75%, rgba(244,214,160,${0.75 * glow}) 0%, rgba(245,220,227,${0.6 * glow}) 45%, transparent 75%)`}} />
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(${540 + away * 1200} ${1150 + away * 700}) rotate(${2 + away * 40})`} opacity={1 - away * 0.4}>
          <Invitation />
        </g>
        <g transform={`translate(540 ${interpolate(rise, [0, 1], [2400, 1430])}) scale(1.95)`}>
          <Bust l={PROTA} f={f + from} mood={f >= g ? 'smile' : 'soft'} look={f >= g ? [0, 0] : [-4, -3]} />
        </g>
        <Sparkle x={250} y={1100} d={g + 4} />
        <Sparkle x={850} y={1000} d={g + 8} s={0.8} />
      </svg>
      <div style={T(210, {opacity: 1 - swap})}>
        <div style={{...H, fontSize: 70}}>
          <Words text="Pero" d={d} />
        </div>
        <div style={{...H, fontSize: 140, color: C.plum}}>
          <Reveal d={d + 4}>
            <Mark d={d + 14}>tu propósito</Mark>
          </Reveal>
        </div>
        <div style={{fontFamily: F.sans, fontSize: 56, color: C.ink, marginTop: 30, lineHeight: 1.3}}>
          <Words text="no está esperando" d={vc('g2_noesta') - from - 2} stagger={2} />
          <br />
          <Words text="una boda." d={bo - 2} stagger={3} />
        </div>
      </div>
      <div style={{...abs, left: 0, right: 0, top: 330, textAlign: 'center'}}>
        <Stamp d={g} rot={-4}>
          <div style={{...H, fontSize: 200, color: C.plum}}>
            Ya <i>empezó.</i>
          </div>
        </Stamp>
      </div>
      {f >= g ? <Progress p={0.38 + (f - g) * 0.004} y={720} playing /> : null}
    </Full>
  );
};

// ───────────────────────── 14. ABRE ESAS CAJAS ─────────────────────────
export const Abre: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const d = vs('h1') - from;
  const cs = vc('h1_cajas') - from;
  const op = spr(f, cs + 2, 9, 170);
  const pop = (i: number) => spr(f, cs + 6 + i * 4, 10, 140);
  return (
    <Full style={{background: C.blush}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform="translate(540 1120)" opacity={Math.min(1, op)}>
          <g transform={`scale(${op}) rotate(${f})`}>
            {Array.from({length: 12}).map((_, i) => (
              <path key={i} d="M0 0 L-36 -900 L36 -900Z" fill={C.gold} opacity={0.22} transform={`rotate(${i * 30})`} />
            ))}
          </g>
          <circle r={240 * op} fill="#FFF3DC" opacity={0.6} />
        </g>
        <g transform="translate(540 1120)">
          <g transform={`translate(-170 ${interpolate(pop(0), [0, 1], [120, -230])}) rotate(${-12 * pop(0)})`}>
            <rect x={-90} y={-130} width={180} height={250} rx={8} fill={C.plum} />
            <text x={0} y={0} textAnchor="middle" fontFamily={F.hand} fontWeight={700} fontSize={56} fill={C.blush}>
              sueños
            </text>
          </g>
          <g transform={`translate(150 ${interpolate(pop(1), [0, 1], [120, -200])}) rotate(${10 * pop(1)})`}>
            <rect x={-130} y={-90} width={260} height={180} fill={C.paper} />
            <rect x={-112} y={-72} width={224} height={120} fill="#E7C3D6" />
            <circle cx={30} cy={-10} r={30} fill="#FBEBD3" />
          </g>
          <g transform={`translate(0 ${interpolate(pop(2), [0, 1], [150, -60])})`}>
            <Sprig scale={1.4} rot={-8} />
          </g>
          <Box w={760} h={520} open={Math.min(1.1, op)} tape={1 - Math.min(1, op)} />
        </g>
      </svg>
      <div style={T(240)}>
        <div style={{...H, fontSize: 96}}>
          <Words text="Así que" d={d} />
        </div>
        <div style={{...H, fontSize: 160, color: C.plum}}>
          <Reveal d={vc('h1_abre') - from - 3}>abre</Reveal>{' '}
          <Reveal d={cs - 3}>
            <Mark d={cs + 4}>
              <i>esas cajas.</i>
            </Mark>
          </Reveal>
        </div>
      </div>
    </Full>
  );
};

// ───────────────────────── 15. CUELGA EL CUADRO ─────────────────────────
export const Cuadro: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const d = vs('h2') - from;
  const up = ease(f, 0, 12, 0, 1, Easing.out(Easing.back(1.4)));
  const t = Math.max(0, f - 12);
  const sw = f < 12 ? 6 : 9 * Math.exp(-t / 7) * Math.cos(t * 0.7);
  return (
    <Full style={{background: C.wall}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <circle cx={540} cy={700} r={9} fill="#7A6A60" />
        <g transform={`translate(540 ${interpolate(up, [0, 1], [1500, 700])}) rotate(${sw})`}>
          <path d="M0 0 L-200 90 M0 0 L200 90" stroke="#9C8268" strokeWidth={4} />
          <g transform="translate(0 90) scale(2)">
            <Frame w={210} h={270} />
          </g>
        </g>
        <Sparkle x={210} y={820} d={16} />
        <Sparkle x={880} y={1300} d={20} s={0.7} />
      </svg>
      <div style={T(210)}>
        <div style={{...H, fontSize: 140}}>
          <Reveal d={d}>Cuelga</Reveal>{' '}
          <Reveal d={d + 5}>
            <i style={{color: C.plum}}>el cuadro.</i>
          </Reveal>
        </div>
      </div>
    </Full>
  );
};

// ───────────────────────── 16. USA LA TAZA BONITA ─────────────────────────
export const Taza: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const d = vs('h3') - from;
  const steam = (x: number, ph: number) => {
    const p = ((f + ph) % 40) / 40;
    return (
      <path
        d={`M${x} 900 C ${x - 40} 840, ${x + 40} 780, ${x} 720 C ${x - 40} 660, ${x + 40} 600, ${x} 540`}
        stroke="#FFFFFF"
        strokeWidth={14}
        fill="none"
        strokeLinecap="round"
        opacity={0.85 * Math.sin(p * Math.PI)}
        transform={`translate(0 ${-p * 80})`}
      />
    );
  };
  return (
    <Full style={{background: `linear-gradient(${C.blush} 0 62%, #E6CDBF 62% 100%)`}}>
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <g transform={`translate(540 1180) scale(${1.65 * (0.92 + 0.08 * spr(f, 0, 12, 120))})`}>
          <Teacup />
        </g>
        {steam(470, 0)}
        {steam(560, 14)}
        {steam(640, 27)}
        <Sparkle x={250} y={1060} d={d + 12} />
        <Sparkle x={860} y={980} d={d + 16} s={0.7} />
      </svg>
      <div style={T(230)}>
        <div style={{...H, fontSize: 120}}>
          <Words text="Usa la taza" d={d} />
        </div>
        <div style={{fontFamily: F.script, fontSize: 210, color: C.plum, lineHeight: 1, marginTop: 10}}>
          <Write d={vc('h3_bonita') - from - 3} dur={12}>bonita.</Write>
        </div>
      </div>
    </Full>
  );
};

// ───────────────────────── 17. LLAMA A TUS AMIGAS ─────────────────────────
const Bubble: React.FC<{d: number; out?: boolean; children: React.ReactNode}> = ({d, out, children}) => {
  const f = useCurrentFrame();
  const s = spr(f, d, 11, 200);
  return (
    <div style={{display: 'flex', justifyContent: out ? 'flex-end' : 'flex-start', marginTop: 22}}>
      <div
        style={{
          maxWidth: 390,
          padding: '20px 28px',
          borderRadius: 34,
          borderBottomRightRadius: out ? 8 : 34,
          borderBottomLeftRadius: out ? 34 : 8,
          background: out ? C.plum : '#FFFFFF',
          color: out ? C.paper : C.ink,
          fontFamily: F.sans,
          fontSize: 38,
          lineHeight: 1.25,
          transform: `scale(${s})`,
          transformOrigin: out ? 'right bottom' : 'left bottom',
          opacity: Math.min(1, s * 2),
          boxShadow: '0 6px 14px rgba(62,41,67,0.08)',
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const Chat: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const d = vs('h4') - from;
  const avatars = [PROTA, AMIGA1, AMIGA2];
  return (
    <Full style={{background: `radial-gradient(circle at 50% 70%, #6E4A76 0%, ${C.plum} 60%)`}}>
      <div style={T(200)}>
        <div style={{...H, fontSize: 96, color: C.paper}}>
          <Words text="y llama a" d={d} />
        </div>
        <div style={{...H, fontSize: 150, color: C.blush, fontStyle: 'italic'}}>
          <Words text="tus amigas." d={d + 8} />
        </div>
      </div>
      <div
        style={{
          ...abs,
          left: 250,
          top: 640,
          width: 600,
          height: 1180,
          borderRadius: 70,
          background: '#2B1E26',
          padding: 18,
          transform: `rotate(-4deg) translateY(${interpolate(spr(f, 0, 14, 110), [0, 1], [200, 0])}px)`,
          boxShadow: '0 40px 80px rgba(0,0,0,0.35)',
        }}
      >
        <div style={{width: '100%', height: '100%', borderRadius: 54, background: C.cream, overflow: 'hidden', padding: '40px 30px'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, paddingBottom: 24, borderBottom: `2px solid ${C.line}`}}>
            <div style={{display: 'flex'}}>
              {avatars.map((a, i) => (
                <div key={i} style={{width: 58, height: 58, borderRadius: 29, background: a.hair, border: `4px solid ${C.cream}`, marginLeft: i ? -18 : 0, position: 'relative', overflow: 'hidden'}}>
                  <div style={{...abs, left: 13, top: 14, width: 32, height: 38, borderRadius: 16, background: a.skin}} />
                </div>
              ))}
            </div>
            <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 36, color: C.brown}}>Amigas</div>
          </div>
          <Bubble d={d - 6} out>
            ¿Cafecito en mi casa hoy?
          </Bubble>
          <Bubble d={d + 8}>¡Voy!</Bubble>
          <Bubble d={d + 16}>¡Yo llevo el pan dulce!</Bubble>
          <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 16}}>
            <svg width={70} height={64} style={{transform: `scale(${spr(f, d + 24, 8, 220)})`}}>
              <path d="M35 60 C10 42 2 28 2 18 C2 8 10 2 19 2 C27 2 32 7 35 12 C38 7 43 2 51 2 C60 2 68 8 68 18 C68 28 60 42 35 60Z" fill="#D98BA5" />
            </svg>
          </div>
        </div>
      </div>
    </Full>
  );
};

// ───────────────────────── 18. FINAL: TU VIDA NO ESTÁ EN PAUSA ─────────────────────────
export const Final: React.FC<P> = ({from}) => {
  const f = useCurrentFrame();
  const a = vs('i1') - from;
  const b = vs('i2') - from;
  const k = interpolate(f, [0, 133], [1.14, 1.0], {...CL, easing: Easing.out(Easing.quad)});
  const swap = ease(f, b - 6, b + 2);
  return (
    <Full style={{background: C.wall}}>
      <div style={{...abs, inset: 0, transformOrigin: '600px 1150px', transform: `scale(${k})`}}>
        <Room f={f + from} after />
      </div>
      <Full style={{background: 'radial-gradient(circle at 30% 35%, rgba(255,228,180,0.35) 0%, transparent 60%)'}} />
      <div
        style={{
          ...abs,
          left: 70,
          right: 70,
          top: 110,
          height: 480,
          background: C.paper,
          boxShadow: '0 24px 50px rgba(62,41,67,0.2)',
          transform: `rotate(-1.5deg) translateY(${interpolate(spr(f, a - 6, 14, 120), [0, 1], [-640, 0])}px)`,
          padding: '60px 60px',
          overflow: 'hidden',
        }}
      >
        <div style={{opacity: 1 - swap, transform: `translateY(${-swap * 60}px)`}}>
          <div style={{...H, fontSize: 112}}>
            <Words text="Tu vida" d={a} />
          </div>
          <div style={{...H, fontSize: 112, fontStyle: 'italic', color: C.plum}}>
            <Reveal d={vc('i1_noesta') - from - 4}>
              <Mark d={vc('i1_noesta') - from + 6} dur={16}>no está en pausa.</Mark>
            </Reveal>
          </div>
        </div>
        <div style={{...abs, left: 60, right: 60, top: 54, opacity: swap}}>
          <div style={{...H, fontSize: 84}}>
            <Words text="Una vida plena" d={b} stagger={2} />
          </div>
          <div style={{...H, fontSize: 84, color: C.plum}}>
            <Words text="en Cristo," d={vc('i2_cristo') - from - 3} />{' '}
            <span style={{fontFamily: F.script, fontSize: 190, lineHeight: 0.6, position: 'relative', top: 22}}>
              <Write d={vc('i2_hoy') - from - 3} dur={14}>hoy.</Write>
            </span>
          </div>
        </div>
      </div>
    </Full>
  );
};

// ───────────────────────── 19. CIERRE DE MARCA ─────────────────────────
export const Logo: React.FC<P> = () => {
  const f = useCurrentFrame();
  const s = spr(f, 2, 16, 90);
  return (
    <Full>
      <Lined bg={C.cream} line="#EEE5E8" />
      <svg width={1080} height={1920} style={{...abs, inset: 0}}>
        <Sprig x={130} y={1650} scale={1.3} rot={-20} grow={ease(f, 4, 30)} />
        <Sprig x={960} y={420} scale={0.9} rot={160} grow={ease(f, 10, 34)} color="#9EAB90" />
      </svg>
      <div style={{...abs, left: 0, right: 0, top: 640, textAlign: 'center'}}>
        <Img
          src={staticFile('logo.png')}
          style={{width: 860, opacity: Math.min(1, s * 1.3), transform: `scale(${0.9 + 0.1 * s})`}}
        />
        <div style={{...H, fontSize: 68, fontStyle: 'italic', color: C.plum, marginTop: 40}}>
          <Words text="Una vida plena en Cristo, hoy." d={14} stagger={2} />
        </div>
        <div style={{width: 120, height: 4, background: C.gold, margin: '44px auto 40px', transform: `scaleX(${ease(f, 24, 36)})`}} />
        <div style={{fontFamily: F.sans, fontSize: 40, color: C.muted, opacity: ease(f, 28, 38)}}>
          Únete a la comunidad
          <br />
          <span style={{color: C.plum, fontWeight: 600}}>enlace en nuestro perfil</span>
        </div>
      </div>
    </Full>
  );
};

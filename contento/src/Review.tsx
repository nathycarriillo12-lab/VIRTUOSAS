import React from 'react';
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {AMIGA2, PROTA} from './char';
import {C, F} from './lib';
import {Chain, Community, Envelope, Garden, Kitchen, Notice, PabloWriting, PaperArch, Papyrus, PrayerRoom, RomanRoom, Soldier, Street, Table, Walker} from './world';

/** Composición SOLO para revisar las ilustraciones nuevas (fotogramas sueltos). No forma parte del Reel. */
const Tex: React.FC = () => (
  <>
    <AbsoluteFill style={{backgroundImage: `url(${staticFile('gouache.png')})`, backgroundSize: 'cover', mixBlendMode: 'multiply', opacity: 0.09}} />
    <AbsoluteFill style={{backgroundImage: `url(${staticFile('grain.png')})`, mixBlendMode: 'multiply', opacity: 0.07}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(62,41,67,0.16) 100%)'}} />
  </>
);
const Label: React.FC<{t: string}> = ({t}) => (
  <div style={{position: 'absolute', left: 30, top: 30, fontFamily: F.sans, fontSize: 30, color: '#fff', background: 'rgba(43,33,56,0.7)', padding: '6px 14px'}}>{t}</div>
);

const S1 = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Street f={f} pan={-60} glow={0.6} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <g transform={`translate(470 ${1580 - 1120 * 0.64}) scale(0.64)`}>
          <Walker l={PROTA} f={f} walk={0.8} hold="envelope" tote mood="neutral" look={[3, 6]}>
            <g transform="translate(60 430) rotate(-10)">
              <Envelope w={210} open={1} />
            </g>
          </Walker>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
const S2 = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, transform: 'scale(1.5)', transformOrigin: '520px 1100px'}}>
        <Street f={f} pan={-60} glow={0.2} />
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <g transform={`translate(470 ${1580 - 1120 * 0.64}) scale(0.64)`}>
            <Walker l={PROTA} f={f} walk={0} hold="card" tote mood="pensive" look={[2, 9]} headDrop={1}>
              <g transform="translate(70 420) rotate(-6) scale(0.42)">
                <Notice stamp={1} />
              </g>
            </Walker>
          </g>
        </svg>
      </div>
      <AbsoluteFill style={{background: '#9A9098', mixBlendMode: 'saturation', opacity: 0.75}} />
    </AbsoluteFill>
  );
};
const S3 = () => (
  <AbsoluteFill style={{background: C.cream}}>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <g transform="translate(540 960) rotate(-4)">
        <Notice stamp={1} w={900} />
      </g>
    </svg>
  </AbsoluteFill>
);
const Roman: React.FC<{zoom?: boolean}> = ({zoom}) => {
  const f = useCurrentFrame();
  const s = 0.62;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, transform: zoom ? 'scale(1.9)' : undefined, transformOrigin: '700px 1200px'}}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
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
          <Chain x1={720 - 96 * s} y1={1380 - 28 * s} x2={250 - 146 * s} y2={1720 - 1120 * s + 600 * s} sag={300} s={0.9} />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
const Pap = () => (
  <AbsoluteFill style={{background: '#8A6A55'}}>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <g transform="translate(540 960) rotate(-3)">
        <Papyrus />
        {Array.from({length: 9}).map((_, i) => (
          <path key={i} d={`M-380 ${-420 + i * 60} q 40 -16 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0`} stroke="#4A3528" strokeWidth={5} fill="none" opacity={0.55} />
        ))}
      </g>
      <path d="M760 1700 L1000 1280" stroke="#5A4234" strokeWidth={14} strokeLinecap="round" />
    </svg>
    <div style={{position: 'absolute', left: 120, right: 120, top: 1000, fontFamily: F.serif, fontSize: 78, color: C.brown, lineHeight: 1.2}}>«…he aprendido a contentarme, cualquiera que sea mi situación».</div>
  </AbsoluteFill>
);
const K = () => <Kitchen f={useCurrentFrame()} />;
const Co = () => <Community f={useCurrentFrame()} />;
const Pr = () => <PrayerRoom f={useCurrentFrame()} />;
const G = () => <Garden f={useCurrentFrame()} />;
const A = () => (
  <AbsoluteFill style={{background: C.plum}}>
    <PaperArch grow={1} />
  </AbsoluteFill>
);

const LIST: [string, React.FC][] = [
  ['Escena 2 · calle en capas + protagonista caminando con el sobre', S1],
  ['Escena 2 · se detiene con la tarjeta (desaturado)', S2],
  ['Escena 2 · tarjeta «Lo sentimos» + sello', S3],
  ['Escena 4a · casa romana: Pablo, soldado y cadena', () => <Roman />],
  ['Escena 4b · Pablo escribiendo (plano medio)', () => <Roman zoom />],
  ['Escena 4c · papiro', Pap],
  ['Escena 6a · agradecer (cocina)', K],
  ['Escena 6b · servir (mesa comunitaria)', Co],
  ['Escena 6c · confiar (oración con Biblia)', Pr],
  ['Escena 7 · amigas caminando en el jardín', G],
  ['Escena 1 · arco de papel', A],
];
export const REVIEW_N = LIST.length;
export const Review: React.FC = () => (
  <AbsoluteFill>
    {LIST.map(([t, Comp], i) => (
      <Sequence key={i} from={i * 30} durationInFrames={30}>
        <Comp />
        <Tex />
        <Label t={t} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

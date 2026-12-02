import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {C, CL} from './lib';
import * as S from './scenes';
import timeline from './timeline.json';

/** Volumen por pista (1 = nivel de la mezcla preparada en voz/make_audio.py) */
export const VOLUMEN = {musica: 1, efectos: 1, voz: 1};

type Tr = 'cut' | 'whipLeft' | 'whipUp' | 'tear' | 'iris' | 'zoom' | 'fade' | 'page';
const TR = 10;
const MAP: Record<string, [React.FC<{from: number}>, Tr]> = {
  hook: [S.Hook, 'cut'],
  resignacion: [S.Resignacion, 'whipLeft'],
  contento: [S.Contento, 'zoom'],
  pablo: [S.Pablo, 'page'],
  aprendido: [S.Aprendido, 'cut'],
  practica: [S.Practica, 'iris'],
  jardin: [S.Jardin, 'tear'],
  cierre: [S.Cierre, 'page'],
};
export const FPS = 30;
export const TOTAL = Math.round(timeline.duration * FPS);
const SC = timeline.scenes.map((s, i, a) => {
  const from = Math.round(s.start * FPS);
  const to = i + 1 < a.length ? Math.round(a[i + 1].start * FPS) : TOTAL;
  return {name: s.name, from, dur: to - from};
});

const tearPath = (y: number) => {
  const pts: string[] = [];
  for (let i = 0; i <= 12; i++) pts.push(`${(i / 12) * 100}% ${y + (i % 2 ? 2.2 : -2.2) + ((i * 37) % 5) * 0.4}%`);
  return `polygon(${pts.join(',')}, 100% 100%, 0% 100%)`;
};

const Enter: React.FC<{type: Tr; children: React.ReactNode}> = ({type, children}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, type === 'fade' ? 14 : TR], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  let style: React.CSSProperties = {};
  if (type === 'whipLeft') style = {transform: `translateX(${(1 - p) * 1080}px)`};
  if (type === 'whipUp') style = {transform: `translateY(${(1 - p) * 1920}px)`};
  if (type === 'tear') style = {clipPath: tearPath(105 - p * 112)};
  if (type === 'iris') style = {clipPath: `circle(${p * 1400}px at 50% 62%)`};
  if (type === 'zoom') style = {transform: `scale(${1.35 - 0.35 * p})`, opacity: p};
  if (type === 'fade') style = {opacity: p};
  if (type === 'page') style = {clipPath: `inset(0 0 0 ${(1 - p) * 100}%)`};
  return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
};

const Grain: React.FC = () => {
  const f = useCurrentFrame();
  const o = Math.floor(f / 3) % 4;
  return <AbsoluteFill style={{backgroundImage: `url(${staticFile('grain.png')})`, backgroundPosition: `${o * 131}px ${o * 77}px`, mixBlendMode: 'multiply', opacity: 0.07}} />;
};

export const ContentoVideo: React.FC = () => (
  <AbsoluteFill style={{background: C.cream}}>
    {SC.map((s, i) => {
      const [Comp, tr] = MAP[s.name];
      const last = i === SC.length - 1;
      return (
        <Sequence key={s.name} from={s.from} durationInFrames={s.dur + (last ? 0 : TR + 4)} name={s.name}>
          <Enter type={tr}>
            <Comp from={s.from} />
          </Enter>
        </Sequence>
      );
    })}
    <AbsoluteFill style={{backgroundImage: `url(${staticFile('gouache.png')})`, backgroundSize: 'cover', mixBlendMode: 'multiply', opacity: 0.09}} />
    <Grain />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(62,41,67,0.16) 100%)'}} />
    {/* pistas independientes: música (con ducking), efectos y voz en off */}
    <Audio src={staticFile('musica.wav')} volume={VOLUMEN.musica} />
    <Audio src={staticFile('efectos.wav')} volume={VOLUMEN.efectos} />
    {(timeline as {voz?: boolean}).voz ? <Audio src={staticFile('vo.wav')} volume={VOLUMEN.voz} /> : null}
  </AbsoluteFill>
);

import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {C, CL} from './lib';
import * as S from './scenes';
import plan from './scenes.json';

type Tr = 'cut' | 'whipLeft' | 'whipUp' | 'tear' | 'iris' | 'zoom' | 'fade';
const TR = 10;
const MAP: Record<string, [React.FC<{from: number}>, Tr]> = {
  hook: [S.Hook, 'cut'],
  room: [S.RoomScene, 'cut'],
  temporal: [S.Temporal, 'whipUp'],
  face: [S.Face, 'tear'],
  vajilla: [S.Vajilla, 'whipLeft'],
  viaje: [S.Viaje, 'whipLeft'],
  caja: [S.Caja, 'zoom'],
  pausa: [S.Pausa, 'cut'],
  dios: [S.Dios, 'cut'],
  biblia: [S.Biblia, 'iris'],
  completa: [S.Completa, 'tear'],
  deseo: [S.Deseo, 'whipUp'],
  proposito: [S.Proposito, 'cut'],
  abre: [S.Abre, 'zoom'],
  cuadro: [S.Cuadro, 'whipLeft'],
  taza: [S.Taza, 'whipLeft'],
  chat: [S.Chat, 'whipLeft'],
  final: [S.Final, 'iris'],
  logo: [S.Logo, 'fade'],
};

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
  if (type === 'iris') style = {clipPath: `circle(${p * 1150}px at 50% 50%)`};
  if (type === 'zoom') style = {transform: `scale(${1.35 - 0.35 * p})`, opacity: p};
  if (type === 'fade') style = {opacity: p};
  return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
};

const Grain: React.FC = () => {
  const f = useCurrentFrame();
  const o = Math.floor(f / 3) % 4;
  return (
    <AbsoluteFill
      style={{
        backgroundImage: `url(${staticFile('grain.png')})`,
        backgroundPosition: `${o * 131}px ${o * 77}px`,
        mixBlendMode: 'multiply',
        opacity: 0.07,
        pointerEvents: 'none',
      }}
    />
  );
};

export const Video02: React.FC = () => {
  const sc = plan.scenes;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      {sc.map((s, i) => {
        const [Comp, tr] = MAP[s.name];
        const last = i === sc.length - 1;
        return (
          <Sequence key={s.name} from={s.from} durationInFrames={s.dur + (last ? 0 : TR + 4)} name={s.name}>
            <Enter type={tr}>
              <Comp from={s.from} />
            </Enter>
          </Sequence>
        );
      })}
      <Grain />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(62,41,67,0.16) 100%)', pointerEvents: 'none'}} />
      <Audio src={staticFile('mix.wav')} />
    </AbsoluteFill>
  );
};

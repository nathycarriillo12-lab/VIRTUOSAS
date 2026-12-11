import React from 'react';
import {Composition, continueRender, delayRender, staticFile} from 'remotion';
import {Reel3Video, TOTAL} from './Video';
import fonts from '../public/fonts/fonts.json';

const handle = delayRender('Cargando tipografías');
Promise.all(
  fonts.map((f) =>
    new FontFace(f.family, `url(${staticFile('fonts/' + f.file)})`, {style: f.style, weight: f.weight}).load().then((ff) => document.fonts.add(ff))
  )
)
  .then(() => continueRender(handle))
  .catch((e) => {
    console.error(e);
    continueRender(handle);
  });

export const Root: React.FC = () => <Composition id="Reel3" component={Reel3Video} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />;

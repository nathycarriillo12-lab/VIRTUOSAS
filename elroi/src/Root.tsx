import React from 'react';
import {Composition, continueRender, delayRender, staticFile} from 'remotion';
import {ElRoiVideo} from './Video';
import plan from './scenes.json';
import fonts from '../public/fonts/fonts.json';

const handle = delayRender('Cargando tipografías');
Promise.all(
  fonts.map((f) =>
    new FontFace(f.family, `url(${staticFile('fonts/' + f.file)})`, {style: f.style, weight: f.weight})
      .load()
      .then((ff) => document.fonts.add(ff))
  )
)
  .then(() => continueRender(handle))
  .catch((e) => {
    console.error(e);
    continueRender(handle);
  });

export const Root: React.FC = () => (
  <Composition id="ElRoi" component={ElRoiVideo} durationInFrames={plan.total} fps={30} width={1080} height={1920} />
);

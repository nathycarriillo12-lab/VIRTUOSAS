import React from 'react';
import {Composition, continueRender, delayRender, staticFile} from 'remotion';
import {ContentoVideo} from './Video';
import {Review, REVIEW_N} from './Review';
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
  <>
    <Composition id="Contento" component={ContentoVideo} durationInFrames={plan.total} fps={30} width={1080} height={1920} />
    <Composition id="Revision" component={Review} durationInFrames={REVIEW_N * 30} fps={30} width={1080} height={1920} />
  </>
);

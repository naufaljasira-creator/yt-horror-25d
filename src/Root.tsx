import React from 'react';
import { Composition } from 'remotion';
import { HorrorVideoEp2 } from './HorrorVideoEp2';
import { FPS, TOTAL_DURATION_EP2 } from './scenes/sceneDataEp2';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="HorrorVideo"
      component={HorrorVideoEp2}
      durationInFrames={Math.ceil(TOTAL_DURATION_EP2 * FPS)}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};

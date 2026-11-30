import React from 'react';
import { Composition } from 'remotion';
import { HorrorVideoEp3 } from './HorrorVideoEp3';
import { FPS, TOTAL_DURATION_EP3 } from './scenes/sceneDataEp3';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="HorrorVideo"
      component={HorrorVideoEp3}
      durationInFrames={Math.ceil(TOTAL_DURATION_EP3 * FPS)}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};

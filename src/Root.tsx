import React from 'react';
import { Composition } from 'remotion';
import { HorrorVideoEp4 } from './HorrorVideoEp4';
import { FPS, TOTAL_DURATION_EP4 } from './scenes/sceneDataEp4';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="HorrorVideo"
      component={HorrorVideoEp4}
      durationInFrames={Math.ceil(TOTAL_DURATION_EP4 * FPS)}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};

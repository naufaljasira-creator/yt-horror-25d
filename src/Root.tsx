import React from 'react';
import { Composition } from 'remotion';
import { HorrorVideo } from './HorrorVideo';
import { FPS, TOTAL_DURATION_SECONDS } from './scenes/sceneData';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="HorrorVideo"
      component={HorrorVideo}
      durationInFrames={Math.ceil(TOTAL_DURATION_SECONDS * FPS)}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};

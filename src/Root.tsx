import React from 'react';
import { Composition } from 'remotion';
import { Episode5 } from './scenes/Episode5';
import { EP5_DURATION_SEC } from './scenes/sceneDataEp5';

export const RemotionRoot: React.FC = () => {
  const duration = Math.round(EP5_DURATION_SEC * 30);
  return (
    <>
      <Composition
        id="HorrorVideo"
        component={Episode5}
        durationInFrames={duration}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Episode5"
        component={Episode5}
        durationInFrames={duration}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};

export const Root = RemotionRoot;
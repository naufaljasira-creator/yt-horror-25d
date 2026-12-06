import React from 'react';
import { Composition } from 'remotion';
import { Episode5 } from './scenes/Episode5';
import { EP5_DURATION_SEC } from './scenes/sceneDataEp5';
import { Episode6 } from './scenes/Episode6';
import { EP6_DURATION_SEC } from './scenes/sceneDataEp6';

export const RemotionRoot: React.FC = () => {
  const durEp5 = Math.round(EP5_DURATION_SEC * 30);
  const durEp6 = Math.round(EP6_DURATION_SEC * 30);
  return (
    <>
      <Composition
        id="HorrorVideo"
        component={Episode6}
        durationInFrames={durEp6}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Episode6"
        component={Episode6}
        durationInFrames={durEp6}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Episode5"
        component={Episode5}
        durationInFrames={durEp5}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};

export const Root = RemotionRoot;
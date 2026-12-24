import React from 'react';
import { Composition } from 'remotion';
import { Episode5 } from './scenes/Episode5';
import { EP5_DURATION_SEC } from './scenes/sceneDataEp5';
import { Episode6 } from './scenes/Episode6';
import { EP6_DURATION_SEC } from './scenes/sceneDataEp6';
import { Episode7 } from './scenes/Episode7';
import { EP7_DURATION_SEC } from './scenes/sceneDataEp7';
import { Episode8 } from './scenes/Episode8';
import { EP8_DURATION_SEC } from './scenes/sceneDataEp8';
import { Episode9 } from './scenes/Episode9';
import { EP9_DURATION_SEC } from './scenes/sceneDataEp9';
import { Episode10 } from './scenes/Episode10';
import { EP10_DURATION_SEC } from './scenes/sceneDataEp10';
import { Episode11 } from './scenes/Episode11';
import { EP11_DURATION_SEC } from './scenes/sceneDataEp11';
import { Episode12 } from './scenes/Episode12';
import { EP12_DURATION_SEC } from './scenes/sceneDataEp12';
import { Episode13 } from './scenes/Episode13';
import { EP13_DURATION_SEC } from './scenes/sceneDataEp13';
import { Episode14 } from './scenes/Episode14';
import { EP14_DURATION_SEC } from './scenes/sceneDataEp14';
import { Episode15 } from './scenes/Episode15';
import { EP15_DURATION_SEC } from './scenes/sceneDataEp15';
import { Episode16 } from './scenes/Episode16';
import { EP16_DURATION_SEC } from './scenes/sceneDataEp16';
import { Episode17 } from './scenes/Episode17';
import { EP17_DURATION_SEC } from './scenes/sceneDataEp17';
import { Episode18 } from './scenes/Episode18';
import { EP18_DURATION_SEC } from './scenes/sceneDataEp18';

export const RemotionRoot: React.FC = () => {
  const durEp5 = Math.round(EP5_DURATION_SEC * 30);
  const durEp6 = Math.round(EP6_DURATION_SEC * 30);
  const durEp7 = Math.round(EP7_DURATION_SEC * 30);
  const durEp8 = Math.round(EP8_DURATION_SEC * 30);
  const durEp9 = Math.round(EP9_DURATION_SEC * 30);
  const durEp10 = Math.round(EP10_DURATION_SEC * 30);
  const durEp11 = Math.round(EP11_DURATION_SEC * 30);
  const durEp12 = Math.round(EP12_DURATION_SEC * 30);
  const durEp13 = Math.round(EP13_DURATION_SEC * 30);
  const durEp14 = Math.round(EP14_DURATION_SEC * 30);
  const durEp15 = Math.round(EP15_DURATION_SEC * 30);
  const durEp16 = Math.round(EP16_DURATION_SEC * 30);
  const durEp17 = Math.round(EP17_DURATION_SEC * 30);
  const durEp18 = Math.round(EP18_DURATION_SEC * 30);
  return (
    <>
      <Composition
        id="HorrorVideo"
        component={Episode18}
        durationInFrames={durEp18}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Episode18"
        component={Episode18}
        durationInFrames={durEp18}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Episode17"
        component={Episode17}
        durationInFrames={durEp17}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Episode16"
        component={Episode16}
        durationInFrames={durEp16}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Episode15"
        component={Episode15}
        durationInFrames={durEp15}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Episode14"
        component={Episode14}
        durationInFrames={durEp14}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Episode13"
        component={Episode13}
        durationInFrames={durEp13}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Episode12"
        component={Episode12}
        durationInFrames={durEp12}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Episode11"
        component={Episode11}
        durationInFrames={durEp11}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Episode10"
        component={Episode10}
        durationInFrames={durEp10}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Episode9"
        component={Episode9}
        durationInFrames={durEp9}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Episode8"
        component={Episode8}
        durationInFrames={durEp8}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Episode7"
        component={Episode7}
        durationInFrames={durEp7}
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
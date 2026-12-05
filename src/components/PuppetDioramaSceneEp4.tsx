import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneItemEp4 } from '../scenes/sceneDataEp4';

interface Props {
  scene: SceneItemEp4;
  durationInFrames: number;
}

interface PuppetLayerProps {
  src: string;
  x: number;
  y: number;
  width?: number;
  scale?: number;
  flipX?: boolean;
  rotate?: number;
  opacity?: number;
  filter?: string;
}

const Puppet: React.FC<PuppetLayerProps> = ({
  src,
  x,
  y,
  width = 520,
  scale = 1,
  flipX = false,
  rotate = 0,
  opacity = 1,
  filter = '',
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width,
      transform: `translate(-50%, -50%) scale(${flipX ? -scale : scale}, ${scale}) rotate(${rotate}deg)`,
      opacity,
      filter: `drop-shadow(10px 18px 14px rgba(2, 6, 18, 0.85)) ${filter}`,
      pointerEvents: 'none',
      zIndex: src.includes('prop_') ? 20 : 10,
    }}
  >
    <Img src={staticFile(`ep4_puppets/${src}`)} style={{ width: '100%', height: 'auto', display: 'block' }} />
  </div>
);

export const PuppetDioramaSceneEp4: React.FC<Props> = ({ scene, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // STOP MOTION ENGINE: 7.5 FPS (step tiap 4 frame di 30 FPS)
  const step = Math.floor(frame / 4);
  const steppedFrame = step * 4;
  const progress = interpolate(steppedFrame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const walkHop = Math.abs(Math.sin(step * 1.1)) * -26;
  const walkTilt = Math.sin(step * 1.1) * 4.5;
  const idleBreathe = Math.sin(step * 0.45) * 3.5;
  const panicShakeX = Math.sin(step * 4.7) * 10;
  const panicShakeY = Math.cos(step * 5.3) * 7;

  let bgFile = 'bg_bridge_night.jpg';
  if (['bedeng_0030_rain', 'pakeko_arrives_dark', 'ask_black_coffee'].includes(scene.visual)) {
    bgFile = 'bg_bedeng_night.jpg';
  } else if (
    [
      'pillar_four_silent',
      'floodlight_flicker_back',
      'put_coffee_on_wood',
      'muddy_vest_concrete_smell',
      'pakeko_whispers_help',
      'floodlight_dies_dark',
      'flashlight_ghost_face',
      'feet_buried_in_concrete',
      'truth_pillar_four',
    ].includes(scene.visual)
  ) {
    bgFile = 'bg_pillar_04.jpg';
  } else if (['morning_tell_foreman', 'foreman_turns_pale'].includes(scene.visual)) {
    bgFile = 'bg_morning_site.jpg';
  }

  let camScale = 1.04;
  let camX = 0;
  let camY = 0;
  let camRot = 0;

  switch (scene.visual) {
    case 'intro_bridge_project':
      camScale = 1.06;
      camX = interpolate(progress, [0, 1], [-30, 30]);
      break;
    case 'bedeng_0030_rain':
      camScale = interpolate(progress, [0, 1], [1.02, 1.14]);
      camY = interpolate(progress, [0, 1], [0, -25]);
      break;
    case 'pakeko_arrives_dark':
      camScale = 1.08;
      camX = interpolate(progress, [0, 1], [35, -15]);
      break;
    case 'pakeko_intro_mandor':
      camScale = interpolate(progress, [0, 1], [1.18, 1.32]);
      camY = 60;
      break;
    case 'ask_black_coffee':
      camScale = interpolate(progress, [0, 1], [1.05, 1.15]);
      camX = -20;
      break;
    case 'bima_walks_mud_coffee':
      camScale = 1.12;
      camX = interpolate(progress, [0, 1], [45, -45]);
      break;
    case 'pillar_four_silent':
      camScale = interpolate(progress, [0, 1], [1.04, 1.18]);
      camY = interpolate(progress, [0, 1], [50, -40]);
      break;
    case 'floodlight_flicker_back':
      camScale = interpolate(progress, [0, 1], [1.06, 1.14]);
      break;
    case 'put_coffee_on_wood':
      camScale = interpolate(progress, [0, 1], [1.12, 1.22]);
      camY = -75;
      break;
    case 'muddy_vest_concrete_smell':
      camScale = interpolate(progress, [0, 1], [1.26, 1.42]);
      camY = 40;
      break;
    case 'pakeko_whispers_help':
      camScale = interpolate(progress, [0, 1], [1.08, 1.18]);
      camRot = interpolate(progress, [0, 1], [0, -2.8]);
      break;
    case 'floodlight_dies_dark':
      camScale = 1.16;
      camX = panicShakeX * 0.7;
      camY = panicShakeY * 0.7;
      break;
    case 'flashlight_ghost_face':
      camScale = interpolate(progress, [0, 0.25, 1], [1.05, 1.32, 1.44]);
      camY = 90;
      camX = panicShakeX * 0.5;
      break;
    case 'feet_buried_in_concrete':
      camScale = interpolate(progress, [0, 1], [1.22, 1.36]);
      camY = interpolate(progress, [0, 1], [-110, 45]);
      camRot = Math.sin(step * 1.6) * 2.2;
      break;
    case 'bima_runs_heavy_rain':
      camScale = 1.16;
      camX = interpolate(progress, [0, 1], [-35, 45]) + panicShakeX * 0.6;
      camRot = -2.5;
      break;
    case 'morning_tell_foreman':
      camScale = interpolate(progress, [0, 1], [1.02, 1.09]);
      break;
    case 'foreman_turns_pale':
      camScale = interpolate(progress, [0, 1], [1.22, 1.36]);
      camX = -40;
      camY = 75;
      break;
    case 'truth_pillar_four':
    default:
      camScale = interpolate(progress, [0, 1], [1.18, 1.04]);
      break;
  }

  const isDarkOut = scene.visual === 'floodlight_dies_dark';
  const isFlashlight = scene.visual === 'flashlight_ghost_face' || scene.visual === 'feet_buried_in_concrete';
  const isMorning = bgFile === 'bg_morning_site.jpg';
  const flickerDim =
    scene.visual === 'floodlight_flicker_back' && step % 5 === 0 ? 'brightness(0.5)' : 'brightness(1)';

  const opacity = interpolate(
    frame,
    [0, 5, Math.max(6, durationInFrames - 5), Math.max(7, durationInFrames)],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const renderPuppets = () => {
    switch (scene.visual) {
      case 'intro_bridge_project':
        return (
          <Puppet
            src="char_bima_idle.png"
            x={interpolate(progress, [0, 1], [280, 390])}
            y={1370 + walkHop * 0.4}
            scale={0.92}
            rotate={walkTilt * 0.4}
          />
        );
      case 'bedeng_0030_rain':
        return <Puppet src="char_bima_idle.png" x={350} y={1360 + idleBreathe} scale={1.08} />;
      case 'pakeko_arrives_dark':
        return (
          <>
            <Puppet
              src="char_pakeko_front.png"
              x={interpolate(progress, [0, 1], [940, 730])}
              y={1340 + walkHop * 0.45}
              scale={1.06}
              rotate={walkTilt * 0.35}
            />
            <Puppet src="char_bima_idle.png" x={300} y={1370 + idleBreathe} scale={1.08} />
          </>
        );
      case 'pakeko_intro_mandor':
        return <Puppet src="char_pakeko_front.png" x={540} y={1290 + idleBreathe} scale={1.32} />;
      case 'ask_black_coffee':
        return (
          <>
            <Puppet src="char_pakeko_front.png" x={750} y={1340 + idleBreathe} scale={1.1} />
            <Puppet src="char_bima_walk_coffee.png" x={310} y={1365 + idleBreathe} scale={1.08} />
            <Puppet src="prop_coffee_cup.png" x={470} y={1260 + idleBreathe} width={140} scale={1.1} />
          </>
        );
      case 'bima_walks_mud_coffee':
        return (
          <Puppet
            src="char_bima_walk_coffee.png"
            x={interpolate(progress, [0, 1], [200, 800])}
            y={1370 + walkHop}
            scale={1.08}
            rotate={walkTilt}
          />
        );
      case 'pillar_four_silent':
        return (
          <Puppet
            src="char_bima_walk_coffee.png"
            x={interpolate(progress, [0, 1], [180, 350])}
            y={1420 + walkHop * 0.55}
            scale={0.96}
            rotate={walkTilt * 0.45}
          />
        );
      case 'floodlight_flicker_back':
        return <Puppet src="char_pakeko_back.png" x={600} y={1340 + idleBreathe * 0.5} scale={1.1} />;
      case 'put_coffee_on_wood':
        return (
          <>
            <Puppet src="char_pakeko_back.png" x={740} y={1320 + idleBreathe * 0.4} scale={1.08} />
            <Puppet src="char_bima_idle.png" x={270} y={1370 + idleBreathe} scale={1.06} />
            <Puppet
              src="prop_coffee_cup.png"
              x={480}
              y={interpolate(progress, [0, 0.5, 1], [1340, 1460, 1460])}
              width={150}
              scale={1.15}
            />
          </>
        );
      case 'muddy_vest_concrete_smell':
        return <Puppet src="char_pakeko_back.png" x={540} y={1270 + idleBreathe * 0.4} scale={1.4} />;
      case 'pakeko_whispers_help':
        return (
          <>
            <Puppet src="char_pakeko_back.png" x={720} y={1330} scale={1.16} />
            <Puppet
              src="char_bima_shocked.png"
              x={310 + panicShakeX * 0.35}
              y={1375 + panicShakeY * 0.35}
              scale={1.1}
            />
          </>
        );
      case 'floodlight_dies_dark':
        return (
          <Puppet
            src="char_bima_shocked.png"
            x={540 + panicShakeX}
            y={1340 + panicShakeY}
            scale={1.22}
            filter="brightness(0.45)"
          />
        );
      case 'flashlight_ghost_face':
        return (
          <Puppet
            src="char_pakeko_ghost.png"
            x={540 + panicShakeX * 0.4}
            y={1230 + panicShakeY * 0.4}
            scale={1.45}
          />
        );
      case 'feet_buried_in_concrete':
        return (
          <Puppet
            src="char_pakeko_ghost.png"
            x={540 + panicShakeX * 0.5}
            y={1280}
            scale={1.38}
            rotate={Math.sin(step * 1.4) * 3}
          />
        );
      case 'bima_runs_heavy_rain':
        return (
          <Puppet
            src="char_bima_run_scared.png"
            x={interpolate(progress, [0, 1], [860, 180])}
            y={1380 + walkHop * 1.3}
            scale={1.18}
            flipX={true}
            rotate={walkTilt * 1.2}
          />
        );
      case 'morning_tell_foreman':
        return (
          <>
            <Puppet src="char_bima_shocked.png" x={340} y={1390 + idleBreathe} scale={1.06} />
            <Puppet src="char_kepala_tukang.png" x={740} y={1380 + idleBreathe} scale={1.08} />
          </>
        );
      case 'foreman_turns_pale':
        return (
          <Puppet
            src="char_kepala_tukang.png"
            x={560 + panicShakeX * 0.2}
            y={1300}
            scale={1.36}
            filter="saturate(0.65) brightness(1.08)"
          />
        );
      case 'truth_pillar_four':
      default:
        return (
          <Puppet
            src="char_pakeko_ghost.png"
            x={540}
            y={1320 + idleBreathe}
            scale={1.12}
            opacity={0.78}
          />
        );
    }
  };

  return (
    <AbsoluteFill style={{ opacity, backgroundColor: '#020612', overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${camX}px, ${camY}px) scale(${camScale}) rotate(${camRot}deg)`,
          transformOrigin: '50% 50%',
        }}
      >
        <Img
          src={staticFile(`ep4_puppets/${bgFile}`)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: isDarkOut ? 'brightness(0.14) contrast(1.25)' : flickerDim,
          }}
        />
        {renderPuppets()}
      </div>

      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        {isFlashlight && (
          <polygon
            points="540,1920 110,600 970,600"
            fill="#fef08a"
            opacity={0.16 + Math.sin(step * 1.2) * 0.04}
          />
        )}
        {!isMorning &&
          [...Array(20)].map((_, i) => {
            const rx = ((i * 107 + steppedFrame * 22) % 1160) - 40;
            const ry = ((i * 181 + steppedFrame * 48) % 1980) - 60;
            return (
              <line
                key={i}
                x1={rx}
                y1={ry}
                x2={rx - 14}
                y2={ry + 56}
                stroke="#e2e8f0"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.28"
              />
            );
          })}
      </svg>

      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 45%, transparent 38%, rgba(2, 6, 18, 0.88) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

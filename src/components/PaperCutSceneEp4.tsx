import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneItemEp4 } from '../scenes/sceneDataEp4';
import { BimaWorker, KepalaTukang, PakEkoGhostConcrete, PakEkoMandor } from './ProjectCharacters';
import {
  BedengPosDiorama,
  BridgeProjectDiorama,
  MorningProjectDiorama,
  PillarFourDiorama,
} from './ProjectEnvironment';

interface Props {
  scene: SceneItemEp4;
  durationInFrames: number;
}

export const PaperCutSceneEp4: React.FC<Props> = ({ scene, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // STOP MOTION ENGINE: Kunci ke 7.5 FPS (step setiap 4 frame di 30 FPS) + Micro Paper Jitter
  const steppedFrame = Math.floor(frame / 4) * 4;
  const jitterX = Math.sin(steppedFrame * 12.9898) * 1.6;
  const jitterY = Math.cos(steppedFrame * 78.233) * 1.4;
  const jitterRot = Math.sin(steppedFrame * 31.17) * 0.22;

  const progress = interpolate(steppedFrame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateRight: 'clamp',
  });

  let camScale = 1;
  let camX = 0;
  let camY = 0;
  let camRot = 0;

  switch (scene.camera) {
    case 'diorama_pan':
      camScale = 1.08;
      camX = interpolate(progress, [0, 1], [-28, 28]);
      break;
    case 'diorama_zoom_in':
      camScale = interpolate(progress, [0, 1], [1.02, 1.18]);
      break;
    case 'low_angle_pillar':
      camScale = interpolate(progress, [0, 1], [1.04, 1.16]);
      camY = interpolate(progress, [0, 1], [35, -30]);
      break;
    case 'ots_worker':
      camScale = interpolate(progress, [0, 1], [1.04, 1.15]);
      break;
    case 'flashlight_pov':
      camScale = interpolate(progress, [0, 0.25, 1], [1.02, 1.24, 1.3]);
      camX = Math.sin(steppedFrame * 1.8) * 6;
      break;
    case 'dutch_panic':
      camScale = interpolate(progress, [0, 1], [1.08, 1.2]);
      camRot = interpolate(progress, [0, 1], [-3, 3]) + Math.sin(steppedFrame * 1.9) * 1.6;
      camX = Math.sin(steppedFrame * 2.3) * 8;
      break;
    case 'morning_static':
      camScale = interpolate(progress, [0, 1], [1.0, 1.08]);
      break;
  }

  const opacity = interpolate(
    frame,
    [0, 6, Math.max(7, durationInFrames - 6), Math.max(8, durationInFrames)],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const renderScene = () => {
    switch (scene.visual) {
      case 'intro_bridge_project':
        return (
          <g>
            <BridgeProjectDiorama steppedFrame={steppedFrame} />
            <BimaWorker x={360} y={1360} scale={0.92} expression="normal" steppedFrame={steppedFrame} />
          </g>
        );
      case 'bedeng_0030_rain':
        return (
          <g>
            <BedengPosDiorama steppedFrame={steppedFrame} />
            <BimaWorker x={540} y={1340} scale={1.08} expression="normal" steppedFrame={steppedFrame} />
          </g>
        );
      case 'pakeko_arrives_dark':
        return (
          <g>
            <BedengPosDiorama steppedFrame={steppedFrame} />
            <PakEkoMandor x={740} y={1320} scale={1.05} backView={false} />
            <BimaWorker x={310} y={1350} scale={1.08} expression="tense" steppedFrame={steppedFrame} />
          </g>
        );
      case 'pakeko_intro_mandor':
        return (
          <g>
            <BridgeProjectDiorama steppedFrame={steppedFrame} />
            <PakEkoMandor x={540} y={1280} scale={1.32} backView={false} />
          </g>
        );
      case 'ask_black_coffee':
        return (
          <g>
            <BedengPosDiorama steppedFrame={steppedFrame} />
            <PakEkoMandor x={720} y={1310} scale={1.12} backView={false} />
            <BimaWorker x={320} y={1350} scale={1.1} expression="normal" holding="coffee" steppedFrame={steppedFrame} />
          </g>
        );
      case 'bima_walks_mud_coffee':
        return (
          <g>
            <BridgeProjectDiorama steppedFrame={steppedFrame} />
            <BimaWorker x={380 + progress * 240} y={1340} scale={1.08} expression="tense" holding="coffee" running={true} steppedFrame={steppedFrame} />
          </g>
        );
      case 'pillar_four_silent':
        return <PillarFourDiorama steppedFrame={steppedFrame} lightState="flicker" />;
      case 'floodlight_flicker_back':
        return (
          <g>
            <PillarFourDiorama steppedFrame={steppedFrame} lightState="flicker" />
            <PakEkoMandor x={540} y={1310} scale={1.12} backView={true} />
          </g>
        );
      case 'put_coffee_on_wood':
        return (
          <g>
            <PillarFourDiorama steppedFrame={steppedFrame} lightState="flicker" showCoffeeOnWood={true} />
            <PakEkoMandor x={660} y={1290} scale={1.12} backView={true} />
            <BimaWorker x={310} y={1340} scale={1.08} expression="tense" steppedFrame={steppedFrame} />
          </g>
        );
      case 'muddy_vest_concrete_smell':
        return (
          <g>
            <PillarFourDiorama steppedFrame={steppedFrame} lightState="flicker" showCoffeeOnWood={true} />
            <PakEkoMandor x={540} y={1260} scale={1.45} backView={true} muddy={true} />
          </g>
        );
      case 'pakeko_whispers_help':
        return (
          <g>
            <PillarFourDiorama steppedFrame={steppedFrame} lightState="flicker" showCoffeeOnWood={true} />
            <PakEkoMandor x={680} y={1280} scale={1.18} backView={true} muddy={true} />
            <BimaWorker x={300} y={1340} scale={1.12} expression="shocked" steppedFrame={steppedFrame} />
          </g>
        );
      case 'floodlight_dies_dark':
        return (
          <g>
            <PillarFourDiorama steppedFrame={steppedFrame} lightState="off" />
            <BimaWorker x={540} y={1320} scale={1.25} expression="shocked" holding="flashlight" steppedFrame={steppedFrame} />
          </g>
        );
      case 'flashlight_ghost_face':
        return (
          <g>
            <PillarFourDiorama steppedFrame={steppedFrame} lightState="flashlight" />
            <PakEkoGhostConcrete x={540} y={1220} scale={1.48} reaching={false} steppedFrame={steppedFrame} />
          </g>
        );
      case 'feet_buried_in_concrete':
        return (
          <g>
            <PillarFourDiorama steppedFrame={steppedFrame} lightState="flashlight" />
            <PakEkoGhostConcrete x={540} y={1240} scale={1.32} reaching={true} steppedFrame={steppedFrame} />
          </g>
        );
      case 'bima_runs_heavy_rain':
        return (
          <g>
            <BridgeProjectDiorama steppedFrame={steppedFrame} />
            <BimaWorker x={680 - progress * 340} y={1340} scale={1.18} expression="screaming" running={true} steppedFrame={steppedFrame} />
          </g>
        );
      case 'morning_tell_foreman':
        return (
          <g>
            <MorningProjectDiorama />
            <BimaWorker x={340} y={1340} scale={1.1} expression="tense" steppedFrame={steppedFrame} />
            <KepalaTukang x={720} y={1330} scale={1.1} pale={false} />
          </g>
        );
      case 'foreman_turns_pale':
        return (
          <g>
            <MorningProjectDiorama />
            <KepalaTukang x={540} y={1280} scale={1.45} pale={true} />
          </g>
        );
      case 'truth_pillar_four':
      default:
        return (
          <g>
            <PillarFourDiorama steppedFrame={steppedFrame} lightState="flicker" />
            <PakEkoGhostConcrete x={540} y={1260} scale={1.18} reaching={false} steppedFrame={steppedFrame} />
          </g>
        );
    }
  };

  return (
    <AbsoluteFill style={{ opacity, backgroundColor: '#020612', overflow: 'hidden' }}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{
          transform: `translate(${camX + jitterX}px, ${camY + jitterY}px) scale(${camScale}) rotate(${camRot + jitterRot}deg)`,
          transformOrigin: '50% 50%',
        }}
      >
        <defs>
          {/* Bayangan Tebal Khas Paper-Cut Diorama */}
          <filter id="dioramaShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="4" dy="14" stdDeviation="10" floodColor="#010308" floodOpacity="0.82" />
          </filter>
          {/* Filter Tekstur Serat Kertas Halus */}
          <filter id="paperGrain">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" result="noise" />
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.08 0" />
          </filter>
          <linearGradient id="dioramaNightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#040b18" />
            <stop offset="55%" stopColor="#0c1d38" />
            <stop offset="100%" stopColor="#162c4d" />
          </linearGradient>
          <linearGradient id="morningSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="55%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
          <linearGradient id="warmSkin" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e7d3be" />
            <stop offset="100%" stopColor="#b89f86" />
          </linearGradient>
          <linearGradient id="ghostConcreteSkin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>
          <linearGradient id="orangeVest" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#9a3412" />
          </linearGradient>
        </defs>

        {renderScene()}

        {/* Overlay Tekstur Serat Kertas Diorama */}
        <rect x="0" y="0" width={width} height={height} filter="url(#paperGrain)" opacity="0.55" pointerEvents="none" />
      </svg>

      {/* Vignette */}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 45%, transparent 38%, rgba(2, 6, 18, 0.88) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

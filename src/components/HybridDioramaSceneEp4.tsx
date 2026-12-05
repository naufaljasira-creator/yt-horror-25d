import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneItemEp4 } from '../scenes/sceneDataEp4';

interface Props {
  scene: SceneItemEp4;
  durationInFrames: number;
}

const getSceneImageFile = (visual: string): string => {
  switch (visual) {
    case 'intro_bridge_project': return 'ep4_scenes/01.jpg';
    case 'bedeng_0030_rain': return 'ep4_scenes/02.jpg';
    case 'pakeko_arrives_dark': return 'ep4_scenes/03.jpg';
    case 'pakeko_intro_mandor': return 'ep4_scenes/04.jpg';
    case 'ask_black_coffee': return 'ep4_scenes/05.jpg';
    case 'bima_walks_mud_coffee': return 'ep4_scenes/06.jpg';
    case 'pillar_four_silent': return 'ep4_scenes/07.jpg';
    case 'floodlight_flicker_back': return 'ep4_scenes/08.jpg';
    case 'put_coffee_on_wood': return 'ep4_scenes/09.jpg';
    case 'muddy_vest_concrete_smell': return 'ep4_scenes/10.jpg';
    case 'pakeko_whispers_help': return 'ep4_scenes/11.jpg';
    case 'floodlight_dies_dark': return 'ep4_scenes/12.jpg';
    case 'flashlight_ghost_face': return 'ep4_scenes/13.jpg';
    case 'feet_buried_in_concrete': return 'ep4_scenes/14.jpg';
    case 'bima_runs_heavy_rain': return 'ep4_scenes/15.jpg';
    case 'morning_tell_foreman': return 'ep4_scenes/16.jpg';
    case 'foreman_turns_pale': return 'ep4_scenes/17.jpg';
    case 'truth_pillar_four':
    default:
      return 'ep4_scenes/18.jpg';
  }
};

export const HybridDioramaSceneEp4: React.FC<Props> = ({ scene, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // STOP MOTION ENGINE: Kunci ke 7.5 FPS (step setiap 4 frame di 30 FPS) + Micro Paper Jitter
  const steppedFrame = Math.floor(frame / 4) * 4;
  const jitterX = Math.sin(steppedFrame * 12.9898) * 2.2;
  const jitterY = Math.cos(steppedFrame * 78.233) * 1.8;
  const jitterRot = Math.sin(steppedFrame * 31.17) * 0.28;

  const progress = interpolate(steppedFrame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateRight: 'clamp',
  });

  let scale = 1.06;
  let tx = 0;
  let ty = 0;
  let rot = 0;

  switch (scene.camera) {
    case 'diorama_pan':
      scale = 1.12;
      tx = interpolate(progress, [0, 1], [-32, 32]);
      break;
    case 'diorama_zoom_in':
      scale = interpolate(progress, [0, 1], [1.04, 1.24]);
      break;
    case 'low_angle_pillar':
      scale = interpolate(progress, [0, 1], [1.06, 1.22]);
      ty = interpolate(progress, [0, 1], [40, -35]);
      break;
    case 'ots_worker':
      scale = interpolate(progress, [0, 1], [1.06, 1.2]);
      tx = interpolate(progress, [0, 1], [-15, 18]);
      break;
    case 'flashlight_pov':
      scale = interpolate(progress, [0, 0.3, 1], [1.05, 1.32, 1.4]);
      tx = Math.sin(steppedFrame * 1.8) * 7;
      break;
    case 'dutch_panic':
      scale = interpolate(progress, [0, 1], [1.1, 1.26]);
      rot = interpolate(progress, [0, 1], [-3.2, 3.2]) + Math.sin(steppedFrame * 2.1) * 1.6;
      tx = Math.sin(steppedFrame * 2.4) * 10;
      break;
    case 'morning_static':
      scale = interpolate(progress, [0, 1], [1.04, 1.12]);
      break;
  }

  const opacity = interpolate(
    frame,
    [0, 5, Math.max(6, durationInFrames - 5), Math.max(7, durationInFrames)],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const isDarkOut = scene.visual === 'floodlight_dies_dark';
  const isFlashlight = scene.visual === 'flashlight_ghost_face' || scene.visual === 'feet_buried_in_concrete';
  const isMorning = scene.visual === 'morning_tell_foreman' || scene.visual === 'foreman_turns_pale';

  return (
    <AbsoluteFill style={{ opacity, backgroundColor: '#020612', overflow: 'hidden' }}>
      {/* Lapisan Gambar Diorama dengan Gerak Stop-Motion */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `translate(${tx + jitterX}px, ${ty + jitterY}px) scale(${scale}) rotate(${rot + jitterRot}deg)`,
          transformOrigin: '50% 50%',
          filter: isMorning ? 'brightness(1.15) contrast(0.95) sepia(0.18)' : isDarkOut ? 'brightness(0.14) contrast(1.25)' : 'contrast(1.06)',
        }}
      >
        <Img
          src={staticFile(getSceneImageFile(scene.visual))}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Overlay Efek Stop-Motion: Hujan & Sorotan Senter / Atmosfer */}
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <defs>
          <filter id="hybridPaperGrain">
            <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" />
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.07 0" />
          </filter>
        </defs>

        {isFlashlight && (
          <polygon points="540,1920 120,620 960,620" fill="#fef08a" opacity={0.14 + Math.sin(steppedFrame * 0.6) * 0.04} />
        )}

        {!isMorning &&
          [...Array(18)].map((_, i) => {
            const rx = ((i * 103 + steppedFrame * 21) % 1160) - 40;
            const ry = ((i * 179 + steppedFrame * 46) % 1980) - 60;
            return (
              <line
                key={i}
                x1={rx}
                y1={ry}
                x2={rx - 14}
                y2={ry + 54}
                stroke="#e2e8f0"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.26"
              />
            );
          })}

        <rect x="0" y="0" width={width} height={height} filter="url(#hybridPaperGrain)" opacity="0.5" />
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

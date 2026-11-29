import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneItem } from '../scenes/sceneData';
import { GhostFullBody, HikerFullBody, OverTheShoulderFemale } from './Characters';
import {
  Campfire,
  DensePineForest,
  DetailedMoon,
  DetailedTent,
  GrassLayer,
  TentInterior,
  TentInteriorTopDown,
} from './EnvironmentAssets';

interface Props {
  scene: SceneItem;
  durationInFrames: number;
}

export const PaperCutScene: React.FC<Props> = ({ scene, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const progress = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Dynamic Camera Rig (12 Variasi Sudut Pengambilan Gambar)
  let camScale = 1;
  let camX = 0;
  let camY = 0;
  let camRot = 0;

  switch (scene.camera) {
    case 'high_angle_wide':
      camScale = interpolate(progress, [0, 1], [1.0, 1.15]);
      camY = interpolate(progress, [0, 1], [-40, 20]);
      break;
    case 'third_person_pan':
      camScale = 1.08;
      camX = interpolate(progress, [0, 1], [-55, 55]);
      break;
    case 'third_person_aku_back':
      camScale = interpolate(progress, [0, 1], [1.02, 1.14]);
      camX = interpolate(progress, [0, 1], [15, -20]);
      break;
    case 'ext_three_quarter':
      camScale = interpolate(progress, [0, 1], [1.04, 1.18]);
      camX = interpolate(progress, [0, 1], [-30, 25]);
      break;
    case 'int_looking_out':
      camScale = interpolate(progress, [0, 1], [1.02, 1.12]);
      break;
    case 'top_down_tent':
      camScale = interpolate(progress, [0, 1], [1.0, 1.14]);
      camRot = interpolate(progress, [0, 1], [-1.2, 1.2]);
      break;
    case 'ots_left':
      camScale = interpolate(progress, [0, 1], [1.04, 1.14]);
      camX = interpolate(progress, [0, 1], [12, -18]);
      break;
    case 'ots_right':
      camScale = interpolate(progress, [0, 1], [1.04, 1.14]);
      camX = interpolate(progress, [0, 1], [-12, 18]);
      break;
    case 'pov_push':
      camScale = interpolate(progress, [0, 1], [1.0, 1.24]);
      camY = Math.sin(frame * 0.25) * 6;
      break;
    case 'low_angle_up':
      camScale = interpolate(progress, [0, 1], [1.08, 1.22]);
      camY = interpolate(progress, [0, 1], [65, -45]);
      break;
    case 'dutch_panic':
      camScale = interpolate(progress, [0, 1], [1.08, 1.2]);
      camRot = interpolate(progress, [0, 1], [-3.2, 3.2]) + Math.sin(frame * 1.9) * 1.4;
      camX = Math.sin(frame * 2.2) * 10;
      camY = Math.cos(frame * 2.5) * 7;
      break;
    case 'closeup_slow':
      camScale = interpolate(progress, [0, 1], [1.14, 1.36]);
      camY = interpolate(progress, [0, 1], [20, -40]);
      break;
  }

  const pFar = interpolate(progress, [0, 1], [-12, 12]);
  const pMid = interpolate(progress, [0, 1], [-30, 30]);
  const pSubject = interpolate(progress, [0, 1], [12, -12]);
  const pFore = interpolate(progress, [0, 1], [50, -50]);
  const mistX = interpolate(progress, [0, 1], [-90, 90]);

  const opacity = interpolate(
    frame,
    [0, 8, Math.max(9, durationInFrames - 8), Math.max(10, durationInFrames)],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const isMorning = scene.visual === 'morning_sar_bushes';
  const isOrange = scene.visual === 'empty_tent_orange' || scene.visual === 'rescue_zipper_open';

  // Scene yang benar-benar berada DI DALAM TENDA (Interior)
  const isInteriorScene = [
    'hood_up_rain',
    'tent_knocking',
    'frozen_beside_me',
    'dry_jacket_touch',
    'whisper_fabric',
    'headlamp_beam',
    'torn_jacket_grave',
    'dead_silence',
    'dual_voice_reveal',
    'neck_twist',
    'rescue_zipper_open',
  ].includes(scene.visual);

  const renderSceneContent = () => {
    switch (scene.visual) {
      case 'mountain_hook':
        return (
          <g>
            <DetailedTent x={540} y={1470} scale={0.95} zipperOpen={0.22} innerGlow="#ef4444" />
            <Campfire x={200} y={1500} frame={frame} scale={0.85} />
            <GhostFullBody x={830} y={1280} scale={1.05} pose="looming" redEyes={true} wideGrin={true} />
          </g>
        );

      case 'camp_pos4':
        return (
          <g>
            <DetailedTent x={560} y={1450} scale={1.1} zipperOpen={0.2} />
            <Campfire x={190} y={1490} frame={frame} scale={0.95} />
            {/* Full-body proporsional Aku (Wanita Ponytail) & Dimas */}
            <HikerFullBody x={350} y={1280} scale={1.0} jacketColor="#1d4ed8" isFemale={true} expression="normal" hasHeadlamp={true} />
            <HikerFullBody x={800} y={1270} scale={1.05} jacketColor="#334155" expression="normal" flip={true} />
          </g>
        );

      // REVISI: Third-Person dari sisi "Aku" melihat Dimas full-body pergi ke semak pinus
      case 'dimas_leaves':
        return (
          <g>
            {/* Dimas Full-Body berjalan menjauh ke arah semak pinus */}
            <HikerFullBody
              x={680 + progress * 110}
              y={1280 - progress * 45}
              scale={0.88 - progress * 0.25}
              jacketColor="#334155"
              hoodUp={true}
              pose="walking"
              frame={frame}
            />
            {/* Tenda di kiri tempat Aku berdiri/mengawasi */}
            <DetailedTent x={220} y={1520} scale={1.15} zipperOpen={0.75} innerGlow="#0a1a38" />
            {/* Aku (Wanita Ponytail) tampak belakang (Third-Person) mengawasi Dimas */}
            <HikerFullBody
              x={310}
              y={1350}
              scale={1.35}
              jacketColor="#1d4ed8"
              isFemale={true}
              pose="back_view"
            />
            <text x="760" y="500" textAnchor="middle" fill="#ef4444" fontSize="60" fontWeight="bold" fontFamily="monospace">
              01:00 WIB
            </text>
          </g>
        );

      // REVISI: Sudut Sisi Luar Tenda memperlihatkan proses Dimas Palsu membungkuk masuk tenda
      case 'zipper_open_return':
        return (
          <g>
            <Campfire x={170} y={1510} frame={frame} scale={0.65} />
            {/* Tenda Solid dari sudut 3/4 luar, resleting terbuka perlahan */}
            <DetailedTent x={640} y={1470} scale={1.2} zipperOpen={Math.min(0.85, progress * 1.4)} innerGlow="#050c1c" />
            {/* Proses Dimas Palsu (Full-Body) mendekat lalu membungkuk masuk ke pintu tenda */}
            <GhostFullBody
              x={340 + progress * 290}
              y={1290 + (progress > 0.45 ? 25 : 0)}
              scale={1.08 - progress * 0.16}
              pose={progress > 0.45 ? 'crouching' : 'standing'}
              redEyes={false}
              wideGrin={false}
              tornJacket={false}
            />
          </g>
        );

      // REVISI: Di Dalam Tenda (Top-Down) — Aku & Sosok di sebelah membelakangi dengan kupluk
      case 'hood_up_rain':
        return (
          <g>
            <TentInteriorTopDown />
            <HikerFullBody x={320} y={960} scale={1.35} jacketColor="#1d4ed8" isFemale={true} pose="lying" expression="normal" />
            <HikerFullBody x={760} y={960} scale={1.35} jacketColor="#1e293b" hoodUp={true} pose="lying" expression="sleeping" flip={true} />
          </g>
        );

      case 'running_footsteps':
        return (
          <g>
            <DetailedTent x={860} y={1470} scale={0.78} />
            {/* Dimas Full-Body berlari kencang dari hutan */}
            <HikerFullBody
              x={160 + progress * 460}
              y={1310}
              scale={0.85 + progress * 0.25}
              jacketColor="#334155"
              pose="running"
              expression="scared"
              frame={frame}
            />
          </g>
        );

      // REVISI: Di Dalam Tenda — Bayangan menggedor kain pintu tenda dari luar
      case 'tent_knocking':
        return (
          <g>
            <TentInterior doorOpen={false} shadowOutside="knocking" frame={frame} />
            <HikerFullBody x={310} y={1390} scale={1.25} jacketColor="#1d4ed8" isFemale={true} expression="shocked" />
          </g>
        );

      // REVISI: Di Dalam Tenda (Top-Down) — Aku kaku kaget melihat sosok pucat di sebelah
      case 'frozen_beside_me':
        return (
          <g>
            <TentInteriorTopDown />
            <HikerFullBody x={320} y={960} scale={1.4} jacketColor="#1d4ed8" isFemale={true} pose="lying" expression="shocked" />
            <GhostFullBody x={760} y={960} scale={1.4} pose="lying" headRotate={-10} redEyes={false} wideGrin={false} />
          </g>
        );

      // POV di dalam tenda: Tangan menjulur menepuk bahu sosok yang berbaring
      case 'dry_jacket_touch':
        return (
          <g>
            <TentInterior doorOpen={false} />
            <GhostFullBody x={690} y={1200} scale={1.45} pose="lying" headRotate={-8} redEyes={false} wideGrin={false} />
            <path
              d={`M${-40 + progress * 240},1480 L${320 + progress * 240},1220 L${365 + progress * 240},1265 L${-10 + progress * 240},1580 Z`}
              fill="#1d4ed8"
              stroke="#020612"
              strokeWidth="5"
            />
            <circle cx={350 + progress * 240} cy="1240" r="32" fill="#c4d2e0" stroke="#020612" strokeWidth="3" />
          </g>
        );

      // Di Dalam Tenda (OTS dari bahu Aku melihat bayangan berbisik di balik kain tenda)
      case 'whisper_fabric':
        return (
          <g>
            <TentInterior doorOpen={false} shadowOutside="whisper" frame={frame} />
          </g>
        );

      case 'dilemma_split':
        return (
          <g>
            <rect x="0" y="0" width="535" height={height} fill="#0c2145" />
            <rect x="545" y="0" width="535" height={height} fill="#040b1a" />
            <line x1="540" y1="0" x2="540" y2={height} stroke="#ef4444" strokeWidth="6" />
            <HikerFullBody x={270} y={1180} scale={1.25} jacketColor="#334155" expression="scared" />
            <GhostFullBody x={810} y={1180} scale={1.25} redEyes={true} wideGrin={true} />
          </g>
        );

      // POV di Dalam Tenda: Sorotan Headlamp ke sosok di sebelah
      case 'headlamp_beam':
        return (
          <g>
            <TentInterior doorOpen={false} />
            <polygon points="180,1080 1080,620 1080,1520" fill="#fef08a" opacity={0.18 + progress * 0.24} />
            <HikerFullBody x={250} y={1280} scale={1.2} jacketColor="#1d4ed8" isFemale={true} expression="scared" hasHeadlamp={true} />
            <GhostFullBody x={760} y={1250} scale={1.25} headRotate={-12} redEyes={true} wideGrin={false} />
          </g>
        );

      // Close-up di Dalam Tenda: Robekan jaket & bau tanah kuburan
      case 'torn_jacket_grave':
        return (
          <g>
            <TentInterior doorOpen={false} />
            <GhostFullBody x={540} y={1220} scale={1.85} headRotate={-14} redEyes={true} wideGrin={true} tornJacket={true} />
            <ellipse cx="540" cy={1260 - progress * 120} rx="230" ry="60" fill="#64748b" opacity="0.38" />
          </g>
        );

      // Di Dalam Tenda: Sunyi senyap menatap resleting pintu
      case 'dead_silence':
        return (
          <g>
            <TentInterior doorOpen={false} />
            <HikerFullBody x={540} y={1360} scale={1.2} jacketColor="#1d4ed8" isFemale={true} pose="back_view" />
          </g>
        );

      // Low-Angle Luar Tenda: Bayangan tinggi raksasa menjulang melebihi puncak tenda
      case 'tall_shadow_outside':
        return (
          <g>
            <DetailedTent x={540} y={1500} scale={0.95} zipperOpen={0} />
            <GhostFullBody x={540} y={960} scale={1.55} pose="looming" redEyes={true} wideGrin={true} />
          </g>
        );

      // Di Dalam Tenda: Sosok bersuara ganda
      case 'dual_voice_reveal':
        return (
          <g>
            <TentInterior doorOpen={false} shadowOutside="tall_giant" />
            <GhostFullBody x={525 - Math.sin(frame * 0.5) * 8} y={1250} scale={1.65} redEyes={true} wideGrin={true} />
            <g opacity="0.38">
              <GhostFullBody x={555 + Math.sin(frame * 0.5) * 8} y={1250} scale={1.65} redEyes={true} wideGrin={true} />
            </g>
          </g>
        );

      // Close-Up di Dalam Tenda: Leher berputar dengan bunyi tulang patah
      case 'neck_twist':
        return (
          <g>
            <TentInterior doorOpen={false} />
            <GhostFullBody x={540} y={1260} scale={2.15} headRotate={progress * 155} redEyes={true} wideGrin={true} />
          </g>
        );

      // Dari Dalam Tenda melihat ke Luar: Resleting ditarik paksa dua pendaki bersenter oranye
      case 'rescue_zipper_open':
        return (
          <g>
            <TentInterior doorOpen={true} doorGlow="#9a3412" />
            <HikerFullBody x={410} y={1240} scale={1.1} jacketColor="#ea580c" expression="shocked" hasHeadlamp={true} />
            <HikerFullBody x={670} y={1240} scale={1.1} jacketColor="#d97706" expression="shocked" hasHeadlamp={true} flip={true} />
          </g>
        );

      // Dari Luar Tenda (OTS kanan): Melihat ke dalam tenda yang kosong disinari senter oranye
      case 'empty_tent_orange':
        return (
          <g>
            <DetailedTent x={460} y={1490} scale={1.3} zipperOpen={0.92} innerGlow="#7c2d12" />
          </g>
        );

      // High-Angle Pagi Hari: Tim SAR menemukan Dimas pingsan di semak
      case 'morning_sar_bushes':
        return (
          <g>
            <HikerFullBody x={330} y={1280} scale={1.05} jacketColor="#ea580c" expression="normal" />
            <HikerFullBody x={740} y={1380} scale={1.0} jacketColor="#334155" pose="lying" expression="sleeping" flip={true} />
          </g>
        );

      // Low-Angle Ending Twist
      case 'final_twist_ending':
      default:
        return (
          <g>
            <DetailedTent x={540} y={1480} scale={0.95} zipperOpen={0.35} innerGlow="#020612" />
            <GhostFullBody x={540} y={1180} scale={1.3} pose="looming" redEyes={true} wideGrin={true} />
          </g>
        );
    }
  };

  return (
    <AbsoluteFill
      style={{
        opacity,
        background: isMorning
          ? 'linear-gradient(180deg, #1e293b 0%, #334155 55%, #0f172a 100%)'
          : isOrange
          ? 'linear-gradient(180deg, #07132b 0%, #1c1917 60%, #020612 100%)'
          : 'linear-gradient(180deg, #020612 0%, #07132b 55%, #0f244a 100%)',
        overflow: 'hidden',
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{
          transform: `translate(${camX}px, ${camY}px) scale(${camScale}) rotate(${camRot}deg)`,
          transformOrigin: '50% 50%',
        }}
      >
        {/* Background Outdoor hanya muncul untuk scene luar ruangan */}
        {!isInteriorScene && (
          <>
            {!isMorning && <DetailedMoon x={820 + pFar * 0.4} y={320} r={98} />}
            <g transform={`translate(${pFar}, 0)`}>
              <path d="M-80,1260 L260,780 L580,1040 L880,720 L1160,1220 L1160,1920 L-80,1920 Z" fill="#0b1b38" />
              <DensePineForest color="#08142b" yBase={1280} seedOffset={-20} />
            </g>
            <g transform={`translate(${pMid}, 0)`}>
              <DensePineForest color="#050e1f" yBase={1400} seedOffset={35} />
            </g>
          </>
        )}

        {/* Subjek Utama / Interior Tenda */}
        <g transform={isInteriorScene ? undefined : `translate(${pSubject}, 0)`}>
          {renderSceneContent()}
        </g>

        {/* Kabut & Rerumputan hanya di Outdoor */}
        {!isInteriorScene && (
          <>
            <g transform={`translate(${mistX}, 0)`} opacity="0.22">
              <ellipse cx="260" cy="1460" rx="440" ry="120" fill="#93c5fd" />
              <ellipse cx="820" cy="1560" rx="460" ry="130" fill="#60a5fa" />
            </g>
            <g transform={`translate(${pFore}, 0)`}>
              <GrassLayer color="#02050c" yBase={1680} />
            </g>
          </>
        )}

        {/* Foreground OTS Wanita Ponytail jika mode OTS aktif */}
        {scene.camera === 'ots_left' && <OverTheShoulderFemale side="left" />}
        {scene.camera === 'ots_right' && <OverTheShoulderFemale side="right" />}
      </svg>

      {/* Vignette */}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 45%, transparent 40%, rgba(2, 6, 18, 0.88) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

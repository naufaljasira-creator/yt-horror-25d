import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneItemEp2 } from '../scenes/sceneDataEp2';
import { KosCharacterFullBody, KosGhostFullBody } from './KosCharacters';
import { DoorNumberFourCloseUp, KosCorridorPOV, KosRoomInterior, Room4CCTVView } from './KosEnvironment';
import { OverTheShoulderFemale } from './Characters';

interface Props {
  scene: SceneItemEp2;
  durationInFrames: number;
}

export const PaperCutSceneEp2: React.FC<Props> = ({ scene, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const progress = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Dynamic Camera Rig
  let camScale = 1;
  let camX = 0;
  let camY = 0;
  let camRot = 0;

  switch (scene.camera) {
    case 'corridor_end_pov':
      camScale = interpolate(progress, [0, 1], [1.0, 1.15]);
      break;
    case 'third_person_pan':
      camScale = 1.06;
      camX = interpolate(progress, [0, 1], [-38, 38]);
      break;
    case 'pov_aku':
      camScale = interpolate(progress, [0, 1], [1.02, 1.16]);
      camY = Math.sin(frame * 0.2) * 5;
      break;
    case 'ots_left':
      camScale = interpolate(progress, [0, 1], [1.04, 1.14]);
      camX = interpolate(progress, [0, 1], [10, -15]);
      break;
    case 'top_down_bed':
      camScale = interpolate(progress, [0, 1], [1.02, 1.14]);
      break;
    case 'floor_peep_pov':
      camScale = interpolate(progress, [0, 1], [1.04, 1.24]);
      break;
    case 'dutch_panic':
      camScale = interpolate(progress, [0, 1], [1.08, 1.22]);
      camRot = interpolate(progress, [0, 1], [-3, 3]) + Math.sin(frame * 2.0) * 1.5;
      camX = Math.sin(frame * 2.3) * 10;
      camY = Math.cos(frame * 2.6) * 7;
      break;
    case 'closeup_slow':
      camScale = interpolate(progress, [0, 1], [1.08, 1.26]);
      camY = interpolate(progress, [0, 1], [15, -30]);
      break;
  }

  const opacity = interpolate(
    frame,
    [0, 8, Math.max(9, durationInFrames - 8), Math.max(10, durationInFrames)],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const renderScene = () => {
    switch (scene.visual) {
      // REVISI #4: JANGAN TAMPILKAN HANTU DI AWAL (Lorong kosong mencekam + kursi kayu bergeser sendiri)
      case 'hook_corridor_chair':
        return <Room4CCTVView frame={frame} chairSlideProgress={progress} />;
      case 'moving_in_room3':
        return (
          <g>
            <KosRoomInterior clockTime="19:30" />
            <KosCharacterFullBody x={420 + progress * 80} y={1280} scale={1.1} role="aku" expression="normal" pose="walking" frame={frame} />
          </g>
        );
      case 'ibu_kos_warning':
        return (
          <g>
            <KosCorridorPOV />
            <KosCharacterFullBody x={620} y={1240} scale={1.15} role="ibu_kos" expression="normal" flip={true} />
          </g>
        );

      // REVISI #2: Karakter Aku benar-benar BERBARING HORIZONTAL DI ATAS KASUR
      case 'wake_up_2am':
        return (
          <g>
            <KosRoomInterior clockTime="02:00" />
            <KosCharacterFullBody x={135} y={1315} scale={1.08} role="aku" expression="shocked" pose="lying_side" />
          </g>
        );
      case 'wall_knock_pattern':
        return (
          <g>
            <KosRoomInterior clockTime="02:01" />
            <KosCharacterFullBody x={135} y={1315} scale={1.08} role="aku" expression="scared" pose="lying_side" />
            <circle cx="880" cy="940" r={50 + (frame % 25) * 6} stroke="#ef4444" strokeWidth="5" fill="none" opacity={1 - (frame % 25) / 25} />
            <text x="860" y="920" fill="#fca5a5" fontSize="42" fontWeight="bold" fontFamily="monospace">TOK..</text>
          </g>
        );
      case 'pull_blanket_sleep':
        return (
          <g>
            <KosRoomInterior clockTime="02:15" />
            <KosCharacterFullBody x={135} y={1315} scale={1.08} role="aku" expression="sleepy" pose="lying_side" />
          </g>
        );
      case 'crying_wall_scratch':
        return (
          <g>
            <KosRoomInterior clockTime="02:00" />
            <KosCharacterFullBody x={135} y={1315} scale={1.08} role="aku" expression="scared" pose="lying_side" />
            <path d="M700,760 L690,940 M725,750 L715,950 M750,765 L740,935" stroke="#ef4444" strokeWidth="5" opacity="0.55" />
          </g>
        );
      case 'step_out_corridor':
        return (
          <g>
            <KosCorridorPOV flicker={true} frame={frame} door4Glow={true} />
            <KosCharacterFullBody x={450 + progress * 120} y={1280} scale={1.15} role="aku" expression="annoyed" pose="back_view" />
          </g>
        );
      case 'rusty_padlock_door4':
        return <DoorNumberFourCloseUp showGlow={false} frame={frame} />;
      case 'yellow_light_gap':
        return <DoorNumberFourCloseUp showGlow={true} frame={frame} />;
      case 'crouch_peep_door4':
        return (
          <g>
            <KosCorridorPOV door4Glow={true} />
            <KosCharacterFullBody x={690} y={1320} scale={1.2} role="aku" expression="scared" pose="crouching_peep" />
          </g>
        );

      // REVISI #3: MATA HANTU DI CELAH PINTU (Almond realistis-horor + kelopak + batang hidung + rambut kusut)
      case 'pale_eyes_gap_pov':
        return (
          <g>
            <rect x="0" y="0" width={width} height={height} fill="#010308" />
            {/* Celah Cahaya Kuning Remang di Bawah Pintu */}
            <rect x="0" y="790" width={width} height="280" fill="#1c1917" />
            <rect x="0" y="790" width={width} height="280" fill="url(#yellowDoorGlow)" opacity="0.45" />

            {/* Wajah & Sepasang Mata Pucat Menatap Tajam Tepat di Celah */}
            <g transform="translate(540, 930)">
              {/* Kulit Wajah Pucat di Tengah */}
              <rect x="-260" y="-140" width="520" height="280" fill="url(#ghostSkin)" />
              {/* Bayangan Batang Hidung & Rongga Mata */}
              <path d="M-28,-110 L-18,120 L18,120 L28,-110 Z" fill="#94a3b8" opacity="0.45" />
              <ellipse cx="-118" cy="4" rx="92" ry="52" fill="#334155" opacity="0.55" />
              <ellipse cx="118" cy="4" rx="92" ry="52" fill="#334155" opacity="0.55" />

              {/* Mata Kiri (Bentuk Almond Tajam) */}
              <path d="M-195,2 Q-118,-56 -42,2 Q-118,46 -195,2 Z" fill="#e2e8f0" stroke="#020612" strokeWidth="7" />
              {/* Urat Merah Mata */}
              <path d="M-180,2 L-155,-4 M-60,4 L-82,-2" stroke="#dc2626" strokeWidth="2.5" opacity="0.7" />
              {/* Iris Gelap & Pupil Merah Menyala */}
              <circle cx="-116" cy="0" r="24" fill="#090d16" />
              <circle cx="-116" cy="0" r="9" fill="#ef4444" />
              <circle cx="-112" cy="-5" r="3.5" fill="#ffffff" opacity="0.85" />
              {/* Lipatan Kelopak Mata Atas & Bawah */}
              <path d="M-198,-10 Q-118,-68 -40,-10" stroke="#0f172a" strokeWidth="5" fill="none" />
              <path d="M-185,28 Q-118,58 -52,26" stroke="#475569" strokeWidth="4" fill="none" />

              {/* Mata Kanan (Bentuk Almond Tajam) */}
              <path d="M42,2 Q118,-56 195,2 Q118,46 42,2 Z" fill="#e2e8f0" stroke="#020612" strokeWidth="7" />
              <path d="M180,2 L155,-4 M60,4 L82,-2" stroke="#dc2626" strokeWidth="2.5" opacity="0.7" />
              <circle cx="116" cy="0" r="24" fill="#090d16" />
              <circle cx="116" cy="0" r="9" fill="#ef4444" />
              <circle cx="120" cy="-5" r="3.5" fill="#ffffff" opacity="0.85" />
              <path d="M40,-10 Q118,-68 198,-10" stroke="#0f172a" strokeWidth="5" fill="none" />
              <path d="M52,26 Q118,58 185,28" stroke="#475569" strokeWidth="4" fill="none" />

              {/* Rambut Hitam Kusut Menjuntai di Samping & Depan Wajah */}
              <path d="M-320,-150 L-215,-150 C-225,-40 -235,50 -255,150 L-320,150 Z" fill="#050811" />
              <path d="M320,-150 L215,-150 C225,-40 235,50 255,150 L320,150 Z" fill="#050811" />
              <path d="M-75,-150 Q-55,-20 -68,140" stroke="#050811" strokeWidth="10" fill="none" />
              <path d="M85,-150 Q65,-10 78,140" stroke="#050811" strokeWidth="8" fill="none" />
            </g>

            {/* Bingkai Bawah Pintu & Lantai Gelap (Masking Celah Sempit) */}
            <rect x="0" y="0" width={width} height="790" fill="#02050c" />
            <rect x="0" y="1070" width={width} height="850" fill="#02050c" />
            <line x1="0" y1="790" x2={width} y2="790" stroke="#1e293b" strokeWidth="8" />
          </g>
        );

      case 'run_back_lock_room3':
        return (
          <g>
            <KosCorridorPOV flicker={true} frame={frame} />
            <KosCharacterFullBody x={680 - progress * 340} y={1280} scale={1.2} role="aku" expression="shocked" pose="running" flip={true} frame={frame} />
          </g>
        );
      case 'dragging_steps_corridor':
        return (
          <g>
            <KosCorridorPOV flicker={true} frame={frame} />
            <KosGhostFullBody x={540 - progress * 140} y={1080 + progress * 180} scale={0.7 + progress * 0.45} headTilt={10} />
          </g>
        );
      case 'doorknob_rattle_whisper':
        return (
          <g>
            <rect x="0" y="0" width={width} height={height} fill="#091529" />
            <rect x="140" y="160" width="800" height="1580" fill="#1e293b" stroke="#020612" strokeWidth="14" />
            <g transform={`translate(760, 980) rotate(${Math.sin(frame * 1.8) * 18})`} filter="url(#paperShadow)">
              <circle cx="0" cy="0" r="36" fill="#64748b" stroke="#020612" strokeWidth="5" />
              <rect x="-120" y="-14" width="130" height="28" rx="12" fill="#94a3b8" stroke="#020612" strokeWidth="5" />
            </g>
          </g>
        );

      // REVISI #5: Membekap mulut dengan siku menekuk & 2 tangan menutupi mulut
      case 'cover_mouth_lights_out':
        return (
          <g>
            <KosRoomInterior lightsOut={frame > 45} clockTime="02:18" />
            <KosCharacterFullBody x={510} y={1220} scale={1.45} role="aku" expression="covering_mouth" />
          </g>
        );
      case 'knock_moves_wardrobe':
        return (
          <g>
            <KosRoomInterior lightsOut={true} clockTime="02:20" wardrobeOpen={0.08} />
            <circle cx="830" cy="1020" r={45 + (frame % 20) * 6} stroke="#ef4444" strokeWidth="5" fill="none" opacity={1 - (frame % 20) / 20} />
          </g>
        );
      case 'wardrobe_creak_ghost':
        return (
          <g>
            <KosRoomInterior lightsOut={true} clockTime="02:21" wardrobeOpen={Math.min(0.9, progress * 1.2)} />
            <KosGhostFullBody x={835} y={1180} scale={1.15} headTilt={-12} wideGrin={true} />
          </g>
        );
      case 'scream_run_corridor':
        return (
          <g>
            <KosCorridorPOV flicker={true} frame={frame} />
            <KosCharacterFullBody x={360 + progress * 220} y={1290} scale={1.25} role="aku" expression="screaming" pose="running" frame={frame} />
          </g>
        );
      case 'morning_ibu_kos_truth':
        return (
          <g>
            <rect x="0" y="0" width={width} height={height} fill="#1e293b" />
            <KosCorridorPOV />
            <KosCharacterFullBody x={370} y={1270} scale={1.15} role="aku" expression="shocked" />
            <KosCharacterFullBody x={710} y={1270} scale={1.15} role="ibu_kos" expression="scared" flip={true} />
          </g>
        );
      case 'final_twist_swap_rooms':
      default:
        return (
          <g>
            <KosCorridorPOV flicker={true} frame={frame} door4Glow={true} />
            <KosGhostFullBody x={280} y={1240} scale={1.25} headTilt={8} wideGrin={true} />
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
          transform: `translate(${camX}px, ${camY}px) scale(${camScale}) rotate(${camRot}deg)`,
          transformOrigin: '50% 50%',
        }}
      >
        {/* Definisi Gradasi 2.5D & Filter Bayangan Paper-Cut */}
        <defs>
          <filter id="paperShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#010308" floodOpacity="0.72" />
          </filter>
          <linearGradient id="skinGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d8e3ee" />
            <stop offset="100%" stopColor="#94a8bd" />
          </linearGradient>
          <linearGradient id="shirtAku" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>
          <linearGradient id="pantsAku" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="shirtIbu" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9a3412" />
            <stop offset="100%" stopColor="#431407" />
          </linearGradient>
          <linearGradient id="pantsIbu" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#572410" />
            <stop offset="100%" stopColor="#290f05" />
          </linearGradient>
          <linearGradient id="ghostSkin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
          <linearGradient id="ghostDress" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <linearGradient id="blanketGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="pillowGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
          <radialGradient id="yellowDoorGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#020612" stopOpacity="0" />
          </radialGradient>
        </defs>

        {renderScene()}
        {scene.camera === 'ots_left' && <OverTheShoulderFemale side="left" />}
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

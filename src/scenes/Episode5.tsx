import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { sceneDataEp5 } from './sceneDataEp5';
import { subtitlesEp5 } from './subtitlesEp5';

const VO_PATH = 'audio/vo_ep5.wav';

interface CharConfig {
  show: boolean;
  pose: string;
  x: number;
  y: number;
  scale: number;
  flipX?: boolean;
  blur?: number;
  opacity?: number;
  zIndex?: number;
  animate?: 'walk' | 'shiver' | 'idle' | 'run' | 'none';
  warmLight?: boolean;
}

interface StageConfig {
  bg: string;
  bgScale: number;
  bgX: number;
  bgY: number;
  rotDeg: number;
  fogOpacity: number;
  rain: boolean;
  headlamp?: { x: number; y: number; angle: number; sweep?: boolean };
  marketGlow?: number;
  darkness?: number;
  dito: CharConfig;
  bagas: CharConfig;
  rina: CharConfig;
}

const HIDE: CharConfig = { show: false, pose: '', x: 0, y: 0, scale: 1 };

export const Episode5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  // Subtitle dinamis per potongan kata
  const activeSub = subtitlesEp5.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec + 0.15
  );

  // Header judul gaya Ep 4 (0 - 8 detik)
  const titleOpacity = interpolate(frame, [0, 20, 200, 235], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Ambience global
  const fogX1 = ((frame * -0.9) % 1080) - 200;
  const fogX2 = ((frame * 1.3) % 1080) - 540;
  const rainY = (frame * 18) % 1080;

  // Kedip cahaya api / lampu minyak alami
  const fireFlicker =
    0.85 + Math.sin(frame * 0.37) * 0.1 + Math.cos(frame * 0.83) * 0.08;

  const activeScene =
    sceneDataEp5.find((s) => currentSec >= s.startSec && currentSec < s.endSec) ||
    sceneDataEp5[sceneDataEp5.length - 1];

  const sceneStartFrame = Math.round(activeScene.startSec * fps);
  const sceneEndFrame = Math.round(activeScene.endSec * fps);
  const sf = Math.max(0, frame - sceneStartFrame);
  const dur = Math.max(1, sceneEndFrame - sceneStartFrame);
  const prog = Math.min(1, sf / dur);

  // Stop-motion 7.5 FPS untuk gerak puppet
  const stepF = Math.floor(sf / 4) * 4;
  const walkBounce = Math.abs(Math.sin(stepF * 0.24)) * 12;
  const walkTilt = Math.sin(stepF * 0.16) * 2.8;
  const shiverX = Math.sin(stepF * 1.9) * 3.5;

  // 22 Konfigurasi Staging & Sudut Pandang Unik (1 per kalimat)
  const getStage = (id: number): StageConfig => {
    switch (id) {
      case 1: // Wide establishing gunung sore, zoom-in pelan tanpa karakter
        return {
          bg: 'ep5_puppets/bg_pos4_dusk.jpg',
          bgScale: interpolate(prog, [0, 1], [1.18, 1.32]),
          bgX: 0,
          bgY: interpolate(prog, [0, 1], [20, -30]),
          rotDeg: 0,
          fogOpacity: 0.2,
          rain: false,
          darkness: 0.15,
          dito: HIDE,
          bagas: HIDE,
          rina: HIDE,
        };

      case 2: // Perspektif belakang: trio berjalan menjauh mengecil ke ujung jalan
        return {
          bg: 'ep5_puppets/bg_pos4_dusk.jpg',
          bgScale: interpolate(prog, [0, 1], [1.2, 1.28]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.25,
          rain: false,
          dito: {
            show: true,
            pose: 'ep5_puppets/char_dito_walk.png',
            x: interpolate(prog, [0, 1], [340, 440]),
            y: interpolate(prog, [0, 1], [240, 430]),
            scale: interpolate(prog, [0, 1], [0.85, 0.48]),
            zIndex: 10,
            animate: 'walk',
          },
          bagas: {
            show: true,
            pose: 'ep5_puppets/char_bagas_walk.png',
            x: interpolate(prog, [0, 1], [540, 510]),
            y: interpolate(prog, [0, 1], [260, 450]),
            scale: interpolate(prog, [0, 1], [0.82, 0.45]),
            zIndex: 8,
            animate: 'walk',
          },
          rina: {
            show: true,
            pose: 'ep5_puppets/char_rina_walk.png',
            x: interpolate(prog, [0, 1], [150, 360]),
            y: interpolate(prog, [0, 1], [220, 410]),
            scale: interpolate(prog, [0, 1], [0.86, 0.5]),
            zIndex: 12,
            animate: 'walk',
          },
        };

      case 3: // Pos 4 sore mendung -> kabut turun cepat
        return {
          bg: 'ep5_puppets/bg_pos4_dusk.jpg',
          bgScale: interpolate(prog, [0, 1], [1.22, 1.38]),
          bgX: interpolate(prog, [0, 1], [30, -40]),
          bgY: -20,
          rotDeg: 0,
          fogOpacity: interpolate(prog, [0, 1], [0.25, 0.72]),
          rain: true,
          darkness: interpolate(prog, [0, 1], [0.1, 0.4]),
          dito: {
            show: true,
            pose: 'ep5_puppets/char_dito_idle.png',
            x: 240,
            y: 260,
            scale: 0.76,
            zIndex: 10,
            animate: 'idle',
          },
          bagas: {
            show: true,
            pose: 'ep5_puppets/char_bagas_idle.png',
            x: 560,
            y: 270,
            scale: 0.74,
            zIndex: 9,
            animate: 'idle',
          },
          rina: {
            show: true,
            pose: 'ep5_puppets/char_rina_cold.png',
            x: 40,
            y: 250,
            scale: 0.75,
            zIndex: 11,
            animate: 'shiver',
          },
        };

      case 4: // Close-up fokus Rina menggigil kedinginan (Dito buram di belakang)
        return {
          bg: 'ep5_puppets/bg_forest_fog_night.jpg',
          bgScale: 1.34,
          bgX: -30,
          bgY: -40,
          rotDeg: 0,
          fogOpacity: 0.68,
          rain: true,
          darkness: 0.25,
          rina: {
            show: true,
            pose: 'ep5_puppets/char_rina_cold.png',
            x: 260,
            y: 120,
            scale: 1.28,
            zIndex: 15,
            animate: 'shiver',
          },
          dito: {
            show: true,
            pose: 'ep5_puppets/char_dito_idle.png',
            x: -20,
            y: 280,
            scale: 0.8,
            blur: 5,
            opacity: 0.7,
            zIndex: 5,
            animate: 'idle',
          },
          bagas: HIDE,
        };

      case 5: // Two-shot debat: Dito (kiri) hadap-hadapan dengan Bagas (kanan, flip)
        return {
          bg: 'ep5_puppets/bg_forest_fog_night.jpg',
          bgScale: 1.25,
          bgX: interpolate(prog, [0, 1], [-25, 35]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.5,
          rain: true,
          dito: {
            show: true,
            pose: 'ep5_puppets/char_dito_alert.png',
            x: 80,
            y: 190,
            scale: 1.05,
            zIndex: 12,
            animate: 'idle',
          },
          bagas: {
            show: true,
            pose: 'ep5_puppets/char_bagas_idle.png',
            x: 520,
            y: 190,
            scale: 1.05,
            flipX: true,
            zIndex: 12,
            animate: 'idle',
          },
          rina: HIDE,
        };

      case 6: // Side-tracking malam menembus kabut dengan sorot headlamp terang
        return {
          bg: 'ep5_puppets/bg_forest_fog_night.jpg',
          bgScale: 1.24,
          bgX: interpolate(prog, [0, 1], [45, -45]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.65,
          rain: true,
          darkness: 0.32,
          headlamp: { x: 470, y: 880, angle: -4 },
          dito: {
            show: true,
            pose: 'ep5_puppets/char_dito_walk.png',
            x: interpolate(prog, [0, 1], [230, 310]),
            y: 260,
            scale: 0.84,
            zIndex: 12,
            animate: 'walk',
          },
          bagas: {
            show: true,
            pose: 'ep5_puppets/char_bagas_walk.png',
            x: interpolate(prog, [0, 1], [490, 580]),
            y: 270,
            scale: 0.82,
            zIndex: 10,
            animate: 'walk',
          },
          rina: {
            show: true,
            pose: 'ep5_puppets/char_rina_walk.png',
            x: interpolate(prog, [0, 1], [10, 90]),
            y: 260,
            scale: 0.8,
            zIndex: 9,
            animate: 'walk',
          },
        };

      case 7: // POV senter menyapu pepohonan mencari pita penanda jalur
        return {
          bg: 'ep5_puppets/bg_forest_fog_night.jpg',
          bgScale: interpolate(prog, [0, 1], [1.26, 1.44]),
          bgX: Math.sin(prog * Math.PI * 2) * 35,
          bgY: -50,
          rotDeg: 0,
          fogOpacity: 0.62,
          rain: true,
          darkness: 0.42,
          headlamp: { x: 220, y: 1180, angle: -24, sweep: true },
          dito: {
            show: true,
            pose: 'ep5_puppets/char_dito_idle.png',
            x: -60,
            y: 80,
            scale: 1.12,
            blur: 2,
            zIndex: 14,
            animate: 'idle',
          },
          bagas: HIDE,
          rina: HIDE,
        };

      case 8: // Insert POV Jam Tangan 18:30 — angin & hujan berhenti total
        return {
          bg: 'ep5_puppets/bg_forest_fog_night.jpg',
          bgScale: 1.38,
          bgX: 0,
          bgY: -30,
          rotDeg: 0,
          fogOpacity: 0.55,
          rain: false,
          darkness: 0.5,
          dito: HIDE,
          bagas: HIDE,
          rina: HIDE,
        };

      case 9: // Low-angle wide hutan sunyi mencekam
        return {
          bg: 'ep5_puppets/bg_forest_fog_night.jpg',
          bgScale: interpolate(prog, [0, 1], [1.22, 1.18]),
          bgX: 0,
          bgY: 40,
          rotDeg: 0,
          fogOpacity: 0.7,
          rain: false,
          darkness: 0.38,
          headlamp: { x: 480, y: 1030, angle: 6 },
          dito: {
            show: true,
            pose: 'ep5_puppets/char_dito_walk.png',
            x: 360,
            y: 350,
            scale: 0.64,
            zIndex: 10,
            animate: 'walk',
          },
          rina: {
            show: true,
            pose: 'ep5_puppets/char_rina_walk.png',
            x: 180,
            y: 360,
            scale: 0.62,
            zIndex: 9,
            animate: 'walk',
          },
          bagas: {
            show: true,
            pose: 'ep5_puppets/char_bagas_walk.png',
            x: 540,
            y: 360,
            scale: 0.63,
            zIndex: 8,
            animate: 'walk',
          },
        };

      case 10: // Close-up Dito mendadak berhenti & angkat tangan menahan
        return {
          bg: 'ep5_puppets/bg_forest_fog_night.jpg',
          bgScale: interpolate(prog, [0, 1], [1.26, 1.36]),
          bgX: 25,
          bgY: -20,
          rotDeg: 0,
          fogOpacity: 0.6,
          rain: false,
          darkness: 0.3,
          headlamp: { x: 520, y: 740, angle: -2 },
          dito: {
            show: true,
            pose: 'ep5_puppets/char_dito_alert.png',
            x: 240,
            y: 120,
            scale: 1.24,
            zIndex: 14,
            animate: 'none',
          },
          rina: {
            show: true,
            pose: 'ep5_puppets/char_rina_scared.png',
            x: -20,
            y: 260,
            scale: 0.85,
            blur: 4,
            zIndex: 8,
            animate: 'shiver',
          },
          bagas: HIDE,
        };

      case 11: // Dutch-angle (miring 4 deg) menatap kedalaman kabut sumber suara pasar
        return {
          bg: 'ep5_puppets/bg_forest_fog_night.jpg',
          bgScale: interpolate(prog, [0, 1], [1.28, 1.4]),
          bgX: -20,
          bgY: -20,
          rotDeg: 3.5,
          fogOpacity: 0.78,
          rain: false,
          darkness: 0.45,
          marketGlow: 0.22,
          dito: HIDE,
          bagas: HIDE,
          rina: HIDE,
        };

      case 12: // Dutch-angle kebalikan + cahaya kuning redup mulai berkedip di kabut
        return {
          bg: 'ep5_puppets/bg_pasar_glow_far.jpg',
          bgScale: interpolate(prog, [0, 1], [1.34, 1.46]),
          bgX: 20,
          bgY: -30,
          rotDeg: -3.5,
          fogOpacity: 0.82,
          rain: false,
          darkness: 0.5,
          marketGlow: 0.45,
          dito: HIDE,
          bagas: HIDE,
          rina: HIDE,
        };

      case 13: // Tight two-shot Rina mencengkeram jaket Dito
        return {
          bg: 'ep5_puppets/bg_forest_fog_night.jpg',
          bgScale: 1.32,
          bgX: -20,
          bgY: -10,
          rotDeg: 0,
          fogOpacity: 0.62,
          rain: false,
          darkness: 0.32,
          rina: {
            show: true,
            pose: 'ep5_puppets/char_rina_scared.png',
            x: 110,
            y: 120,
            scale: 1.24,
            zIndex: 15,
            animate: 'shiver',
          },
          dito: {
            show: true,
            pose: 'ep5_puppets/char_dito_idle.png',
            x: 410,
            y: 140,
            scale: 1.18,
            flipX: true,
            zIndex: 12,
            animate: 'none',
          },
          bagas: HIDE,
        };

      case 14: // Dito minta putar balik (kamera sedikit bergetar)
        return {
          bg: 'ep5_puppets/bg_forest_fog_night.jpg',
          bgScale: 1.26,
          bgX: Math.sin(sf * 0.9) * 5,
          bgY: Math.cos(sf * 0.9) * 4,
          rotDeg: 0,
          fogOpacity: 0.6,
          rain: false,
          darkness: 0.32,
          dito: {
            show: true,
            pose: 'ep5_puppets/char_dito_alert.png',
            x: 290,
            y: 170,
            scale: 1.1,
            flipX: true,
            zIndex: 14,
            animate: 'idle',
          },
          rina: {
            show: true,
            pose: 'ep5_puppets/char_rina_scared.png',
            x: 30,
            y: 230,
            scale: 0.9,
            zIndex: 10,
            animate: 'shiver',
          },
          bagas: {
            show: true,
            pose: 'ep5_puppets/char_bagas_idle.png',
            x: 610,
            y: 220,
            scale: 0.92,
            flipX: true,
            zIndex: 10,
            animate: 'idle',
          },
        };

      case 15: // Pantangan pasar setan — dramatis gelap + peringatan merah
        return {
          bg: 'ep5_puppets/bg_pasar_glow_far.jpg',
          bgScale: interpolate(prog, [0, 1], [1.26, 1.38]),
          bgX: 0,
          bgY: -20,
          rotDeg: 0,
          fogOpacity: 0.7,
          rain: false,
          darkness: 0.58,
          marketGlow: 0.55,
          dito: {
            show: true,
            pose: 'ep5_puppets/char_dito_alert.png',
            x: 280,
            y: 160,
            scale: 1.15,
            zIndex: 12,
            animate: 'none',
          },
          bagas: HIDE,
          rina: HIDE,
        };

      case 16: // Close-up Bagas tertawa pelan & menunjuk ke depan
        return {
          bg: 'ep5_puppets/bg_forest_fog_night.jpg',
          bgScale: 1.32,
          bgX: 25,
          bgY: -15,
          rotDeg: 0,
          fogOpacity: 0.55,
          rain: false,
          darkness: 0.25,
          bagas: {
            show: true,
            pose: 'ep5_puppets/char_bagas_point.png',
            x: 240,
            y: 110,
            scale: 1.24,
            zIndex: 15,
            animate: 'idle',
            warmLight: true,
          },
          dito: {
            show: true,
            pose: 'ep5_puppets/char_dito_idle.png',
            x: -40,
            y: 260,
            scale: 0.82,
            blur: 4,
            zIndex: 8,
            animate: 'none',
          },
          rina: HIDE,
        };

      case 17: // WIDE REVEAL: Cahaya kuning tenda pasar menyala terang!
        return {
          bg: 'ep5_puppets/bg_pasar_glow_far.jpg',
          bgScale: interpolate(prog, [0, 1], [1.18, 1.3]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.48,
          rain: true,
          darkness: 0.15,
          marketGlow: interpolate(prog, [0, 0.3, 1], [0.2, 1.0, 1.15]),
          dito: HIDE,
          bagas: HIDE,
          rina: HIDE,
        };

      case 18: // Perspektif dalam: Bagas nekat jalan menjauh menuju cahaya pasar
        return {
          bg: 'ep5_puppets/bg_pasar_glow_far.jpg',
          bgScale: interpolate(prog, [0, 1], [1.2, 1.3]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.5,
          rain: true,
          marketGlow: 1.1,
          bagas: {
            show: true,
            pose: 'ep5_puppets/char_bagas_walk.png',
            x: interpolate(prog, [0, 1], [350, 440]),
            y: interpolate(prog, [0, 1], [240, 450]),
            scale: interpolate(prog, [0, 1], [0.85, 0.45]),
            zIndex: 9,
            animate: 'walk',
            warmLight: true,
          },
          dito: {
            show: true,
            pose: 'ep5_puppets/char_dito_alert.png',
            x: 30,
            y: 160,
            scale: 1.05,
            zIndex: 14,
            animate: 'idle',
            warmLight: true,
          },
          rina: {
            show: true,
            pose: 'ep5_puppets/char_rina_scared.png',
            x: 680,
            y: 180,
            scale: 0.98,
            flipX: true,
            zIndex: 14,
            animate: 'shiver',
            warmLight: true,
          },
        };

      case 19: // Close-up Bagas diterangi cahaya oranye terang ("Tuh kan, warung pendaki!")
        return {
          bg: 'ep5_puppets/bg_pasar_glow_far.jpg',
          bgScale: 1.38,
          bgX: -20,
          bgY: -20,
          rotDeg: 0,
          fogOpacity: 0.45,
          rain: true,
          marketGlow: 1.2,
          bagas: {
            show: true,
            pose: 'ep5_puppets/char_bagas_point.png',
            x: 230,
            y: 110,
            scale: 1.26,
            zIndex: 15,
            animate: 'idle',
            warmLight: true,
          },
          dito: HIDE,
          rina: HIDE,
        };

      case 20: // Pull-out dramatis: mereka melangkah ke wilayah bukan milik manusia
        return {
          bg: 'ep5_puppets/bg_pasar_glow_far.jpg',
          bgScale: interpolate(prog, [0, 1], [1.34, 1.18]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.58,
          rain: true,
          darkness: 0.2,
          marketGlow: 1.15,
          dito: {
            show: true,
            pose: 'ep5_puppets/char_dito_walk.png',
            x: 340,
            y: 310,
            scale: 0.72,
            zIndex: 11,
            animate: 'walk',
            warmLight: true,
          },
          rina: {
            show: true,
            pose: 'ep5_puppets/char_rina_scared.png',
            x: 150,
            y: 310,
            scale: 0.7,
            zIndex: 10,
            animate: 'shiver',
            warmLight: true,
          },
          bagas: {
            show: true,
            pose: 'ep5_puppets/char_bagas_walk.png',
            x: 520,
            y: 340,
            scale: 0.66,
            zIndex: 9,
            animate: 'walk',
            warmLight: true,
          },
        };

      case 21: // Push-in ke pusat cahaya kuning pasar yang menyala terang
        return {
          bg: 'ep5_puppets/bg_pasar_glow_far.jpg',
          bgScale: interpolate(prog, [0, 1], [1.22, 1.46]),
          bgX: 0,
          bgY: -30,
          rotDeg: 0,
          fogOpacity: 0.55,
          rain: true,
          marketGlow: 1.35,
          dito: HIDE,
          bagas: HIDE,
          rina: HIDE,
        };

      default: // Scene 22: Cliffhanger Part 2
        return {
          bg: 'ep5_puppets/bg_pasar_glow_far.jpg',
          bgScale: 1.3,
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.6,
          rain: false,
          darkness: interpolate(prog, [0, 1], [0.35, 0.85]),
          marketGlow: 1.0,
          dito: HIDE,
          bagas: HIDE,
          rina: HIDE,
        };
    }
  };

  const st = getStage(activeScene.id);

  // Render helper untuk 1 karakter
  const renderChar = (cfg: CharConfig, key: string) => {
    if (!cfg.show) return null;
    const enter = spring({ frame: sf, fps, config: { damping: 14, stiffness: 80 } });
    const bounce =
      cfg.animate === 'walk' || cfg.animate === 'run' ? -walkBounce : 0;
    const tilt =
      cfg.animate === 'walk'
        ? walkTilt
        : cfg.animate === 'shiver'
        ? shiverX * 0.6
        : 0;
    const sx = (cfg.flipX ? -1 : 1) * cfg.scale;
    const sy = cfg.scale;
    const warmFilter = cfg.warmLight
      ? 'drop-shadow(0 0 18px rgba(255,150,40,0.45)) drop-shadow(18px 24px 14px rgba(0,0,0,0.85))'
      : 'drop-shadow(18px 24px 14px rgba(0,0,0,0.85))';

    return (
      <div
        key={key}
        style={{
          position: 'absolute',
          left: `${cfg.x + (cfg.animate === 'shiver' ? shiverX : 0)}px`,
          bottom: `${cfg.y}px`,
          zIndex: cfg.zIndex ?? 10,
          opacity: (cfg.opacity ?? 1) * interpolate(enter, [0, 1], [0.7, 1]),
          filter: `${warmFilter}${cfg.blur ? ` blur(${cfg.blur}px)` : ''}`,
          transform: `translateY(${bounce}px) rotate(${tilt}deg) scale(${sx}, ${sy})`,
          transformOrigin: 'bottom center',
        }}
      >
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <Img src={staticFile(cfg.pose)} style={{ height: '560px', width: 'auto', display: 'block' }} />
          {key === 'dito' && st.headlamp && (
            <>
              {/* Titik cahaya lampu di ujung headlamp */}
              <div
                style={{
                  position: 'absolute',
                  top: '44px',
                  left: cfg.pose.includes('walk') ? '74%' : '56%',
                  width: '28px',
                  height: '28px',
                  transform: 'translate(-50%, -50%)',
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle, rgba(255,255,240,1) 0%, rgba(255,240,180,0.8) 40%, transparent 75%)',
                  mixBlendMode: 'screen',
                  pointerEvents: 'none',
                }}
              />
              {/* Kerucut sorot cahaya dari ujung headlamp */}
              <div
                style={{
                  position: 'absolute',
                  top: '44px',
                  left: cfg.pose.includes('walk') ? '74%' : '56%',
                  width: '920px',
                  height: '440px',
                  transform: `translateY(-50%) rotate(${
                    st.headlamp.angle +
                    (st.headlamp.sweep ? Math.sin(sf * 0.08) * 14 : Math.sin(sf * 0.12) * 2)
                  }deg)`,
                  transformOrigin: '0% 50%',
                  clipPath: 'polygon(0% 50%, 100% 4%, 100% 96%)',
                  background:
                    'linear-gradient(90deg, rgba(255,252,225,0.88) 0%, rgba(255,240,175,0.42) 32%, rgba(255,225,140,0.12) 68%, transparent 100%)',
                  filter: 'blur(6px)',
                  mixBlendMode: 'screen',
                  pointerEvents: 'none',
                }}
              />
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#040609', overflow: 'hidden' }}>
      {/* ----------------- AUDIO & SFX (VOLUME SEIMBANG) ----------------- */}
      <Audio src={staticFile(VO_PATH)} volume={1.0} />
      <Audio src={staticFile('sfx/ambience_mountain_storm.mp3')} volume={0.07} loop />
      <Sequence from={0} durationInFrames={Math.round(60 * fps)}>
        <Audio src={staticFile('sfx/footsteps_forest_leaves.mp3')} volume={0.05} loop />
      </Sequence>
      <Sequence from={Math.round(75 * fps)}>
        <Audio
          src={staticFile('sfx/ghostly_bazaar_crowd.mp3')}
          volume={interpolate(frame, [2250, 2900], [0.02, 0.11], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })}
          loop
        />
      </Sequence>

      {/* ----------------- LAYER 1: BACKGROUND (OVERSCAN ANTI-BOCOR) ----------------- */}
      <AbsoluteFill
        style={{
          overflow: 'hidden',
          transform: `scale(${st.bgScale}) translate(${st.bgX}px, ${st.bgY}px) rotate(${st.rotDeg}deg)`,
        }}
      >
        <Img
          src={staticFile(st.bg)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            // Crop 2% tepi bawaan gambar AI agar tidak ada garis putih bocor
            transform: 'scale(1.04)',
          }}
        />
      </AbsoluteFill>

      {/* ----------------- LAYER 2: CAHAYA API & LAMPU PASAR MENYALA ----------------- */}
      {st.marketGlow && st.marketGlow > 0 && (
        <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 6 }}>
          {/* Bloom Oranye-Kuning Utama */}
          <div
            style={{
              position: 'absolute',
              top: '38%',
              left: '15%',
              width: '70%',
              height: '32%',
              background:
                'radial-gradient(ellipse at center, rgba(255,220,120,0.85) 0%, rgba(255,130,20,0.55) 35%, rgba(255,70,0,0.2) 65%, transparent 80%)',
              mixBlendMode: 'screen',
              opacity: Math.min(1, st.marketGlow * fireFlicker),
              filter: 'blur(18px)',
              transform: `scale(${0.96 + fireFlicker * 0.08})`,
            }}
          />
          {/* Inti Api Menyala (Color-Dodge) */}
          <div
            style={{
              position: 'absolute',
              top: '44%',
              left: '28%',
              width: '44%',
              height: '20%',
              background:
                'radial-gradient(ellipse at center, rgba(255,245,190,0.95) 0%, rgba(255,160,30,0.6) 50%, transparent 80%)',
              mixBlendMode: 'color-dodge',
              opacity: Math.min(1, st.marketGlow * 0.85 * fireFlicker),
              filter: 'blur(10px)',
            }}
          />
        </AbsoluteFill>
      )}

      {/* ----------------- LAYER 3: KABUT BELAKANG ----------------- */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateX(${fogX1}px)`,
          opacity: st.fogOpacity * 0.6,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          zIndex: 7,
        }}
      >
        <div
          style={{
            width: '2400px',
            height: '1920px',
            background:
              'linear-gradient(90deg, transparent, rgba(205,215,235,0.55), transparent, rgba(205,215,235,0.45), transparent)',
            filter: 'blur(26px)',
          }}
        />
      </div>

      {/* ----------------- LAYER 4: KARAKTER 2.5D PUPPET ----------------- */}
      <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 10 }}>
        {renderChar(st.rina, 'rina')}
        {renderChar(st.dito, 'dito')}
        {renderChar(st.bagas, 'bagas')}
      </AbsoluteFill>

      {/* ----------------- LAYER 6: KABUT DEPAN & GERIMIS ----------------- */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateX(${fogX2}px)`,
          opacity: st.fogOpacity * 0.7,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          zIndex: 20,
        }}
      >
        <div
          style={{
            width: '2400px',
            height: '1920px',
            background:
              'linear-gradient(90deg, transparent, rgba(225,235,250,0.42), transparent, rgba(210,220,240,0.35), transparent)',
            filter: 'blur(24px)',
          }}
        />
      </div>

      {st.rain && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: `${rainY - 1080}px`,
            height: '200%',
            background:
              'repeating-linear-gradient(110deg, transparent, transparent 22px, rgba(180,210,245,0.14) 23px, transparent 24px)',
            mixBlendMode: 'screen',
            pointerEvents: 'none',
            zIndex: 22,
          }}
        />
      )}

      {/* Vignette & Kegelapan Sinematik */}
      <AbsoluteFill
        style={{
          backgroundColor: `rgba(3, 5, 10, ${st.darkness ?? 0.12})`,
          boxShadow: 'inset 0 0 180px rgba(0,0,0,0.88)',
          pointerEvents: 'none',
          zIndex: 25,
        }}
      />

      {/* ----------------- OVERLAY KHUSUS PER SCENE ----------------- */}
      {/* Scene 3: Info Pos 4 */}
      {activeScene.id === 3 && (
        <div
          style={{
            position: 'absolute',
            top: '180px',
            left: '70px',
            padding: '16px 26px',
            background: 'rgba(10, 14, 22, 0.88)',
            borderLeft: '6px solid #f28705',
            color: '#fff',
            fontFamily: '"Inter", "Segoe UI", sans-serif',
            zIndex: 45,
          }}
        >
          <div style={{ fontSize: '26px', fontWeight: 800, letterSpacing: '2px' }}>
            POS 4 • 2.800 MDPL
          </div>
          <div style={{ fontSize: '22px', color: '#f2a007', marginTop: '4px', fontWeight: 600 }}>
            17:00 WIB — KABUT TEBAL TURUN
          </div>
        </div>
      )}

      {/* Scene 8: POV Jam Tangan 18:30 */}
      {activeScene.id === 8 && (
        <div
          style={{
            position: 'absolute',
            top: '36%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            padding: '34px 56px',
            borderRadius: '24px',
            background: 'rgba(8, 12, 16, 0.92)',
            border: '4px solid rgba(255, 170, 50, 0.7)',
            boxShadow: '0 0 60px rgba(255, 140, 30, 0.35)',
            textAlign: 'center',
            zIndex: 45,
          }}
        >
          <div
            style={{
              color: '#ffbe55',
              fontSize: '96px',
              fontFamily: '"Courier New", monospace',
              fontWeight: 900,
              letterSpacing: '8px',
              textShadow: '0 0 24px rgba(255,160,40,0.85)',
            }}
          >
            18:30
          </div>
          <div
            style={{
              color: '#cfd8e3',
              fontSize: '24px',
              letterSpacing: '4px',
              marginTop: '8px',
              fontFamily: '"Inter", sans-serif',
            }}
          >
            ANGIN BERHENTI TOTAL
          </div>
        </div>
      )}

      {/* Scene 15: Peringatan Pantangan Gunung */}
      {activeScene.id === 15 && (
        <div
          style={{
            position: 'absolute',
            top: '28%',
            left: '90px',
            right: '90px',
            padding: '24px',
            background: 'rgba(28, 4, 4, 0.9)',
            border: '3px solid #e53935',
            boxShadow: '0 0 40px rgba(229, 57, 53, 0.45)',
            textAlign: 'center',
            zIndex: 45,
          }}
        >
          <div
            style={{
              color: '#ff5252',
              fontSize: '28px',
              fontWeight: 900,
              letterSpacing: '4px',
              fontFamily: '"Inter", sans-serif',
            }}
          >
            PANTANGAN GUNUNG
          </div>
          <div
            style={{
              color: '#ffffff',
              fontSize: '26px',
              marginTop: '10px',
              fontFamily: 'Georgia, serif',
            }}
          >
            &quot;Jangan mendekati Pasar Setan di malam hari.&quot;
          </div>
        </div>
      )}

      {/* Scene 22: Penutup Cliffhanger */}
      {activeScene.id === 22 && (
        <div
          style={{
            position: 'absolute',
            top: '42%',
            left: '60px',
            right: '60px',
            textAlign: 'center',
            zIndex: 45,
          }}
        >
          <div
            style={{
              color: '#ffbe55',
              fontSize: '54px',
              fontFamily: 'Georgia, serif',
              fontWeight: 900,
              letterSpacing: '4px',
              textShadow: '0 0 30px rgba(255,150,30,0.8)',
            }}
          >
            BERSAMBUNG KE PART 2
          </div>
        </div>
      )}

      {/* ----------------- HEADER JUDUL GAYA EP 4 ----------------- */}
      <div
        style={{
          position: 'absolute',
          top: '120px',
          left: '40px',
          right: '40px',
          textAlign: 'center',
          opacity: titleOpacity,
          zIndex: 60,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            color: '#d9534f',
            fontSize: '26px',
            fontFamily: '"Inter", "Segoe UI", Arial, sans-serif',
            fontWeight: 700,
            letterSpacing: '6px',
            textTransform: 'uppercase',
            textShadow: '0 2px 8px rgba(0,0,0,0.9)',
            marginBottom: '12px',
          }}
        >
          CREEPYPASTA • EP. 05
        </div>
        <div
          style={{
            color: '#ffffff',
            fontSize: '60px',
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontWeight: 900,
            letterSpacing: '2px',
            lineHeight: 1.15,
            textShadow: '0 6px 20px rgba(0,0,0,0.95)',
          }}
        >
          PASAR SETAN 2.800 MDPL
        </div>
      </div>

      {/* ----------------- SUBTITLE DINAMIS GAYA EP 4 ----------------- */}
      {activeSub && (
        <div
          style={{
            position: 'absolute',
            bottom: '210px',
            left: '80px',
            right: '80px',
            textAlign: 'center',
            zIndex: 60,
            pointerEvents: 'none',
          }}
        >
          <p
            style={{
              margin: 0,
              color: '#f5f5f5',
              fontSize: '44px',
              fontFamily: '"Inter", "Segoe UI", Arial, sans-serif',
              fontWeight: 800,
              lineHeight: '1.3',
              textShadow:
                '0 4px 14px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.9), 2px 2px 0 #000, -2px -2px 0 #000',
            }}
          >
            {activeSub.text}
          </p>
        </div>
      )}
    </AbsoluteFill>
  );
};
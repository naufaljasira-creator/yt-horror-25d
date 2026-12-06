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
import { EP6_AUDIO_FILE, sceneDataEp6 } from './sceneDataEp6';
import { subtitlesEp6 } from './subtitlesEp6';

const BG = {
  entrance: 'ep6_puppets/bg_pasar_entrance.jpg',
  crowd: 'ep6_puppets/bg_bazaar_crowd.jpg',
  warung: 'ep6_puppets/bg_warung_detail.jpg',
  tinMug: 'ep6_puppets/bg_insert_tin_mug.jpg',
  nenekClose: 'ep6_puppets/bg_nenek_closeup.jpg',
  deadend: 'ep6_puppets/bg_forest_deadend.jpg',
  stareRev: 'ep6_puppets/bg_ghosts_stare_reveal.jpg',
  watch: 'ep6_puppets/bg_insert_watch_ground.jpg',
  endingSit: 'ep6_puppets/bg_ending_forest_sit.jpg',
  forestNight: 'ep5_puppets/bg_forest_fog_night.jpg',
};

interface CharConfig {
  id: string;
  pose: string;
  x: number;
  y: number;
  scale: number;
  flipX?: boolean;
  blur?: number;
  opacity?: number;
  zIndex?: number;
  animate?: 'walk' | 'shiver' | 'idle' | 'none';
  warmLight?: boolean;
  isDito?: boolean;
}

interface StageConfig {
  bg: string;
  bgScale: number;
  bgX: number;
  bgY: number;
  rotDeg: number;
  fogOpacity: number;
  rain: boolean;
  windBlast?: boolean;
  headlamp?: { angle: number; sweep?: boolean };
  marketGlow?: number;
  darkness?: number;
  chars: CharConfig[];
}

export const Episode6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeSub = subtitlesEp6.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec + 0.15
  );

  const titleOpacity = interpolate(frame, [0, 20, 190, 225], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeScene =
    sceneDataEp6.find((s) => currentSec >= s.startSec && currentSec < s.endSec) ||
    sceneDataEp6[sceneDataEp6.length - 1];

  const sceneStartFrame = Math.round(activeScene.startSec * fps);
  const sceneEndFrame = Math.round(activeScene.endSec * fps);
  const sf = Math.max(0, frame - sceneStartFrame);
  const dur = Math.max(1, sceneEndFrame - sceneStartFrame);
  const prog = Math.min(1, sf / dur);

  // Ambience global
  const fogSpeed = activeScene.id === 18 ? 14 : 1;
  const fogX1 = ((frame * -0.9 * fogSpeed) % 1080) - 200;
  const fogX2 = ((frame * 1.4 * fogSpeed) % 1080) - 540;
  const rainY = (frame * 18) % 1080;

  // Kedip cahaya api / lampu minyak
  const fireFlicker =
    0.86 + Math.sin(frame * 0.42) * 0.1 + Math.cos(frame * 0.91) * 0.08;

  // Stop-motion 7.5 FPS untuk puppet
  const stepF = Math.floor(sf / 4) * 4;
  const walkBounce = Math.abs(Math.sin(stepF * 0.24)) * 12;
  const walkTilt = Math.sin(stepF * 0.16) * 2.6;
  const shiverX = Math.sin(stepF * 2.0) * 3.5;

  // Timing SFX dinamis
  const scene11Start = Math.round((sceneDataEp6[10]?.startSec ?? 79) * fps);
  const scene18Start = Math.round((sceneDataEp6[17]?.startSec ?? 139) * fps);
  const scene19Start = Math.round((sceneDataEp6[18]?.startSec ?? 147) * fps);

  const windVolume =
    frame >= scene18Start && frame < scene19Start
      ? interpolate(frame, [scene18Start, scene18Start + 30, scene19Start], [0.06, 0.26, 0.06], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0.06;

  // 20 Konfigurasi Staging & Sudut Pandang Unik
  const getStage = (id: number): StageConfig => {
    switch (id) {
      case 1: // Gerbang pasar: trio melangkah masuk
        return {
          bg: BG.entrance,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.3]),
          bgX: interpolate(prog, [0, 1], [25, -25]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.52,
          rain: true,
          marketGlow: 0.9,
          headlamp: { angle: -3 },
          chars: [
            { id: 'rina', pose: 'ep5_puppets/char_rina_scared.png', x: interpolate(prog, [0, 1], [20, 90]), y: 240, scale: 0.78, zIndex: 9, animate: 'walk', warmLight: true },
            { id: 'dito', pose: 'ep5_puppets/char_dito_walk.png', x: interpolate(prog, [0, 1], [230, 310]), y: 240, scale: 0.82, zIndex: 12, animate: 'walk', warmLight: true, isDito: true },
            { id: 'bagas', pose: 'ep5_puppets/char_bagas_walk.png', x: interpolate(prog, [0, 1], [480, 570]), y: 250, scale: 0.8, zIndex: 10, animate: 'walk', warmLight: true },
          ],
        };

      case 2: // Tengah pasar: puluhan sosok bayangan hilir mudik tanpa suara
        return {
          bg: BG.crowd,
          bgScale: 1.24,
          bgX: interpolate(prog, [0, 1], [40, -40]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.58,
          rain: false,
          marketGlow: 0.75,
          chars: [
            { id: 'sh1', pose: 'ep6_puppets/char_shadow_1.png', x: interpolate(prog, [0, 1], [-80, 340]), y: 310, scale: 0.72, opacity: 0.75, blur: 1, zIndex: 6, animate: 'walk' },
            { id: 'sh2', pose: 'ep6_puppets/char_shadow_2.png', x: interpolate(prog, [0, 1], [820, 380]), y: 330, scale: 0.68, opacity: 0.7, blur: 2, zIndex: 5, animate: 'walk' },
            { id: 'sh3', pose: 'ep6_puppets/char_shadow_3.png', x: interpolate(prog, [0, 1], [500, 120]), y: 220, scale: 0.88, opacity: 0.8, zIndex: 14, animate: 'walk' },
            { id: 'dito', pose: 'ep5_puppets/char_dito_idle.png', x: 300, y: 260, scale: 0.78, zIndex: 10, animate: 'idle', warmLight: true, isDito: true },
            { id: 'rina', pose: 'ep5_puppets/char_rina_scared.png', x: 140, y: 265, scale: 0.74, zIndex: 9, animate: 'shiver', warmLight: true },
          ],
        };

      case 3: // Bagas menghampiri lapak warung
        return {
          bg: BG.warung,
          bgScale: interpolate(prog, [0, 1], [1.2, 1.28]),
          bgX: interpolate(prog, [0, 1], [-25, 25]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.42,
          rain: false,
          marketGlow: 1.05,
          chars: [
            { id: 'seller', pose: 'ep6_puppets/char_seller_idle.png', x: 580, y: 260, scale: 0.86, flipX: true, zIndex: 8, animate: 'none', warmLight: true },
            { id: 'bagas', pose: 'ep5_puppets/char_bagas_walk.png', x: interpolate(prog, [0, 1], [180, 330]), y: 230, scale: 0.88, zIndex: 12, animate: 'walk', warmLight: true },
            { id: 'dito', pose: 'ep5_puppets/char_dito_alert.png', x: 10, y: 250, scale: 0.82, zIndex: 10, animate: 'idle', warmLight: true, isDito: true },
          ],
        };

      case 4: // Close-up Bagas memesan kopi, penjual diam menunduk
        return {
          bg: BG.warung,
          bgScale: 1.34,
          bgX: -20,
          bgY: -20,
          rotDeg: 0,
          fogOpacity: 0.35,
          rain: false,
          marketGlow: 1.1,
          chars: [
            { id: 'bagas', pose: 'ep5_puppets/char_bagas_point.png', x: 70, y: 120, scale: 1.16, zIndex: 12, animate: 'idle', warmLight: true },
            { id: 'seller', pose: 'ep6_puppets/char_seller_idle.png', x: 540, y: 150, scale: 1.08, flipX: true, zIndex: 10, animate: 'none', warmLight: true },
          ],
        };

      case 5: // Insert Shot: tangan pucat kaku menyodorkan gelas seng
        return {
          bg: BG.tinMug,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.34]),
          bgX: 0,
          bgY: -10,
          rotDeg: 0,
          fogOpacity: 0.32,
          rain: false,
          marketGlow: 0.85,
          darkness: 0.15,
          chars: [],
        };

      case 6: // Penjual menolak uang & menunjuk tanah
        return {
          bg: BG.warung,
          bgScale: 1.28,
          bgX: 25,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.45,
          rain: false,
          marketGlow: 0.9,
          chars: [
            { id: 'bagas', pose: 'ep5_puppets/char_bagas_idle.png', x: 100, y: 160, scale: 1.05, zIndex: 10, animate: 'idle', warmLight: true },
            { id: 'seller', pose: 'ep6_puppets/char_seller_point.png', x: 510, y: 150, scale: 1.12, flipX: true, zIndex: 12, animate: 'none', warmLight: true },
          ],
        };

      case 7: // Nenek mendadak muncul di sebelah Rina (camera shake)
        return {
          bg: BG.crowd,
          bgScale: 1.28,
          bgX: Math.sin(sf * 1.1) * 7,
          bgY: Math.cos(sf * 1.1) * 5,
          rotDeg: 0,
          fogOpacity: 0.55,
          rain: false,
          marketGlow: 0.8,
          chars: [
            { id: 'nenek', pose: 'ep6_puppets/char_nenek_point.png', x: 60, y: 150, scale: 1.12, zIndex: 14, animate: 'none', warmLight: true },
            { id: 'rina', pose: 'ep5_puppets/char_rina_scared.png', x: 350, y: 150, scale: 1.12, flipX: true, zIndex: 12, animate: 'shiver', warmLight: true },
            { id: 'dito', pose: 'ep5_puppets/char_dito_alert.png', x: 640, y: 200, scale: 0.92, flipX: true, zIndex: 10, animate: 'idle', warmLight: true, isDito: true },
          ],
        };

      case 8: // Extreme Close-up wajah nenek bermata hitam pekat
        return {
          bg: BG.nenekClose,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.38]),
          bgX: Math.sin(sf * 0.7) * 3,
          bgY: -15,
          rotDeg: 0,
          fogOpacity: 0.5,
          rain: false,
          marketGlow: 0.7,
          darkness: 0.25,
          chars: [],
        };

      case 9: // Dito menarik paksa Bagas & Rina mundur
        return {
          bg: BG.entrance,
          bgScale: 1.26,
          bgX: Math.sin(sf * 1.0) * 6,
          bgY: Math.cos(sf * 1.0) * 4,
          rotDeg: 0,
          fogOpacity: 0.58,
          rain: true,
          marketGlow: 0.75,
          chars: [
            { id: 'dito', pose: 'ep5_puppets/char_dito_run.png', x: interpolate(prog, [0, 1], [340, 210]), y: 200, scale: 0.96, flipX: true, zIndex: 14, animate: 'walk', warmLight: true, isDito: true },
            { id: 'rina', pose: 'ep5_puppets/char_rina_run.png', x: interpolate(prog, [0, 1], [150, 30]), y: 210, scale: 0.92, flipX: true, zIndex: 12, animate: 'walk', warmLight: true },
            { id: 'bagas', pose: 'ep5_puppets/char_bagas_scared.png', x: interpolate(prog, [0, 1], [560, 440]), y: 210, scale: 0.92, flipX: true, zIndex: 11, animate: 'shiver', warmLight: true },
          ],
        };

      case 10: // Jalan pulang hilang tertutup pohon tua & kabut hitam
        return {
          bg: BG.deadend,
          bgScale: interpolate(prog, [0, 1], [1.2, 1.34]),
          bgX: 0,
          bgY: -10,
          rotDeg: 0,
          fogOpacity: 0.72,
          rain: true,
          darkness: 0.35,
          headlamp: { angle: -8, sweep: true },
          chars: [
            { id: 'dito', pose: 'ep5_puppets/char_dito_idle.png', x: 350, y: 300, scale: 0.65, zIndex: 12, animate: 'idle', isDito: true },
            { id: 'rina', pose: 'ep5_puppets/char_rina_scared.png', x: 180, y: 310, scale: 0.62, zIndex: 10, animate: 'shiver' },
            { id: 'bagas', pose: 'ep5_puppets/char_bagas_scared.png', x: 520, y: 310, scale: 0.63, zIndex: 10, animate: 'shiver' },
          ],
        };

      case 11: // Pasar mendadak sunyi, para hantu perlahan berbalik (Dutch Angle)
        return {
          bg: BG.crowd,
          bgScale: interpolate(prog, [0, 1], [1.24, 1.34]),
          bgX: 0,
          bgY: 0,
          rotDeg: 3.5,
          fogOpacity: 0.65,
          rain: false,
          marketGlow: 0.65,
          darkness: 0.3,
          chars: [
            { id: 'g1', pose: 'ep6_puppets/char_ghost_rev1.png', x: 60, y: 240, scale: 0.85, zIndex: 11, animate: 'none', warmLight: true },
            { id: 'g2', pose: 'ep6_puppets/char_ghost_rev2.png', x: 310, y: 260, scale: 0.82, zIndex: 10, animate: 'none', warmLight: true },
            { id: 'g3', pose: 'ep6_puppets/char_ghost_rev3.png', x: 550, y: 250, scale: 0.84, zIndex: 11, animate: 'none', warmLight: true },
            { id: 'g4', pose: 'ep6_puppets/char_ghost_rev4.png', x: 740, y: 270, scale: 0.78, zIndex: 9, animate: 'none', warmLight: true },
          ],
        };

      case 12: // SHOCK REVEAL: Full-frame wajah hancur & tubuh tidak utuh menatap
        return {
          bg: BG.stareRev,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.38]),
          bgX: Math.sin(sf * 0.6) * 4,
          bgY: -15,
          rotDeg: -2,
          fogOpacity: 0.55,
          rain: false,
          marketGlow: 0.95,
          darkness: 0.2,
          chars: [],
        };

      case 13: // Tight two-shot Rina panik & Bagas pucat terpaku
        return {
          bg: BG.crowd,
          bgScale: 1.32,
          bgX: -20,
          bgY: -10,
          rotDeg: 0,
          fogOpacity: 0.6,
          rain: false,
          marketGlow: 0.6,
          darkness: 0.28,
          chars: [
            { id: 'rina', pose: 'ep5_puppets/char_rina_scared.png', x: 90, y: 110, scale: 1.22, zIndex: 14, animate: 'shiver', warmLight: true },
            { id: 'bagas', pose: 'ep5_puppets/char_bagas_scared.png', x: 470, y: 120, scale: 1.18, flipX: true, zIndex: 12, animate: 'shiver', warmLight: true },
          ],
        };

      case 14: // Close-up Dito mengingat mitos & pantangan
        return {
          bg: BG.crowd,
          bgScale: interpolate(prog, [0, 1], [1.28, 1.4]),
          bgX: 20,
          bgY: -20,
          rotDeg: 0,
          fogOpacity: 0.62,
          rain: false,
          marketGlow: 0.5,
          darkness: 0.4,
          chars: [
            { id: 'dito', pose: 'ep5_puppets/char_dito_alert.png', x: 250, y: 100, scale: 1.26, zIndex: 14, animate: 'none', warmLight: true, isDito: true },
          ],
        };

      case 15: // Aturan transaksi gaib (Dutch Angle + overlay teks pantangan)
        return {
          bg: BG.warung,
          bgScale: interpolate(prog, [0, 1], [1.24, 1.34]),
          bgX: 0,
          bgY: 0,
          rotDeg: -3,
          fogOpacity: 0.65,
          rain: false,
          marketGlow: 0.75,
          darkness: 0.5,
          chars: [
            { id: 'nenek', pose: 'ep6_puppets/char_nenek_idle.png', x: 300, y: 170, scale: 1.05, opacity: 0.65, blur: 2, zIndex: 8, animate: 'none', warmLight: true },
          ],
        };

      case 16: // Dito merogoh tas mengeluarkan barang berharga
        return {
          bg: BG.crowd,
          bgScale: 1.32,
          bgX: -15,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.58,
          rain: false,
          marketGlow: 0.7,
          darkness: 0.3,
          chars: [
            { id: 'dito', pose: 'ep5_puppets/char_dito_idle.png', x: 260, y: 110, scale: 1.24, zIndex: 14, animate: 'shiver', warmLight: true, isDito: true },
            { id: 'rina', pose: 'ep5_puppets/char_rina_scared.png', x: -20, y: 240, scale: 0.84, blur: 4, zIndex: 8, animate: 'shiver' },
          ],
        };

      case 17: // Insert Shot: jam tangan dilempar ke tanah basah
        return {
          bg: BG.watch,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.34]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.5,
          rain: false,
          marketGlow: 0.8,
          chars: [],
        };

      case 18: // Hembusan angin dingin kencang menerpa, mata terpejam
        return {
          bg: BG.watch,
          bgScale: interpolate(prog, [0, 1], [1.3, 1.48]),
          bgX: Math.sin(sf * 1.8) * 14,
          bgY: Math.cos(sf * 1.8) * 10,
          rotDeg: Math.sin(sf * 0.5) * 2.5,
          fogOpacity: 0.95,
          rain: true,
          windBlast: true,
          darkness: interpolate(prog, [0, 0.7, 1], [0.2, 0.3, 0.95]),
          chars: [],
        };

      case 19: // Semua tenda & cahaya lenyap — kembali ke hutan gelap sunyi
        return {
          bg: BG.forestNight,
          bgScale: interpolate(prog, [0, 1], [1.26, 1.18]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.55,
          rain: false,
          darkness: interpolate(prog, [0, 0.25, 1], [0.95, 0.25, 0.2]),
          chars: [
            { id: 'dito', pose: 'ep5_puppets/char_dito_idle.png', x: 350, y: 310, scale: 0.66, zIndex: 12, animate: 'idle' },
            { id: 'rina', pose: 'ep5_puppets/char_rina_cold.png', x: 180, y: 315, scale: 0.64, zIndex: 10, animate: 'shiver' },
            { id: 'bagas', pose: 'ep5_puppets/char_bagas_scared.png', x: 520, y: 315, scale: 0.65, zIndex: 10, animate: 'idle' },
          ],
        };

      default: // Scene 20: Ending terduduk lemas di hutan dingin & sunyi
        return {
          bg: BG.endingSit,
          bgScale: interpolate(prog, [0, 1], [1.3, 1.18]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.48,
          rain: false,
          darkness: interpolate(prog, [0, 0.75, 1], [0.15, 0.25, 0.75]),
          chars: [],
        };
    }
  };

  const st = getStage(activeScene.id);

  const renderChar = (cfg: CharConfig) => {
    const enter = spring({ frame: sf, fps, config: { damping: 14, stiffness: 80 } });
    const bounce = cfg.animate === 'walk' ? -walkBounce : 0;
    const tilt =
      cfg.animate === 'walk' ? walkTilt : cfg.animate === 'shiver' ? shiverX * 0.55 : 0;
    const sx = (cfg.flipX ? -1 : 1) * cfg.scale;
    const sy = cfg.scale;
    const warmFilter = cfg.warmLight
      ? 'drop-shadow(0 0 18px rgba(255,150,40,0.45)) drop-shadow(18px 24px 14px rgba(0,0,0,0.85))'
      : 'drop-shadow(18px 24px 14px rgba(0,0,0,0.85))';

    return (
      <div
        key={cfg.id}
        style={{
          position: 'absolute',
          left: `${cfg.x + (cfg.animate === 'shiver' ? shiverX : 0)}px`,
          bottom: `${cfg.y}px`,
          zIndex: cfg.zIndex ?? 10,
          opacity: (cfg.opacity ?? 1) * interpolate(enter, [0, 1], [0.75, 1]),
          filter: `${warmFilter}${cfg.blur ? ` blur(${cfg.blur}px)` : ''}`,
          transform: `translateY(${bounce}px) rotate(${tilt}deg) scale(${sx}, ${sy})`,
          transformOrigin: 'bottom center',
        }}
      >
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <Img src={staticFile(cfg.pose)} style={{ height: '560px', width: 'auto', display: 'block' }} />
          {cfg.isDito && st.headlamp && (
            <>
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
      {/* ----------------- AUDIO & SFX SEIMBANG ----------------- */}
      <Audio src={staticFile(EP6_AUDIO_FILE)} volume={1.0} />
      <Audio src={staticFile('sfx/ambience_mountain_storm.mp3')} volume={windVolume} loop />

      {/* Suara pasar gaib aktif Scene 1-10, lalu mati mendadak di Scene 11 saat pasar sunyi */}
      <Sequence from={0} durationInFrames={scene11Start}>
        <Audio src={staticFile('sfx/ghostly_bazaar_crowd.mp3')} volume={0.09} loop />
      </Sequence>

      {/* ----------------- LAYER 1: BACKGROUND (ANTI-BOCOR PUTIH) ----------------- */}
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
            transform: 'scale(1.04)',
          }}
        />
      </AbsoluteFill>

      {/* ----------------- LAYER 2: CAHAYA API & LAMPU PASAR MENYALA ----------------- */}
      {st.marketGlow && st.marketGlow > 0 && (
        <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 6 }}>
          <div
            style={{
              position: 'absolute',
              top: '28%',
              left: '10%',
              width: '80%',
              height: '45%',
              background:
                'radial-gradient(ellipse at center, rgba(255,215,110,0.75) 0%, rgba(255,125,20,0.45) 40%, rgba(255,60,0,0.12) 70%, transparent 85%)',
              mixBlendMode: 'screen',
              opacity: Math.min(1, st.marketGlow * 0.75 * fireFlicker),
              filter: 'blur(22px)',
              transform: `scale(${0.96 + fireFlicker * 0.08})`,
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
          opacity: st.fogOpacity * 0.55,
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
              'linear-gradient(90deg, transparent, rgba(205,215,235,0.52), transparent, rgba(205,215,235,0.42), transparent)',
            filter: 'blur(26px)',
          }}
        />
      </div>

      {/* ----------------- LAYER 4: KARAKTER 2.5D PUPPET ----------------- */}
      <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 10 }}>
        {st.chars.map((c) => renderChar(c))}
      </AbsoluteFill>

      {/* ----------------- LAYER 5: KABUT DEPAN & GERIMIS / WIND BLAST ----------------- */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateX(${fogX2}px)`,
          opacity: st.fogOpacity * (st.windBlast ? 0.95 : 0.65),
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
              'linear-gradient(90deg, transparent, rgba(235,242,255,0.55), transparent, rgba(215,225,245,0.45), transparent)',
            filter: st.windBlast ? 'blur(12px)' : 'blur(24px)',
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
          backgroundColor: `rgba(3, 5, 10, ${st.darkness ?? 0.14})`,
          boxShadow: 'inset 0 0 180px rgba(0,0,0,0.88)',
          pointerEvents: 'none',
          zIndex: 25,
        }}
      />

      {/* ----------------- OVERLAY KHUSUS ----------------- */}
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
            ATURAN PASAR SETAN
          </div>
          <div
            style={{
              color: '#ffffff',
              fontSize: '26px',
              marginTop: '10px',
              fontFamily: 'Georgia, serif',
            }}
          >
            &quot;Tinggalkan barang berharga sebagai pengganti.&quot;
          </div>
        </div>
      )}

      {activeScene.id === 20 && prog > 0.65 && (
        <div
          style={{
            position: 'absolute',
            top: '42%',
            left: '60px',
            right: '60px',
            textAlign: 'center',
            opacity: interpolate(prog, [0.65, 0.85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            zIndex: 45,
          }}
        >
          <div
            style={{
              color: '#ffbe55',
              fontSize: '52px',
              fontFamily: 'Georgia, serif',
              fontWeight: 900,
              letterSpacing: '4px',
              textShadow: '0 0 30px rgba(255,150,30,0.8)',
            }}
          >
            BERSAMBUNG KE PART 3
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
          CREEPYPASTA • EP. 06
        </div>
        <div
          style={{
            color: '#ffffff',
            fontSize: '58px',
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontWeight: 900,
            letterSpacing: '2px',
            lineHeight: 1.15,
            textShadow: '0 6px 20px rgba(0,0,0,0.95)',
          }}
        >
          TRANSAKSI DI PASAR SETAN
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
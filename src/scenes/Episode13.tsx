import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Loop,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { EP13_AUDIO_FILE, sceneDataEp13 } from './sceneDataEp13';
import { subtitlesEp13 } from './subtitlesEp13';

const BG = {
  campDay: 'ep13_puppets/bg_ranca_upas_camp_day.mp4',
  fenceDusk: 'ep13_puppets/bg_deer_fence_dusk.jpeg',
  bonfire: 'ep13_puppets/bg_camp_bonfire_night.mp4',
  radio: 'ep13_puppets/bg_insert_radio_night.jpeg',
  fenceNight: 'ep13_puppets/bg_deer_fence_night.jpeg',
  giantTree: 'ep13_puppets/bg_giant_tree_lowangle.jpeg',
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
  animate?: 'walk' | 'shiver' | 'idle' | 'float' | 'none';
}

interface StageConfig {
  bg: string;
  bgScale: number;
  bgX: number;
  bgY: number;
  rotDeg: number;
  fogOpacity: number;
  darkness?: number;
  chars: CharConfig[];
}

const TRANSITION_FRAMES = 12;

export const Episode13: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeSub = subtitlesEp13.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec + 0.15
  );

  const titleOpacity = interpolate(frame, [0, 20, 190, 225], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeIdx = sceneDataEp13.findIndex(
    (s) => currentSec >= s.startSec && currentSec < s.endSec
  );
  const currentIdx = activeIdx >= 0 ? activeIdx : sceneDataEp13.length - 1;
  const activeScene = sceneDataEp13[currentIdx];
  const prevScene = currentIdx > 0 ? sceneDataEp13[currentIdx - 1] : null;

  const sceneStartFrame = Math.round(activeScene.startSec * fps);
  const sfCurrent = Math.max(0, frame - sceneStartFrame);
  const isTransitioning = prevScene !== null && sfCurrent < TRANSITION_FRAMES;
  const fadeInOpacity = isTransitioning
    ? interpolate(sfCurrent, [0, TRANSITION_FRAMES], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;

  const fogX1 = Math.sin(frame * 0.012) * 140 - 120;
  const fogX2 = Math.cos(frame * 0.016) * 180 - 160;
  const fogY3 = Math.sin(frame * 0.01) * 35;

  const getStage = (id: number, prog: number): StageConfig => {
    switch (id) {
      case 1: // Camping perpisahan SMP 1998 di Ranca Upas
        return {
          bg: BG.campDay,
          bgScale: interpolate(prog, [0, 1], [1.1, 1.16]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.3,
          darkness: 0.06,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 130, y: 175, scale: 0.68, zIndex: 12, animate: 'idle' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 355, y: 180, scale: 0.68, zIndex: 11, animate: 'idle' },
            { id: 'sunanto', pose: 'ep13_puppets/char_sunanto_idle.png', x: 580, y: 185, scale: 0.68, flipX: true, zIndex: 10, animate: 'idle' },
          ],
        };
      case 2: // Modal tenda pinjaman sekolah, kopi, radio kecil
        return {
          bg: BG.campDay,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.2]),
          bgX: -10,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.3,
          darkness: 0.06,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 205, y: 175, scale: 0.72, zIndex: 12, animate: 'idle' },
            { id: 'doni', pose: 'ep13_puppets/char_doni_scared.png', x: 470, y: 175, scale: 0.72, zIndex: 11, animate: 'idle' },
          ],
        };
      case 3: // REVISI 1: Semua 6 teman tampil saat nama mereka disebut (Des, Hendra, Doni, Sunanto, Jejen, Dozer)
        return {
          bg: BG.campDay,
          bgScale: 1.12,
          bgX: interpolate(prog, [0, 1], [-12, 12]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.34,
          darkness: 0.08,
          chars: [
            { id: 'jejen', pose: 'ep13_puppets/char_jejen_idle.png', x: 30, y: 205, scale: 0.56, zIndex: 10, animate: 'idle' },
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 170, y: 175, scale: 0.62, zIndex: 12, animate: 'idle' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 325, y: 175, scale: 0.62, zIndex: 12, animate: 'idle' },
            { id: 'doni', pose: 'ep13_puppets/char_doni_scared.png', x: 485, y: 185, scale: 0.6, zIndex: 11, animate: 'idle' },
            { id: 'sunanto', pose: 'ep13_puppets/char_sunanto_idle.png', x: 630, y: 175, scale: 0.62, flipX: true, zIndex: 12, animate: 'idle' },
            { id: 'dozer', pose: 'ep13_puppets/char_dozer_idle.png', x: 775, y: 200, scale: 0.58, zIndex: 10, animate: 'idle' },
          ],
        };
      case 4: // REVISI 2: Skala manusia 1:1 terhadap pagar & rusa
        return {
          bg: BG.fenceDusk,
          bgScale: interpolate(prog, [0, 1], [1.12, 1.18]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.42,
          darkness: 0.12,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 115, y: 55, scale: 1.08, zIndex: 12, animate: 'idle' },
            { id: 'sunanto', pose: 'ep13_puppets/char_sunanto_idle.png', x: 455, y: 60, scale: 1.08, zIndex: 11, animate: 'idle' },
          ],
        };
      case 5: // Sorenya Sunanto iseng niru-niru suara rusa (skala 1:1)
        return {
          bg: BG.fenceDusk,
          bgScale: 1.18,
          bgX: interpolate(prog, [0, 1], [-10, 10]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.45,
          darkness: 0.14,
          chars: [
            { id: 'sunanto', pose: 'ep13_puppets/char_sunanto_idle.png', x: 165, y: 55, scale: 1.12, zIndex: 12, animate: 'idle' },
            { id: 'doni', pose: 'ep13_puppets/char_doni_scared.png', x: 475, y: 55, scale: 1.12, flipX: true, zIndex: 11, animate: 'idle' },
          ],
        };
      case 6: // Doni ngelempar batu kena kepala rusa (skala 1:1 + Camera Shake)
        return {
          bg: BG.fenceDusk,
          bgScale: 1.22,
          bgX: Math.sin(frame * 0.55) * 4.5,
          bgY: Math.cos(frame * 0.55) * 4.0,
          rotDeg: 0,
          fogOpacity: 0.48,
          darkness: 0.16,
          chars: [
            { id: 'sunanto', pose: 'ep13_puppets/char_sunanto_idle.png', x: 135, y: 55, scale: 1.12, zIndex: 11, animate: 'idle' },
            { id: 'doni', pose: 'ep13_puppets/char_doni_scared.png', x: 465, y: 55, scale: 1.15, flipX: true, zIndex: 12, animate: 'shiver' },
          ],
        };
      case 7: // REVISI 3: Semua 6 teman duduk melingkari api unggun dengar Nightmare Side
        return {
          bg: BG.bonfire,
          bgScale: interpolate(prog, [0, 1], [1.08, 1.14]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.48,
          darkness: 0.14,
          chars: [
            { id: 'jejen_sit', pose: 'ep13_puppets/char_jejen_sit.png', x: 35, y: 270, scale: 0.5, zIndex: 10, animate: 'idle' },
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 155, y: 200, scale: 0.56, zIndex: 12, animate: 'idle' },
            { id: 'doni_sit', pose: 'ep13_puppets/char_doni_sit.png', x: 290, y: 145, scale: 0.58, zIndex: 13, animate: 'idle' },
            { id: 'sunanto_sit', pose: 'ep13_puppets/char_sunanto_sit.png', x: 525, y: 145, scale: 0.58, zIndex: 13, animate: 'idle' },
            { id: 'hendra_sit', pose: 'ep13_puppets/char_hendra_sit.png', x: 660, y: 205, scale: 0.56, zIndex: 12, animate: 'idle' },
            { id: 'dozer_sit', pose: 'ep13_puppets/char_dozer_sit.png', x: 785, y: 270, scale: 0.5, zIndex: 10, animate: 'idle' },
          ],
        };
      case 8: // Pure insert shot: cerita radio persis spot Ranca Upas
        return {
          bg: BG.radio,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.28]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.45,
          darkness: 0.16,
          chars: [],
        };
      case 9: // Pure insert shot: radio tiba-tiba kelempar sendiri ke belakang tenda
        return {
          bg: BG.radio,
          bgScale: 1.28,
          bgX: interpolate(prog, [0, 0.4, 1], [0, 35, 28]) + Math.sin(frame * 0.6) * 4,
          bgY: interpolate(prog, [0, 0.4, 1], [0, -25, -18]),
          rotDeg: interpolate(prog, [0, 0.4, 1], [0, 4.5, 3.2]),
          fogOpacity: 0.52,
          darkness: 0.2,
          chars: [],
        };
      case 10: // Hendra nyeletuk "Pocong!" di api unggun (posisi duduk)
        return {
          bg: BG.bonfire,
          bgScale: interpolate(prog, [0, 1], [1.12, 1.18]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.54,
          darkness: 0.18,
          chars: [
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 130, y: 200, scale: 0.58, zIndex: 12, animate: 'idle' },
            { id: 'doni_sit', pose: 'ep13_puppets/char_doni_sit.png', x: 280, y: 150, scale: 0.58, zIndex: 13, animate: 'shiver' },
            { id: 'sunanto_sit', pose: 'ep13_puppets/char_sunanto_sit.png', x: 520, y: 150, scale: 0.58, zIndex: 13, animate: 'idle' },
            { id: 'hendra_sit', pose: 'ep13_puppets/char_hendra_sit.png', x: 665, y: 205, scale: 0.58, zIndex: 12, animate: 'idle' },
          ],
        };
      case 11: // REVISI 4: Pocong muka hitam gosong lebih tinggi & besar di belakang punggung Doni
        return {
          bg: BG.fenceNight,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.24]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.4,
          fogOpacity: 0.66,
          darkness: 0.22,
          chars: [
            { id: 'doni', pose: 'ep13_puppets/char_doni_scared.png', x: 185, y: 110, scale: 0.96, zIndex: 12, animate: 'shiver' },
            { id: 'pocong', pose: 'ep13_puppets/ent_pocong_burnt.png', x: 430, y: 125, scale: 1.24, opacity: 0.95, zIndex: 11, animate: 'float' },
          ],
        };
      case 12: // Panik masuk tenda, sebagian keluar lagi duduk di api unggun
        return {
          bg: BG.bonfire,
          bgScale: interpolate(prog, [0, 1], [1.1, 1.16]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.56,
          darkness: 0.18,
          chars: [
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 145, y: 195, scale: 0.58, zIndex: 12, animate: 'shiver' },
            { id: 'sunanto_sit', pose: 'ep13_puppets/char_sunanto_sit.png', x: 485, y: 150, scale: 0.58, zIndex: 13, animate: 'idle' },
            { id: 'hendra_sit', pose: 'ep13_puppets/char_hendra_sit.png', x: 655, y: 200, scale: 0.58, zIndex: 12, animate: 'idle' },
          ],
        };
      case 13: // REVISI 4: Pocong raksasa setinggi truk jauh lebih tinggi & masif!
        return {
          bg: BG.giantTree,
          bgScale: interpolate(prog, [0, 1], [1.1, 1.18]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.72,
          darkness: 0.24,
          chars: [
            { id: 'pocong_giant', pose: 'ep13_puppets/ent_pocong_burnt.png', x: 225, y: 125, scale: 2.85, opacity: 0.96, zIndex: 11, animate: 'float' },
            { id: 'rusa', pose: 'ep13_puppets/ent_rusa_redeye.png', x: 565, y: 155, scale: 0.78, zIndex: 12, animate: 'none' },
          ],
        };
      case 14: // Rusa diam mematung menatap mata merah di sebelah pocong raksasa (Dutch Angle)
        return {
          bg: BG.giantTree,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.24]),
          bgX: -12,
          bgY: 0,
          rotDeg: -2.2,
          fogOpacity: 0.74,
          darkness: 0.26,
          chars: [
            { id: 'pocong_giant', pose: 'ep13_puppets/ent_pocong_burnt.png', x: 195, y: 120, scale: 2.95, opacity: 0.95, zIndex: 11, animate: 'float' },
            { id: 'rusa', pose: 'ep13_puppets/ent_rusa_redeye.png', x: 535, y: 150, scale: 0.86, zIndex: 12, animate: 'none' },
          ],
        };
      case 15: // Pocong raksasa melompat ke atas pohon & menyusut, rusa menggantikan posisinya
        return {
          bg: BG.giantTree,
          bgScale: 1.14,
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.7,
          darkness: 0.24,
          chars: [
            {
              id: 'pocong_tree',
              pose: 'ep13_puppets/ent_pocong_burnt.png',
              x: interpolate(prog, [0, 1], [235, 310]),
              y: interpolate(prog, [0, 0.55, 1], [125, 1080, 1140]),
              scale: interpolate(prog, [0, 0.55, 1], [2.75, 0.62, 0.56]),
              opacity: 0.92,
              zIndex: 11,
              animate: 'float',
            },
            {
              id: 'rusa_replace',
              pose: 'ep13_puppets/ent_rusa_redeye.png',
              x: interpolate(prog, [0, 1], [540, 360]),
              y: 155,
              scale: 0.82,
              zIndex: 12,
              animate: 'none',
            },
          ],
        };
      case 16: // Hendra nantangin turun, sosok melayang turun berasap
        return {
          bg: BG.fenceNight,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.22]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.76,
          darkness: 0.24,
          chars: [
            {
              id: 'pocong_drop',
              pose: 'ep13_puppets/ent_pocong_burnt.png',
              x: 205,
              y: interpolate(prog, [0, 1], [540, 145]),
              scale: 1.18,
              opacity: interpolate(prog, [0, 0.7, 1], [0.88, 0.75, 0.35]),
              blur: interpolate(prog, [0, 1], [1, 4]),
              zIndex: 11,
              animate: 'float',
            },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 525, y: 120, scale: 0.96, zIndex: 12, animate: 'none' },
          ],
        };
      case 17: // Asap sosok masuk ke tubuh Doni di sebelah Hendra (Camera Shake)
        return {
          bg: BG.fenceNight,
          bgScale: 1.22,
          bgX: Math.sin(frame * 0.6) * 4.5,
          bgY: Math.cos(frame * 0.6) * 4.5,
          rotDeg: Math.sin(frame * 0.25) * 1.4,
          fogOpacity: 0.78,
          darkness: 0.26,
          chars: [
            { id: 'doni_poss', pose: 'ep13_puppets/char_doni_possessed.png', x: 165, y: 120, scale: 0.98, flipX: true, zIndex: 12, animate: 'shiver' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 525, y: 120, scale: 0.96, zIndex: 11, animate: 'none' },
          ],
        };
      case 18: // Doni melabrak Hendra dengan suara sesak parau (Dutch Angle)
        return {
          bg: BG.fenceNight,
          bgScale: interpolate(prog, [0, 1], [1.2, 1.3]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.6,
          fogOpacity: 0.76,
          darkness: 0.28,
          chars: [
            { id: 'doni_poss', pose: 'ep13_puppets/char_doni_possessed.png', x: 185, y: 115, scale: 1.02, flipX: true, zIndex: 13, animate: 'shiver' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 515, y: 120, scale: 0.98, zIndex: 12, animate: 'none' },
          ],
        };
      case 19: // Hendra baca doa sampai sosok keluar & Doni jatuh
        return {
          bg: BG.fenceNight,
          bgScale: 1.22,
          bgX: 10,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.72,
          darkness: 0.24,
          chars: [
            { id: 'doni', pose: 'ep13_puppets/char_doni_scared.png', x: 155, y: 85, scale: 0.92, zIndex: 11, animate: 'shiver' },
            { id: 'hendra_doa', pose: 'ep13_puppets/char_hendra_doa.png', x: 485, y: 115, scale: 1.02, zIndex: 13, animate: 'none' },
          ],
        };
      default: // Scene 20: Cliffhanger tamu tengah malam di api unggun (semua duduk)
        return {
          bg: BG.bonfire,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.08]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.68,
          darkness: interpolate(prog, [0, 0.7, 1], [0.18, 0.34, 0.88]),
          chars: [
            { id: 'jejen_sit', pose: 'ep13_puppets/char_jejen_sit.png', x: 35, y: 270, scale: 0.5, zIndex: 10, animate: 'shiver' },
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 155, y: 200, scale: 0.56, zIndex: 12, animate: 'shiver' },
            { id: 'doni_sit', pose: 'ep13_puppets/char_doni_sit.png', x: 290, y: 145, scale: 0.58, zIndex: 13, animate: 'shiver' },
            { id: 'sunanto_sit', pose: 'ep13_puppets/char_sunanto_sit.png', x: 525, y: 145, scale: 0.58, zIndex: 13, animate: 'shiver' },
            { id: 'hendra_sit', pose: 'ep13_puppets/char_hendra_sit.png', x: 660, y: 205, scale: 0.56, zIndex: 12, animate: 'idle' },
            { id: 'dozer_sit', pose: 'ep13_puppets/char_dozer_sit.png', x: 785, y: 270, scale: 0.5, zIndex: 10, animate: 'shiver' },
          ],
        };
    }
  };

  const renderSceneLayer = (
    sceneItem: (typeof sceneDataEp13)[number],
    layerOpacity: number,
    zLayer: number
  ) => {
    const sStart = Math.round(sceneItem.startSec * fps);
    const sEnd = Math.round(sceneItem.endSec * fps);
    const sf = Math.max(0, frame - sStart);
    const dur = Math.max(1, sEnd - sStart);
    const prog = Math.min(1, sf / dur);
    const st = getStage(sceneItem.id, prog);
    const isVideoBg = st.bg.toLowerCase().endsWith('.mp4');

    const stepF = Math.floor(sf / 4) * 4;
    const walkBounce = Math.abs(Math.sin(stepF * 0.24)) * 9;
    const walkTilt = Math.sin(stepF * 0.16) * 2.0;
    const shiverX = Math.sin(stepF * 2.0) * 3.5;
    const floatY = Math.sin(sf * 0.09) * 8;

    return (
      <AbsoluteFill style={{ opacity: layerOpacity, zIndex: zLayer }}>
        <AbsoluteFill
          style={{
            overflow: 'hidden',
            transform: `scale(${st.bgScale}) translate(${st.bgX}px, ${st.bgY}px) rotate(${st.rotDeg}deg)`,
          }}
        >
          {isVideoBg ? (
            <Loop durationInFrames={150}>
              <OffthreadVideo
                src={staticFile(st.bg)}
                muted
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transform: 'scale(1.04)',
                }}
              />
            </Loop>
          ) : (
            <Img
              src={staticFile(st.bg)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: 'scale(1.04)',
              }}
            />
          )}
        </AbsoluteFill>

        <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 10 }}>
          {st.chars.map((cfg) => {
            const enter = spring({ frame: sf, fps, config: { damping: 16, stiffness: 90 } });
            const bounce =
              cfg.animate === 'walk'
                ? -walkBounce
                : cfg.animate === 'float'
                ? floatY
                : 0;
            const tilt =
              cfg.animate === 'walk'
                ? walkTilt
                : cfg.animate === 'shiver'
                ? shiverX * 0.5
                : 0;
            const sx = (cfg.flipX ? -1 : 1) * cfg.scale;
            const sy = cfg.scale;

            return (
              <div
                key={`${sceneItem.id}-${cfg.id}`}
                style={{
                  position: 'absolute',
                  left: `${cfg.x + (cfg.animate === 'shiver' ? shiverX : 0)}px`,
                  bottom: `${cfg.y}px`,
                  zIndex: cfg.zIndex ?? 10,
                  opacity: (cfg.opacity ?? 1) * interpolate(enter, [0, 1], [0.85, 1]),
                  filter: `drop-shadow(12px 18px 10px rgba(0,0,0,0.82))${cfg.blur ? ` blur(${cfg.blur}px)` : ''}`,
                  transform: `translateY(${bounce}px) rotate(${tilt}deg) scale(${sx}, ${sy})`,
                  transformOrigin: 'bottom center',
                }}
              >
                <Img
                  src={staticFile(cfg.pose)}
                  style={{ height: '560px', width: 'auto', display: 'block' }}
                />
              </div>
            );
          })}
        </AbsoluteFill>

        <AbsoluteFill
          style={{
            backgroundColor: `rgba(3, 5, 10, ${st.darkness ?? 0.12})`,
            pointerEvents: 'none',
            zIndex: 15,
          }}
        />
      </AbsoluteFill>
    );
  };

  const activeEndFrame = Math.round(activeScene.endSec * fps);
  const activeProg = Math.min(1, sfCurrent / Math.max(1, activeEndFrame - sceneStartFrame));
  const activeStageForFog = getStage(activeScene.id, activeProg);

  return (
    <AbsoluteFill style={{ backgroundColor: '#040609', overflow: 'hidden' }}>
      <Audio src={staticFile(EP13_AUDIO_FILE)} volume={1.0} />
      <Audio src={staticFile('sfx/ep13_master_sfx.mp3')} volume={0.42} />

      {isTransitioning && prevScene && renderSceneLayer(prevScene, 1, 1)}
      {renderSceneLayer(activeScene, fadeInOpacity, 2)}

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${fogX1}px, ${fogY3}px)`,
          opacity: activeStageForFog.fogOpacity * 0.4,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          zIndex: 18,
        }}
      >
        <div
          style={{
            width: '1600px',
            height: '1920px',
            background:
              'radial-gradient(ellipse 65% 32% at 35% 42%, rgba(215,225,240,0.42) 0%, transparent 72%), radial-gradient(ellipse 70% 28% at 72% 65%, rgba(205,218,235,0.34) 0%, transparent 75%)',
            filter: 'blur(42px)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${fogX2}px, ${-fogY3}px)`,
          opacity: activeStageForFog.fogOpacity * 0.45,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          zIndex: 20,
        }}
      >
        <div
          style={{
            width: '1600px',
            height: '1920px',
            background:
              'radial-gradient(ellipse 75% 24% at 48% 78%, rgba(225,235,248,0.45) 0%, transparent 70%), radial-gradient(ellipse 60% 22% at 25% 58%, rgba(215,228,245,0.3) 0%, transparent 72%)',
            filter: 'blur(38px)',
          }}
        />
      </div>

      <AbsoluteFill
        style={{
          boxShadow: 'inset 0 0 180px rgba(0,0,0,0.88)',
          pointerEvents: 'none',
          zIndex: 25,
        }}
      />

      {activeScene.id === 20 && activeProg > 0.7 && (
        <div
          style={{
            position: 'absolute',
            top: '43%',
            left: '60px',
            right: '60px',
            textAlign: 'center',
            opacity: interpolate(activeProg, [0.7, 0.9], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            zIndex: 45,
          }}
        >
          <div
            style={{
              color: '#ffbe55',
              fontSize: '50px',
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
          CREEPYPASTA • EP. 13
        </div>
        <div
          style={{
            color: '#ffffff',
            fontSize: '50px',
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontWeight: 900,
            letterSpacing: '1px',
            lineHeight: 1.15,
            textShadow: '0 6px 20px rgba(0,0,0,0.95)',
          }}
        >
          TEROR RANCA UPAS 1998
        </div>
      </div>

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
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
import { EP14_AUDIO_FILE, sceneDataEp14 } from './sceneDataEp14';
import { subtitlesEp14 } from './subtitlesEp14';

const BG = {
  bonfire: 'ep13_puppets/bg_camp_bonfire_night.mp4',
  fenceNight: 'ep13_puppets/bg_deer_fence_night.jpeg',
  warung: 'ep14_puppets/bg_warung_ranca_night.jpeg',
  tentShadow: 'ep14_puppets/bg_inside_tent_shadow.jpeg',
  stream: 'ep14_puppets/bg_stream_crossing_night.jpeg',
  guardPost: 'ep14_puppets/bg_guard_post_night.jpeg',
  rawMeat: 'ep14_puppets/bg_insert_raw_meat.jpeg',
  eatingMeat: 'ep14_puppets/bg_strangers_eating_meat.jpeg',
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

export const Episode14: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeSub = subtitlesEp14.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec + 0.15
  );

  const titleOpacity = interpolate(frame, [0, 20, 190, 225], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeIdx = sceneDataEp14.findIndex(
    (s) => currentSec >= s.startSec && currentSec < s.endSec
  );
  const currentIdx = activeIdx >= 0 ? activeIdx : sceneDataEp14.length - 1;
  const activeScene = sceneDataEp14[currentIdx];
  const prevScene = currentIdx > 0 ? sceneDataEp14[currentIdx - 1] : null;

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
      case 1: // Suasana camp mencekam habis Doni pingsan
        return {
          bg: BG.bonfire,
          bgScale: interpolate(prog, [0, 1], [1.08, 1.14]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.56,
          darkness: 0.18,
          chars: [
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 135, y: 195, scale: 0.58, zIndex: 12, animate: 'shiver' },
            { id: 'doni_sit', pose: 'ep13_puppets/char_doni_sit.png', x: 295, y: 145, scale: 0.58, zIndex: 13, animate: 'shiver' },
            { id: 'sunanto_sit', pose: 'ep13_puppets/char_sunanto_sit.png', x: 520, y: 145, scale: 0.58, zIndex: 13, animate: 'idle' },
            { id: 'hendra_sit', pose: 'ep13_puppets/char_hendra_sit.png', x: 665, y: 195, scale: 0.58, zIndex: 12, animate: 'idle' },
          ],
        };
      case 2: // Des, Willy, Jejen ke warung beli kopi & rokok
        return {
          bg: BG.warung,
          bgScale: interpolate(prog, [0, 1], [1.1, 1.16]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.42,
          darkness: 0.14,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 95, y: 120, scale: 0.92, zIndex: 12, animate: 'idle' },
            { id: 'willy', pose: 'ep14_puppets/char_willy_idle.png', x: 270, y: 125, scale: 0.9, zIndex: 11, animate: 'idle' },
            { id: 'jejen', pose: 'ep13_puppets/char_jejen_idle.png', x: 445, y: 125, scale: 0.9, zIndex: 10, animate: 'idle' },
          ],
        };
      case 3: // Bapak warung paham tempat ujung dekat penangkaran rusa emang serem
        return {
          bg: BG.warung,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.22]),
          bgX: -10,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.44,
          darkness: 0.16,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 95, y: 115, scale: 0.94, zIndex: 11, animate: 'idle' },
            { id: 'willy', pose: 'ep14_puppets/char_willy_idle.png', x: 265, y: 120, scale: 0.92, zIndex: 10, animate: 'idle' },
            { id: 'bapak', pose: 'ep14_puppets/char_bapak_warung.png', x: 565, y: 110, scale: 0.98, zIndex: 13, animate: 'idle' },
          ],
        };
      case 4: // Bapak warung wanti-wanti jangan sompral & jaga omongan
        return {
          bg: BG.warung,
          bgScale: 1.24,
          bgX: -18,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.46,
          darkness: 0.18,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 110, y: 110, scale: 0.96, zIndex: 11, animate: 'none' },
            { id: 'bapak', pose: 'ep14_puppets/char_bapak_warung.png', x: 525, y: 105, scale: 1.06, zIndex: 13, animate: 'idle' },
          ],
        };
      case 5: // Balik ke tenda jam 11 malam, ngobrolin hal horor di api unggun
        return {
          bg: BG.bonfire,
          bgScale: interpolate(prog, [0, 1], [1.08, 1.14]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.54,
          darkness: 0.16,
          chars: [
            { id: 'jejen_sit', pose: 'ep13_puppets/char_jejen_sit.png', x: 35, y: 270, scale: 0.5, zIndex: 10, animate: 'idle' },
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 155, y: 200, scale: 0.56, zIndex: 12, animate: 'idle' },
            { id: 'doni_sit', pose: 'ep13_puppets/char_doni_sit.png', x: 290, y: 145, scale: 0.58, zIndex: 13, animate: 'idle' },
            { id: 'sunanto_sit', pose: 'ep13_puppets/char_sunanto_sit.png', x: 525, y: 145, scale: 0.58, zIndex: 13, animate: 'idle' },
            { id: 'hendra_sit', pose: 'ep13_puppets/char_hendra_sit.png', x: 660, y: 205, scale: 0.56, zIndex: 12, animate: 'idle' },
            { id: 'dozer_sit', pose: 'ep13_puppets/char_dozer_sit.png', x: 785, y: 270, scale: 0.5, zIndex: 10, animate: 'idle' },
          ],
        };
      case 6: // Hendra iseng ajak main jelangkung, semua nolak keras
        return {
          bg: BG.bonfire,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.2]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.58,
          darkness: 0.18,
          chars: [
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 140, y: 195, scale: 0.58, zIndex: 12, animate: 'idle' },
            { id: 'doni_sit', pose: 'ep13_puppets/char_doni_sit.png', x: 290, y: 145, scale: 0.58, zIndex: 13, animate: 'shiver' },
            { id: 'sunanto_sit', pose: 'ep13_puppets/char_sunanto_sit.png', x: 525, y: 145, scale: 0.58, zIndex: 13, animate: 'idle' },
            { id: 'hendra_sit', pose: 'ep13_puppets/char_hendra_sit.png', x: 660, y: 195, scale: 0.58, zIndex: 12, animate: 'idle' },
          ],
        };
      case 7: // Hendra bisik pocong balik lagi, Des langsung lompat ke tengah (Camera Shake)
        return {
          bg: BG.bonfire,
          bgScale: 1.16,
          bgX: Math.sin(frame * 0.55) * 4.0,
          bgY: Math.cos(frame * 0.55) * 3.5,
          rotDeg: 0,
          fogOpacity: 0.64,
          darkness: 0.22,
          chars: [
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: interpolate(prog, [0, 0.5, 1], [120, 320, 340]), y: 165, scale: 0.58, zIndex: 14, animate: 'shiver' },
            { id: 'doni_sit', pose: 'ep13_puppets/char_doni_sit.png', x: 255, y: 145, scale: 0.58, zIndex: 12, animate: 'shiver' },
            { id: 'sunanto_sit', pose: 'ep13_puppets/char_sunanto_sit.png', x: 535, y: 145, scale: 0.58, zIndex: 12, animate: 'shiver' },
            { id: 'hendra_sit', pose: 'ep13_puppets/char_hendra_sit.png', x: 675, y: 195, scale: 0.58, zIndex: 11, animate: 'idle' },
          ],
        };
      case 8: // Sosok pocong di balik pohon dengan kain putih menutupi mukanya (Dutch Angle)
        return {
          bg: BG.fenceNight,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.26]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.4,
          fogOpacity: 0.72,
          darkness: 0.24,
          chars: [
            { id: 'pocong_cov', pose: 'ep14_puppets/ent_pocong_covered.png', x: 355, y: 135, scale: 1.28, opacity: 0.94, zIndex: 12, animate: 'float' },
          ],
        };
      case 9: // Di dalam tenda Willy main senter bikin bayangan
        return {
          bg: BG.tentShadow,
          bgScale: interpolate(prog, [0, 1], [1.1, 1.18]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.24,
          darkness: 0.16,
          chars: [],
        };
      case 10: // Muncul bayangan pocong asli di dinding tenda (Camera Shake)
        return {
          bg: BG.tentShadow,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.32]),
          bgX: Math.sin(frame * 0.55) * 4.5,
          bgY: Math.cos(frame * 0.55) * 4.0,
          rotDeg: -2.2,
          fogOpacity: 0.3,
          darkness: 0.2,
          chars: [],
        };
      case 11: // Jam 00.30 malam mutusin lapor ke pos penjagaan
        return {
          bg: BG.bonfire,
          bgScale: interpolate(prog, [0, 1], [1.1, 1.16]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.6,
          darkness: 0.2,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 110, y: 175, scale: 0.68, zIndex: 12, animate: 'idle' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 330, y: 175, scale: 0.68, zIndex: 12, animate: 'idle' },
            { id: 'sunanto', pose: 'ep13_puppets/char_sunanto_idle.png', x: 530, y: 180, scale: 0.66, flipX: true, zIndex: 11, animate: 'idle' },
            { id: 'jejen', pose: 'ep13_puppets/char_jejen_idle.png', x: 710, y: 185, scale: 0.64, flipX: true, zIndex: 10, animate: 'idle' },
          ],
        };
      case 12: // Tiga pendaki asing turun dari arah atas menyeberangi sungai kecil
        return {
          bg: BG.stream,
          bgScale: interpolate(prog, [0, 1], [1.12, 1.2]),
          bgX: interpolate(prog, [0, 1], [-10, 10]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.68,
          darkness: 0.22,
          chars: [
            { id: 'stranger3_bg', pose: 'ep14_puppets/char_stranger1_walk.png', x: interpolate(prog, [0, 1], [160, 210]), y: 315, scale: 0.62, opacity: 0.72, blur: 1.5, zIndex: 10, animate: 'walk' },
            { id: 'stranger2_walk', pose: 'ep14_puppets/char_stranger2_walk.png', x: interpolate(prog, [0, 1], [295, 360]), y: 225, scale: 0.78, opacity: 0.9, zIndex: 11, animate: 'walk' },
            { id: 'stranger1_walk', pose: 'ep14_puppets/char_stranger1_walk.png', x: interpolate(prog, [0, 1], [450, 535]), y: 135, scale: 0.92, zIndex: 12, animate: 'walk' },
          ],
        };
      case 13: // Tiga pendaki asing duduk santai di api unggun sambil ngopi
        return {
          bg: BG.bonfire,
          bgScale: interpolate(prog, [0, 1], [1.08, 1.14]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.58,
          darkness: 0.18,
          chars: [
            { id: 'str1_sit', pose: 'ep14_puppets/char_stranger1_sit.png', x: 105, y: 205, scale: 0.58, zIndex: 12, animate: 'idle' },
            { id: 'str2_sit', pose: 'ep14_puppets/char_stranger2_sit.png', x: 645, y: 205, scale: 0.58, zIndex: 12, animate: 'idle' },
            { id: 'str3_sit', pose: 'ep14_puppets/char_stranger3_sit.png', x: 265, y: 150, scale: 0.6, zIndex: 13, animate: 'idle' },
            { id: 'f1_sit', pose: 'ep14_puppets/char_friend_blank.png', x: 520, y: 150, scale: 0.58, zIndex: 13, animate: 'none' },
          ],
        };
      case 14: // 3 teman tetap di api unggun nemenin 3 pendaki asing saat geng Des ke pos
        return {
          bg: BG.bonfire,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.2]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.62,
          darkness: 0.2,
          chars: [
            { id: 'str1_sit', pose: 'ep14_puppets/char_stranger1_sit.png', x: 40, y: 265, scale: 0.52, zIndex: 10, animate: 'none' },
            { id: 'str3_sit', pose: 'ep14_puppets/char_stranger3_sit.png', x: 165, y: 195, scale: 0.56, zIndex: 12, animate: 'none' },
            { id: 'str2_sit', pose: 'ep14_puppets/char_stranger2_sit.png', x: 295, y: 145, scale: 0.58, zIndex: 13, animate: 'none' },
            { id: 'f1', pose: 'ep14_puppets/char_friend_blank.png', x: 520, y: 145, scale: 0.56, zIndex: 13, animate: 'none' },
            { id: 'f2', pose: 'ep14_puppets/char_friend_blank2.png', x: 655, y: 195, scale: 0.56, zIndex: 12, animate: 'none' },
            { id: 'f3', pose: 'ep14_puppets/char_friend_blank3.png', x: 775, y: 265, scale: 0.52, zIndex: 10, animate: 'none' },
          ],
        };
      case 15: // Lapor ke Bapak petugas pos paruh baya, beliau kaget & langsung ikut mengecek
        return {
          bg: BG.guardPost,
          bgScale: interpolate(prog, [0, 1], [1.12, 1.2]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.52,
          darkness: 0.16,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 115, y: 115, scale: 0.92, zIndex: 11, animate: 'idle' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 300, y: 120, scale: 0.9, flipX: true, zIndex: 10, animate: 'idle' },
            { id: 'petugas', pose: 'ep14_puppets/char_petugas_pos.png', x: 560, y: 105, scale: 1.0, zIndex: 13, animate: 'idle' },
          ],
        };
      case 16: // Balik ke tenda: 3 pendaki asing sudah lenyap, hanya 3 teman duduk bengong
        return {
          bg: BG.bonfire,
          bgScale: interpolate(prog, [0, 1], [1.08, 1.14]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.66,
          darkness: 0.22,
          chars: [
            { id: 'f1', pose: 'ep14_puppets/char_friend_blank.png', x: 195, y: 165, scale: 0.58, zIndex: 12, animate: 'none' },
            { id: 'f2', pose: 'ep14_puppets/char_friend_blank2.png', x: 405, y: 145, scale: 0.6, zIndex: 13, animate: 'none' },
            { id: 'f3', pose: 'ep14_puppets/char_friend_blank3.png', x: 615, y: 165, scale: 0.58, zIndex: 12, animate: 'none' },
          ],
        };
      case 17: // Ketiga teman cuma duduk bengong tatapan kosong kayak orang linglung
        return {
          bg: BG.bonfire,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.24]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.68,
          darkness: 0.24,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 55, y: 180, scale: 0.66, zIndex: 11, animate: 'idle' },
            { id: 'f1', pose: 'ep14_puppets/char_friend_blank.png', x: 220, y: 160, scale: 0.6, zIndex: 13, animate: 'shiver' },
            { id: 'f2', pose: 'ep14_puppets/char_friend_blank2.png', x: 415, y: 140, scale: 0.62, zIndex: 14, animate: 'shiver' },
            { id: 'f3', pose: 'ep14_puppets/char_friend_blank3.png', x: 605, y: 160, scale: 0.6, zIndex: 13, animate: 'shiver' },
            { id: 'petugas', pose: 'ep14_puppets/char_petugas_pos.png', x: 755, y: 175, scale: 0.68, zIndex: 11, animate: 'idle' },
          ],
        };
      case 18: // Pure insert shot: daging kijang mentah masih berdarah dari ransel (Camera Shake)
        return {
          bg: BG.rawMeat,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.26]),
          bgX: Math.sin(frame * 0.55) * 4.5,
          bgY: Math.cos(frame * 0.55) * 4.0,
          rotDeg: 0,
          fogOpacity: 0.45,
          darkness: 0.16,
          chars: [],
        };
      case 19: // Pure horror shot: 3 pendaki asing melahap daging mentah berdarah (Dutch Angle)
        return {
          bg: BG.eatingMeat,
          bgScale: interpolate(prog, [0, 1], [1.12, 1.28]),
          bgX: Math.sin(frame * 0.45) * 3.0,
          bgY: 0,
          rotDeg: -2.4,
          fogOpacity: 0.52,
          darkness: 0.18,
          chars: [],
        };
      default: // Scene 20: Petugas pos suruh bongkar tenda & pindah (Cliffhanger Part 3)
        return {
          bg: BG.bonfire,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.08]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.72,
          darkness: interpolate(prog, [0, 0.7, 1], [0.2, 0.36, 0.88]),
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 95, y: 175, scale: 0.68, zIndex: 12, animate: 'shiver' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 335, y: 175, scale: 0.68, zIndex: 12, animate: 'idle' },
            { id: 'petugas', pose: 'ep14_puppets/char_petugas_pos.png', x: 615, y: 170, scale: 0.72, zIndex: 13, animate: 'idle' },
          ],
        };
    }
  };

  const renderSceneLayer = (
    sceneItem: (typeof sceneDataEp14)[number],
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
      <Audio src={staticFile(EP14_AUDIO_FILE)} volume={1.0} />
      <Audio src={staticFile('sfx/ep14_master_sfx.mp3')} volume={0.42} loop />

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
            BERSAMBUNG KE PART 3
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
          CREEPYPASTA • PART 2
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
          TAMU TENGAH MALAM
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
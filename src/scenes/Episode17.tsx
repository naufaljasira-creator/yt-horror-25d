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
import { EP17_AUDIO_FILE, sceneDataEp17 } from './sceneDataEp17';
import { subtitlesEp17 } from './subtitlesEp17';

const BG = {
  houseExt: 'ep16_puppets/bg_dozer_house_ext_night.jpg',
  livingRoom: 'ep16_puppets/bg_dozer_living_room_night.jpg',
  bedroom: 'ep16_puppets/bg_dozer_bedroom_night.jpg',
  fenceNight: 'ep13_puppets/bg_deer_fence_night.jpeg',
  exorcism: 'ep17_puppets/bg_bedroom_exorcism_glow.jpg',
  houseMorning: 'ep17_puppets/bg_dozer_house_morning.jpg',
  campDay: 'ep13_puppets/bg_ranca_upas_camp_day.mp4',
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

export const Episode17: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeSub = subtitlesEp17.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec + 0.15
  );

  const titleOpacity = interpolate(frame, [0, 20, 190, 225], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeIdx = sceneDataEp17.findIndex(
    (s) => currentSec >= s.startSec && currentSec < s.endSec
  );
  const currentIdx = activeIdx >= 0 ? activeIdx : sceneDataEp17.length - 1;
  const activeScene = sceneDataEp17[currentIdx];
  const prevScene = currentIdx > 0 ? sceneDataEp17[currentIdx - 1] : null;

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
      case 1: // Jam 2 pagi Pak Kiai tiba di rumah Dozer
        return {
          bg: BG.houseExt,
          bgScale: interpolate(prog, [0, 1], [1.08, 1.14]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.35,
          darkness: 0.16,
          chars: [
            { id: 'kiai', pose: 'ep17_puppets/char_kiai_idle.png', x: 145, y: 70, scale: 1.22, zIndex: 13, animate: 'idle' },
            { id: 'ayah', pose: 'ep16_puppets/char_ayah_dozer.png', x: 525, y: 75, scale: 1.2, zIndex: 12, animate: 'idle' },
          ],
        };
      case 2: // Baru masuk pintu, Pak Kiai berhenti merasakan hawa rumah terlalu berat
        return {
          bg: BG.livingRoom,
          bgScale: interpolate(prog, [0, 1], [1.06, 1.12]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.42,
          darkness: 0.2,
          chars: [
            { id: 'kiai', pose: 'ep17_puppets/char_kiai_idle.png', x: 130, y: 25, scale: 1.42, zIndex: 13, animate: 'none' },
            { id: 'ayah', pose: 'ep16_puppets/char_ayah_dozer.png', x: 545, y: 30, scale: 1.38, zIndex: 11, animate: 'idle' },
          ],
        };
      case 3: // Pak Kiai masuk kamar Dozer, yang lain menunggu di ruang tamu sambil berzikir
        return {
          bg: BG.livingRoom,
          bgScale: interpolate(prog, [0, 1], [1.06, 1.12]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.38,
          darkness: 0.2,
          chars: [
            { id: 'ibu', pose: 'ep16_puppets/char_ibu_dozer.png', x: 25, y: 45, scale: 1.24, zIndex: 11, animate: 'shiver' },
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 255, y: 145, scale: 0.78, zIndex: 12, animate: 'idle' },
            { id: 'hendra_sit', pose: 'ep13_puppets/char_hendra_sit.png', x: 505, y: 145, scale: 0.78, zIndex: 12, animate: 'idle' },
            { id: 'ayah', pose: 'ep16_puppets/char_ayah_dozer.png', x: 745, y: 45, scale: 1.26, zIndex: 11, animate: 'idle' },
          ],
        };
      case 4: // Pintu dibuka, Dozer yang kerasukan langsung mendesis tajam & melotot marah
        return {
          bg: BG.bedroom,
          bgScale: interpolate(prog, [0, 1], [1.1, 1.2]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.2,
          fogOpacity: 0.45,
          darkness: 0.26,
          chars: [
            { id: 'kiai', pose: 'ep17_puppets/char_kiai_idle.png', x: 35, y: 15, scale: 1.5, zIndex: 12, animate: 'none' },
            { id: 'dozer_poss', pose: 'ep16_puppets/char_dozer_possessed.png', x: 440, y: 15, scale: 1.58, zIndex: 13, animate: 'shiver' },
          ],
        };
      case 5: // Dengan tenang Pak Kiai memegang tasbih & membacakan ayat suci berwibawa
        return {
          bg: BG.bedroom,
          bgScale: interpolate(prog, [0, 1], [1.12, 1.2]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.42,
          darkness: 0.22,
          chars: [
            { id: 'kiai_pray', pose: 'ep17_puppets/char_kiai_pray.png', x: 40, y: 15, scale: 1.52, zIndex: 13, animate: 'none' },
            { id: 'dozer_poss', pose: 'ep16_puppets/char_dozer_possessed.png', x: 455, y: 15, scale: 1.54, zIndex: 12, animate: 'shiver' },
          ],
        };
      case 6: // Suhu kamar berubah panas pengap, angin kencang menabrak kaca jendela
        return {
          bg: BG.bedroom,
          bgScale: 1.18,
          bgX: Math.sin(frame * 0.75) * 6.0,
          bgY: Math.cos(frame * 0.75) * 4.5,
          rotDeg: -1.8,
          fogOpacity: 0.56,
          darkness: 0.26,
          chars: [
            { id: 'kiai_pray', pose: 'ep17_puppets/char_kiai_pray.png', x: 45, y: 15, scale: 1.52, zIndex: 13, animate: 'none' },
            { id: 'dozer_poss', pose: 'ep16_puppets/char_dozer_possessed.png', x: 445, y: 15, scale: 1.58, zIndex: 12, animate: 'shiver' },
          ],
        };
      case 7: // Sosok di tubuh Dozer berteriak kesakitan saat Pak Kiai menanyakan alasannya
        return {
          bg: BG.bedroom,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.26]),
          bgX: 0,
          bgY: 0,
          rotDeg: -1.5,
          fogOpacity: 0.5,
          darkness: 0.24,
          chars: [
            { id: 'kiai_pray', pose: 'ep17_puppets/char_kiai_pray.png', x: 35, y: 15, scale: 1.54, zIndex: 12, animate: 'none' },
            { id: 'dozer_poss', pose: 'ep16_puppets/char_dozer_possessed.png', x: 430, y: 15, scale: 1.62, zIndex: 13, animate: 'shiver' },
          ],
        };
      case 8: // Kilas balik: sore pertama di Ranca Upas, melempar batu ke rusa & sompral
        return {
          bg: BG.fenceNight,
          bgScale: interpolate(prog, [0, 1], [1.08, 1.16]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.62,
          darkness: 0.24,
          chars: [
            { id: 'deer_red', pose: 'ep13_puppets/ent_deer_redeyes.png', x: 110, y: 145, scale: 0.95, zIndex: 11, animate: 'none' },
            { id: 'pocong_burnt', pose: 'ep13_puppets/ent_pocong_burnt.png', x: 540, y: 165, scale: 1.15, opacity: 0.9, zIndex: 12, animate: 'float' },
          ],
        };
      case 9: // Penunggu mengincar Dozer karena batinnya paling kosong & kelelahan
        return {
          bg: BG.fenceNight,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.24]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.0,
          fogOpacity: 0.68,
          darkness: 0.26,
          chars: [
            { id: 'dozer_shiver', pose: 'ep15_puppets/char_dozer_shiver.png', x: 145, y: 140, scale: 0.95, zIndex: 12, animate: 'shiver' },
            { id: 'pocong_burnt', pose: 'ep13_puppets/ent_pocong_burnt.png', x: 515, y: 145, scale: 1.24, opacity: 0.94, zIndex: 13, animate: 'float' },
          ],
        };
      case 10: // Pak Kiai memohonkan maaf atas kelalaian, suasana kamar perlahan mereda
        return {
          bg: BG.exorcism,
          bgScale: interpolate(prog, [0, 1], [1.08, 1.14]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.44,
          darkness: 0.14,
          chars: [
            { id: 'kiai_pray', pose: 'ep17_puppets/char_kiai_pray.png', x: 55, y: 15, scale: 1.5, zIndex: 13, animate: 'none' },
            { id: 'dozer_poss', pose: 'ep16_puppets/char_dozer_possessed.png', x: 465, y: 15, scale: 1.5, opacity: 0.9, zIndex: 12, animate: 'shiver' },
          ],
        };
      case 11: // Puncak doa & takbir — Dozer di atas kasur (kiri), Pak Kiai di sisi kanan
        return {
          bg: BG.exorcism,
          bgScale: 1.12,
          bgX: Math.sin(frame * 0.6) * 4.0,
          bgY: Math.cos(frame * 0.6) * 3.0,
          rotDeg: 0,
          fogOpacity: 0.36,
          darkness: 0.1,
          chars: [
            { id: 'dozer_weak', pose: 'ep17_puppets/char_dozer_weak.png', x: 85, y: 295, scale: 0.76, zIndex: 12, animate: 'idle' },
            { id: 'kiai_pray', pose: 'ep17_puppets/char_kiai_pray.png', x: 560, y: 15, scale: 1.48, flipX: true, zIndex: 13, animate: 'none' },
          ],
        };
      case 12: // Bau tanah hilang, angin dingin keluar lewat jendela kamar
        return {
          bg: BG.exorcism,
          bgScale: interpolate(prog, [0, 1], [1.12, 1.2]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: interpolate(prog, [0, 1], [0.48, 0.22]),
          darkness: 0.12,
          chars: [
            { id: 'pocong_ban', pose: 'ep17_puppets/ent_pocong_banished.png', x: interpolate(prog, [0, 1], [350, 420]), y: interpolate(prog, [0, 1], [480, 560]), scale: interpolate(prog, [0, 1], [1.05, 0.85]), opacity: interpolate(prog, [0, 1], [0.9, 0.45]), zIndex: 12, animate: 'float' },
          ],
        };
      case 13: // Di balik gorden berkibar, siluet kain putih kusam memudar & lenyap
        return {
          bg: BG.exorcism,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.24]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: interpolate(prog, [0, 1], [0.24, 0.08]),
          darkness: 0.12,
          chars: [
            { id: 'pocong_ban', pose: 'ep17_puppets/ent_pocong_banished.png', x: 430, y: interpolate(prog, [0, 1], [560, 640]), scale: interpolate(prog, [0, 1], [0.85, 0.65]), opacity: interpolate(prog, [0, 0.8, 1], [0.55, 0.12, 0]), blur: interpolate(prog, [0, 1], [1, 6]), zIndex: 12, animate: 'float' },
          ],
        };
      case 14: // Dozer siuman di atas kasur (kanan) seimbang dengan Pak Kiai (kiri)
        return {
          bg: BG.bedroom,
          bgScale: interpolate(prog, [0, 1], [1.06, 1.12]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.1,
          darkness: 0.1,
          chars: [
            { id: 'kiai', pose: 'ep17_puppets/char_kiai_idle.png', x: 55, y: 20, scale: 1.48, zIndex: 12, animate: 'idle' },
            { id: 'dozer_weak', pose: 'ep17_puppets/char_dozer_weak.png', x: 555, y: 405, scale: 0.78, flipX: true, zIndex: 13, animate: 'idle' },
          ],
        };
      case 15: // Ibu di depan pintu, Dozer di kursi kiri, Des & Hendra di kursi panjang kanan
        return {
          bg: BG.livingRoom,
          bgScale: interpolate(prog, [0, 1], [1.06, 1.12]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.08,
          darkness: 0.1,
          chars: [
            { id: 'ibu', pose: 'ep16_puppets/char_ibu_dozer.png', x: 295, y: 555, scale: 0.96, zIndex: 9, animate: 'idle' },
            { id: 'dozer_weak', pose: 'ep17_puppets/char_dozer_weak.png', x: 45, y: 455, scale: 0.68, zIndex: 11, animate: 'idle' },
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 535, y: 465, scale: 0.68, flipX: true, zIndex: 11, animate: 'idle' },
            { id: 'hendra_sit', pose: 'ep13_puppets/char_hendra_sit.png', x: 725, y: 410, scale: 0.72, zIndex: 12, animate: 'idle' },
          ],
        };
      case 16: // Menjelang subuh Pak Kiai berpesan: jaga lisan dan adab
        return {
          bg: BG.livingRoom,
          bgScale: interpolate(prog, [0, 1], [1.08, 1.16]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.06,
          darkness: 0.08,
          chars: [
            { id: 'kiai', pose: 'ep17_puppets/char_kiai_idle.png', x: 75, y: 25, scale: 1.42, zIndex: 13, animate: 'idle' },
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 430, y: 30, scale: 1.36, flipX: true, zIndex: 11, animate: 'idle' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 680, y: 35, scale: 1.34, flipX: true, zIndex: 10, animate: 'idle' },
          ],
        };
      case 17: // Karena tempat sunyi seperti Ranca Upas punya 'penghuni' lain
        return {
          bg: BG.livingRoom,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.22]),
          bgX: -10,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.08,
          darkness: 0.1,
          chars: [
            { id: 'kiai', pose: 'ep17_puppets/char_kiai_idle.png', x: 165, y: 20, scale: 1.48, zIndex: 13, animate: 'idle' },
            { id: 'ayah', pose: 'ep16_puppets/char_ayah_dozer.png', x: 565, y: 25, scale: 1.4, zIndex: 11, animate: 'idle' },
          ],
        };
      case 18: // Pagi harinya pamit pulang dari rumah Dozer, lega keluar dari mimpi buruk
        return {
          bg: BG.houseMorning,
          bgScale: interpolate(prog, [0, 1], [1.06, 1.12]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.12,
          darkness: 0.04,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 85, y: 75, scale: 1.16, zIndex: 12, animate: 'idle' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 365, y: 75, scale: 1.16, zIndex: 12, animate: 'idle' },
            { id: 'dozer', pose: 'ep13_puppets/char_dozer_idle.png', x: 645, y: 80, scale: 1.14, flipX: true, zIndex: 11, animate: 'idle' },
          ],
        };
      case 19: // Sejak tahun 1998 itu, tak ada lagi yang berani sompral saat naik gunung
        return {
          bg: BG.houseMorning,
          bgScale: interpolate(prog, [0, 1], [1.1, 1.16]),
          bgX: interpolate(prog, [0, 1], [-8, 8]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.12,
          darkness: 0.06,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 165, y: 70, scale: 1.18, zIndex: 12, animate: 'walk' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 495, y: 70, scale: 1.18, zIndex: 11, animate: 'walk' },
          ],
        };
      default: // Scene 20: Penutup reflektif Ranca Upas 1998 (TAMAT)
        return {
          bg: BG.campDay,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.06]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.35,
          darkness: interpolate(prog, [0, 0.65, 1], [0.1, 0.35, 0.92]),
          chars: [],
        };
    }
  };

  const renderSceneLayer = (
    sceneItem: (typeof sceneDataEp17)[number],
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
      <Audio src={staticFile(EP17_AUDIO_FILE)} volume={1.0} />
      <Audio src={staticFile('sfx/ep17_master_sfx.mp3')} volume={0.42} loop />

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

      {activeScene.id === 20 && activeProg > 0.65 && (
        <div
          style={{
            position: 'absolute',
            top: '43%',
            left: '60px',
            right: '60px',
            textAlign: 'center',
            opacity: interpolate(activeProg, [0.65, 0.88], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            zIndex: 45,
          }}
        >
          <div
            style={{
              color: '#ffbe55',
              fontSize: '56px',
              fontFamily: 'Georgia, serif',
              fontWeight: 900,
              letterSpacing: '8px',
              textShadow: '0 0 30px rgba(255,150,30,0.8)',
            }}
          >
            TAMAT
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
          CREEPYPASTA • PART 5 (TAMAT)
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
          PENGUSIRAN RANCA UPAS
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
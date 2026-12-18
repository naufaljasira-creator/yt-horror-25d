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
import { EP15_AUDIO_FILE, sceneDataEp15 } from './sceneDataEp15';
import { subtitlesEp15 } from './subtitlesEp15';

const BG = {
  mainCamp: 'ep15_puppets/bg_main_camp_night.jpeg',
  tentCrowded: 'ep15_puppets/bg_inside_tent_crowded.jpeg',
  campDay: 'ep13_puppets/bg_ranca_upas_camp_day.mp4',
  angkotIn: 'ep15_puppets/bg_angkot_interior_day.jpeg',
  kawahRoad: 'ep15_puppets/bg_kawah_putih_road_fog.jpeg',
  angkotPocong: 'ep15_puppets/bg_angkot_window_pocong.jpeg',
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

export const Episode15: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeSub = subtitlesEp15.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec + 0.15
  );

  const titleOpacity = interpolate(frame, [0, 20, 190, 225], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeIdx = sceneDataEp15.findIndex(
    (s) => currentSec >= s.startSec && currentSec < s.endSec
  );
  const currentIdx = activeIdx >= 0 ? activeIdx : sceneDataEp15.length - 1;
  const activeScene = sceneDataEp15[currentIdx];
  const prevScene = currentIdx > 0 ? sceneDataEp15[currentIdx - 1] : null;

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
      case 1: // Pindah ke area camp utama yang lebih ramai
        return {
          bg: BG.mainCamp,
          bgScale: interpolate(prog, [0, 1], [1.1, 1.16]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.48,
          darkness: 0.14,
          chars: [
            { id: 'jejen', pose: 'ep13_puppets/char_jejen_idle.png', x: 30, y: 195, scale: 0.58, zIndex: 10, animate: 'idle' },
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 170, y: 170, scale: 0.64, zIndex: 12, animate: 'idle' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 325, y: 170, scale: 0.64, zIndex: 12, animate: 'idle' },
            { id: 'doni', pose: 'ep13_puppets/char_doni_scared.png', x: 485, y: 180, scale: 0.62, zIndex: 11, animate: 'idle' },
            { id: 'sunanto', pose: 'ep13_puppets/char_sunanto_idle.png', x: 630, y: 170, scale: 0.64, flipX: true, zIndex: 12, animate: 'idle' },
            { id: 'dozer', pose: 'ep13_puppets/char_dozer_idle.png', x: 775, y: 195, scale: 0.6, zIndex: 10, animate: 'idle' },
          ],
        };
      case 2: // Mengira teror berhenti & bisa tidur tenang
        return {
          bg: BG.mainCamp,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.22]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.56,
          darkness: 0.18,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 165, y: 165, scale: 0.72, zIndex: 12, animate: 'idle' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 415, y: 165, scale: 0.72, zIndex: 12, animate: 'idle' },
            { id: 'dozer', pose: 'ep13_puppets/char_dozer_idle.png', x: 645, y: 170, scale: 0.7, zIndex: 11, animate: 'idle' },
          ],
        };
      case 3: // Masuk malam kedua, hawa dingin terasa makin berat & nggak wajar
        return {
          bg: BG.mainCamp,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.26]),
          bgX: -12,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.76,
          darkness: 0.28,
          chars: [],
        };
      case 4: // Suara langkah diseret & ketukan pelan mengelilingi tenda
        return {
          bg: BG.tentCrowded,
          bgScale: 1.14,
          bgX: Math.sin(frame * 0.45) * 3.0,
          bgY: Math.cos(frame * 0.45) * 2.5,
          rotDeg: 0,
          fogOpacity: 0.22,
          darkness: 0.24,
          chars: [
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 125, y: 165, scale: 0.72, zIndex: 12, animate: 'shiver' },
            { id: 'doni_sit', pose: 'ep13_puppets/char_doni_sit.png', x: 385, y: 155, scale: 0.72, zIndex: 11, animate: 'shiver' },
            { id: 'dozer_sit', pose: 'ep13_puppets/char_dozer_sit.png', x: 625, y: 165, scale: 0.7, zIndex: 12, animate: 'shiver' },
          ],
        };
      case 5: // Hendra kasih kode diam jangan ada yang ngintip keluar
        return {
          bg: BG.tentCrowded,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.24]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.24,
          darkness: 0.22,
          chars: [
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 125, y: 150, scale: 0.8, zIndex: 11, animate: 'shiver' },
            { id: 'hendra_hush', pose: 'ep15_puppets/char_hendra_hush.png', x: 455, y: 135, scale: 0.94, zIndex: 13, animate: 'none' },
          ],
        };
      case 6: // Sosok pocong muka gosong berdiri diam tepat di depan resleting tenda
        return {
          bg: BG.mainCamp,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.28]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.4,
          fogOpacity: 0.78,
          darkness: 0.28,
          chars: [
            { id: 'pocong_burnt', pose: 'ep13_puppets/ent_pocong_burnt.png', x: 345, y: 135, scale: 1.32, opacity: 0.95, zIndex: 12, animate: 'float' },
          ],
        };
      case 7: // Dozer menggigil hebat sambil mengigau pelan di dalam tenda
        return {
          bg: BG.tentCrowded,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.28]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.26,
          darkness: 0.24,
          chars: [
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 85, y: 160, scale: 0.74, zIndex: 11, animate: 'idle' },
            { id: 'dozer_shiver', pose: 'ep15_puppets/char_dozer_shiver.png', x: 355, y: 140, scale: 0.9, zIndex: 13, animate: 'shiver' },
            { id: 'hendra_hush', pose: 'ep15_puppets/char_hendra_hush.png', x: 645, y: 155, scale: 0.78, zIndex: 12, animate: 'none' },
          ],
        };
      case 8: // Malam terpanjang sampai suara azan subuh terdengar samar
        return {
          bg: BG.tentCrowded,
          bgScale: interpolate(prog, [0, 1], [1.2, 1.12]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.2,
          darkness: interpolate(prog, [0, 1], [0.32, 0.1]),
          chars: [
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 125, y: 165, scale: 0.72, zIndex: 11, animate: 'idle' },
            { id: 'dozer_shiver', pose: 'ep15_puppets/char_dozer_shiver.png', x: 385, y: 150, scale: 0.78, zIndex: 12, animate: 'none' },
            { id: 'hendra_sit', pose: 'ep13_puppets/char_hendra_sit.png', x: 635, y: 165, scale: 0.72, zIndex: 11, animate: 'idle' },
          ],
        };
      case 9: // Matahari pagi naik, langsung bongkar tenda pulang ke Bandung
        return {
          bg: BG.campDay,
          bgScale: interpolate(prog, [0, 1], [1.1, 1.16]),
          bgX: interpolate(prog, [0, 1], [-10, 10]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.25,
          darkness: 0.04,
          chars: [
            { id: 'jejen', pose: 'ep13_puppets/char_jejen_idle.png', x: 30, y: 205, scale: 0.56, zIndex: 10, animate: 'idle' },
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 170, y: 175, scale: 0.62, zIndex: 12, animate: 'idle' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 325, y: 175, scale: 0.62, zIndex: 12, animate: 'idle' },
            { id: 'doni', pose: 'ep13_puppets/char_doni_scared.png', x: 485, y: 185, scale: 0.6, zIndex: 11, animate: 'idle' },
            { id: 'sunanto', pose: 'ep13_puppets/char_sunanto_idle.png', x: 630, y: 175, scale: 0.62, flipX: true, zIndex: 12, animate: 'idle' },
            { id: 'dozer', pose: 'ep13_puppets/char_dozer_idle.png', x: 775, y: 200, scale: 0.58, zIndex: 10, animate: 'idle' },
          ],
        };
      case 10: // Sewa satu angkot carteran di gerbang keluar (duduk pas di jok kiri & kanan)
        return {
          bg: BG.angkotIn,
          bgScale: interpolate(prog, [0, 1], [1.06, 1.12]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.16,
          darkness: 0.06,
          chars: [
            { id: 'doni_sit', pose: 'ep13_puppets/char_doni_sit.png', x: 115, y: 540, scale: 0.72, zIndex: 10, animate: 'idle' },
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 20, y: 315, scale: 0.94, zIndex: 12, animate: 'idle' },
            { id: 'sunanto_sit', pose: 'ep13_puppets/char_sunanto_sit.png', x: 585, y: 540, scale: 0.72, zIndex: 10, animate: 'idle' },
            { id: 'hendra_sit', pose: 'ep13_puppets/char_hendra_sit.png', x: 660, y: 315, scale: 0.94, zIndex: 12, animate: 'idle' },
          ],
        };
      case 11: // Perjalanan turun terasa lega (duduk pas di jok kiri & kanan)
        return {
          bg: BG.angkotIn,
          bgScale: 1.1,
          bgX: interpolate(prog, [0, 1], [-8, 8]),
          bgY: Math.sin(frame * 0.35) * 2.0,
          rotDeg: 0,
          fogOpacity: 0.18,
          darkness: 0.06,
          chars: [
            { id: 'dozer_sit', pose: 'ep13_puppets/char_dozer_sit.png', x: 115, y: 535, scale: 0.74, flipX: true, zIndex: 10, animate: 'idle' },
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 25, y: 315, scale: 0.96, zIndex: 12, animate: 'idle' },
            { id: 'hendra_sit', pose: 'ep13_puppets/char_hendra_sit.png', x: 655, y: 315, scale: 0.96, zIndex: 12, animate: 'idle' },
          ],
        };
      case 12: // Melintas jalur hutan berkabut dekat Kawah Putih, mendadak hening & dingin
        return {
          bg: BG.kawahRoad,
          bgScale: interpolate(prog, [0, 1], [1.1, 1.18]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.72,
          darkness: 0.16,
          chars: [],
        };
      case 13: // Mesin angkot batuk-batuk keras lalu mati total di tikungan sepi
        return {
          bg: BG.kawahRoad,
          bgScale: 1.2,
          bgX: Math.sin(frame * 0.7) * 6.0,
          bgY: Math.cos(frame * 0.7) * 5.0,
          rotDeg: Math.sin(frame * 0.3) * 1.2,
          fogOpacity: 0.78,
          darkness: 0.2,
          chars: [],
        };
      case 14: // Bapak sopir turun ngecek kap mesin sambil garuk-garuk kepala
        return {
          bg: BG.kawahRoad,
          bgScale: interpolate(prog, [0, 1], [1.12, 1.2]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.74,
          darkness: 0.18,
          chars: [
            { id: 'sopir', pose: 'ep15_puppets/char_sopir_angkot.png', x: 165, y: 120, scale: 0.92, zIndex: 13, animate: 'idle' },
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 465, y: 130, scale: 0.86, flipX: true, zIndex: 11, animate: 'idle' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 645, y: 135, scale: 0.86, zIndex: 11, animate: 'idle' },
          ],
        };
      case 15: // Nunggu cemas di dalam angkot (duduk pas di jok kiri & kanan)
        return {
          bg: BG.angkotIn,
          bgScale: interpolate(prog, [0, 1], [1.08, 1.14]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.82,
          darkness: 0.22,
          chars: [
            { id: 'dozer_shiver', pose: 'ep15_puppets/char_dozer_shiver.png', x: 110, y: 530, scale: 0.76, zIndex: 10, animate: 'shiver' },
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 20, y: 315, scale: 0.96, zIndex: 12, animate: 'shiver' },
            { id: 'hendra_sit', pose: 'ep13_puppets/char_hendra_sit.png', x: 655, y: 315, scale: 0.96, zIndex: 12, animate: 'idle' },
          ],
        };
      case 16: // Hendra melotot ke spion & bisik: "Jangan ada yang nengok ke kanan!"
        return {
          bg: BG.angkotIn,
          bgScale: interpolate(prog, [0, 1], [1.12, 1.18]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.84,
          darkness: 0.24,
          chars: [
            { id: 'dozer_shiver', pose: 'ep15_puppets/char_dozer_shiver.png', x: 25, y: 325, scale: 0.96, zIndex: 11, animate: 'shiver' },
            { id: 'hendra_hush', pose: 'ep15_puppets/char_hendra_hush.png', x: 635, y: 315, scale: 1.0, zIndex: 13, animate: 'none' },
          ],
        };
      case 17: // Pure horror shot: pocong muka gosong berdiri mepet kaca natap lurus ke Dozer!
        return {
          bg: BG.angkotPocong,
          bgScale: interpolate(prog, [0, 1], [1.12, 1.3]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.4,
          fogOpacity: 0.7,
          darkness: 0.2,
          chars: [],
        };
      case 18: // Angkot terasa berat banget, suspensi amblas (drop Y + camera shake)
        return {
          bg: BG.angkotPocong,
          bgScale: 1.3,
          bgX: Math.sin(frame * 0.65) * 5.0,
          bgY: interpolate(prog, [0, 0.35, 1], [0, 42, 36]) + Math.cos(frame * 0.65) * 3.5,
          rotDeg: -2.8,
          fogOpacity: 0.76,
          darkness: 0.26,
          chars: [],
        };
      case 19: // Bapak sopir baca doa paksa starter sampai mesin menyala meraung
        return {
          bg: BG.kawahRoad,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.24]),
          bgX: Math.sin(frame * 0.75) * 4.5,
          bgY: Math.cos(frame * 0.75) * 3.5,
          rotDeg: 0,
          fogOpacity: 0.72,
          darkness: 0.2,
          chars: [
            { id: 'sopir_pray', pose: 'ep15_puppets/char_sopir_pray.png', x: 355, y: 110, scale: 0.98, zIndex: 13, animate: 'shiver' },
          ],
        };
      default: // Scene 20: Tancap gas tinggalkan Ciwidey (Cliffhanger Part 4)
        return {
          bg: BG.kawahRoad,
          bgScale: interpolate(prog, [0, 1], [1.22, 1.12]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.78,
          darkness: interpolate(prog, [0, 0.7, 1], [0.2, 0.38, 0.9]),
          chars: [],
        };
    }
  };

  const renderSceneLayer = (
    sceneItem: (typeof sceneDataEp15)[number],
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
      <Audio src={staticFile(EP15_AUDIO_FILE)} volume={1.0} />
      <Audio src={staticFile('sfx/ep15_master_sfx.mp3')} volume={0.42} loop />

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
            BERSAMBUNG KE PART 4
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
          CREEPYPASTA • PART 3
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
          ANGKOT KAWAH PUTIH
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
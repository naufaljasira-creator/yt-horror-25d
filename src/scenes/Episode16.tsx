import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { EP16_AUDIO_FILE, sceneDataEp16 } from './sceneDataEp16';
import { subtitlesEp16 } from './subtitlesEp16';

const BG = {
  houseExt: 'ep16_puppets/bg_dozer_house_ext_night.jpg',
  livingRoom: 'ep16_puppets/bg_dozer_living_room_night.jpg',
  bedroom: 'ep16_puppets/bg_dozer_bedroom_night.jpg',
  windowPocong: 'ep16_puppets/bg_window_pocong_house.jpg',
  hallway: 'ep16_puppets/bg_hallway_dark_house.jpg',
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

export const Episode16: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeSub = subtitlesEp16.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec + 0.15
  );

  const titleOpacity = interpolate(frame, [0, 20, 190, 225], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeIdx = sceneDataEp16.findIndex(
    (s) => currentSec >= s.startSec && currentSec < s.endSec
  );
  const currentIdx = activeIdx >= 0 ? activeIdx : sceneDataEp16.length - 1;
  const activeScene = sceneDataEp16[currentIdx];
  const prevScene = currentIdx > 0 ? sceneDataEp16[currentIdx - 1] : null;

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
    const lampFlicker = Math.sin(frame * 0.9) > 0.35 ? 0.42 : 0.16;

    switch (id) {
      case 1: // Sampai di Bandung, bubar pulang ke rumah masing-masing
        return {
          bg: BG.houseExt,
          bgScale: interpolate(prog, [0, 1], [1.08, 1.14]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.25,
          darkness: 0.12,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 165, y: 80, scale: 1.15, zIndex: 12, animate: 'idle' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 545, y: 80, scale: 1.15, flipX: true, zIndex: 11, animate: 'idle' },
          ],
        };
      case 2: // Dua hari pertama nggak ada kabar aneh apa-apa
        return {
          bg: BG.houseExt,
          bgScale: interpolate(prog, [0, 1], [1.12, 1.18]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.28,
          darkness: 0.14,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 350, y: 75, scale: 1.2, zIndex: 12, animate: 'idle' },
          ],
        };
      case 3: // Hari ketiga Hendra datang panik kabarin Dozer demam tinggi
        return {
          bg: BG.houseExt,
          bgScale: 1.14,
          bgX: interpolate(prog, [0, 1], [-10, 10]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.32,
          darkness: 0.16,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 140, y: 70, scale: 1.22, zIndex: 12, animate: 'idle' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 555, y: 70, scale: 1.22, flipX: true, zIndex: 12, animate: 'shiver' },
          ],
        };
      case 4: // Sore itu langsung nyamperin ke rumah Dozer
        return {
          bg: BG.houseExt,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.24]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.36,
          darkness: 0.18,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: interpolate(prog, [0, 1], [110, 185]), y: 70, scale: 1.22, zIndex: 12, animate: 'walk' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: interpolate(prog, [0, 1], [410, 485]), y: 75, scale: 1.22, zIndex: 11, animate: 'walk' },
          ],
        };
      case 5: // Pintu dibuka Ibu Dozer — skala realistis sesuai pintu & kursi ruang tamu
        return {
          bg: BG.livingRoom,
          bgScale: interpolate(prog, [0, 1], [1.06, 1.12]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.3,
          darkness: 0.16,
          chars: [
            { id: 'ibu', pose: 'ep16_puppets/char_ibu_dozer.png', x: 65, y: 35, scale: 1.38, zIndex: 12, animate: 'idle' },
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 405, y: 35, scale: 1.36, flipX: true, zIndex: 11, animate: 'idle' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 675, y: 45, scale: 1.32, flipX: true, zIndex: 10, animate: 'idle' },
          ],
        };
      case 6: // Ibu Dozer cerita hampir nangis (ruang tamu)
        return {
          bg: BG.livingRoom,
          bgScale: interpolate(prog, [0, 1], [1.1, 1.18]),
          bgX: -10,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.32,
          darkness: 0.18,
          chars: [
            { id: 'ibu', pose: 'ep16_puppets/char_ibu_dozer.png', x: 110, y: 20, scale: 1.48, zIndex: 13, animate: 'shiver' },
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 540, y: 25, scale: 1.42, flipX: true, zIndex: 11, animate: 'idle' },
          ],
        };
      case 7: // Masuk kamar Dozer: Dozer di atas KASUR (kanan), Des & Hendra di LANTAI (kiri)
        return {
          bg: BG.bedroom,
          bgScale: interpolate(prog, [0, 1], [1.06, 1.12]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.24,
          darkness: 0.2,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 35, y: 25, scale: 1.48, zIndex: 12, animate: 'idle' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 255, y: 55, scale: 1.42, zIndex: 11, animate: 'idle' },
            { id: 'dozer_shiver', pose: 'ep15_puppets/char_dozer_shiver.png', x: 535, y: 390, scale: 1.22, flipX: true, zIndex: 13, animate: 'shiver' },
          ],
        };
      case 8: // Lampu kamar mendadak berkedip-kedip — Dozer tetap di atas kasur (kanan)
        return {
          bg: BG.bedroom,
          bgScale: interpolate(prog, [0, 1], [1.1, 1.16]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.28,
          darkness: lampFlicker,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 75, y: 20, scale: 1.5, zIndex: 12, animate: 'none' },
            { id: 'dozer_shiver', pose: 'ep15_puppets/char_dozer_shiver.png', x: 530, y: 390, scale: 1.24, flipX: true, zIndex: 13, animate: 'shiver' },
          ],
        };
      case 9: // Dozer di atas kasur noleh ke jendela & bisik "dia masih nungguin gue di luar"
        return {
          bg: BG.bedroom,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.22]),
          bgX: -12,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.3,
          darkness: 0.26,
          chars: [
            { id: 'dozer_shiver', pose: 'ep15_puppets/char_dozer_shiver.png', x: 510, y: 380, scale: 1.32, flipX: true, zIndex: 13, animate: 'shiver' },
          ],
        };
      case 10: // Pure horror shot: pocong muka gosong melotot di balik kaca jendela kamar!
        return {
          bg: BG.windowPocong,
          bgScale: interpolate(prog, [0, 1], [1.1, 1.28]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.4,
          fogOpacity: 0.56,
          darkness: 0.18,
          chars: [],
        };
      case 11: // Suara ketukan keras di kaca jendela + pintu lorong belakang kebanting
        return {
          bg: BG.windowPocong,
          bgScale: 1.28,
          bgX: Math.sin(frame * 0.75) * 6.5,
          bgY: Math.cos(frame * 0.75) * 5.5,
          rotDeg: -2.6,
          fogOpacity: 0.62,
          darkness: 0.24,
          chars: [],
        };
      case 12: // Ayah Dozer lari masuk kamar — semua berdiri di LANTAI kiri-tengah, TIDAK ada di kasur
        return {
          bg: BG.bedroom,
          bgScale: interpolate(prog, [0, 1], [1.08, 1.14]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.26,
          darkness: 0.18,
          chars: [
            { id: 'des_shock', pose: 'ep16_puppets/char_des_shock.png', x: 15, y: 20, scale: 1.46, zIndex: 11, animate: 'idle' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 220, y: 45, scale: 1.42, zIndex: 10, animate: 'idle' },
            { id: 'ayah', pose: 'ep16_puppets/char_ayah_dozer.png', x: 405, y: 15, scale: 1.52, zIndex: 13, animate: 'idle' },
          ],
        };
      case 13: // Malamnya nginep di ruang tamu — skala besar, rapi, TANPA tumpang tindih
        return {
          bg: BG.livingRoom,
          bgScale: interpolate(prog, [0, 1], [1.06, 1.12]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.28,
          darkness: 0.24,
          chars: [
            { id: 'ibu', pose: 'ep16_puppets/char_ibu_dozer.png', x: 15, y: 45, scale: 1.32, zIndex: 11, animate: 'idle' },
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 245, y: 110, scale: 1.18, zIndex: 12, animate: 'idle' },
            { id: 'hendra_sit', pose: 'ep13_puppets/char_hendra_sit.png', x: 510, y: 110, scale: 1.18, zIndex: 12, animate: 'idle' },
            { id: 'ayah', pose: 'ep16_puppets/char_ayah_dozer.png', x: 755, y: 45, scale: 1.34, zIndex: 11, animate: 'idle' },
          ],
        };
      case 14: // Jam 1 malam bau anyir & tanah kuburan menyengat dari lorong kamar Dozer
        return {
          bg: BG.hallway,
          bgScale: interpolate(prog, [0, 1], [1.08, 1.18]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.65,
          darkness: 0.24,
          chars: [],
        };
      case 15: // Pocong muka gosong berdiri tepat di UJUNG LORONG (tengah mulut pintu belakang)
        return {
          bg: BG.hallway,
          bgScale: interpolate(prog, [0, 1], [1.1, 1.24]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.0,
          fogOpacity: 0.7,
          darkness: 0.26,
          chars: [
            { id: 'pocong_hall', pose: 'ep13_puppets/ent_pocong_burnt.png', x: 420, y: 660, scale: 0.78, opacity: 0.94, zIndex: 12, animate: 'float' },
          ],
        };
      case 16: // Des & Ayah di lorong — skala besar seimbang dengan tinggi pintu kiri & kanan
        return {
          bg: BG.hallway,
          bgScale: 1.14,
          bgX: Math.sin(frame * 0.7) * 5.0,
          bgY: Math.cos(frame * 0.7) * 4.0,
          rotDeg: 0,
          fogOpacity: 0.55,
          darkness: 0.24,
          chars: [
            { id: 'des_shock', pose: 'ep16_puppets/char_des_shock.png', x: 55, y: 10, scale: 1.54, zIndex: 12, animate: 'shiver' },
            { id: 'ayah', pose: 'ep16_puppets/char_ayah_dozer.png', x: 525, y: 10, scale: 1.58, zIndex: 12, animate: 'idle' },
          ],
        };
      case 17: // Dobrak kamar: Dozer berdiri kerasukan — skala besar seimbang dengan meja & kasur
        return {
          bg: BG.bedroom,
          bgScale: interpolate(prog, [0, 1], [1.08, 1.18]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.2,
          fogOpacity: 0.42,
          darkness: 0.26,
          chars: [
            { id: 'dozer_poss', pose: 'ep16_puppets/char_dozer_possessed.png', x: 255, y: 15, scale: 1.62, zIndex: 13, animate: 'shiver' },
          ],
        };
      case 18: // Sosok di tubuh Dozer mengancam — skala besar, posisi di lantai
        return {
          bg: BG.bedroom,
          bgScale: interpolate(prog, [0, 1], [1.12, 1.22]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.0,
          fogOpacity: 0.48,
          darkness: 0.3,
          chars: [
            { id: 'des_shock', pose: 'ep16_puppets/char_des_shock.png', x: 25, y: 15, scale: 1.5, zIndex: 11, animate: 'shiver' },
            { id: 'dozer_poss', pose: 'ep16_puppets/char_dozer_possessed.png', x: 430, y: 10, scale: 1.64, zIndex: 13, animate: 'shiver' },
          ],
        };
      case 19: // Hendra & Ayah baca doa, kewalahan nahan tenaga Dozer — skala besar & rapi
        return {
          bg: BG.bedroom,
          bgScale: 1.14,
          bgX: Math.sin(frame * 0.65) * 4.5,
          bgY: Math.cos(frame * 0.65) * 4.0,
          rotDeg: 0,
          fogOpacity: 0.45,
          darkness: 0.26,
          chars: [
            { id: 'hendra_doa', pose: 'ep13_puppets/char_hendra_doa.png', x: 10, y: 15, scale: 1.48, zIndex: 12, animate: 'none' },
            { id: 'dozer_poss', pose: 'ep16_puppets/char_dozer_possessed.png', x: 300, y: 10, scale: 1.56, zIndex: 13, animate: 'shiver' },
            { id: 'ayah', pose: 'ep16_puppets/char_ayah_dozer.png', x: 620, y: 15, scale: 1.5, zIndex: 12, animate: 'idle' },
          ],
        };
      default: // Scene 20: Ayah Dozer suruh panggil kiai malam itu juga (Cliffhanger Part 5 Tamat)
        return {
          bg: BG.livingRoom,
          bgScale: interpolate(prog, [0, 1], [1.12, 1.06]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.52,
          darkness: interpolate(prog, [0, 0.7, 1], [0.22, 0.4, 0.9]),
          chars: [
            { id: 'ibu', pose: 'ep16_puppets/char_ibu_dozer.png', x: 45, y: 25, scale: 1.38, zIndex: 11, animate: 'shiver' },
            { id: 'des_shock', pose: 'ep16_puppets/char_des_shock.png', x: 365, y: 30, scale: 1.36, zIndex: 10, animate: 'idle' },
            { id: 'ayah', pose: 'ep16_puppets/char_ayah_dozer.png', x: 660, y: 20, scale: 1.42, zIndex: 12, animate: 'idle' },
          ],
        };
    }
  };
  const renderSceneLayer = (
    sceneItem: (typeof sceneDataEp16)[number],
    layerOpacity: number,
    zLayer: number
  ) => {
    const sStart = Math.round(sceneItem.startSec * fps);
    const sEnd = Math.round(sceneItem.endSec * fps);
    const sf = Math.max(0, frame - sStart);
    const dur = Math.max(1, sEnd - sStart);
    const prog = Math.min(1, sf / dur);
    const st = getStage(sceneItem.id, prog);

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
      <Audio src={staticFile(EP16_AUDIO_FILE)} volume={1.0} />
      <Audio src={staticFile('sfx/ep16_master_sfx.mp3')} volume={0.42} loop />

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
              fontSize: '46px',
              fontFamily: 'Georgia, serif',
              fontWeight: 900,
              letterSpacing: '3px',
              textShadow: '0 0 30px rgba(255,150,30,0.8)',
            }}
          >
            BERSAMBUNG KE PART 5 (TAMAT)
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
          CREEPYPASTA • PART 4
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
          TEROR DI RUMAH DOZER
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
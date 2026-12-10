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
import { EP10_AUDIO_FILE, sceneDataEp10 } from './sceneDataEp10';
import { subtitlesEp10 } from './subtitlesEp10';

const BG = {
  campTent: 'ep9_puppets/bg_camp_tent_night.jpeg',
  cook: 'ep9_puppets/bg_tent_interior_cook.jpeg',
  pasarMist: 'ep9_puppets/bg_pasar_watu_mist.jpeg',
  headlamps: 'ep10_puppets/bg_tent_headlamps_on.jpeg',
  visitor: 'ep10_puppets/bg_tent_midnight_visitor.jpeg',
  cliffEdge: 'ep10_puppets/bg_pasar_watu_cliff_edge.jpeg',
  cliffDrop: 'ep10_puppets/bg_cliff_drop_fog.jpeg',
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
  animate?: 'walk' | 'shiver' | 'idle' | 'dance' | 'none';
}

interface StageConfig {
  bg: string;
  bgScale: number;
  bgX: number;
  bgY: number;
  rotDeg: number;
  fogOpacity: number;
  darkness?: number;
  flashback?: boolean;
  chars: CharConfig[];
}

const TRANSITION_FRAMES = 12;

export const Episode10: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeSub = subtitlesEp10.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec + 0.15
  );

  const titleOpacity = interpolate(frame, [0, 20, 190, 225], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeIdx = sceneDataEp10.findIndex(
    (s) => currentSec >= s.startSec && currentSec < s.endSec
  );
  const currentIdx = activeIdx >= 0 ? activeIdx : sceneDataEp10.length - 1;
  const activeScene = sceneDataEp10[currentIdx];
  const prevScene = currentIdx > 0 ? sceneDataEp10[currentIdx - 1] : null;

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
      case 1: // Kembali tidur di tenda
        return {
          bg: BG.campTent,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.24]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.62,
          darkness: 0.34,
          chars: [],
        };
      case 2: // HP mati total karena dingin
        return {
          bg: BG.campTent,
          bgScale: interpolate(prog, [0, 1], [1.22, 1.3]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.68,
          darkness: 0.38,
          chars: [],
        };
      case 3: // Pukul 03.30 alarm HP mati mendadak bunyi bersamaan
        return {
          bg: BG.headlamps,
          bgScale: 1.18,
          bgX: Math.sin(frame * 0.6) * 3.5,
          bgY: Math.cos(frame * 0.6) * 3.5,
          rotDeg: 0,
          fogOpacity: 0.28,
          darkness: 0.14,
          chars: [
            { id: 'umang', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 180, y: 40, scale: 1.25, zIndex: 12, animate: 'shiver' },
          ],
        };
      case 4: // Seluruh headlamp di tiap sudut tenda menyala sendiri
        return {
          bg: BG.headlamps,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.2]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.25,
          darkness: 0.1,
          chars: [
            { id: 'umang', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 140, y: 45, scale: 1.22, zIndex: 12, animate: 'idle' },
          ],
        };
      case 5: // Menoleh ke samping, darah berdesir
        return {
          bg: BG.headlamps,
          bgScale: 1.22,
          bgX: interpolate(prog, [0, 1], [15, -15]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.28,
          darkness: 0.14,
          chars: [
            { id: 'umang', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 120, y: 35, scale: 1.3, zIndex: 12, animate: 'none' },
          ],
        };
      case 6: // Ambon duduk menari gemulai seolah ikut musik tradisional
        return {
          bg: BG.headlamps,
          bgScale: interpolate(prog, [0, 1], [1.15, 1.26]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.3,
          darkness: 0.16,
          chars: [
            { id: 'ambon_dance', pose: 'ep10_puppets/char_ambon_dance.png', x: 220, y: 35, scale: 1.28, zIndex: 13, animate: 'dance' },
          ],
        };
      case 7: // Tidak ada headset, music box mati (Dutch Angle)
        return {
          bg: BG.headlamps,
          bgScale: interpolate(prog, [0, 1], [1.2, 1.28]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.4,
          fogOpacity: 0.32,
          darkness: 0.2,
          chars: [
            { id: 'umang', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 40, y: 40, scale: 1.18, zIndex: 12, animate: 'none' },
            { id: 'ambon_dance', pose: 'ep10_puppets/char_ambon_dance.png', x: 460, y: 40, scale: 1.2, flipX: true, zIndex: 13, animate: 'dance' },
          ],
        };
      case 8: // Tepuk bahu Ambon: "Enak banget lagunya, Mang..."
        return {
          bg: BG.headlamps,
          bgScale: 1.22,
          bgX: -12,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.3,
          darkness: 0.18,
          chars: [
            { id: 'umang', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 55, y: 40, scale: 1.2, zIndex: 12, animate: 'none' },
            { id: 'ambon', pose: 'ep9_puppets/char_ambon_tent_scared.png', x: 455, y: 40, scale: 1.2, flipX: true, zIndex: 13, animate: 'idle' },
          ],
        };
      case 9: // Bangunkan Arif & Engkoh, Ambon cerita soal 01.30
        return {
          bg: BG.cook,
          bgScale: 1.2,
          bgX: interpolate(prog, [0, 1], [-15, 15]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.4,
          darkness: 0.18,
          chars: [
            { id: 'arif', pose: 'ep9_puppets/char_arif_tent_scared.png', x: 45, y: 230, scale: 0.56, zIndex: 10, animate: 'idle' },
            { id: 'engkoh', pose: 'ep9_puppets/char_engkoh_tent_scared.png', x: 615, y: 235, scale: 0.56, flipX: true, zIndex: 10, animate: 'idle' },
            { id: 'umang', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 165, y: 160, scale: 0.72, zIndex: 12, animate: 'none' },
            { id: 'ambon', pose: 'ep9_puppets/char_ambon_tent_scared.png', x: 455, y: 165, scale: 0.72, flipX: true, zIndex: 13, animate: 'none' },
          ],
        };
      case 10: // Flashback 01.30: Didatangi pendaki wanita bertopi rimba
        return {
          bg: BG.visitor,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.22]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.65,
          darkness: 0.22,
          flashback: true,
          chars: [
            { id: 'ambon', pose: 'ep9_puppets/char_ambon_smoke.png', x: 95, y: 55, scale: 1.15, zIndex: 12, animate: 'none' },
            { id: 'cewek', pose: 'ep10_puppets/char_cewek_rimba_idle.png', x: 515, y: 65, scale: 1.18, zIndex: 11, animate: 'idle' },
          ],
        };
      case 11: // Mengobrol lama & memberi ubi/singkong kakek
        return {
          bg: BG.visitor,
          bgScale: 1.2,
          bgX: interpolate(prog, [0, 1], [-12, 12]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.62,
          darkness: 0.22,
          flashback: true,
          chars: [
            { id: 'ambon', pose: 'ep8_puppets/char_ambon_idle.png', x: 110, y: 55, scale: 1.18, zIndex: 12, animate: 'idle' },
            { id: 'cewek', pose: 'ep10_puppets/char_cewek_rimba_idle.png', x: 500, y: 60, scale: 1.18, zIndex: 11, animate: 'idle' },
          ],
        };
      case 12: // Close-up pendaki wanita topi rimba (deskripsi detail)
        return {
          bg: BG.visitor,
          bgScale: interpolate(prog, [0, 1], [1.22, 1.32]),
          bgX: 15,
          bgY: -10,
          rotDeg: 0,
          fogOpacity: 0.68,
          darkness: 0.24,
          flashback: true,
          chars: [
            { id: 'cewek', pose: 'ep10_puppets/char_cewek_rimba_idle.png', x: 260, y: 30, scale: 1.32, zIndex: 13, animate: 'idle' },
          ],
        };
      case 13: // Pukul 04.30 bersiap summit attack
        return {
          bg: BG.pasarMist,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.24]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.62,
          darkness: 0.26,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_idle.png', x: 115, y: 205, scale: 0.68, zIndex: 12, animate: 'idle' },
            { id: 'arif', pose: 'ep8_puppets/char_arif_idle.png', x: 310, y: 215, scale: 0.66, zIndex: 11, animate: 'idle' },
            { id: 'engkoh', pose: 'ep8_puppets/char_engkoh_idle.png', x: 500, y: 220, scale: 0.65, flipX: true, zIndex: 10, animate: 'idle' },
            { id: 'ambon', pose: 'ep8_puppets/char_ambon_idle.png', x: 675, y: 225, scale: 0.64, flipX: true, zIndex: 9, animate: 'idle' },
          ],
        };
      case 14: // Umang di depan, melangkah menjauhi kamera mengikuti jalur
        return {
          bg: BG.pasarMist,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.26]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.64,
          darkness: 0.24,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_walk.png', x: interpolate(prog, [0, 1], [440, 425]), y: interpolate(prog, [0, 1], [350, 430]), scale: interpolate(prog, [0, 1], [0.54, 0.42]), zIndex: 9, animate: 'walk' },
            { id: 'arif', pose: 'ep8_puppets/char_arif_walk.png', x: interpolate(prog, [0, 1], [390, 405]), y: interpolate(prog, [0, 1], [290, 375]), scale: interpolate(prog, [0, 1], [0.62, 0.48]), zIndex: 10, animate: 'walk' },
            { id: 'engkoh', pose: 'ep8_puppets/char_engkoh_walk.png', x: interpolate(prog, [0, 1], [345, 380]), y: interpolate(prog, [0, 1], [235, 320]), scale: interpolate(prog, [0, 1], [0.7, 0.54]), zIndex: 11, animate: 'walk' },
            { id: 'ambon', pose: 'ep8_puppets/char_ambon_walk.png', x: interpolate(prog, [0, 1], [300, 355]), y: interpolate(prog, [0, 1], [175, 265]), scale: interpolate(prog, [0, 1], [0.78, 0.62]), zIndex: 12, animate: 'walk' },
          ],
        };
      case 15: // Jalur sempit Pasar Watu (geser ke tengah-kanan jalur batu, tidak mepet kiri)
        return {
          bg: BG.cliffEdge,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.24]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.68,
          darkness: 0.24,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_walk.png', x: interpolate(prog, [0, 1], [615, 575]), y: interpolate(prog, [0, 1], [460, 560]), scale: interpolate(prog, [0, 1], [0.46, 0.36]), zIndex: 10, animate: 'walk' },
            { id: 'arif', pose: 'ep8_puppets/char_arif_tired.png', x: interpolate(prog, [0, 1], [635, 600]), y: interpolate(prog, [0, 1], [230, 320]), scale: interpolate(prog, [0, 1], [0.64, 0.52]), zIndex: 11, animate: 'walk' },
          ],
        };
      case 16: // Jarak merenggang jauh: Umang jauh di depan atas, Ambon di bawah
        return {
          bg: BG.cliffEdge,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.25]),
          bgX: interpolate(prog, [0, 1], [10, -10]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.72,
          darkness: 0.26,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_walk.png', x: interpolate(prog, [0, 1], [515, 490]), y: interpolate(prog, [0, 1], [900, 960]), scale: interpolate(prog, [0, 1], [0.3, 0.26]), opacity: 0.85, blur: 1, zIndex: 10, animate: 'walk' },
            { id: 'ambon', pose: 'ep8_puppets/char_ambon_walk.png', x: interpolate(prog, [0, 1], [560, 585]), y: interpolate(prog, [0, 1], [105, 165]), scale: 0.76, zIndex: 12, animate: 'walk' },
          ],
        };
      case 17: // Sosok pendaki wanita & Umang di bibir jurang sebelah atas gambar
        return {
          bg: BG.cliffDrop,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.24]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.0,
          fogOpacity: 0.7,
          darkness: 0.26,
          chars: [
            { id: 'cewek_cliff', pose: 'ep10_puppets/char_cewek_rimba_cliff.png', x: 225, y: 1215, scale: 0.36, opacity: 0.92, zIndex: 11, animate: 'idle' },
            { id: 'umang', pose: 'ep8_puppets/char_umang_shock.png', x: 525, y: 1205, scale: 0.38, flipX: true, zIndex: 12, animate: 'none' },
          ],
        };
      case 18: // Umang melangkah mendekat ke bibir jurang sebelah atas
        return {
          bg: BG.cliffDrop,
          bgScale: interpolate(prog, [0, 1], [1.2, 1.32]),
          bgX: interpolate(prog, [0, 1], [10, -15]),
          bgY: interpolate(prog, [0, 1], [0, 35]),
          rotDeg: 0,
          fogOpacity: 0.72,
          darkness: 0.28,
          chars: [
            { id: 'cewek_cliff', pose: 'ep10_puppets/char_cewek_rimba_cliff.png', x: 225, y: 1215, scale: 0.36, opacity: 0.88, zIndex: 11, animate: 'idle' },
            { id: 'umang', pose: 'ep8_puppets/char_umang_walk.png', x: interpolate(prog, [0, 1], [510, 365]), y: 1208, scale: 0.38, flipX: true, zIndex: 12, animate: 'walk' },
          ],
        };
      case 19: // Ambon berlari menarik Umang mundur di tepi jurang sebelah atas
        return {
          bg: BG.cliffDrop,
          bgScale: 1.28,
          bgX: Math.sin(frame * 0.55) * 4.5,
          bgY: 30 + Math.cos(frame * 0.55) * 4,
          rotDeg: Math.sin(frame * 0.25) * 1.4,
          fogOpacity: 0.74,
          darkness: 0.3,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_shock.png', x: interpolate(prog, [0, 1], [355, 480]), y: 1208, scale: 0.38, flipX: true, zIndex: 12, animate: 'shiver' },
            { id: 'ambon_pull', pose: 'ep10_puppets/char_ambon_pull.png', x: interpolate(prog, [0, 1], [485, 575]), y: 1205, scale: 0.39, flipX: true, zIndex: 13, animate: 'shiver' },
          ],
        };
      default: // Scene 20: Ambon memeluk menangis di tepi jurang atas, sosok lenyap
        return {
          bg: BG.cliffDrop,
          bgScale: interpolate(prog, [0, 1], [1.26, 1.15]),
          bgX: 0,
          bgY: interpolate(prog, [0, 1], [25, 0]),
          rotDeg: 0,
          fogOpacity: 0.8,
          darkness: interpolate(prog, [0, 0.72, 1], [0.24, 0.34, 0.86]),
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_shock.png', x: 470, y: 1205, scale: 0.38, flipX: true, zIndex: 12, animate: 'shiver' },
            { id: 'ambon', pose: 'ep8_puppets/char_ambon_panic.png', x: 550, y: 1205, scale: 0.38, flipX: true, zIndex: 13, animate: 'shiver' },
          ],
        };
    }
  };

  const renderSceneLayer = (
    sceneItem: (typeof sceneDataEp10)[number],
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
    const danceSway = Math.sin(sf * 0.08) * 5.5;
    const danceY = Math.sin(sf * 0.16) * 4;

    return (
      <AbsoluteFill
        style={{
          opacity: layerOpacity,
          zIndex: zLayer,
          filter: st.flashback ? 'sepia(0.28) saturate(0.72) contrast(1.06)' : undefined,
        }}
      >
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
                : cfg.animate === 'dance'
                ? danceY
                : 0;
            const tilt =
              cfg.animate === 'walk'
                ? walkTilt
                : cfg.animate === 'shiver'
                ? shiverX * 0.5
                : cfg.animate === 'dance'
                ? danceSway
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
      <Audio src={staticFile(EP10_AUDIO_FILE)} volume={1.0} />
      <Audio src={staticFile('sfx/ep10_master_sfx.mp3')} volume={0.42} loop />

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
          CREEPYPASTA • EP. 10
        </div>
        <div
          style={{
            color: '#ffffff',
            fontSize: '56px',
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontWeight: 900,
            letterSpacing: '2px',
            lineHeight: 1.15,
            textShadow: '0 6px 20px rgba(0,0,0,0.95)',
          }}
        >
          TARIAN DINI HARI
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
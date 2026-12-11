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
import { EP11_AUDIO_FILE, sceneDataEp11 } from './sceneDataEp11';
import { subtitlesEp11 } from './subtitlesEp11';

const BG = {
  tentCamp: 'ep9_puppets/bg_camp_tent_night.jpeg',
  dawn: 'ep11_puppets/bg_summit_dawn_mist.jpeg',
  pestan: 'ep9_puppets/bg_pos3_pestan_dusk.jpeg',
  tongkat: 'ep11_puppets/bg_insert_tongkat_bintang.jpeg',
  valley: 'ep8_puppets/bg_valley_tall_grass.jpeg',
  basecamp: 'ep11_puppets/bg_basecamp_garung_dusk.jpeg',
  kresek: 'ep11_puppets/bg_insert_kresek_open.jpeg',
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

export const Episode11: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeSub = subtitlesEp11.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec + 0.15
  );

  const titleOpacity = interpolate(frame, [0, 20, 190, 225], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeIdx = sceneDataEp11.findIndex(
    (s) => currentSec >= s.startSec && currentSec < s.endSec
  );
  const currentIdx = activeIdx >= 0 ? activeIdx : sceneDataEp11.length - 1;
  const activeScene = sceneDataEp11[currentIdx];
  const prevScene = currentIdx > 0 ? sceneDataEp11[currentIdx - 1] : null;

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
      case 1: // Nyali runtuh di fajar pucat Pasar Watu
        return {
          bg: BG.dawn,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.24]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.65,
          darkness: 0.22,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_shock.png', x: 185, y: 195, scale: 0.72, zIndex: 12, animate: 'shiver' },
            { id: 'ambon', pose: 'ep8_puppets/char_ambon_worried.png', x: 465, y: 200, scale: 0.72, flipX: true, zIndex: 11, animate: 'idle' },
          ],
        };
      case 2: // Bergegas turun kembali ke Pos 3 Pestan
        return {
          bg: BG.dawn,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.26]),
          bgX: interpolate(prog, [0, 1], [-15, 15]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.62,
          darkness: 0.2,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_walk.png', x: interpolate(prog, [0, 1], [460, 420]), y: interpolate(prog, [0, 1], [340, 230]), scale: interpolate(prog, [0, 1], [0.54, 0.72]), zIndex: 12, animate: 'walk' },
            { id: 'arif', pose: 'ep8_puppets/char_arif_walk.png', x: interpolate(prog, [0, 1], [415, 395]), y: interpolate(prog, [0, 1], [420, 310]), scale: interpolate(prog, [0, 1], [0.44, 0.6]), zIndex: 11, animate: 'walk' },
            { id: 'engkoh', pose: 'ep8_puppets/char_engkoh_walk.png', x: interpolate(prog, [0, 1], [375, 370]), y: interpolate(prog, [0, 1], [485, 385]), scale: interpolate(prog, [0, 1], [0.36, 0.5]), zIndex: 10, animate: 'walk' },
          ],
        };
      case 3: // Tiba di tenda Pos 3, suasana pagi dingin & mencekam (tenda terlihat jelas)
        return {
          bg: BG.tentCamp,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.22]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.56,
          darkness: 0.2,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_alert.png', x: 145, y: 230, scale: 0.48, zIndex: 12, animate: 'idle' },
            { id: 'ambon', pose: 'ep8_puppets/char_ambon_worried.png', x: 645, y: 235, scale: 0.48, flipX: true, zIndex: 11, animate: 'idle' },
          ],
        };
      case 4: // Bongkar tenda & rapikan barang di sekitar tenda
        return {
          bg: BG.tentCamp,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.25]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.54,
          darkness: 0.18,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_idle.png', x: 135, y: 230, scale: 0.48, zIndex: 12, animate: 'idle' },
            { id: 'arif', pose: 'ep8_puppets/char_arif_tired.png', x: 625, y: 235, scale: 0.47, flipX: true, zIndex: 11, animate: 'idle' },
            { id: 'engkoh', pose: 'ep8_puppets/char_engkoh_idle.png', x: 745, y: 240, scale: 0.46, flipX: true, zIndex: 10, animate: 'idle' },
          ],
        };
      case 5: // Pure insert shot: tongkat kayu tua di samping pintu tenda
        return {
          bg: BG.tongkat,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.24]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.45,
          darkness: 0.16,
          chars: [],
        };
      case 6: // Pure insert shot: ukiran simbol bintang (Dutch Angle)
        return {
          bg: BG.tongkat,
          bgScale: interpolate(prog, [0, 1], [1.22, 1.36]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.4,
          fogOpacity: 0.5,
          darkness: 0.2,
          chars: [],
        };
      case 7: // Membiarkan tongkat di samping tenda & menyuruh teman segera turun
        return {
          bg: BG.tentCamp,
          bgScale: interpolate(prog, [0, 1], [1.22, 1.15]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.56,
          darkness: 0.2,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_shock.png', x: 165, y: 225, scale: 0.5, zIndex: 12, animate: 'shiver' },
          ],
        };
      case 8: // Perjalanan turun melewati Pos 2 hingga batas hutan
        return {
          bg: BG.valley,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.26]),
          bgX: interpolate(prog, [0, 1], [-12, 12]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.64,
          darkness: 0.2,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_walk.png', x: interpolate(prog, [0, 1], [410, 360]), y: interpolate(prog, [0, 1], [310, 200]), scale: interpolate(prog, [0, 1], [0.58, 0.76]), zIndex: 12, animate: 'walk' },
            { id: 'ambon', pose: 'ep8_puppets/char_ambon_walk.png', x: interpolate(prog, [0, 1], [450, 415]), y: interpolate(prog, [0, 1], [390, 290]), scale: interpolate(prog, [0, 1], [0.46, 0.62]), zIndex: 11, animate: 'walk' },
          ],
        };
      case 9: // Gunung Sumbing terasa kosong tanpa satu pun pendaki lain
        return {
          bg: BG.valley,
          bgScale: interpolate(prog, [0, 1], [1.22, 1.15]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.72,
          darkness: 0.24,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_alert.png', x: 350, y: 230, scale: 0.66, zIndex: 12, animate: 'idle' },
          ],
        };
      case 10: // Tiba di Basecamp Garung menjelang sore
        return {
          bg: BG.basecamp,
          bgScale: interpolate(prog, [0, 1], [1.12, 1.18]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.2,
          darkness: 0.14,
          chars: [
            { id: 'ambon', pose: 'ep11_puppets/char_ambon_exhausted.png', x: 35, y: 155, scale: 0.68, zIndex: 11, animate: 'idle' },
            { id: 'umang', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 295, y: 145, scale: 0.7, zIndex: 12, animate: 'idle' },
            { id: 'penjaga', pose: 'ep11_puppets/char_penjaga_basecamp_idle.png', x: 630, y: 145, scale: 0.72, zIndex: 13, animate: 'idle' },
          ],
        };
      case 11: // Bapak penjaga Basecamp menyambut dengan tatapan heran & lega
        return {
          bg: BG.basecamp,
          bgScale: 1.16,
          bgX: interpolate(prog, [0, 1], [-8, 8]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.2,
          darkness: 0.14,
          chars: [
            { id: 'ambon', pose: 'ep11_puppets/char_ambon_exhausted.png', x: 35, y: 155, scale: 0.68, zIndex: 11, animate: 'idle' },
            { id: 'umang', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 295, y: 145, scale: 0.7, zIndex: 12, animate: 'idle' },
            { id: 'penjaga', pose: 'ep11_puppets/char_penjaga_basecamp_idle.png', x: 630, y: 145, scale: 0.72, zIndex: 13, animate: 'idle' },
          ],
        };
      case 12: // Duduk meluruskan kaki: Ambon & Umang sebelahan menghadap Penjaga Basecamp
        return {
          bg: BG.basecamp,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.2]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.2,
          darkness: 0.14,
          chars: [
            { id: 'ambon', pose: 'ep11_puppets/char_ambon_exhausted.png', x: 35, y: 155, scale: 0.68, zIndex: 11, animate: 'none' },
            { id: 'umang', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 295, y: 145, scale: 0.7, zIndex: 12, animate: 'none' },
            { id: 'penjaga', pose: 'ep11_puppets/char_penjaga_basecamp_idle.png', x: 630, y: 145, scale: 0.72, zIndex: 13, animate: 'idle' },
          ],
        };
      case 13: // Wajah penjaga Basecamp berubah serius dengar kakek 121 tahun
        return {
          bg: BG.basecamp,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.26]),
          bgX: -15,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.24,
          darkness: 0.18,
          chars: [
            { id: 'penjaga', pose: 'ep11_puppets/char_penjaga_basecamp_idle.png', x: 360, y: 120, scale: 0.88, zIndex: 13, animate: 'none' },
          ],
        };
      case 14: // Penjaga bertanya: "Mas... kakek itu tadi sempat menitipkan sesuatu?"
        return {
          bg: BG.basecamp,
          bgScale: 1.2,
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.24,
          darkness: 0.2,
          chars: [
            { id: 'ambon', pose: 'ep11_puppets/char_ambon_exhausted.png', x: 35, y: 155, scale: 0.68, zIndex: 11, animate: 'none' },
            { id: 'umang', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 295, y: 145, scale: 0.7, zIndex: 12, animate: 'none' },
            { id: 'penjaga', pose: 'ep11_puppets/char_penjaga_basecamp_shock.png', x: 625, y: 145, scale: 0.74, zIndex: 13, animate: 'idle' },
          ],
        };
      case 15: // Mengeluarkan kresek hitam ke atas tikar dengan tangan gemetar
        return {
          bg: BG.basecamp,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.2]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.22,
          darkness: 0.18,
          chars: [
            { id: 'ambon', pose: 'ep11_puppets/char_ambon_exhausted.png', x: 35, y: 155, scale: 0.68, zIndex: 11, animate: 'none' },
            { id: 'umang_kresek', pose: 'ep11_puppets/char_umang_kneel_kresek.png', x: 295, y: 145, scale: 0.72, zIndex: 12, animate: 'shiver' },
            { id: 'penjaga', pose: 'ep11_puppets/char_penjaga_basecamp_shock.png', x: 625, y: 145, scale: 0.74, zIndex: 13, animate: 'none' },
          ],
        };
      case 16: // Padahal semalam jelas berisi ubi & singkong bakar hangat
        return {
          bg: BG.basecamp,
          bgScale: 1.2,
          bgX: interpolate(prog, [0, 1], [-10, 10]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.24,
          darkness: 0.2,
          chars: [
            { id: 'umang_kresek', pose: 'ep11_puppets/char_umang_kneel_kresek.png', x: 320, y: 130, scale: 0.82, zIndex: 12, animate: 'none' },
          ],
        };
      case 17: // Pure insert shot: kresek hitam dibuka, semua terlonjak kaget (Camera Shake)
        return {
          bg: BG.kresek,
          bgScale: 1.22,
          bgX: Math.sin(frame * 0.55) * 4.5,
          bgY: Math.cos(frame * 0.55) * 4.5,
          rotDeg: Math.sin(frame * 0.25) * 1.4,
          fogOpacity: 0.28,
          darkness: 0.18,
          chars: [],
        };
      case 18: // Pure insert shot: daun kering, ranting lapuk, tanah hitam (Dutch Angle)
        return {
          bg: BG.kresek,
          bgScale: interpolate(prog, [0, 1], [1.2, 1.35]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.6,
          fogOpacity: 0.34,
          darkness: 0.22,
          chars: [],
        };
      case 19: // Penjaga Basecamp beristighfar pelan, menatap penuh khawatir
        return {
          bg: BG.basecamp,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.22]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.28,
          darkness: 0.24,
          chars: [
            { id: 'ambon', pose: 'ep11_puppets/char_ambon_exhausted.png', x: 35, y: 155, scale: 0.68, zIndex: 11, animate: 'shiver' },
            { id: 'umang_kresek', pose: 'ep11_puppets/char_umang_kneel_kresek.png', x: 295, y: 145, scale: 0.72, zIndex: 12, animate: 'shiver' },
            { id: 'penjaga', pose: 'ep11_puppets/char_penjaga_basecamp_shock.png', x: 625, y: 145, scale: 0.74, zIndex: 13, animate: 'idle' },
          ],
        };
      default: // Scene 20: Cliffhanger menuju Part 5 (Tamat)
        return {
          bg: BG.basecamp,
          bgScale: interpolate(prog, [0, 1], [1.2, 1.14]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.35,
          darkness: interpolate(prog, [0, 0.72, 1], [0.22, 0.35, 0.88]),
          chars: [
            { id: 'ambon', pose: 'ep11_puppets/char_ambon_exhausted.png', x: 35, y: 155, scale: 0.68, zIndex: 11, animate: 'shiver' },
            { id: 'umang_kresek', pose: 'ep11_puppets/char_umang_kneel_kresek.png', x: 295, y: 145, scale: 0.72, zIndex: 12, animate: 'shiver' },
            { id: 'penjaga', pose: 'ep11_puppets/char_penjaga_basecamp_shock.png', x: 625, y: 145, scale: 0.74, zIndex: 13, animate: 'none' },
          ],
        };
    }
  };

  const renderSceneLayer = (
    sceneItem: (typeof sceneDataEp11)[number],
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
            const bounce = cfg.animate === 'walk' ? -walkBounce : 0;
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
      <Audio src={staticFile(EP11_AUDIO_FILE)} volume={1.0} />
      <Audio src={staticFile('sfx/ep11_master_sfx.mp3')} volume={0.42} loop />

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
              fontSize: '48px',
              fontFamily: 'Georgia, serif',
              fontWeight: 900,
              letterSpacing: '4px',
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
          CREEPYPASTA • EP. 11
        </div>
        <div
          style={{
            color: '#ffffff',
            fontSize: '52px',
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontWeight: 900,
            letterSpacing: '1px',
            lineHeight: 1.15,
            textShadow: '0 6px 20px rgba(0,0,0,0.95)',
          }}
        >
          RAHASIA KRESEK HITAM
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
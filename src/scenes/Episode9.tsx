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
import { EP9_AUDIO_FILE, sceneDataEp9 } from './sceneDataEp9';
import { subtitlesEp9 } from './subtitlesEp9';

const BG = {
  valley: 'ep8_puppets/bg_valley_tall_grass.jpeg',
  golok: 'ep9_puppets/bg_insert_golok_tree.jpeg',
  boulder: 'ep9_puppets/bg_cliff_boulder_ridge.jpeg',
  webbing: 'ep9_puppets/bg_webbing_climb.jpeg',
  pestan: 'ep9_puppets/bg_pos3_pestan_dusk.jpeg',
  campTent: 'ep9_puppets/bg_camp_tent_night.jpeg',
  cook: 'ep9_puppets/bg_tent_interior_cook.jpeg',
  pasar: 'ep9_puppets/bg_pasar_watu_mist.jpeg',
  wall: 'ep9_puppets/bg_tent_wall_press.jpeg',
  backCamp: 'ep9_puppets/bg_camp_back_empty.jpeg',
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
  animate?: 'walk' | 'shiver' | 'idle' | 'climb' | 'none';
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

export const Episode9: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeSub = subtitlesEp9.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec + 0.15
  );

  const titleOpacity = interpolate(frame, [0, 20, 190, 225], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeIdx = sceneDataEp9.findIndex(
    (s) => currentSec >= s.startSec && currentSec < s.endSec
  );
  const currentIdx = activeIdx >= 0 ? activeIdx : sceneDataEp9.length - 1;
  const activeScene = sceneDataEp9[currentIdx];
  const prevScene = currentIdx > 0 ? sceneDataEp9[currentIdx - 1] : null;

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
      case 1: // Lembahan ilalang rapat (skala realistis menjauhi kamera)
        return {
          bg: BG.valley,
          bgScale: interpolate(prog, [0, 1], [1.22, 1.15]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.72,
          darkness: 0.22,
          chars: [
            {
              id: 'umang',
              pose: 'ep8_puppets/char_umang_walk.png',
              x: interpolate(prog, [0, 1], [375, 430]),
              y: interpolate(prog, [0, 1], [230, 360]),
              scale: interpolate(prog, [0, 1], [0.64, 0.44]),
              zIndex: 12,
              animate: 'walk',
            },
          ],
        };
      case 2: // Insert shot murni: golok & tebasan pohon (tanpa puppet agar skala tidak janggal)
        return {
          bg: BG.golok,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.32]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.45,
          darkness: 0.18,
          chars: [],
        };
      case 3: // Cek ransel & logistik di lembahan (skala normal, bebas dari golok close-up)
        return {
          bg: BG.valley,
          bgScale: 1.24,
          bgX: interpolate(prog, [0, 1], [-12, 12]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.55,
          darkness: 0.2,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_alert.png', x: 280, y: 165, scale: 0.88, zIndex: 12, animate: 'none' },
          ],
        };
      case 4: // Mentok batu besar: Umang berdiri di jalur tanah sisi tebing
        return {
          bg: BG.boulder,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.24]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.6,
          darkness: 0.24,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_alert.png', x: 555, y: 540, scale: 0.42, zIndex: 12, animate: 'idle' },
          ],
        };
      case 5: // Tiup peluit darurat SOS di sisi tebing
        return {
          bg: BG.boulder,
          bgScale: interpolate(prog, [0, 1], [1.22, 1.28]),
          bgX: 0,
          bgY: interpolate(prog, [0, 1], [8, -8]),
          rotDeg: 0,
          fogOpacity: 0.62,
          darkness: 0.25,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_shock.png', x: 545, y: 545, scale: 0.44, zIndex: 12, animate: 'shiver' },
          ],
        };
      case 6: // Merayap naik tebing pakai tali webbing (skala realistis)
        return {
          bg: BG.webbing,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.28]),
          bgX: 0,
          bgY: interpolate(prog, [0, 1], [20, -20]),
          rotDeg: 0,
          fogOpacity: 0.64,
          darkness: 0.26,
          chars: [
            {
              id: 'umang_climb',
              pose: 'ep9_puppets/char_umang_climb.png',
              x: interpolate(prog, [0, 1], [390, 455]),
              y: interpolate(prog, [0, 1], [200, 440]),
              scale: interpolate(prog, [0, 1], [0.58, 0.44]),
              zIndex: 12,
              animate: 'climb',
            },
          ],
        };
      case 7: // Bertemu Ambon di Pos 3 Pestan
        return {
          bg: BG.pestan,
          bgScale: interpolate(prog, [0, 1], [1.2, 1.15]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.52,
          darkness: 0.22,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_shock.png', x: 270, y: 215, scale: 0.72, zIndex: 12, animate: 'idle' },
            { id: 'ambon', pose: 'ep8_puppets/char_ambon_panic.png', x: 430, y: 218, scale: 0.72, flipX: true, zIndex: 11, animate: 'idle' },
          ],
        };
      case 8: // Ambon heran: "Bukannya tadi jam setengah empat lo udah nyampe?"
        return {
          bg: BG.pestan,
          bgScale: 1.24,
          bgX: interpolate(prog, [0, 1], [-12, 12]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.55,
          darkness: 0.24,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_alert.png', x: 180, y: 195, scale: 0.82, zIndex: 11, animate: 'idle' },
            { id: 'ambon', pose: 'ep8_puppets/char_ambon_worried.png', x: 470, y: 195, scale: 0.82, flipX: true, zIndex: 12, animate: 'shiver' },
          ],
        };
      case 9: // Umang terdiam dingin (Dutch Angle)
        return {
          bg: BG.pestan,
          bgScale: interpolate(prog, [0, 1], [1.22, 1.32]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.2,
          fogOpacity: 0.6,
          darkness: 0.28,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_shock.png', x: 280, y: 175, scale: 0.9, zIndex: 12, animate: 'none' },
          ],
        };
      case 10: // Mendirikan tenda berlapis flysheet (skala realistis di samping tenda)
        return {
          bg: BG.campTent,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.24]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.64,
          darkness: 0.32,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_idle.png', x: 140, y: 235, scale: 0.48, zIndex: 12, animate: 'idle' },
            { id: 'ambon', pose: 'ep8_puppets/char_ambon_idle.png', x: 650, y: 240, scale: 0.48, flipX: true, zIndex: 11, animate: 'idle' },
          ],
        };
      case 11: // Masak di mulut tenda, Ambon merokok (medium shot dalam tenda)
        return {
          bg: BG.cook,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.22]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.45,
          darkness: 0.15,
          chars: [
            { id: 'umang_cook', pose: 'ep9_puppets/char_umang_cook.png', x: 145, y: 155, scale: 0.78, zIndex: 13, animate: 'none' },
            { id: 'ambon_smoke', pose: 'ep9_puppets/char_ambon_smoke.png', x: 470, y: 165, scale: 0.78, flipX: true, zIndex: 12, animate: 'none' },
          ],
        };
      case 12: // Ambon panik: "Tutup! Tutup! Tutup!" (semua meringkuk dalam tenda)
        return {
          bg: BG.cook,
          bgScale: 1.24,
          bgX: Math.sin(frame * 0.4) * 3.5,
          bgY: Math.cos(frame * 0.4) * 3.5,
          rotDeg: Math.sin(frame * 0.2) * 1.0,
          fogOpacity: 0.5,
          darkness: 0.2,
          chars: [
            { id: 'arif_tent_scared', pose: 'ep9_puppets/char_arif_tent_scared.png', x: 40, y: 235, scale: 0.58, zIndex: 10, animate: 'shiver' },
            { id: 'engkoh_tent_scared', pose: 'ep9_puppets/char_engkoh_tent_scared.png', x: 615, y: 240, scale: 0.58, flipX: true, zIndex: 10, animate: 'shiver' },
            { id: 'umang_tent_scared', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 165, y: 160, scale: 0.74, zIndex: 13, animate: 'shiver' },
            { id: 'ambon_tent_scared', pose: 'ep9_puppets/char_ambon_tent_scared.png', x: 455, y: 165, scale: 0.74, flipX: true, zIndex: 14, animate: 'shiver' },
          ],
        };
      case 13: // Pintu tenda dibuka sedikit, Ambon kembali histeris
        return {
          bg: BG.cook,
          bgScale: interpolate(prog, [0, 1], [1.22, 1.28]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.55,
          darkness: 0.24,
          chars: [
            { id: 'arif_tent_scared', pose: 'ep9_puppets/char_arif_tent_scared.png', x: 45, y: 235, scale: 0.58, zIndex: 10, animate: 'shiver' },
            { id: 'engkoh_tent_scared', pose: 'ep9_puppets/char_engkoh_tent_scared.png', x: 610, y: 240, scale: 0.58, flipX: true, zIndex: 10, animate: 'shiver' },
            { id: 'umang_tent_scared', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 160, y: 155, scale: 0.76, zIndex: 13, animate: 'shiver' },
            { id: 'ambon_tent_scared', pose: 'ep9_puppets/char_ambon_tent_scared.png', x: 460, y: 160, scale: 0.76, flipX: true, zIndex: 14, animate: 'shiver' },
          ],
        };
      case 14: // Menceritakan kakek 121 tahun di dalam tenda
        return {
          bg: BG.cook,
          bgScale: 1.2,
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.45,
          darkness: 0.18,
          chars: [
            { id: 'umang_tent_scared', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 160, y: 165, scale: 0.74, zIndex: 13, animate: 'none' },
            { id: 'ambon_tent_scared', pose: 'ep9_puppets/char_ambon_tent_scared.png', x: 455, y: 165, scale: 0.74, flipX: true, zIndex: 14, animate: 'none' },
          ],
        };
      case 15: // Suara dentuman gong berat
        return {
          bg: BG.pasar,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.3]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.4,
          fogOpacity: 0.72,
          darkness: 0.38,
          chars: [],
        };
      case 16: // Suara gamelan melintas naik ke Pasar Watu
        return {
          bg: BG.pasar,
          bgScale: interpolate(prog, [0, 1], [1.24, 1.18]),
          bgX: interpolate(prog, [0, 1], [-22, 22]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.8,
          darkness: 0.36,
          chars: [],
        };
      case 17: // Umang rebahan di dinding tenda kiri
        return {
          bg: BG.wall,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.22]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.48,
          darkness: 0.28,
          chars: [
            { id: 'umang_tent_scared', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 140, y: 155, scale: 0.8, zIndex: 13, animate: 'none' },
          ],
        };
      case 18: // Dinding tenda disenderi berat dari luar
        return {
          bg: BG.wall,
          bgScale: 1.24,
          bgX: Math.sin(frame * 0.35) * 3,
          bgY: Math.cos(frame * 0.35) * 3,
          rotDeg: Math.sin(frame * 0.15) * 0.9,
          fogOpacity: 0.52,
          darkness: 0.3,
          chars: [
            { id: 'umang_tent_scared', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 145, y: 150, scale: 0.82, zIndex: 13, animate: 'shiver' },
          ],
        };
      case 19: // Gemuruh pohon tumbang: Umang & Ambon duduk ketakutan di depan tenda
        return {
          bg: BG.backCamp,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.28]),
          bgX: Math.sin(frame * 0.5) * 4.5,
          bgY: Math.cos(frame * 0.5) * 4.5,
          rotDeg: Math.sin(frame * 0.25) * 1.5,
          fogOpacity: 0.65,
          darkness: 0.32,
          chars: [
            { id: 'umang_tent_scared', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 220, y: 65, scale: 0.44, zIndex: 13, animate: 'shiver' },
            { id: 'ambon_tent_scared', pose: 'ep9_puppets/char_ambon_tent_scared.png', x: 490, y: 68, scale: 0.44, flipX: true, zIndex: 14, animate: 'shiver' },
          ],
        };
      default: // Scene 20: Cliffhanger di depan tenda
        return {
          bg: BG.backCamp,
          bgScale: interpolate(prog, [0, 1], [1.24, 1.16]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.72,
          darkness: interpolate(prog, [0, 0.75, 1], [0.25, 0.35, 0.85]),
          chars: [
            { id: 'umang_tent_scared', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 225, y: 65, scale: 0.44, zIndex: 13, animate: 'shiver' },
            { id: 'ambon_tent_scared', pose: 'ep9_puppets/char_ambon_tent_scared.png', x: 485, y: 68, scale: 0.44, flipX: true, zIndex: 14, animate: 'shiver' },
          ],
        };
    }
  };

  const renderSceneLayer = (
    sceneItem: (typeof sceneDataEp9)[number],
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
    const climbBounce = Math.sin(stepF * 0.3) * 5;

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
                : cfg.animate === 'climb'
                ? climbBounce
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
      <Audio src={staticFile(EP9_AUDIO_FILE)} volume={1.0} />
      <Audio src={staticFile('sfx/ep9_master_sfx.mp3')} volume={0.4} loop />

      {/* Layer Scene Sebelumnya (memudar halus saat transisi) */}
      {isTransitioning && prevScene && renderSceneLayer(prevScene, 1, 1)}

      {/* Layer Scene Aktif (cross-dissolve masuk dengan halus) */}
      {renderSceneLayer(activeScene, fadeInOpacity, 2)}

      {/* Kabut Dinamis Tipis & Lembut (kontinu di atas transisi agar menyatu) */}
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

      {/* Vignette Sinematik */}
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
          CREEPYPASTA • EP. 09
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
          TEROR PINTU TENDA & GAMELAN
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
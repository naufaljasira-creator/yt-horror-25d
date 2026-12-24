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
import { EP18_AUDIO_FILE, sceneDataEp18 } from './sceneDataEp18';
import { subtitlesEp18 } from './subtitlesEp18';

const BG = {
  livingRoom: 'ep16_puppets/bg_dozer_living_room_night.jpg',
  ritualTable: 'ep18_puppets/bg_ritual_tanduk_table.jpg',
  bogorDay: 'ep18_puppets/bg_bogor_camp_day.jpg',
  campfire: 'ep18_puppets/bg_bogor_campfire_night.jpg',
  jelangkung: 'ep18_puppets/bg_jelangkung_closeup.jpg',
  forestEdge: 'ep18_puppets/bg_bogor_forest_edge_night.jpg',
  tentBogor: 'ep18_puppets/bg_bogor_tent_interior_night.jpg',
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

export const Episode18: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeSub = subtitlesEp18.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec + 0.15
  );

  const titleOpacity = interpolate(frame, [0, 20, 190, 225], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeIdx = sceneDataEp18.findIndex(
    (s) => currentSec >= s.startSec && currentSec < s.endSec
  );
  const currentIdx = activeIdx >= 0 ? activeIdx : sceneDataEp18.length - 1;
  const activeScene = sceneDataEp18[currentIdx];
  const prevScene = currentIdx > 0 ? sceneDataEp18[currentIdx - 1] : null;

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
      case 1:
        return {
          bg: BG.livingRoom,
          bgScale: interpolate(prog, [0, 1], [1.06, 1.12]),
          bgX: 0, bgY: 0, rotDeg: 0, fogOpacity: 0.2, darkness: 0.16,
          chars: [
            { id: 'bapak', pose: 'ep18_puppets/char_bapak_hendra.png', x: 110, y: 25, scale: 1.38, zIndex: 13, animate: 'idle' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 545, y: 30, scale: 1.32, flipX: true, zIndex: 12, animate: 'shiver' },
          ],
        };
      case 2:
        return {
          bg: BG.livingRoom,
          bgScale: interpolate(prog, [0, 1], [1.12, 1.2]),
          bgX: 0, bgY: 0, rotDeg: 0, fogOpacity: 0.22, darkness: 0.18,
          chars: [
            { id: 'bapak', pose: 'ep18_puppets/char_bapak_hendra.png', x: 85, y: 20, scale: 1.42, zIndex: 12, animate: 'idle' },
            { id: 'hendra_antler', pose: 'ep18_puppets/char_hendra_antler.png', x: 485, y: 20, scale: 1.42, zIndex: 13, animate: 'idle' },
          ],
        };
      case 3:
        return {
          bg: BG.ritualTable,
          bgScale: interpolate(prog, [0, 1], [1.06, 1.14]),
          bgX: 0, bgY: 0, rotDeg: 0, fogOpacity: 0.35, darkness: 0.12,
          chars: [],
        };
      case 4:
        return {
          bg: BG.ritualTable,
          bgScale: 1.18,
          bgX: Math.sin(frame * 0.7) * 5.0,
          bgY: Math.cos(frame * 0.7) * 4.0,
          rotDeg: -1.6, fogOpacity: 0.45, darkness: 0.18,
          chars: [],
        };
      case 5:
        return {
          bg: BG.bogorDay,
          bgScale: interpolate(prog, [0, 1], [1.04, 1.1]),
          bgX: 0, bgY: 0, rotDeg: 0, fogOpacity: 0.2, darkness: 0.04,
          chars: [
            { id: 'asep', pose: 'ep18_puppets/char_asep_idle.png', x: 35, y: 155, scale: 0.64, zIndex: 10, animate: 'idle' },
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 185, y: 135, scale: 0.7, zIndex: 12, animate: 'idle' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 345, y: 135, scale: 0.7, zIndex: 12, animate: 'idle' },
            { id: 'doni', pose: 'ep13_puppets/char_doni_scared.png', x: 505, y: 145, scale: 0.68, zIndex: 11, animate: 'idle' },
            { id: 'sunanto', pose: 'ep13_puppets/char_sunanto_idle.png', x: 655, y: 135, scale: 0.7, flipX: true, zIndex: 12, animate: 'idle' },
            { id: 'dozer', pose: 'ep13_puppets/char_dozer_idle.png', x: 800, y: 155, scale: 0.66, flipX: true, zIndex: 10, animate: 'idle' },
          ],
        };
      case 6:
        return {
          bg: BG.bogorDay,
          bgScale: 1.08,
          bgX: interpolate(prog, [0, 1], [-12, 12]),
          bgY: 0, rotDeg: 0, fogOpacity: 0.22, darkness: 0.05,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 155, y: 135, scale: 0.76, zIndex: 12, animate: 'walk' },
            { id: 'hendra', pose: 'ep13_puppets/char_hendra_brave.png', x: 425, y: 135, scale: 0.76, zIndex: 12, animate: 'walk' },
            { id: 'asep', pose: 'ep18_puppets/char_asep_idle.png', x: 685, y: 140, scale: 0.74, zIndex: 11, animate: 'walk' },
          ],
        };
      case 7:
        return {
          bg: BG.bogorDay,
          bgScale: interpolate(prog, [0, 1], [1.1, 1.18]),
          bgX: 0, bgY: 0, rotDeg: 0, fogOpacity: 0.26, darkness: 0.06,
          chars: [
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 245, y: 135, scale: 0.78, zIndex: 12, animate: 'idle' },
            { id: 'dozer', pose: 'ep13_puppets/char_dozer_idle.png', x: 565, y: 135, scale: 0.78, flipX: true, zIndex: 12, animate: 'idle' },
          ],
        };
      case 8:
        return {
          bg: BG.campfire,
          bgScale: interpolate(prog, [0, 1], [1.06, 1.12]),
          bgX: 0, bgY: 0, rotDeg: 0, fogOpacity: 0.45, darkness: 0.14,
          chars: [
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 75, y: 145, scale: 0.72, zIndex: 12, animate: 'idle' },
            { id: 'doni_sit', pose: 'ep13_puppets/char_doni_sit.png', x: 275, y: 135, scale: 0.7, zIndex: 11, animate: 'idle' },
            { id: 'hendra_sit', pose: 'ep13_puppets/char_hendra_sit.png', x: 535, y: 135, scale: 0.7, zIndex: 11, animate: 'idle' },
            { id: 'dozer_sit', pose: 'ep13_puppets/char_dozer_sit.png', x: 715, y: 145, scale: 0.7, zIndex: 12, animate: 'idle' },
          ],
        };
      case 9:
        return {
          bg: BG.campfire,
          bgScale: interpolate(prog, [0, 1], [1.1, 1.18]),
          bgX: 0, bgY: 0, rotDeg: 0, fogOpacity: 0.5, darkness: 0.16,
          chars: [
            { id: 'hendra_sit', pose: 'ep13_puppets/char_hendra_sit.png', x: 165, y: 140, scale: 0.76, zIndex: 12, animate: 'idle' },
            { id: 'jelangkung', pose: 'ep18_puppets/prop_jelangkung.png', x: 430, y: 185, scale: 0.68, zIndex: 13, animate: 'float' },
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 645, y: 140, scale: 0.76, zIndex: 12, animate: 'idle' },
          ],
        };
      case 10:
        return {
          bg: BG.jelangkung,
          bgScale: interpolate(prog, [0, 1], [1.08, 1.24]),
          bgX: 0, bgY: 0, rotDeg: -2.2, fogOpacity: 0.62, darkness: 0.16,
          chars: [],
        };
      case 11:
        return {
          bg: BG.jelangkung,
          bgScale: 1.24,
          bgX: Math.sin(frame * 0.75) * 6.5,
          bgY: Math.cos(frame * 0.75) * 5.0,
          rotDeg: -2.6, fogOpacity: 0.68, darkness: 0.22,
          chars: [],
        };
      case 12:
        return {
          bg: BG.campfire,
          bgScale: interpolate(prog, [0, 1], [1.1, 1.2]),
          bgX: 0, bgY: 0, rotDeg: -2.0, fogOpacity: 0.62, darkness: 0.24,
          chars: [
            { id: 'doni_poss', pose: 'ep18_puppets/char_doni_possessed.png', x: 325, y: 125, scale: 0.96, zIndex: 13, animate: 'shiver' },
          ],
        };
      case 13:
        return {
          bg: BG.campfire,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.24]),
          bgX: 0, bgY: 0, rotDeg: -1.5, fogOpacity: 0.64, darkness: 0.24,
          chars: [
            { id: 'des_sit', pose: 'ep13_puppets/char_des_sit.png', x: 85, y: 135, scale: 0.74, zIndex: 11, animate: 'shiver' },
            { id: 'doni_poss', pose: 'ep18_puppets/char_doni_possessed.png', x: 425, y: 125, scale: 0.94, zIndex: 13, animate: 'shiver' },
          ],
        };
      case 14:
        return {
          bg: BG.campfire,
          bgScale: interpolate(prog, [0, 1], [1.2, 1.3]),
          bgX: 0, bgY: 0, rotDeg: -2.2, fogOpacity: 0.68, darkness: 0.28,
          chars: [
            { id: 'doni_poss', pose: 'ep18_puppets/char_doni_possessed.png', x: 335, y: 115, scale: 1.04, zIndex: 13, animate: 'shiver' },
          ],
        };
      case 15:
        return {
          bg: BG.campfire,
          bgScale: interpolate(prog, [0, 1], [1.08, 1.16]),
          bgX: 0, bgY: 0, rotDeg: 0, fogOpacity: 0.56, darkness: 0.2,
          chars: [
            { id: 'hendra_doa', pose: 'ep13_puppets/char_hendra_doa.png', x: 145, y: 135, scale: 0.84, zIndex: 12, animate: 'none' },
            { id: 'doni_poss', pose: 'ep18_puppets/char_doni_possessed.png', x: 465, y: 130, scale: 0.88, zIndex: 12, animate: 'shiver' },
          ],
        };
      case 16:
        return {
          bg: BG.campfire,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.22]),
          bgX: 0, bgY: 0, rotDeg: 0, fogOpacity: 0.58, darkness: 0.22,
          chars: [
            { id: 'dozer_assist', pose: 'ep18_puppets/char_dozer_assist.png', x: 155, y: 130, scale: 0.9, zIndex: 13, animate: 'idle' },
            { id: 'doni_sit', pose: 'ep13_puppets/char_doni_sit.png', x: 525, y: 135, scale: 0.78, zIndex: 11, animate: 'idle' },
          ],
        };
      case 17:
        return {
          bg: BG.forestEdge,
          bgScale: interpolate(prog, [0, 1], [1.08, 1.18]),
          bgX: 0, bgY: 0, rotDeg: -2.0, fogOpacity: 0.72, darkness: 0.24,
          chars: [
            { id: 'pak_komar', pose: 'ep18_puppets/char_pak_komar.png', x: 345, y: 130, scale: 1.02, zIndex: 13, animate: 'float' },
          ],
        };
      case 18:
        return {
          bg: BG.forestEdge,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.24]),
          bgX: 0, bgY: 0, rotDeg: 0, fogOpacity: 0.68, darkness: 0.22,
          chars: [
            { id: 'pak_komar', pose: 'ep18_puppets/char_pak_komar.png', x: 155, y: 120, scale: 1.08, zIndex: 13, animate: 'idle' },
            { id: 'des', pose: 'ep13_puppets/char_des_idle.png', x: 565, y: 135, scale: 0.88, flipX: true, zIndex: 11, animate: 'shiver' },
          ],
        };
      case 19:
        return {
          bg: BG.forestEdge,
          bgScale: 1.16,
          bgX: interpolate(prog, [0, 1], [-10, 12]),
          bgY: 0, rotDeg: 0, fogOpacity: 0.74, darkness: 0.26,
          chars: [
            { id: 'pak_komar', pose: 'ep18_puppets/char_pak_komar.png', x: interpolate(prog, [0, 1], [240, 120]), y: 130, scale: 1.0, opacity: interpolate(prog, [0, 0.8, 1], [1, 0.4, 0]), zIndex: 12, animate: 'walk' },
          ],
        };
      default:
        return {
          bg: BG.tentBogor,
          bgScale: interpolate(prog, [0, 1], [1.12, 1.06]),
          bgX: 0, bgY: 0, rotDeg: 0, fogOpacity: 0.35,
          darkness: interpolate(prog, [0, 0.7, 1], [0.22, 0.42, 0.92]),
          chars: [
            { id: 'sunanto_sick', pose: 'ep18_puppets/char_sunanto_sick.png', x: 335, y: 145, scale: 0.94, zIndex: 13, animate: 'shiver' },
          ],
        };
    }
  };

  const renderSceneLayer = (
    sceneItem: (typeof sceneDataEp18)[number],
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
      <Audio src={staticFile(EP18_AUDIO_FILE)} volume={1.0} />
      <Audio src={staticFile('sfx/ep18_master_sfx.mp3')} volume={0.42} loop />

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
          DOZER PART 2 • PART 1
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
          JELANGKUNG GUNUNG BOGOR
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
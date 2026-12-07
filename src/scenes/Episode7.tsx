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
import { EP7_AUDIO_FILE, sceneDataEp7 } from './sceneDataEp7';
import { subtitlesEp7 } from './subtitlesEp7';

const BG = {
  sit: 'ep6_puppets/bg_ending_forest_sit.jpg',
  trailDawn: 'ep7_puppets/bg_trail_dawn_descent.jpg',
  basecamp: 'ep7_puppets/bg_basecamp_dawn.jpg',
  dirtLeaf: 'ep7_puppets/bg_insert_dirt_leaf.jpg',
  crackWatch: 'ep7_puppets/bg_insert_cracked_watch.jpg',
  edgeFog: 'ep7_puppets/bg_basecamp_edge_fog.jpg',
  eyesTrees: 'ep7_puppets/bg_ending_eyes_trees.jpg',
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
  pale?: boolean;
  isDito?: boolean;
}

interface StageConfig {
  bg: string;
  bgScale: number;
  bgX: number;
  bgY: number;
  rotDeg: number;
  fogOpacity: number;
  porchGlow?: number;
  headlamp?: { angle: number; sweep?: boolean };
  darkness?: number;
  chars: CharConfig[];
}

export const Episode7: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeSub = subtitlesEp7.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec + 0.15
  );

  const titleOpacity = interpolate(frame, [0, 20, 190, 225], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeScene =
    sceneDataEp7.find((s) => currentSec >= s.startSec && currentSec < s.endSec) ||
    sceneDataEp7[sceneDataEp7.length - 1];

  const sceneStartFrame = Math.round(activeScene.startSec * fps);
  const sceneEndFrame = Math.round(activeScene.endSec * fps);
  const sf = Math.max(0, frame - sceneStartFrame);
  const dur = Math.max(1, sceneEndFrame - sceneStartFrame);
  const prog = Math.min(1, sf / dur);

  const fogX1 = ((frame * -0.85) % 1080) - 200;
  const fogX2 = ((frame * 1.25) % 1080) - 540;
  const lampFlicker = 0.92 + Math.sin(frame * 0.35) * 0.06;

  // Stop-motion 7.5 FPS untuk puppet
  const stepF = Math.floor(sf / 4) * 4;
  const walkBounce = Math.abs(Math.sin(stepF * 0.24)) * 12;
  const walkTilt = Math.sin(stepF * 0.16) * 2.5;
  const shiverX = Math.sin(stepF * 2.0) * 3.5;

  const scene3Start = Math.round((sceneDataEp7[2]?.startSec ?? 12) * fps);
  const scene7Start = Math.round((sceneDataEp7[6]?.startSec ?? 45) * fps);
  const scene19Start = Math.round((sceneDataEp7[18]?.startSec ?? 130) * fps);

  const getStage = (id: number): StageConfig => {
    switch (id) {
      case 1: // Terduduk lemas di jalur gelap
        return {
          bg: BG.sit,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.28]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.45,
          darkness: 0.18,
          chars: [],
        };

      case 2: // Close-up Dito cek pergelangan tangan kosong
        return {
          bg: BG.trailDawn,
          bgScale: 1.34,
          bgX: -20,
          bgY: -20,
          rotDeg: 0,
          fogOpacity: 0.5,
          darkness: 0.25,
          chars: [
            { id: 'dito', pose: 'ep5_puppets/char_dito_idle.png', x: 250, y: 110, scale: 1.24, zIndex: 12, animate: 'idle', isDito: true },
          ],
        };

      case 3: // Bangkit & turun jalur berkabut dini hari
        return {
          bg: BG.trailDawn,
          bgScale: interpolate(prog, [0, 1], [1.2, 1.28]),
          bgX: interpolate(prog, [0, 1], [35, -35]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.55,
          headlamp: { angle: -4 },
          chars: [
            { id: 'dito', pose: 'ep5_puppets/char_dito_walk.png', x: interpolate(prog, [0, 1], [380, 480]), y: 250, scale: 0.82, zIndex: 12, animate: 'walk', isDito: true },
            { id: 'rina', pose: 'ep5_puppets/char_rina_walk.png', x: interpolate(prog, [0, 1], [190, 290]), y: 255, scale: 0.8, zIndex: 11, animate: 'walk' },
            { id: 'bagas', pose: 'ep5_puppets/char_bagas_walk.png', x: interpolate(prog, [0, 1], [10, 100]), y: 265, scale: 0.78, zIndex: 10, animate: 'walk', pale: true },
          ],
        };

      case 4: // Bagas berjalan paling belakang dengan langkah kaku, pucat, tatapan kosong
        return {
          bg: BG.trailDawn,
          bgScale: 1.3,
          bgX: interpolate(prog, [0, 1], [-20, 20]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.6,
          chars: [
            { id: 'bagas', pose: 'ep5_puppets/char_bagas_walk.png', x: 260, y: 140, scale: 1.16, zIndex: 12, animate: 'walk', pale: true },
            { id: 'rina', pose: 'ep5_puppets/char_rina_walk.png', x: 650, y: 280, scale: 0.72, blur: 4, opacity: 0.75, zIndex: 8, animate: 'walk' },
          ],
        };

      case 5: // Rina menoleh ke belakang, bayangan bungkuk samar di kejauhan
        return {
          bg: BG.trailDawn,
          bgScale: interpolate(prog, [0, 1], [1.24, 1.34]),
          bgX: 25,
          bgY: 0,
          rotDeg: 3,
          fogOpacity: 0.72,
          darkness: 0.25,
          chars: [
            { id: 'nenek', pose: 'ep6_puppets/char_nenek_idle.png', x: 110, y: 380, scale: 0.46, opacity: 0.48, blur: 3, zIndex: 6, animate: 'none' },
            { id: 'rina', pose: 'ep5_puppets/char_rina_scared.png', x: 460, y: 150, scale: 1.12, flipX: true, zIndex: 12, animate: 'shiver' },
          ],
        };

      case 6: // Bau melati & tanah basah tak kunjung hilang
        return {
          bg: BG.trailDawn,
          bgScale: interpolate(prog, [0, 1], [1.22, 1.36]),
          bgX: 0,
          bgY: -15,
          rotDeg: -2,
          fogOpacity: 0.78,
          darkness: 0.28,
          headlamp: { angle: -6, sweep: true },
          chars: [
            { id: 'dito', pose: 'ep5_puppets/char_dito_alert.png', x: 260, y: 160, scale: 1.1, zIndex: 12, animate: 'idle', isDito: true },
          ],
        };

      case 7: // Lampu Basecamp terlihat menjelang subuh
        return {
          bg: BG.basecamp,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.3]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.42,
          porchGlow: 0.9,
          chars: [],
        };

      case 8: // Tiba di teras Basecamp: skala realistis & Penjaga menghadap Dito/Rina
        return {
          bg: BG.basecamp,
          bgScale: 1.24,
          bgX: interpolate(prog, [0, 1], [20, -20]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.35,
          porchGlow: 0.95,
          chars: [
            { id: 'penjaga', pose: 'ep7_puppets/char_penjaga_coffee.png', x: 560, y: 120, scale: 1.18, flipX: false, zIndex: 12, animate: 'idle', warmLight: true },
            { id: 'dito', pose: 'ep5_puppets/char_dito_idle.png', x: 210, y: 130, scale: 1.15, zIndex: 11, animate: 'idle', warmLight: true },
            { id: 'rina', pose: 'ep5_puppets/char_rina_cold.png', x: -10, y: 135, scale: 1.12, zIndex: 10, animate: 'shiver', warmLight: true },
          ],
        };

      case 9: // Close-up Penjaga Basecamp bertanya pelan (menghadap lawan bicara)
        return {
          bg: BG.basecamp,
          bgScale: 1.34,
          bgX: -25,
          bgY: -15,
          rotDeg: 0,
          fogOpacity: 0.3,
          porchGlow: 1.0,
          chars: [
            { id: 'penjaga', pose: 'ep7_puppets/char_penjaga_ask.png', x: 250, y: 40, scale: 1.42, flipX: false, zIndex: 14, animate: 'idle', warmLight: true },
          ],
        };

      case 10: // Dito menceritakan kejadian pasar & jam tangan (hadap-hadapan)
        return {
          bg: BG.basecamp,
          bgScale: 1.28,
          bgX: 20,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.32,
          porchGlow: 0.9,
          chars: [
            { id: 'dito', pose: 'ep5_puppets/char_dito_idle.png', x: 70, y: 90, scale: 1.28, zIndex: 12, animate: 'idle', warmLight: true },
            { id: 'penjaga', pose: 'ep7_puppets/char_penjaga_ask.png', x: 520, y: 95, scale: 1.26, flipX: false, zIndex: 11, animate: 'none', warmLight: true },
          ],
        };

      case 11: // Panning & Zoom-in langsung ke raut wajah Penjaga Basecamp yang tegang & pucat
        return {
          bg: BG.basecamp,
          bgScale: interpolate(prog, [0, 1], [1.28, 1.6]),
          bgX: interpolate(prog, [0, 1], [-10, -45]),
          bgY: interpolate(prog, [0, 1], [-10, 50]),
          rotDeg: 0,
          fogOpacity: 0.4,
          porchGlow: 0.85,
          darkness: interpolate(prog, [0, 1], [0.2, 0.36]),
          chars: [
            {
              id: 'penjaga',
              pose: 'ep7_puppets/char_penjaga_grim.png',
              x: interpolate(prog, [0, 1], [290, 230]),
              y: interpolate(prog, [0, 1], [60, -240]),
              scale: interpolate(prog, [0, 1], [1.38, 2.05]),
              flipX: false,
              zIndex: 14,
              animate: 'none',
              warmLight: true,
              pale: true,
            },
          ],
        };

      case 12: // "Nggak ada satu pun yang sempat bawa barang dari sana, kan?"
        return {
          bg: BG.basecamp,
          bgScale: 1.32,
          bgX: 0,
          bgY: -10,
          rotDeg: 0,
          fogOpacity: 0.4,
          porchGlow: 0.85,
          darkness: 0.25,
          chars: [
            { id: 'penjaga', pose: 'ep7_puppets/char_penjaga_grim.png', x: 500, y: 90, scale: 1.3, flipX: false, zIndex: 12, animate: 'none', warmLight: true, pale: true },
            { id: 'dito', pose: 'ep5_puppets/char_dito_alert.png', x: 70, y: 95, scale: 1.26, zIndex: 12, animate: 'idle', warmLight: true },
          ],
        };

      case 13: // Dito & Rina menoleh ke Bagas yang diam & pucat
        return {
          bg: BG.basecamp,
          bgScale: 1.26,
          bgX: interpolate(prog, [0, 1], [-25, 25]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.42,
          porchGlow: 0.85,
          chars: [
            { id: 'rina', pose: 'ep5_puppets/char_rina_scared.png', x: 0, y: 120, scale: 1.18, zIndex: 11, animate: 'shiver', warmLight: true },
            { id: 'dito', pose: 'ep5_puppets/char_dito_alert.png', x: 260, y: 115, scale: 1.2, zIndex: 12, animate: 'idle', warmLight: true },
            { id: 'bagas', pose: 'ep5_puppets/char_bagas_idle.png', x: 590, y: 125, scale: 1.18, flipX: true, zIndex: 10, animate: 'none', warmLight: true, pale: true },
          ],
        };

      case 14: // Close-up Bagas diam, pucat, menunduk merogoh saku
        return {
          bg: BG.basecamp,
          bgScale: 1.38,
          bgX: 25,
          bgY: -15,
          rotDeg: 0,
          fogOpacity: 0.45,
          porchGlow: 0.9,
          darkness: 0.24,
          chars: [
            { id: 'bagas', pose: 'ep5_puppets/char_bagas_idle.png', x: 240, y: 50, scale: 1.42, zIndex: 14, animate: 'shiver', warmLight: true, pale: true },
          ],
        };

      case 15: // Insert Shot: bungkusan berisi tanah basah & daun kering
        return {
          bg: BG.dirtLeaf,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.36]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.35,
          porchGlow: 0.7,
          darkness: 0.18,
          chars: [],
        };

      case 16: // Benda berat jatuh dari tas ke lantai kayu (shake)
        return {
          bg: BG.crackWatch,
          bgScale: 1.24,
          bgX: Math.sin(sf * 2.2) * 10,
          bgY: Math.cos(sf * 2.2) * 8,
          rotDeg: 0,
          fogOpacity: 0.4,
          darkness: 0.25,
          chars: [],
        };

      case 17: // Insert Shot: jam tangan berlumpur, kaca retak, berhenti di 18:30
        return {
          bg: BG.crackWatch,
          bgScale: interpolate(prog, [0, 1], [1.22, 1.42]),
          bgX: 0,
          bgY: -10,
          rotDeg: 0,
          fogOpacity: 0.45,
          darkness: 0.22,
          chars: [],
        };

      case 18: // Penjaga Basecamp mendekat ke kuping "saya" (Dito) sambil berbisik
        return {
          bg: BG.basecamp,
          bgScale: interpolate(prog, [0, 1], [1.3, 1.44]),
          bgX: interpolate(prog, [0, 1], [10, -25]),
          bgY: -15,
          rotDeg: -2.5,
          fogOpacity: 0.55,
          porchGlow: 0.65,
          darkness: 0.42,
          chars: [
            { id: 'dito', pose: 'ep5_puppets/char_dito_idle.png', x: 110, y: 10, scale: 1.5, zIndex: 12, animate: 'none', warmLight: true },
            {
              id: 'penjaga',
              pose: 'ep7_puppets/char_penjaga_grim.png',
              x: interpolate(prog, [0, 0.55, 1], [540, 345, 330]),
              y: 15,
              scale: 1.48,
              flipX: false,
              zIndex: 15,
              animate: 'none',
              warmLight: true,
              pale: true,
            },
          ],
        };

      case 19: // Jalur hutan berkabut di belakang Basecamp, suara pasar terdengar lagi
        return {
          bg: BG.edgeFog,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.34]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.78,
          darkness: 0.25,
          chars: [],
        };

      default: // Scene 20: Finale — sepasang mata hitam pekat di balik pepohonan
        return {
          bg: BG.eyesTrees,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.44]),
          bgX: Math.sin(sf * 0.6) * 3,
          bgY: -10,
          rotDeg: 0,
          fogOpacity: 0.62,
          darkness: interpolate(prog, [0, 0.75, 1], [0.15, 0.25, 0.85]),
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
      ? 'drop-shadow(0 0 18px rgba(255,165,60,0.4)) drop-shadow(18px 24px 14px rgba(0,0,0,0.85))'
      : 'drop-shadow(18px 24px 14px rgba(0,0,0,0.85))';
    const paleFilter = cfg.pale ? ' saturate(0.32) brightness(1.06) contrast(0.95)' : '';

    return (
      <div
        key={cfg.id}
        style={{
          position: 'absolute',
          left: `${cfg.x + (cfg.animate === 'shiver' ? shiverX : 0)}px`,
          bottom: `${cfg.y}px`,
          zIndex: cfg.zIndex ?? 10,
          opacity: (cfg.opacity ?? 1) * interpolate(enter, [0, 1], [0.75, 1]),
          filter: `${warmFilter}${paleFilter}${cfg.blur ? ` blur(${cfg.blur}px)` : ''}`,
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
      <Audio src={staticFile(EP7_AUDIO_FILE)} volume={1.0} />
      <Audio src={staticFile('sfx/ambience_mountain_storm.mp3')} volume={0.05} loop />

      {/* Langkah kaki turun gunung (Scene 3 - 6) */}
      <Sequence from={scene3Start} durationInFrames={Math.max(1, scene7Start - scene3Start)}>
        <Audio src={staticFile('sfx/footsteps_forest_leaves.mp3')} volume={0.05} loop />
      </Sequence>

      {/* Suara keramaian pasar gaib kembali samar di Finale (Scene 19 - 20) */}
      <Sequence from={scene19Start}>
        <Audio
          src={staticFile('sfx/ghostly_bazaar_crowd.mp3')}
          volume={interpolate(frame, [scene19Start, scene19Start + 90], [0.02, 0.1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })}
          loop
        />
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

      {/* ----------------- LAYER 2: CAHAYA LAMPU TERAS BASECAMP ----------------- */}
      {st.porchGlow && st.porchGlow > 0 && (
        <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 6 }}>
          <div
            style={{
              position: 'absolute',
              top: '12%',
              left: '15%',
              width: '70%',
              height: '40%',
              background:
                'radial-gradient(ellipse at center, rgba(255,220,130,0.65) 0%, rgba(255,145,40,0.3) 45%, transparent 80%)',
              mixBlendMode: 'screen',
              opacity: st.porchGlow * 0.7 * lampFlicker,
              filter: 'blur(22px)',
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
              'linear-gradient(90deg, transparent, rgba(205,215,235,0.5), transparent, rgba(205,215,235,0.4), transparent)',
            filter: 'blur(26px)',
          }}
        />
      </div>

      {/* ----------------- LAYER 4: KARAKTER 2.5D PUPPET ----------------- */}
      <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 10 }}>
        {st.chars.map((c) => renderChar(c))}
      </AbsoluteFill>

      {/* ----------------- LAYER 5: KABUT DEPAN ----------------- */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateX(${fogX2}px)`,
          opacity: st.fogOpacity * 0.6,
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
              'linear-gradient(90deg, transparent, rgba(225,235,250,0.42), transparent, rgba(210,220,240,0.35), transparent)',
            filter: 'blur(24px)',
          }}
        />
      </div>

      {/* Vignette & Kegelapan Sinematik */}
      <AbsoluteFill
        style={{
          backgroundColor: `rgba(3, 5, 10, ${st.darkness ?? 0.12})`,
          boxShadow: 'inset 0 0 180px rgba(0,0,0,0.88)',
          pointerEvents: 'none',
          zIndex: 25,
        }}
      />

      {/* ----------------- OVERLAY FINALE (SCENE 20) ----------------- */}
      {activeScene.id === 20 && prog > 0.72 && (
        <div
          style={{
            position: 'absolute',
            top: '44%',
            left: '60px',
            right: '60px',
            textAlign: 'center',
            opacity: interpolate(prog, [0.72, 0.9], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            zIndex: 45,
          }}
        >
          <div
            style={{
              color: '#ff5252',
              fontSize: '54px',
              fontFamily: 'Georgia, serif',
              fontWeight: 900,
              letterSpacing: '6px',
              textShadow: '0 0 30px rgba(229,57,53,0.85)',
            }}
          >
            TAMAT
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
          CREEPYPASTA • EP. 07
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
          UTANG DI 2.800 MDPL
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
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
import { EP8_AUDIO_FILE, sceneDataEp8 } from './sceneDataEp8';
import { subtitlesEp8 } from './subtitlesEp8';

const BG = {
  garung: 'ep8_puppets/bg_basecamp_garung.jpeg',
  ojek: 'ep8_puppets/bg_ojek_rocky_road.jpeg',
  pos1: 'ep8_puppets/bg_pos1_farm_hut.jpeg',
  trail: 'ep8_puppets/bg_trail_pos1_pos2.jpeg',
  pos2: 'ep8_puppets/bg_pos2_fallen_log.jpeg',
  fork: 'ep8_puppets/bg_fork_steep_left.jpeg',
  left: 'ep8_puppets/bg_left_flat_trail.jpeg',
  klobot: 'ep8_puppets/bg_insert_klobot_oil.jpeg',
  kresek: 'ep8_puppets/bg_insert_kresek_ubi.jpeg',
  valley: 'ep8_puppets/bg_valley_tall_grass.jpeg',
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

export const Episode8: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeSub = subtitlesEp8.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec + 0.15
  );

  const titleOpacity = interpolate(frame, [0, 20, 190, 225], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeScene =
    sceneDataEp8.find((s) => currentSec >= s.startSec && currentSec < s.endSec) ||
    sceneDataEp8[sceneDataEp8.length - 1];

  const sceneStartFrame = Math.round(activeScene.startSec * fps);
  const sceneEndFrame = Math.round(activeScene.endSec * fps);
  const sf = Math.max(0, frame - sceneStartFrame);
  const dur = Math.max(1, sceneEndFrame - sceneStartFrame);
  const prog = Math.min(1, sf / dur);

  // Kabut dinamis tipis & lembut (bergeser halus multi-lapisan)
  const fogX1 = Math.sin(frame * 0.012) * 140 - 120;
  const fogX2 = Math.cos(frame * 0.016) * 180 - 160;
  const fogY3 = Math.sin(frame * 0.01) * 35;

  // Stop-motion 7.5 FPS untuk puppet
  const stepF = Math.floor(sf / 4) * 4;
  const walkBounce = Math.abs(Math.sin(stepF * 0.24)) * 10;
  const walkTilt = Math.sin(stepF * 0.16) * 2.0;
  const shiverX = Math.sin(stepF * 2.0) * 3.0;

  const scene5Start = Math.round((sceneDataEp8[4]?.startSec ?? 25) * fps);
  const scene8Start = Math.round((sceneDataEp8[7]?.startSec ?? 45) * fps);
  const scene10Start = Math.round((sceneDataEp8[9]?.startSec ?? 58) * fps);
  const scene13Start = Math.round((sceneDataEp8[12]?.startSec ?? 80) * fps);

  const getStage = (id: number): StageConfig => {
    switch (id) {
      case 1: // Berempat tiba di Basecamp Garung (proporsi realistis terhadap halaman & rumah)
        return {
          bg: BG.garung,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.25]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.42,
          darkness: 0.1,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_idle.png', x: 85, y: 205, scale: 0.86, zIndex: 12, animate: 'idle' },
            { id: 'ambon', pose: 'ep8_puppets/char_ambon_idle.png', x: 295, y: 210, scale: 0.86, zIndex: 11, animate: 'idle' },
            { id: 'arif', pose: 'ep8_puppets/char_arif_idle.png', x: 505, y: 215, scale: 0.84, flipX: true, zIndex: 10, animate: 'idle' },
            { id: 'engkoh', pose: 'ep8_puppets/char_engkoh_idle.png', x: 695, y: 215, scale: 0.84, flipX: true, zIndex: 9, animate: 'idle' },
          ],
        };

      case 2: // Basecamp Garung terasa sepi sekali
        return {
          bg: BG.garung,
          bgScale: 1.26,
          bgX: interpolate(prog, [0, 1], [30, -30]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.55,
          darkness: 0.16,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_alert.png', x: 300, y: 180, scale: 0.96, zIndex: 12, animate: 'idle' },
          ],
        };

      case 3: // Jalan berbatu terjal menuju Pos 1
        return {
          bg: BG.ojek,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.32]),
          bgX: 0,
          bgY: interpolate(prog, [0, 1], [15, -20]),
          rotDeg: 0,
          fogOpacity: 0.5,
          darkness: 0.12,
          chars: [],
        };

      case 4: // Pos 1: Petani bertopi rotan melirik sinis ke Umang (proporsi realistis)
        return {
          bg: BG.pos1,
          bgScale: 1.24,
          bgX: interpolate(prog, [0, 1], [-18, 18]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.52,
          darkness: 0.15,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_idle.png', x: 110, y: 185, scale: 0.92, zIndex: 12, animate: 'idle' },
            { id: 'petani', pose: 'ep8_puppets/char_petani_sinis.png', x: 560, y: 205, scale: 0.88, flipX: true, zIndex: 11, animate: 'none' },
          ],
        };

      case 5: // Pos 1 -> Pos 2: Jalan lurus ke depan, karakter berjalan MENJAUHI kamera mengikuti jalur
        return {
          bg: BG.trail,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.26]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.5,
          chars: [
            {
              id: 'ambon',
              pose: 'ep8_puppets/char_ambon_walk.png',
              x: interpolate(prog, [0, 1], [470, 445]),
              y: interpolate(prog, [0, 1], [375, 455]),
              scale: interpolate(prog, [0, 1], [0.58, 0.44]),
              zIndex: 9,
              animate: 'walk',
            },
            {
              id: 'arif',
              pose: 'ep8_puppets/char_arif_tired.png',
              x: interpolate(prog, [0, 1], [400, 415]),
              y: interpolate(prog, [0, 1], [315, 400]),
              scale: interpolate(prog, [0, 1], [0.68, 0.52]),
              zIndex: 10,
              animate: 'walk',
            },
            {
              id: 'engkoh',
              pose: 'ep8_puppets/char_engkoh_walk.png',
              x: interpolate(prog, [0, 1], [355, 385]),
              y: interpolate(prog, [0, 1], [250, 345]),
              scale: interpolate(prog, [0, 1], [0.78, 0.6]),
              zIndex: 11,
              animate: 'walk',
            },
            {
              id: 'umang',
              pose: 'ep8_puppets/char_umang_walk.png',
              x: interpolate(prog, [0, 1], [310, 360]),
              y: interpolate(prog, [0, 1], [180, 285]),
              scale: interpolate(prog, [0, 1], [0.9, 0.7]),
              zIndex: 12,
              animate: 'walk',
            },
          ],
        };

      case 6: // Pos 2 batang pohon melintang
        return {
          bg: BG.pos2,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.26]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.48,
          chars: [
            { id: 'ambon', pose: 'ep8_puppets/char_ambon_idle.png', x: 150, y: 215, scale: 0.84, zIndex: 11, animate: 'idle' },
            { id: 'umang', pose: 'ep8_puppets/char_umang_idle.png', x: 355, y: 220, scale: 0.84, zIndex: 12, animate: 'idle' },
            { id: 'arif', pose: 'ep8_puppets/char_arif_tired.png', x: 560, y: 225, scale: 0.82, flipX: true, zIndex: 10, animate: 'idle' },
          ],
        };

      case 7: // Lanjut menuju Pos 3: berjalan menjauhi kamera mengikuti jalur menanjak
        return {
          bg: BG.trail,
          bgScale: interpolate(prog, [0, 1], [1.2, 1.28]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.56,
          chars: [
            {
              id: 'ambon',
              pose: 'ep8_puppets/char_ambon_walk.png',
              x: interpolate(prog, [0, 1], [455, 435]),
              y: interpolate(prog, [0, 1], [355, 440]),
              scale: interpolate(prog, [0, 1], [0.62, 0.46]),
              zIndex: 10,
              animate: 'walk',
            },
            {
              id: 'engkoh',
              pose: 'ep8_puppets/char_engkoh_walk.png',
              x: interpolate(prog, [0, 1], [390, 405]),
              y: interpolate(prog, [0, 1], [285, 375]),
              scale: interpolate(prog, [0, 1], [0.74, 0.56]),
              zIndex: 11,
              animate: 'walk',
            },
            {
              id: 'umang',
              pose: 'ep8_puppets/char_umang_walk.png',
              x: interpolate(prog, [0, 1], [320, 365]),
              y: interpolate(prog, [0, 1], [200, 305]),
              scale: interpolate(prog, [0, 1], [0.88, 0.68]),
              zIndex: 12,
              animate: 'walk',
            },
          ],
        };

      case 8: // Persimpangan: tanjakan curam vs jalur kiri
        return {
          bg: BG.fork,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.26]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.6,
          darkness: 0.16,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_idle.png', x: 340, y: 215, scale: 0.84, zIndex: 12, animate: 'idle' },
          ],
        };

      case 9: // Suara misterius dari depan: "Ambil kiri, Mang!"
        return {
          bg: BG.fork,
          bgScale: interpolate(prog, [0, 1], [1.26, 1.36]),
          bgX: 20,
          bgY: -10,
          rotDeg: 0,
          fogOpacity: 0.65,
          darkness: 0.22,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_alert.png', x: 290, y: 150, scale: 1.06, flipX: true, zIndex: 12, animate: 'idle' },
          ],
        };

      case 10: // Umang melangkah masuk jalur kiri lurus ke depan (menjauhi kamera)
        return {
          bg: BG.left,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.26]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.64,
          darkness: 0.18,
          chars: [
            {
              id: 'umang',
              pose: 'ep8_puppets/char_umang_walk.png',
              x: interpolate(prog, [0, 1], [340, 395]),
              y: interpolate(prog, [0, 1], [190, 345]),
              scale: interpolate(prog, [0, 1], [0.9, 0.62]),
              zIndex: 12,
              animate: 'walk',
            },
          ],
        };

      case 11: // 20 menit hingga 1 jam berjalan, rombongan sama sekali tak terlihat
        return {
          bg: BG.left,
          bgScale: interpolate(prog, [0, 1], [1.2, 1.3]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.72,
          darkness: 0.24,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_alert.png', x: 340, y: 235, scale: 0.8, zIndex: 12, animate: 'idle' },
          ],
        };

      case 12: // Close-up Umang curiga
        return {
          bg: BG.left,
          bgScale: 1.34,
          bgX: -18,
          bgY: -12,
          rotDeg: 0,
          fogOpacity: 0.68,
          darkness: 0.26,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_alert.png', x: 280, y: 125, scale: 1.12, zIndex: 12, animate: 'idle' },
          ],
        };

      case 13: // Berhenti merokok & ragu bolak-balik (Dutch Angle)
        return {
          bg: BG.left,
          bgScale: interpolate(prog, [0, 1], [1.22, 1.32]),
          bgX: 0,
          bgY: 0,
          rotDeg: 2.5,
          fogOpacity: 0.72,
          darkness: 0.28,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_idle.png', x: 310, y: 185, scale: 0.94, zIndex: 12, animate: 'idle' },
          ],
        };

      case 14: // Kakek pemikul kayu muncul dari jalur belakang mendekat (skala membesar natural)
        return {
          bg: BG.left,
          bgScale: 1.24,
          bgX: interpolate(prog, [0, 1], [-15, 15]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.7,
          darkness: 0.24,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_alert.png', x: 130, y: 195, scale: 0.92, zIndex: 12, animate: 'idle' },
            {
              id: 'kakek',
              pose: 'ep8_puppets/char_kakek_pikul.png',
              x: interpolate(prog, [0, 1], [590, 520]),
              y: interpolate(prog, [0, 1], [275, 195]),
              scale: interpolate(prog, [0, 1], [0.76, 0.94]),
              flipX: true,
              zIndex: 11,
              animate: 'walk',
            },
          ],
        };

      case 15: // Kakek menyapa ramah (proporsi sejajar dengan Umang)
        return {
          bg: BG.left,
          bgScale: 1.3,
          bgX: 12,
          bgY: -8,
          rotDeg: 0,
          fogOpacity: 0.65,
          darkness: 0.22,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_idle.png', x: 110, y: 155, scale: 1.02, zIndex: 11, animate: 'idle' },
            { id: 'kakek', pose: 'ep8_puppets/char_kakek_talk.png', x: 520, y: 155, scale: 1.02, flipX: true, zIndex: 12, animate: 'idle' },
          ],
        };

      case 16: // Insert Shot: Rokok lintingan daun tebu ditaburi minyak
        return {
          bg: BG.klobot,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.34]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.38,
          darkness: 0.16,
          chars: [],
        };

      case 17: // Insert Shot: Kresek hitam berisi ubi & singkong bakar mengepul asap
        return {
          bg: BG.kresek,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.34]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.42,
          darkness: 0.18,
          chars: [],
        };

      case 18: // Kakek mengaku "Umur saya 121 tahun, Mas" (Zoom-in tegang ke wajah)
        return {
          bg: BG.left,
          bgScale: interpolate(prog, [0, 1], [1.26, 1.46]),
          bgX: interpolate(prog, [0, 1], [10, -20]),
          bgY: -12,
          rotDeg: -2.2,
          fogOpacity: 0.72,
          darkness: 0.32,
          chars: [
            {
              id: 'kakek',
              pose: 'ep8_puppets/char_kakek_talk.png',
              x: 280,
              y: interpolate(prog, [0, 1], [105, -80]),
              scale: interpolate(prog, [0, 1], [1.16, 1.52]),
              flipX: true,
              zIndex: 14,
              animate: 'none',
            },
          ],
        };

      case 19: // Umang tertegun, Kakek menyerahkan kresek hitam ("Bawa turun ya, Mas")
        return {
          bg: BG.left,
          bgScale: 1.28,
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.66,
          darkness: 0.26,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_shock.png', x: 105, y: 155, scale: 1.02, zIndex: 12, animate: 'none' },
            { id: 'kakek', pose: 'ep8_puppets/char_kakek_give.png', x: 510, y: 155, scale: 1.02, flipX: true, zIndex: 13, animate: 'none' },
          ],
        };

      default: // Scene 20: Umang berjalan menjauhi kamera ke lembahan gelap berilalang tinggi
        return {
          bg: BG.valley,
          bgScale: interpolate(prog, [0, 1], [1.26, 1.18]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.76,
          darkness: interpolate(prog, [0, 0.75, 1], [0.22, 0.32, 0.85]),
          chars: [
            {
              id: 'umang',
              pose: 'ep8_puppets/char_umang_walk.png',
              x: interpolate(prog, [0, 1], [360, 415]),
              y: interpolate(prog, [0, 1], [210, 360]),
              scale: interpolate(prog, [0, 1], [0.84, 0.56]),
              zIndex: 12,
              animate: 'walk',
            },
          ],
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

    return (
      <div
        key={cfg.id}
        style={{
          position: 'absolute',
          left: `${cfg.x + (cfg.animate === 'shiver' ? shiverX : 0)}px`,
          bottom: `${cfg.y}px`,
          zIndex: cfg.zIndex ?? 10,
          opacity: (cfg.opacity ?? 1) * interpolate(enter, [0, 1], [0.75, 1]),
          filter: `drop-shadow(14px 20px 12px rgba(0,0,0,0.82))${cfg.blur ? ` blur(${cfg.blur}px)` : ''}`,
          transform: `translateY(${bounce}px) rotate(${tilt}deg) scale(${sx}, ${sy})`,
          transformOrigin: 'bottom center',
        }}
      >
        <Img src={staticFile(cfg.pose)} style={{ height: '560px', width: 'auto', display: 'block' }} />
      </div>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#040609', overflow: 'hidden' }}>
      {/* ----------------- AUDIO & SFX SEIMBANG ----------------- */}
      <Audio src={staticFile(EP8_AUDIO_FILE)} volume={1.0} />
      {/* Angin tipis + tonggeret samar + burung hantu pelan di kejauhan */}
      <Audio src={staticFile('sfx/ep8_forest_ambience.mp3')} volume={0.28} loop />

      <Sequence from={scene5Start} durationInFrames={Math.max(1, scene8Start - scene5Start)}>
        <Audio src={staticFile('sfx/footsteps_forest_leaves.mp3')} volume={0.05} loop />
      </Sequence>

      <Sequence from={scene10Start} durationInFrames={Math.max(1, scene13Start - scene10Start)}>
        <Audio src={staticFile('sfx/footsteps_forest_leaves.mp3')} volume={0.05} loop />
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

      {/* ----------------- LAYER 2: KABUT TIPIS & LEMBUT BELAKANG ----------------- */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${fogX1}px, ${fogY3}px)`,
          opacity: st.fogOpacity * 0.42,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          zIndex: 7,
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

      {/* ----------------- LAYER 3: KARAKTER 2.5D PUPPET ----------------- */}
      <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 10 }}>
        {st.chars.map((c) => renderChar(c))}
      </AbsoluteFill>

      {/* ----------------- LAYER 4: KABUT TIPIS & LEMBUT DEPAN ----------------- */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${fogX2}px, ${-fogY3}px)`,
          opacity: st.fogOpacity * 0.48,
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

      {/* Vignette & Kegelapan Sinematik */}
      <AbsoluteFill
        style={{
          backgroundColor: `rgba(3, 5, 10, ${st.darkness ?? 0.12})`,
          boxShadow: 'inset 0 0 180px rgba(0,0,0,0.88)',
          pointerEvents: 'none',
          zIndex: 25,
        }}
      />

      {/* ----------------- OVERLAY CLIFFHANGER (SCENE 20) ----------------- */}
      {activeScene.id === 20 && prog > 0.7 && (
        <div
          style={{
            position: 'absolute',
            top: '43%',
            left: '60px',
            right: '60px',
            textAlign: 'center',
            opacity: interpolate(prog, [0.7, 0.9], [0, 1], {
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
          CREEPYPASTA • EP. 08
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
          KAKEK 121 TAHUN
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
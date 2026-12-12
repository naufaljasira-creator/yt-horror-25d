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
import { EP12_AUDIO_FILE, sceneDataEp12 } from './sceneDataEp12';
import { subtitlesEp12 } from './subtitlesEp12';

const BG = {
  basecamp: 'ep11_puppets/bg_basecamp_garung_dusk.jpeg',
  cabinet: 'ep12_puppets/bg_basecamp_cabinet.jpeg',
  poster: 'ep12_puppets/bg_insert_missing_poster.jpeg',
  cliffDrop: 'ep10_puppets/bg_cliff_drop_fog.jpeg',
  valley: 'ep8_puppets/bg_valley_tall_grass.jpeg',
  kresek: 'ep11_puppets/bg_insert_kresek_open.jpeg',
  pasarMist: 'ep9_puppets/bg_pasar_watu_mist.jpeg',
  extNight: 'ep12_puppets/bg_basecamp_exterior_night.jpeg',
  sumbing: 'ep12_puppets/bg_sumbing_mountain_night.jpeg',
};

const CHAR_KAKEK = 'ep8_puppets/char_kakek_give.png';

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
  flashback?: boolean;
  chars: CharConfig[];
}

const TRANSITION_FRAMES = 12;

export const Episode12: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeSub = subtitlesEp12.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec + 0.15
  );

  const titleOpacity = interpolate(frame, [0, 20, 190, 225], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeIdx = sceneDataEp12.findIndex(
    (s) => currentSec >= s.startSec && currentSec < s.endSec
  );
  const currentIdx = activeIdx >= 0 ? activeIdx : sceneDataEp12.length - 1;
  const activeScene = sceneDataEp12[currentIdx];
  const prevScene = currentIdx > 0 ? sceneDataEp12[currentIdx - 1] : null;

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
      case 1: // Penjaga minta Ambon ulang ciri pendaki wanita topi rimba
        return {
          bg: BG.basecamp,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.2]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.22,
          darkness: 0.16,
          chars: [
            { id: 'ambon', pose: 'ep11_puppets/char_ambon_exhausted.png', x: 35, y: 155, scale: 0.68, zIndex: 11, animate: 'idle' },
            { id: 'umang', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 295, y: 145, scale: 0.7, zIndex: 12, animate: 'idle' },
            { id: 'penjaga', pose: 'ep11_puppets/char_penjaga_basecamp_idle.png', x: 625, y: 145, scale: 0.72, zIndex: 13, animate: 'idle' },
          ],
        };
      case 2: // Ambon menyebutkan detail topi rimba, rambut, jaket marun, jam tangan
        return {
          bg: BG.basecamp,
          bgScale: 1.22,
          bgX: interpolate(prog, [0, 1], [12, -8]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.22,
          darkness: 0.16,
          chars: [
            { id: 'ambon', pose: 'ep11_puppets/char_ambon_exhausted.png', x: 95, y: 140, scale: 0.78, zIndex: 12, animate: 'shiver' },
            { id: 'umang', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 430, y: 140, scale: 0.78, zIndex: 11, animate: 'none' },
          ],
        };
      case 3: // Penjaga beranjak menuju lemari kayu tua (skala 1:1 sejajar lemari arsip)
        return {
          bg: BG.cabinet,
          bgScale: interpolate(prog, [0, 1], [1.12, 1.18]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.18,
          darkness: 0.16,
          chars: [
            { id: 'penjaga_file', pose: 'ep12_puppets/char_penjaga_stand_file.png', x: 345, y: 75, scale: 2.05, zIndex: 12, animate: 'idle' },
          ],
        };
      case 4: // Mengeluarkan map plastik berisi selebaran lama yang menguning
        return {
          bg: BG.cabinet,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.26]),
          bgX: -12,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.2,
          darkness: 0.18,
          chars: [
            { id: 'penjaga_file', pose: 'ep12_puppets/char_penjaga_stand_file.png', x: 335, y: 60, scale: 2.18, zIndex: 12, animate: 'none' },
          ],
        };
      case 5: // Pure insert shot: selebaran lama pendaki wanita hilang di Pasar Watu
        return {
          bg: BG.poster,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.24]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.25,
          darkness: 0.16,
          chars: [],
        };
      case 6: // Pure insert shot: foto diletakkan di tikar, darah Ambon berhenti (Dutch Angle)
        return {
          bg: BG.poster,
          bgScale: interpolate(prog, [0, 1], [1.22, 1.36]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.6,
          fogOpacity: 0.3,
          darkness: 0.2,
          chars: [],
        };
      case 7: // Ambon syok berat: wajah & topi rimba di foto persis sama (Camera Shake)
        return {
          bg: BG.basecamp,
          bgScale: 1.22,
          bgX: Math.sin(frame * 0.5) * 3.5,
          bgY: Math.cos(frame * 0.5) * 3.5,
          rotDeg: Math.sin(frame * 0.25) * 1.1,
          fogOpacity: 0.24,
          darkness: 0.2,
          chars: [
            { id: 'ambon_shock', pose: 'ep12_puppets/char_ambon_pale_shock.png', x: 35, y: 155, scale: 0.7, zIndex: 12, animate: 'shiver' },
            { id: 'umang', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 295, y: 145, scale: 0.7, zIndex: 11, animate: 'shiver' },
            { id: 'penjaga', pose: 'ep11_puppets/char_penjaga_basecamp_shock.png', x: 625, y: 145, scale: 0.74, zIndex: 13, animate: 'none' },
          ],
        };
      case 8: // Kilas balik: sosok di bibir jurang Pasar Watu ternyata sudah bertahun-tahun hilang
        return {
          bg: BG.cliffDrop,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.28]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.0,
          fogOpacity: 0.75,
          darkness: 0.26,
          flashback: true,
          chars: [
            { id: 'cewek_cliff', pose: 'ep10_puppets/char_cewek_rimba_cliff.png', x: 225, y: 1215, scale: 0.36, opacity: 0.85, zIndex: 12, animate: 'idle' },
          ],
        };
      case 9: // Kilas balik: penjelasan tentang kakek 121 tahun (skala 1:1 terhadap ilalang)
        return {
          bg: BG.valley,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.22]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.68,
          darkness: 0.22,
          flashback: true,
          chars: [
            { id: 'kakek', pose: CHAR_KAKEK, x: 315, y: 115, scale: 1.25, zIndex: 12, animate: 'idle' },
          ],
        };
      case 10: // Sosok penjaga jalur lama yang menampakkan diri di malam Jumat Kliwon
        return {
          bg: BG.valley,
          bgScale: interpolate(prog, [0, 1], [1.2, 1.28]),
          bgX: -12,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.74,
          darkness: 0.26,
          flashback: true,
          chars: [
            { id: 'kakek', pose: CHAR_KAKEK, x: 300, y: 100, scale: 1.35, opacity: 0.92, zIndex: 12, animate: 'none' },
          ],
        };
      case 11: // Pure insert shot: daun kering & tanah hitam bukti makanan alam sebelah
        return {
          bg: BG.kresek,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.3]),
          bgX: 0,
          bgY: 0,
          rotDeg: -2.2,
          fogOpacity: 0.32,
          darkness: 0.2,
          flashback: true,
          chars: [],
        };
      case 12: // Jalur Garung sunyi tanpa pendaki lain selama dua hari
        return {
          bg: BG.pasarMist,
          bgScale: interpolate(prog, [0, 1], [1.16, 1.26]),
          bgX: interpolate(prog, [0, 1], [-15, 15]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.8,
          darkness: 0.28,
          flashback: true,
          chars: [],
        };
      case 13: // Peringatan lirih Penjaga Basecamp: "Kalau saja temanmu telat menarikmu..."
        return {
          bg: BG.basecamp,
          bgScale: 1.24,
          bgX: -15,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.22,
          darkness: 0.18,
          chars: [
            { id: 'penjaga', pose: 'ep11_puppets/char_penjaga_basecamp_idle.png', x: 360, y: 120, scale: 0.88, zIndex: 13, animate: 'none' },
          ],
        };
      case 14: // Berempat saling berpandangan dalam diam di Basecamp
        return {
          bg: BG.basecamp,
          bgScale: interpolate(prog, [0, 1], [1.18, 1.14]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.22,
          darkness: 0.18,
          chars: [
            { id: 'ambon_shock', pose: 'ep12_puppets/char_ambon_pale_shock.png', x: 35, y: 155, scale: 0.68, zIndex: 11, animate: 'none' },
            { id: 'umang', pose: 'ep9_puppets/char_umang_tent_scared.png', x: 295, y: 145, scale: 0.7, zIndex: 12, animate: 'none' },
            { id: 'penjaga', pose: 'ep11_puppets/char_penjaga_basecamp_idle.png', x: 625, y: 145, scale: 0.72, zIndex: 13, animate: 'none' },
          ],
        };
      case 15: // Pamit meninggalkan Basecamp Garung di malam berkabut (skala proporsional rumah)
        return {
          bg: BG.extNight,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.22]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.56,
          darkness: 0.2,
          chars: [
            { id: 'umang_pack', pose: 'ep12_puppets/char_umang_solemn_pack.png', x: 165, y: 205, scale: 0.52, zIndex: 12, animate: 'idle' },
            { id: 'ambon_pack', pose: 'ep12_puppets/char_ambon_solemn_pack.png', x: 315, y: 210, scale: 0.52, zIndex: 11, animate: 'idle' },
          ],
        };
      case 16: // Perjalanan pulang menuruni lereng Wonosobo dalam diam
        return {
          bg: BG.extNight,
          bgScale: interpolate(prog, [0, 1], [1.22, 1.14]),
          bgX: interpolate(prog, [0, 1], [0, -15]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.64,
          darkness: 0.26,
          chars: [
            { id: 'umang', pose: 'ep8_puppets/char_umang_walk.png', x: interpolate(prog, [0, 1], [230, 140]), y: 195, scale: 0.54, flipX: true, zIndex: 12, animate: 'walk' },
            { id: 'ambon', pose: 'ep8_puppets/char_ambon_walk.png', x: interpolate(prog, [0, 1], [375, 290]), y: 200, scale: 0.54, flipX: true, zIndex: 11, animate: 'walk' },
          ],
        };
      case 17: // Refleksi penutup 1: siluet megah Gunung Sumbing malam hari
        return {
          bg: BG.sumbing,
          bgScale: interpolate(prog, [0, 1], [1.14, 1.22]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.58,
          darkness: 0.22,
          chars: [],
        };
      case 18: // Refleksi penutup 2: ruang sunyi menyimpan batas tak kasat mata
        return {
          bg: BG.sumbing,
          bgScale: interpolate(prog, [0, 1], [1.22, 1.28]),
          bgX: interpolate(prog, [0, 1], [-12, 12]),
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.64,
          darkness: 0.24,
          chars: [],
        };
      case 19: // Refleksi penutup 3: teringat aroma singkong & gong Pos 3 Pestan
        return {
          bg: BG.sumbing,
          bgScale: interpolate(prog, [0, 1], [1.28, 1.2]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.68,
          darkness: 0.28,
          chars: [],
        };
      default: // Scene 20: Outro Finale & layar TAMAT
        return {
          bg: BG.sumbing,
          bgScale: interpolate(prog, [0, 1], [1.2, 1.12]),
          bgX: 0,
          bgY: 0,
          rotDeg: 0,
          fogOpacity: 0.72,
          darkness: interpolate(prog, [0, 0.68, 1], [0.25, 0.38, 0.88]),
          chars: [],
        };
    }
  };

  const renderSceneLayer = (
    sceneItem: (typeof sceneDataEp12)[number],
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
      <AbsoluteFill
        style={{
          opacity: layerOpacity,
          zIndex: zLayer,
          filter: st.flashback ? 'sepia(0.24) saturate(0.74) contrast(1.05)' : undefined,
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
      <Audio src={staticFile(EP12_AUDIO_FILE)} volume={1.0} />
      <Audio src={staticFile('sfx/ep12_master_sfx.mp3')} volume={0.42} loop />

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
            top: '41%',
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
              letterSpacing: '6px',
              textShadow: '0 0 30px rgba(255,150,30,0.85)',
              marginBottom: '14px',
            }}
          >
            TAMAT
          </div>
          <div
            style={{
              color: '#e5e7eb',
              fontSize: '28px',
              fontFamily: '"Inter", "Segoe UI", Arial, sans-serif',
              fontWeight: 700,
              letterSpacing: '4px',
              textShadow: '0 2px 12px rgba(0,0,0,0.95)',
            }}
          >
            KISAH NYATA GUNUNG SUMBING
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
          CREEPYPASTA • EP. 12 (TAMAT)
        </div>
        <div
          style={{
            color: '#ffffff',
            fontSize: '48px',
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontWeight: 900,
            letterSpacing: '1px',
            lineHeight: 1.15,
            textShadow: '0 6px 20px rgba(0,0,0,0.95)',
          }}
        >
          MISTERI PENDAKI TOPI RIMBA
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
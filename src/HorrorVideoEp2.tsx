import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadPlayfair } from '@remotion/google-fonts/PlayfairDisplay';
import { loadFont as loadJakarta } from '@remotion/google-fonts/PlusJakartaSans';
import { loadFont as loadMono } from '@remotion/google-fonts/JetBrainsMono';
import { FPS, SCENES_EP2, SUBTITLES_EP2 } from './scenes/sceneDataEp2';
import { PaperCutSceneEp2 } from './components/PaperCutSceneEp2';

const { fontFamily: serifFont } = loadPlayfair();
const { fontFamily: sansFont } = loadJakarta();
const { fontFamily: monoFont } = loadMono();

const renderHighlightedText = (text: string, highlight?: string) => {
  if (!highlight) return text;
  const idx = text.toLowerCase().indexOf(highlight.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <span style={{ color: '#ef4444' }}>{text.slice(idx, idx + highlight.length)}</span>
      {text.slice(idx + highlight.length)}
    </>
  );
};

export const HorrorVideoEp2: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progressPct = (frame / durationInFrames) * 100;
  const titleOpacity = interpolate(frame, [0, 12, 85, 105], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const endingOpacity = interpolate(
    frame,
    [durationInFrames - 135, durationInFrames - 105, durationInFrames],
    [0, 1, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#020612', fontFamily: sansFont }}>
      <Audio src={staticFile('audio/vo_ep2.mp3')} volume={1} />
      <Audio src={staticFile('sfx/ambience_wind.mp3')} volume={0.22} />

      {SCENES_EP2.map((scene) => {
        const fromFrame = Math.round(scene.start * FPS);
        const sceneDur = Math.max(15, Math.round((scene.end - scene.start) * FPS));

        return (
          <Sequence key={scene.id} from={fromFrame} durationInFrames={sceneDur}>
            <PaperCutSceneEp2 scene={scene} durationInFrames={sceneDur} />

            {scene.sfx && (
              <Audio src={staticFile(`sfx/${scene.sfx}.mp3`)} volume={scene.sfxVolume ?? 0.65} />
            )}

            {scene.clue && (
              <div
                style={{
                  position: 'absolute',
                  top: 110,
                  left: 52,
                  backgroundColor: 'rgba(2, 6, 18, 0.86)',
                  borderLeft: '6px solid #ef4444',
                  borderTop: '1px solid rgba(239, 68, 68, 0.35)',
                  borderRight: '1px solid rgba(255, 255, 255, 0.12)',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
                  borderRadius: 12,
                  padding: '18px 26px',
                  maxWidth: 680,
                }}
              >
                <div style={{ fontFamily: monoFont, fontSize: 22, color: '#ef4444', letterSpacing: 2, fontWeight: 700 }}>
                  PETUNJUK #{scene.clue.number}
                </div>
                <div style={{ fontSize: 30, color: '#f8fafc', fontWeight: 800, marginTop: 4 }}>
                  {scene.clue.title}
                </div>
                <div style={{ fontSize: 24, color: '#cbd5e1', marginTop: 4 }}>
                  {scene.clue.detail}
                </div>
              </div>
            )}
          </Sequence>
        );
      })}

      {SUBTITLES_EP2.map((sub) => {
        const fromFrame = Math.round(sub.start * FPS);
        const subDur = Math.max(10, Math.round((sub.end - sub.start) * FPS));

        return (
          <Sequence
            key={sub.id}
            from={fromFrame}
            durationInFrames={subDur}
            style={{
              translate: '0px 133.2px'
            }}
          >
            <AbsoluteFill
              style={{
                justifyContent: 'flex-end',
                alignItems: 'center',
                paddingBottom: 260,
                paddingLeft: 70,
                paddingRight: 70,
              }}
            >
              <div
                style={{
                  color: '#f8fafc',
                  fontSize: 48,
                  fontWeight: 800,
                  lineHeight: 1.28,
                  textAlign: 'center',
                  textShadow: '0 4px 18px rgba(0, 0, 0, 0.98), 0 0 8px rgba(0, 0, 0, 0.95)',
                  maxWidth: 940,
                }}
              >
                {renderHighlightedText(sub.text, sub.highlight)}
              </div>
            </AbsoluteFill>
          </Sequence>
        );
      })}

      {titleOpacity > 0 && (
        <AbsoluteFill
          style={{
            opacity: titleOpacity,
            justifyContent: 'flex-start',
            alignItems: 'center',
            paddingTop: 150,
            pointerEvents: 'none',
          }}
        >
          <div style={{ fontFamily: monoFont, color: '#ef4444', fontSize: 24, letterSpacing: 5, fontWeight: 700 }}>
            CREEPYPASTA • EP. 02
          </div>
          <div
            style={{
              fontFamily: serifFont,
              color: '#f8fafc',
              fontSize: 68,
              fontWeight: 800,
              textAlign: 'center',
              marginTop: 12,
              paddingLeft: 60,
              paddingRight: 60,
              textShadow: '0 6px 24px rgba(0,0,0,0.95)',
            }}
          >
            TETANGGA DI KAMAR NOMOR 4
          </div>
        </AbsoluteFill>
      )}

      {endingOpacity > 0 && (
        <AbsoluteFill
          style={{
            opacity: endingOpacity,
            justifyContent: 'flex-start',
            alignItems: 'center',
            paddingTop: 160,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(2, 6, 18, 0.86)',
              border: '1px solid rgba(239, 68, 68, 0.5)',
              borderRadius: 18,
              padding: '28px 40px',
              textAlign: 'center',
              maxWidth: 860,
            }}
          >
            <div style={{ fontFamily: monoFont, color: '#ef4444', fontSize: 22, letterSpacing: 3 }}>
              PERNAH ALAMI KEJADIAN ANEH DI KOSAN?
            </div>
            <div style={{ fontFamily: serifFont, color: '#f8fafc', fontSize: 38, fontWeight: 700, marginTop: 10 }}>
              A. Langsung Pindah &nbsp;•&nbsp; B. Tetap Bertahan
            </div>
            <div style={{ color: '#cbd5e1', fontSize: 24, marginTop: 10 }}>
              Tulis ceritamu di kolom komentar!
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Top Red Progress Bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: 10, backgroundColor: 'rgba(255,255,255,0.12)' }}>
        <div style={{ width: `${progressPct}%`, height: '100%', backgroundColor: '#ef4444' }} />
      </div>
    </AbsoluteFill>
  );
};

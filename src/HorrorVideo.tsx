import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { FPS, SCENES } from './scenes/sceneData';
import { PaperCutScene } from './components/PaperCutScene';

export const HorrorVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#020612', fontFamily: 'sans-serif' }}>
      {/* Voiceover Utama */}
      <Audio src={staticFile('audio/vo.mp3')} volume={1} />

      {/* Ambience Angin Gunung & Drone Rendah */}
      <Audio src={staticFile('sfx/ambience_wind.mp3')} volume={0.28} />

      {/* 21 Scene Unik + Subtitle + SFX Sinkron */}
      {SCENES.map((scene) => {
        const fromFrame = Math.round(scene.start * FPS);
        const durationInFrames = Math.max(15, Math.round((scene.end - scene.start) * FPS));

        return (
          <Sequence key={scene.id} from={fromFrame} durationInFrames={durationInFrames}>
            <PaperCutScene scene={scene} durationInFrames={durationInFrames} />

            {/* SFX Khusus Scene */}
            {scene.sfx && (
              <Audio
                src={staticFile(`sfx/${scene.sfx}.mp3`)}
                volume={scene.sfxVolume ?? 0.6}
              />
            )}

            {/* Subtitle Horror Rapi di Area Aman 9:16 */}
            <AbsoluteFill
              style={{
                justifyContent: 'flex-end',
                alignItems: 'center',
                paddingBottom: 220,
                paddingLeft: 64,
                paddingRight: 64,
              }}
            >
              <div
                style={{
                  backgroundColor: 'rgba(2, 6, 18, 0.72)',
                  border: '1px solid rgba(147, 197, 253, 0.25)',
                  borderRadius: 18,
                  padding: '22px 30px',
                  color: '#f1f5f9',
                  fontSize: 38,
                  fontWeight: 700,
                  lineHeight: 1.38,
                  textAlign: 'center',
                  textShadow: '0 3px 12px rgba(0, 0, 0, 0.95)',
                  maxWidth: 940,
                }}
              >
                {scene.text}
              </div>
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

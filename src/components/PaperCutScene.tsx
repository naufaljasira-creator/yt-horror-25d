import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneItem } from '../scenes/sceneData';

interface Props {
  scene: SceneItem;
  durationInFrames: number;
}

const PALETTE = {
  skyTop: '#020612',
  skyMid: '#07132b',
  skyLow: '#0f244a',
  layerFar: '#0b1b38',
  layerMid: '#071226',
  layerNear: '#040a17',
  layerFore: '#02050c',
  moon: '#dbeafe',
  accentBlue: '#38bdf8',
  accentOrange: '#fb923c',
  accentRed: '#ef4444',
};

const PineTree: React.FC<{ x: number; y: number; scale?: number; color: string }> = ({
  x,
  y,
  scale = 1,
  color,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <polygon points="0,-240 -55,-110 -25,-110 -75,10 -35,10 -95,150 95,150 35,10 75,10 25,-110 55,-110" fill={color} />
    <rect x="-14" y="140" width="28" height="90" fill={color} />
  </g>
);

export const PaperCutScene: React.FC<Props> = ({ scene, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const progress = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Deep 2.5D parallax movements
  const bgScale = interpolate(progress, [0, 1], [1.0, 1.07]);
  const midX = interpolate(progress, [0, 1], [-18, 18]);
  const nearX = interpolate(progress, [0, 1], [28, -28]);
  const foreScale = interpolate(progress, [0, 1], [1.02, 1.12]);
  const mistX = interpolate(progress, [0, 1], [-80, 80]);

  // Shake effect for panic/terror scenes
  const isShaking = ['tent_knocking', 'neck_twist', 'rescue_zipper_open'].includes(scene.visual);
  const shakeX = isShaking ? Math.sin(frame * 1.9) * 8 : 0;
  const shakeY = isShaking ? Math.cos(frame * 2.3) * 5 : 0;

  // Fade in/out smooth transition
  const opacity = interpolate(
    frame,
    [0, 10, Math.max(11, durationInFrames - 10), Math.max(12, durationInFrames)],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const isMorning = scene.visual === 'morning_sar_bushes';
  const isOrangeLight = scene.visual === 'empty_tent_orange' || scene.visual === 'rescue_zipper_open';

  const renderSubject = () => {
    switch (scene.visual) {
      case 'mountain_hook':
        return (
          <g>
            <circle cx="540" cy="420" r="130" fill={PALETTE.moon} opacity="0.88" />
            <path d="M0,1250 L280,760 L560,1040 L840,680 L1080,1180 L1080,1920 L0,1920 Z" fill={PALETTE.layerFar} />
            <path d="M0,1450 L360,1150 L720,1260 L1080,1050 L1080,1920 L0,1920 Z" fill={PALETTE.layerMid} />
            <polygon points="540,1280 410,1480 670,1480" fill="#173566" />
            <polygon points="540,1280 515,1480 565,1480" fill="#60a5fa" opacity="0.6" />
          </g>
        );
      case 'camp_pos4':
        return (
          <g>
            <path d="M0,1180 L300,880 L650,980 L1080,820 L1080,1920 L0,1920 Z" fill={PALETTE.layerFar} />
            <polygon points="540,1040 270,1460 810,1460" fill="#132c57" />
            <polygon points="540,1040 480,1460 600,1460" fill="#071226" />
            <circle cx="310" cy="1340" r="24" fill={PALETTE.layerFore} />
            <rect x="292" y="1364" width="36" height="100" rx="14" fill={PALETTE.layerFore} />
            <circle cx="770" cy="1330" r="24" fill={PALETTE.layerFore} />
            <rect x="752" y="1354" width="36" height="110" rx="14" fill={PALETTE.layerFore} />
          </g>
        );
      case 'dimas_leaves':
        return (
          <g>
            <rect x="120" y="340" width="840" height="1100" rx="20" fill={PALETTE.layerFar} />
            <polygon points="540,420 220,1440 860,1440" fill="#0d2247" />
            <circle cx="540" cy="1080" r="28" fill={PALETTE.layerFore} />
            <rect x="515" y="1110" width="50" height="140" rx="18" fill={PALETTE.layerFore} />
            <text x="540" y="540" textAnchor="middle" fill="#93c5fd" fontSize="64" fontWeight="bold" opacity="0.65">01:00</text>
          </g>
        );
      case 'zipper_open_return':
        return (
          <g>
            <polygon points="540,260 120,1520 960,1520" fill="#0d2042" />
            <line x1="540" y1="320" x2="540" y2={320 + progress * 900} stroke="#60a5fa" strokeWidth="8" strokeDasharray="16 12" />
            <ellipse cx="540" cy="1260" rx="220" ry="120" fill={PALETTE.layerFore} />
            <circle cx="380" cy="1210" r="55" fill={PALETTE.layerFore} />
          </g>
        );
      case 'hood_up_rain':
        return (
          <g>
            <polygon points="540,220 80,1550 1000,1550" fill="#0b1d3d" />
            <path d="M360,1280 Q540,940 720,1280 L760,1520 L320,1520 Z" fill={PALETTE.layerFore} />
            <circle cx="540" cy="960" r="105" fill={PALETTE.layerFore} />
            {[...Array(14)].map((_, i) => (
              <line
                key={i}
                x1={100 + i * 70}
                y1={(frame * 18 + i * 130) % 1400}
                x2={80 + i * 70}
                y2={((frame * 18 + i * 130) % 1400) + 70}
                stroke="#93c5fd"
                strokeWidth="3"
                opacity="0.35"
              />
            ))}
          </g>
        );
      case 'running_footsteps':
        return (
          <g>
            <PineTree x={180 - progress * 90} y={1150} scale={1.8} color={PALETTE.layerFar} />
            <PineTree x={880 + progress * 90} y={1150} scale={1.9} color={PALETTE.layerFar} />
            <PineTree x={540} y={1220} scale={1.3 + progress * 0.4} color={PALETTE.layerMid} />
            <circle cx={380 + progress * 160} cy="1160" r={45 + progress * 25} fill={PALETTE.layerFore} />
            <path d={`M${340 + progress * 160},1210 L${420 + progress * 160},1210 L${460 + progress * 160},1460 L${300 + progress * 160},1460 Z`} fill={PALETTE.layerFore} />
          </g>
        );
      case 'tent_knocking':
        return (
          <g>
            <polygon points="540,220 90,1540 990,1540" fill="#122b57" />
            <circle cx="540" cy="920" r={110 + Math.sin(frame * 1.4) * 18} fill="#040b18" opacity="0.85" />
            <ellipse cx="420" cy="980" rx="55" ry="90" fill="#020612" opacity="0.9" />
            <ellipse cx="660" cy="980" rx="55" ry="90" fill="#020612" opacity="0.9" />
          </g>
        );
      case 'frozen_beside_me':
        return (
          <g>
            <rect x="0" y="0" width={width} height={height} fill="#061229" />
            <path d="M180,1480 Q540,1080 900,1480 L950,1920 L130,1920 Z" fill={PALETTE.layerFore} />
            <circle cx="360" cy="1160" r="115" fill={PALETTE.layerFore} />
            <circle cx="395" cy="1145" r="10" fill="#93c5fd" opacity="0.4" />
          </g>
        );
      case 'dry_jacket_touch':
        return (
          <g>
            <path d="M480,1550 Q720,960 1080,1080 L1080,1920 L480,1920 Z" fill={PALETTE.layerFore} />
            <path d={`M${-50 + progress * 260},1180 L${340 + progress * 260},1100 L${360 + progress * 260},1170 L${-50 + progress * 260},1270 Z`} fill="#1e3a6e" />
            <circle cx={365 + progress * 260} cy="1130" r="36" fill="#2b4f8f" />
          </g>
        );
      case 'whisper_fabric':
        return (
          <g>
            <polygon points="540,180 60,1580 1020,1580" fill="#0e244a" />
            <ellipse cx="540" cy="880" rx="165" ry="220" fill="#030816" opacity="0.92" />
            <circle cx="485" cy="850" r="14" fill="#e0f2fe" opacity="0.7" />
            <circle cx="595" cy="850" r="14" fill="#e0f2fe" opacity="0.7" />
          </g>
        );
      case 'dilemma_split':
        return (
          <g>
            <rect x="0" y="0" width="535" height={height} fill="#0c2145" />
            <rect x="545" y="0" width="535" height={height} fill="#040b1a" />
            <line x1="540" y1="0" x2="540" y2={height} stroke="#60a5fa" strokeWidth="6" opacity="0.6" />
            <circle cx="270" cy="880" r="95" fill={PALETTE.layerFore} />
            <rect x="175" y="990" width="190" height="320" rx="40" fill={PALETTE.layerFore} />
            <circle cx="810" cy="880" r="95" fill="#132d59" />
            <rect x="715" y="990" width="190" height="320" rx="40" fill="#132d59" />
          </g>
        );
      case 'headlamp_beam':
        return (
          <g>
            <polygon points="180,980 1080,580 1080,1480" fill="#93c5fd" opacity={0.18 + progress * 0.25} />
            <circle cx="180" cy="980" r="36" fill="#e0f2fe" />
            <path d="M620,1460 Q820,860 1080,1040 L1080,1920 L620,1920 Z" fill={PALETTE.layerFore} />
          </g>
        );
      case 'torn_jacket_grave':
        return (
          <g>
            <rect x="180" y="420" width="720" height="1120" rx="140" fill="#0d2142" />
            <polygon points="540,560 495,880 570,1040 515,1340 565,1040 520,860" fill="#02050c" stroke="#38bdf8" strokeWidth="4" />
            <ellipse cx="540" cy={960 - progress * 140} rx="180" ry="70" fill="#64748b" opacity="0.32" />
          </g>
        );
      case 'dead_silence':
        return (
          <g>
            <polygon points="540,260 120,1520 960,1520" fill="#07152e" />
            <line x1="540" y1="260" x2="540" y2="1520" stroke="#3b82f6" strokeWidth="6" opacity="0.45" />
            <circle cx="540" cy="960" r="32" fill="#93c5fd" opacity="0.5" />
          </g>
        );
      case 'tall_shadow_outside':
        return (
          <g>
            <polygon points="540,940 240,1520 840,1520" fill="#132e5c" />
            <rect x="465" y="340" width="150" height="1180" rx="60" fill="#010308" />
            <circle cx="540" cy="300" r="85" fill="#010308" />
            <circle cx="512" cy="295" r="8" fill="#e0f2fe" />
            <circle cx="568" cy="295" r="8" fill="#e0f2fe" />
          </g>
        );
      case 'dual_voice_reveal':
        return (
          <g>
            <circle cx={530 - Math.sin(frame * 0.4) * 6} cy="860" r="145" fill="#0d254f" opacity="0.7" />
            <circle cx={550 + Math.sin(frame * 0.4) * 6} cy="860" r="145" fill="#020612" />
            <path d="M260,1520 Q540,1000 820,1520 Z" fill="#020612" />
          </g>
        );
      case 'neck_twist':
        return (
          <g>
            <path d="M240,1580 Q540,1040 840,1580 Z" fill="#020612" />
            <g transform={`translate(540, 860) rotate(${progress * 155})`}>
              <ellipse cx="0" cy="0" rx="130" ry="155" fill="#030816" stroke="#1e3a6e" strokeWidth="5" />
              <circle cx="-42" cy="-15" r="14" fill="#f8fafc" />
              <circle cx="42" cy="-15" r="14" fill="#f8fafc" />
              <path d="M-50,55 Q0,95 50,55" stroke="#f8fafc" strokeWidth="7" fill="none" />
            </g>
          </g>
        );
      case 'rescue_zipper_open':
        return (
          <g>
            <polygon points="540,260 60,1560 1020,1560" fill="#1a3461" />
            <polygon points="540,340 280,1520 800,1520" fill={PALETTE.accentOrange} opacity="0.45" />
            <circle cx="410" cy="980" r="65" fill="#020612" />
            <rect x="355" y="1060" width="110" height="320" rx="30" fill="#020612" />
            <circle cx="670" cy="960" r="65" fill="#020612" />
            <rect x="615" y="1040" width="110" height="340" rx="30" fill="#020612" />
          </g>
        );
      case 'empty_tent_orange':
        return (
          <g>
            <polygon points="540,300 120,1520 960,1520" fill="#2a1f1b" />
            <polygon points="540,340 220,1480 860,1480" fill={PALETTE.accentOrange} opacity="0.28" />
            <ellipse cx="540" cy="1360" rx="260" ry="65" fill="#071226" opacity="0.85" />
          </g>
        );
      case 'morning_sar_bushes':
        return (
          <g>
            <circle cx="540" cy="480" r="140" fill="#cbd5e1" opacity="0.55" />
            <path d="M0,1260 L340,940 L720,1080 L1080,880 L1080,1920 L0,1920 Z" fill="#1e3a5f" />
            <ellipse cx="540" cy="1390" rx="180" ry="60" fill="#091529" />
            <circle cx="290" cy="1260" r="32" fill="#ea580c" />
            <rect x="268" y="1296" width="44" height="110" rx="12" fill="#ea580c" />
          </g>
        );
      case 'final_twist_ending':
      default:
        return (
          <g>
            <circle cx="540" cy="440" r="110" fill={PALETTE.moon} opacity="0.75" />
            <path d="M0,1300 L260,820 L580,1060 L880,740 L1080,1200 L1080,1920 L0,1920 Z" fill={PALETTE.layerFar} />
            <polygon points="540,1260 430,1460 650,1460" fill="#17386e" />
            <polygon points="540,1260 520,1460 560,1460" fill="#02050c" />
          </g>
        );
    }
  };

  return (
    <AbsoluteFill
      style={{
        opacity,
        background: isMorning
          ? 'linear-gradient(180deg, #1e293b 0%, #334155 55%, #0f172a 100%)'
          : isOrangeLight
          ? 'linear-gradient(180deg, #07132b 0%, #1c1917 60%, #020612 100%)'
          : `linear-gradient(180deg, ${PALETTE.skyTop} 0%, ${PALETTE.skyMid} 55%, ${PALETTE.skyLow} 100%)`,
        overflow: 'hidden',
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{
          transform: `translate(${shakeX}px, ${shakeY}px) scale(${bgScale})`,
        }}
      >
        {/* Layer 1: Deep Background Stars / Fog */}
        <g opacity="0.45">
          <circle cx="180" cy="240" r="3" fill="#e2ecff" />
          <circle cx="820" cy="310" r="4" fill="#e2ecff" />
          <circle cx="340" cy="490" r="2.5" fill="#e2ecff" />
          <circle cx="910" cy="190" r="3" fill="#e2ecff" />
        </g>

        {/* Layer 2: Midground Subject (Parallax Mid) */}
        <g transform={`translate(${midX}, 0)`}>{renderSubject()}</g>

        {/* Layer 3: Rolling Paper-Cut Mist */}
        <g transform={`translate(${mistX}, 0)`} opacity="0.22">
          <ellipse cx="260" cy="1420" rx="420" ry="120" fill="#93c5fd" />
          <ellipse cx="820" cy="1520" rx="460" ry="130" fill="#60a5fa" />
        </g>

        {/* Layer 4: Foreground Paper-Cut Framing (Deep Parallax) */}
        <g transform={`translate(${nearX}, 0) scale(${foreScale})`} style={{ transformOrigin: '540px 1920px' }}>
          <PineTree x={60} y={1460} scale={1.7} color={PALETTE.layerFore} />
          <PineTree x={1020} y={1480} scale={1.8} color={PALETTE.layerFore} />
          <path d="M-100,1620 Q540,1490 1180,1640 L1180,2020 L-100,2020 Z" fill={PALETTE.layerFore} />
        </g>
      </svg>

      {/* Dark Vignette */}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 45%, transparent 45%, rgba(2, 6, 18, 0.85) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

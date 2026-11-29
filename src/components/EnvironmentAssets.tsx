import React from 'react';

export const DetailedMoon: React.FC<{ x?: number; y?: number; r?: number }> = ({
  x = 800,
  y = 320,
  r = 105,
}) => (
  <g>
    <circle cx={x} cy={y} r={r * 1.9} fill="#38bdf8" opacity="0.08" />
    <circle cx={x} cy={y} r={r * 1.35} fill="#93c5fd" opacity="0.14" />
    <circle cx={x} cy={y} r={r} fill="#e2e8f0" />
    <circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.22} fill="#cbd5e1" opacity="0.7" />
    <circle cx={x + r * 0.25} cy={y + r * 0.15} r={r * 0.16} fill="#94a3b8" opacity="0.5" />
    <circle cx={x - r * 0.1} cy={y + r * 0.35} r={r * 0.12} fill="#cbd5e1" opacity="0.6" />
  </g>
);

export const DetailedTent: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  zipperOpen?: number;
  innerGlow?: string;
}> = ({ x = 540, y = 1360, scale = 1, zipperOpen = 0, innerGlow = '#091529' }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="14" rx="340" ry="34" fill="#010308" opacity="0.85" />
    {/* Tali Pancang & Pasak */}
    <line x1="-220" y1="-150" x2="-350" y2="8" stroke="#64748b" strokeWidth="3.5" strokeDasharray="6 4" />
    <line x1="220" y1="-150" x2="350" y2="8" stroke="#64748b" strokeWidth="3.5" strokeDasharray="6 4" />
    <polygon points="-355,14 -345,14 -348,-8 -354,-8" fill="#94a3b8" />
    <polygon points="345,14 355,14 354,-8 348,-8" fill="#94a3b8" />
    {/* Badan Tenda Solid */}
    <polygon points="0,-390 -290,0 290,0" fill="#16325c" stroke="#020612" strokeWidth="6" />
    <polygon points="0,-390 120,0 290,0" fill="#0e2242" stroke="#020612" strokeWidth="4" />
    <path d="M0,-390 Q-145,-190 -290,0" stroke="#3b82f6" strokeWidth="3" fill="none" opacity="0.45" />
    <path d="M0,-390 Q145,-190 290,0" stroke="#1e40af" strokeWidth="3" fill="none" opacity="0.45" />
    <line x1="-185" y1="-140" x2="185" y2="-140" stroke="#0b1933" strokeWidth="3" opacity="0.6" />
    {/* Pintu & Bukaan Resleting */}
    <polygon points="0,-340 -105,0 105,0" fill="#102547" stroke="#020612" strokeWidth="4" />
    {zipperOpen > 0.05 && (
      <polygon points={`0,-340 ${-100 * zipperOpen},0 ${100 * zipperOpen},0`} fill={innerGlow} stroke="#020612" strokeWidth="3" />
    )}
    <line x1="0" y1="-340" x2="0" y2="0" stroke="#94a3b8" strokeWidth="5" strokeDasharray="7 5" />
    <rect x="-7" y={-330 + (1 - zipperOpen) * 300} width="14" height="22" rx="3" fill="#cbd5e1" stroke="#020612" strokeWidth="2" />
  </g>
);

// === INTERIOR TENDA ASLI (Melihat dari Dalam Tenda ke Arah Pintu/Dinding) ===
export const TentInterior: React.FC<{
  doorOpen?: boolean;
  doorGlow?: string;
  shadowOutside?: 'none' | 'knocking' | 'tall_giant' | 'whisper';
  frame?: number;
}> = ({ doorOpen = false, doorGlow = '#07132b', shadowOutside = 'none', frame = 0 }) => (
  <g>
    {/* Dinding Kain Kiri & Kanan Tenda (Solid Miring) */}
    <polygon points="0,0 540,180 180,1480 0,1580" fill="#12274a" stroke="#020612" strokeWidth="6" />
    <polygon points="1080,0 540,180 900,1480 1080,1580" fill="#0d1e3b" stroke="#020612" strokeWidth="6" />
    {/* Panel Dinding Depan (Pintu Tenda) */}
    <polygon points="540,180 180,1480 900,1480" fill={doorOpen ? doorGlow : '#173461'} stroke="#020612" strokeWidth="6" />

    {/* Rangka Fiber / Tiang Tenda di Sudut */}
    <line x1="540" y1="180" x2="180" y2="1480" stroke="#1e293b" strokeWidth="14" />
    <line x1="540" y1="180" x2="900" y2="1480" stroke="#1e293b" strokeWidth="14" />
    <line x1="540" y1="180" x2="0" y2="0" stroke="#0f172a" strokeWidth="12" />
    <line x1="540" y1="180" x2="1080" y2="0" stroke="#0f172a" strokeWidth="12" />

    {/* Lampu Lentera Kecil Menggantung di Puncak Tenda */}
    <line x1="540" y1="180" x2="540" y2="275" stroke="#64748b" strokeWidth="4" />
    <rect x="520" y="275" width="40" height="52" rx="10" fill="#1e293b" stroke="#020612" strokeWidth="3" />
    <circle cx="540" cy="302" r="14" fill="#93c5fd" opacity="0.65" />
    <circle cx="540" cy="302" r="95" fill="#60a5fa" opacity="0.1" />

    {/* Resleting Pintu jika Tertutup */}
    {!doorOpen && (
      <>
        <line x1="540" y1="220" x2="540" y2="1480" stroke="#94a3b8" strokeWidth="6" strokeDasharray="12 9" />
        <rect x="530" y="1280" width="20" height="32" rx="4" fill="#cbd5e1" stroke="#020612" strokeWidth="2.5" />
      </>
    )}

    {/* Proyeksi Bayangan di Balik Kain Tenda */}
    {!doorOpen && shadowOutside === 'knocking' && (
      <g opacity="0.75">
        <ellipse cx="540" cy="860" rx="125" ry="160" fill="#020612" />
        <circle cx={430 + Math.sin(frame * 1.8) * 14} cy="940" r="45" fill="#020612" />
        <circle cx={650 - Math.sin(frame * 1.8) * 14} cy="940" r="45" fill="#020612" />
      </g>
    )}
    {!doorOpen && shadowOutside === 'whisper' && (
      <g opacity="0.82">
        <ellipse cx="540" cy="880" rx="145" ry="185" fill="#020612" />
      </g>
    )}
    {!doorOpen && shadowOutside === 'tall_giant' && (
      <g opacity="0.88">
        <rect x="440" y="210" width="200" height="1270" rx="60" fill="#010308" />
        <circle cx="540" cy="240" r="95" fill="#010308" />
      </g>
    )}

    {/* Lantai Terpal Tenda & Matras */}
    <polygon points="0,1580 180,1480 900,1480 1080,1580 1080,1920 0,1920" fill="#071020" stroke="#020612" strokeWidth="6" />
    <polygon points="150,1520 510,1520 480,1880 60,1880" fill="#0d1d38" stroke="#020612" strokeWidth="4" />
    <polygon points="570,1520 930,1520 1020,1880 600,1880" fill="#0f172a" stroke="#020612" strokeWidth="4" />
  </g>
);

// === INTERIOR TENDA TAMPAK ATAS (Top-Down Bird's Eye View) ===
export const TentInteriorTopDown: React.FC = () => (
  <g>
    <rect x="0" y="0" width="1080" height="1920" fill="#071020" />
    {/* Dinding Tenda dari Atas */}
    <rect x="70" y="160" width="940" height="1560" rx="28" fill="#0b182e" stroke="#1e3a5f" strokeWidth="14" />
    {/* Matras Kiri & Kanan */}
    <rect x="130" y="340" width="380" height="1180" rx="22" fill="#132544" stroke="#020612" strokeWidth="5" />
    <rect x="570" y="340" width="380" height="1180" rx="22" fill="#132544" stroke="#020612" strokeWidth="5" />
    {/* Garis Resleting di Bawah */}
    <line x1="540" y1="160" x2="540" y2="1720" stroke="#1e293b" strokeWidth="6" strokeDasharray="14 14" opacity="0.4" />
  </g>
);

export const Campfire: React.FC<{ x?: number; y?: number; frame: number; scale?: number }> = ({
  x = 240,
  y = 1420,
  frame,
  scale = 1,
}) => {
  const flicker = Math.sin(frame * 0.65) * 8;
  const emberY = (frame * 3) % 140;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle cx="0" cy="-40" r={130 + flicker} fill="#f97316" opacity="0.16" />
      <circle cx="0" cy="-35" r={75 + flicker * 0.5} fill="#fb923c" opacity="0.24" />
      <rect x="-65" y="-10" width="130" height="20" rx="6" fill="#3f2718" stroke="#020612" strokeWidth="3" transform="rotate(14)" />
      <rect x="-65" y="-10" width="130" height="20" rx="6" fill="#2c1a10" stroke="#020612" strokeWidth="3" transform="rotate(-14)" />
      <ellipse cx="-55" cy="14" rx="20" ry="12" fill="#334155" stroke="#020612" strokeWidth="2" />
      <ellipse cx="0" cy="18" rx="22" ry="12" fill="#475569" stroke="#020612" strokeWidth="2" />
      <ellipse cx="55" cy="14" rx="20" ry="12" fill="#334155" stroke="#020612" strokeWidth="2" />
      <path d={`M-40,-4 Q-30,-65 0,${-115 + flicker} Q35,-65 40,-4 Z`} fill="#ea580c" />
      <path d={`M-24,-4 Q-15,-45 0,${-80 - flicker * 0.6} Q18,-45 24,-4 Z`} fill="#facc15" />
      <circle cx={-18 + Math.sin(frame * 0.2) * 12} cy={-90 - emberY} r="3.5" fill="#fde047" opacity={1 - emberY / 140} />
      <circle cx={22 + Math.cos(frame * 0.25) * 14} cy={-60 - ((emberY + 70) % 140)} r="3" fill="#fb923c" opacity="0.8" />
    </g>
  );
};

export const DensePineForest: React.FC<{ color: string; yBase?: number; seedOffset?: number }> = ({
  color,
  yBase = 1350,
  seedOffset = 0,
}) => {
  const trees = [
    { x: 40, s: 1.3 }, { x: 150, s: 1.0 }, { x: 260, s: 1.45 }, { x: 380, s: 1.1 },
    { x: 520, s: 0.95 }, { x: 670, s: 1.2 }, { x: 810, s: 1.4 }, { x: 940, s: 1.15 }, { x: 1050, s: 1.35 },
  ];
  return (
    <g>
      {trees.map((t, idx) => (
        <g key={idx} transform={`translate(${t.x + seedOffset}, ${yBase}) scale(${t.s})`}>
          <polygon points="0,-280 -55,-150 -25,-150 -75,-20 -35,-20 -95,130 95,130 35,-20 75,-20 25,-150 55,-150" fill={color} />
          <rect x="-14" y="120" width="28" height="120" fill={color} />
        </g>
      ))}
    </g>
  );
};

export const GrassLayer: React.FC<{ color: string; yBase?: number }> = ({ color, yBase = 1660 }) => (
  <g fill={color}>
    <path d={`M-60,${yBase} Q540,${yBase - 90} 1140,${yBase + 20} L1140,2050 L-60,2050 Z`} />
    {[...Array(26)].map((_, i) => {
      const gx = i * 46 - 20;
      const gh = 55 + ((i * 29) % 55);
      const lean = (i % 2 === 0 ? 1 : -1) * 18;
      return (
        <path
          key={i}
          d={`M${gx},${yBase + 10} Q${gx + lean},${yBase - gh * 0.6} ${gx + lean * 1.4},${yBase - gh} Q${gx + 10},${yBase - gh * 0.4} ${gx + 18},${yBase + 10} Z`}
        />
      );
    })}
  </g>
);

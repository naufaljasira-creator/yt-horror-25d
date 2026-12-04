import React from 'react';

// Hujan Gerimis Stop-Motion (Stepped Frame)
export const StopMotionRain: React.FC<{ steppedFrame: number; heavy?: boolean }> = ({
  steppedFrame,
  heavy = false,
}) => {
  const count = heavy ? 28 : 16;
  return (
    <g opacity={heavy ? 0.42 : 0.25}>
      {[...Array(count)].map((_, i) => {
        const x = ((i * 97 + steppedFrame * 19) % 1160) - 40;
        const y = ((i * 173 + steppedFrame * 42) % 1980) - 60;
        return (
          <line
            key={i}
            x1={x}
            y1={y}
            x2={x - 14}
            y2={y + (heavy ? 75 : 48)}
            stroke="#cbd5e1"
            strokeWidth={heavy ? 3.5 : 2.5}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
};

// Diorama Jembatan Besar Malam Hari + Crane + Pilar Beton
export const BridgeProjectDiorama: React.FC<{ steppedFrame: number }> = ({ steppedFrame }) => (
  <g>
    <rect x="0" y="0" width="1080" height="1920" fill="url(#dioramaNightSky)" />
    {/* Bulan Kertas Bulat + Awan Berlapis */}
    <circle cx="820" cy="340" r="88" fill="#fef3c7" opacity="0.88" filter="url(#dioramaShadow)" />
    <path d="M-40,420 Q180,350 380,410 T820,380 T1120,430 L1120,560 L-40,560 Z" fill="#0f2342" opacity="0.7" filter="url(#dioramaShadow)" />

    {/* Pegunungan Diorama Berlapis */}
    <path d="M0,1040 Q220,860 480,960 T1080,910 L1080,1920 L0,1920 Z" fill="#0a182e" filter="url(#dioramaShadow)" />

    {/* Tower Crane di Kejauhan */}
    <g stroke="#1e293b" strokeWidth="8" fill="none">
      <line x1="210" y1="440" x2="210" y2="1120" />
      <line x1="120" y1="490" x2="540" y2="490" />
      <line x1="210" y1="440" x2="490" y2="490" strokeWidth="4" />
      <circle cx="535" cy="490" r="10" fill="#ef4444" stroke="none" />
    </g>

    {/* Struktur Jembatan Beton & Pilar Menjulang */}
    <rect x="0" y="960" width="1080" height="70" fill="#334155" stroke="#090d16" strokeWidth="6" filter="url(#dioramaShadow)" />
    <rect x="140" y="1030" width="110" height="460" fill="#475569" stroke="#090d16" strokeWidth="6" filter="url(#dioramaShadow)" />
    <rect x="485" y="1030" width="110" height="460" fill="#475569" stroke="#090d16" strokeWidth="6" filter="url(#dioramaShadow)" />
    <rect x="830" y="1030" width="110" height="460" fill="#475569" stroke="#090d16" strokeWidth="6" filter="url(#dioramaShadow)" />

    {/* Tanah Proyek Berlumpur */}
    <path d="M0,1440 Q280,1390 560,1450 T1080,1420 L1080,1920 L0,1920 Z" fill="#271c15" stroke="#090d16" strokeWidth="6" filter="url(#dioramaShadow)" />
    <StopMotionRain steppedFrame={steppedFrame} />
  </g>
);

// Diorama Bedeng Proyek Malam (Jam 00:30 + Lampu Gantung Kuning Hangat)
export const BedengPosDiorama: React.FC<{ steppedFrame: number }> = ({ steppedFrame }) => (
  <g>
    <rect x="0" y="0" width="1080" height="1920" fill="#091324" />
    {/* Dinding Triplek Bedeng */}
    <rect x="40" y="220" width="1000" height="1280" fill="#3f2e21" stroke="#090d16" strokeWidth="8" filter="url(#dioramaShadow)" />
    {[0, 1, 2, 3, 4].map((i) => (
      <line key={i} x1={240 + i * 180} y1="220" x2={240 + i * 180} y2="1500" stroke="#291d14" strokeWidth="5" />
    ))}

    {/* Jendela Bedeng Menampakkan Hujan Malam */}
    <rect x="140" y="460" width="320" height="280" fill="#071224" stroke="#1c140f" strokeWidth="10" />
    <line x1="300" y1="460" x2="300" y2="740" stroke="#1c140f" strokeWidth="8" />
    <line x1="140" y1="600" x2="460" y2="600" stroke="#1c140f" strokeWidth="8" />

    {/* Jam Dinding Digital / Panel 00:30 */}
    <rect x="640" y="480" width="260" height="110" rx="14" fill="#0f172a" stroke="#1e293b" strokeWidth="6" />
    <text x="770" y="555" textAnchor="middle" fill="#ef4444" fontSize="54" fontWeight="bold" fontFamily="monospace">00:30</text>

    {/* Lampu Gantung Kuning Hangat Diorama */}
    <line x1="540" y1="0" x2="540" y2="320" stroke="#090d16" strokeWidth="6" />
    <polygon points="480,320 600,320 630,360 450,360" fill="#1e293b" stroke="#090d16" strokeWidth="5" />
    <circle cx="540" cy="365" r="24" fill="#fef08a" />
    <polygon points="540,365 80,1520 1000,1520" fill="#fbbf24" opacity="0.14" />

    {/* Meja Kayu & Termos Kopi */}
    <rect x="110" y="1320" width="860" height="55" fill="#573d29" stroke="#090d16" strokeWidth="6" filter="url(#dioramaShadow)" />
    <rect x="160" y="1375" width="40" height="240" fill="#3f2e21" stroke="#090d16" strokeWidth="5" />
    <rect x="880" y="1375" width="40" height="240" fill="#3f2e21" stroke="#090d16" strokeWidth="5" />
    <rect x="240" y="1210" width="54" height="110" rx="10" fill="#991b1b" stroke="#090d16" strokeWidth="4" />
    <StopMotionRain steppedFrame={steppedFrame} />
  </g>
);

// Diorama Tiang Pancang Nomor 4 (Pilar Beton Raksasa, Tulisan "TIANG 04", Galian, Lampu Sorot Berkedip / Padam)
export const PillarFourDiorama: React.FC<{
  steppedFrame: number;
  lightState: 'flicker' | 'off' | 'flashlight';
  showCoffeeOnWood?: boolean;
}> = ({ steppedFrame, lightState, showCoffeeOnWood = false }) => {
  const isFlickerOn = lightState === 'flicker' ? (steppedFrame % 12 !== 0 && steppedFrame % 16 !== 0) : false;

  return (
    <g>
      <rect x="0" y="0" width="1080" height="1920" fill={lightState === 'off' ? '#02040a' : 'url(#dioramaNightSky)'} />

      {/* Tiang Pancang Beton Nomor 4 Raksasa */}
      <rect x="330" y="160" width="420" height="1320" fill={lightState === 'off' ? '#0b111e' : '#334155'} stroke="#090d16" strokeWidth="8" filter="url(#dioramaShadow)" />
      {/* Rangka Besi Tulangan Mencuat di Samping */}
      <path d="M330,420 L210,360 M330,490 L220,440 M750,390 L860,330 M750,470 L850,420" stroke="#1e293b" strokeWidth="10" />
      {/* Stensil Nomor Tiang "04" */}
      <rect x="445" y="420" width="190" height="110" rx="8" fill="#1e293b" stroke="#090d16" strokeWidth="4" />
      <text x="540" y="496" textAnchor="middle" fill="#eab308" fontSize="62" fontWeight="bold" fontFamily="monospace">NO. 04</text>

      {/* Galian Beton & Tanah Becek */}
      <path d="M0,1420 Q260,1360 540,1430 T1080,1400 L1080,1920 L0,1920 Z" fill="#1f1610" stroke="#090d16" strokeWidth="6" />

      {/* Tumpukan Papan Kayu + Gelas Kopi Hitam */}
      {showCoffeeOnWood && (
        <g transform="translate(200, 1440)" filter="url(#dioramaShadow)">
          <rect x="-90" y="0" width="220" height="36" fill="#573d29" stroke="#090d16" strokeWidth="4" />
          <rect x="-70" y="-34" width="200" height="34" fill="#6b4c35" stroke="#090d16" strokeWidth="4" />
          {/* Gelas Kopi */}
          <rect x="10" y="-82" width="38" height="48" rx="4" fill="#e2e8f0" stroke="#090d16" strokeWidth="4" />
          <rect x="15" y="-74" width="28" height="34" fill="#291d14" />
        </g>
      )}

      {/* Lampu Sorot Proyek di Atas */}
      {lightState === 'flicker' && (
        <g>
          <rect x="460" y="80" width="160" height="54" rx="10" fill="#1e293b" stroke="#090d16" strokeWidth="5" />
          {isFlickerOn && (
            <>
              <rect x="475" y="126" width="130" height="16" fill="#fef08a" />
              <polygon points="540,138 60,1640 1020,1640" fill="#fbbf24" opacity="0.16" />
            </>
          )}
        </g>
      )}

      {/* Sorotan Senter Bima dari Bawah ke Tengah */}
      {lightState === 'flashlight' && (
        <polygon points="540,1880 140,680 940,680" fill="#fef9c3" opacity="0.18" />
      )}

      <StopMotionRain steppedFrame={steppedFrame} />
    </g>
  );
};

// Diorama Pagi Hari di Proyek (Kontras Hangat)
export const MorningProjectDiorama: React.FC = () => (
  <g>
    <rect x="0" y="0" width="1080" height="1920" fill="url(#morningSky)" />
    <circle cx="840" cy="360" r="95" fill="#fde68a" opacity="0.85" />
    <path d="M0,1080 Q280,920 560,1020 T1080,960 L1080,1920 L0,1920 Z" fill="#475569" opacity="0.55" />
    {/* Siluet Jembatan & Tiang 04 di Pagi Hari */}
    <rect x="0" y="980" width="1080" height="65" fill="#64748b" stroke="#1e293b" strokeWidth="5" />
    <rect x="180" y="1045" width="110" height="440" fill="#94a3b8" stroke="#1e293b" strokeWidth="5" />
    <rect x="780" y="1045" width="110" height="440" fill="#94a3b8" stroke="#1e293b" strokeWidth="5" />
    <path d="M0,1440 Q320,1400 620,1450 T1080,1420 L1080,1920 L0,1920 Z" fill="#785a40" stroke="#291d14" strokeWidth="5" />
  </g>
);

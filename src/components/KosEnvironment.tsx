import React from 'react';

// POV Ujung Lorong Kos-Kosan (One-Point Perspective 2.5D)
export const KosCorridorPOV: React.FC<{ flicker?: boolean; frame?: number; door4Glow?: boolean }> = ({
  flicker = false,
  frame = 0,
  door4Glow = false,
}) => {
  const lightOn = !flicker || Math.sin(frame * 1.7) > -0.3;
  return (
    <g>
      {/* Dinding Ujung Lorong */}
      <rect x="330" y="540" width="420" height="620" fill="#060f22" stroke="#020612" strokeWidth="5" />
      {/* Jendela Berteralis di Ujung Lorong */}
      <rect x="440" y="620" width="200" height="220" fill="#0f254a" stroke="#020612" strokeWidth="6" />
      <line x1="490" y1="620" x2="490" y2="840" stroke="#020612" strokeWidth="6" />
      <line x1="540" y1="620" x2="540" y2="840" stroke="#020612" strokeWidth="6" />
      <line x1="590" y1="620" x2="590" y2="840" stroke="#020612" strokeWidth="6" />
      <line x1="440" y1="730" x2="640" y2="730" stroke="#020612" strokeWidth="6" />

      {/* Langit-langit Lorong */}
      <polygon points="0,0 1080,0 750,540 330,540" fill="#08142b" stroke="#020612" strokeWidth="5" />
      {/* Dinding Kiri & Kanan Lorong */}
      <polygon points="0,0 330,540 330,1160 0,1920" fill="#0d1f3d" stroke="#020612" strokeWidth="5" />
      <polygon points="1080,0 750,540 750,1160 1080,1920" fill="#0b1a33" stroke="#020612" strokeWidth="5" />
      {/* Lantai Keramik Lorong */}
      <polygon points="0,1920 330,1160 750,1160 1080,1920" fill="#060d1c" stroke="#020612" strokeWidth="5" />
      {/* Garis Perspektif Keramik */}
      <line x1="540" y1="1160" x2="540" y2="1920" stroke="#1e293b" strokeWidth="3" opacity="0.5" />
      <line x1="435" y1="1160" x2="260" y2="1920" stroke="#1e293b" strokeWidth="3" opacity="0.5" />
      <line x1="645" y1="1160" x2="820" y2="1920" stroke="#1e293b" strokeWidth="3" opacity="0.5" />
      <line x1="250" y1="1340" x2="830" y2="1340" stroke="#1e293b" strokeWidth="3" opacity="0.5" />
      <line x1="150" y1="1570" x2="930" y2="1570" stroke="#1e293b" strokeWidth="3" opacity="0.5" />

      {/* Pintu Kamar 03 (Kiri Depan) */}
      <polygon points="55,580 220,690 220,1420 55,1760" fill="#1e293b" stroke="#020612" strokeWidth="6" />
      <rect x="115" y="740" width="46" height="34" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
      <text x="138" y="765" textAnchor="middle" fill="#e2e8f0" fontSize="22" fontWeight="bold" fontFamily="monospace">03</text>
      <circle cx="195" cy="1120" r="10" fill="#94a3b8" />

      {/* Pintu Kamar 04 (Kanan Depan) */}
      <polygon points="1025,580 860,690 860,1420 1025,1760" fill="#1a2436" stroke="#020612" strokeWidth="6" />
      <rect x="920" y="740" width="46" height="34" fill="#450a0a" stroke="#ef4444" strokeWidth="2" />
      <text x="943" y="765" textAnchor="middle" fill="#fca5a5" fontSize="22" fontWeight="bold" fontFamily="monospace">04</text>
      <circle cx="885" cy="1120" r="10" fill="#94a3b8" />

      {/* Cahaya Kuning Remang dari Celah Bawah Pintu 04 */}
      {door4Glow && (
        <polygon points="860,1420 1025,1760 720,1780 680,1450" fill="#facc15" opacity="0.22" />
      )}

      {/* Lampu Bohlam Lorong */}
      <line x1="540" y1="0" x2="540" y2="240" stroke="#475569" strokeWidth="5" />
      <polygon points="495,240 585,240 565,270 515,270" fill="#1e293b" stroke="#020612" strokeWidth="3" />
      <circle cx="540" cy="280" r="16" fill={lightOn ? '#fef08a' : '#334155'} />
      {lightOn && <circle cx="540" cy="280" r="160" fill="#fef08a" opacity="0.12" />}
    </g>
  );
};

// Interior Kamar Kos Detail (Kasur, Meja Belajar, Laptop, Lemari, Jam Dinding 02:00, Jendela)
export const KosRoomInterior: React.FC<{
  lightsOut?: boolean;
  clockTime?: string;
  wardrobeOpen?: number; // 0 to 1
  doorSlightlyOpen?: boolean;
}> = ({ lightsOut = false, clockTime = '02:00', wardrobeOpen = 0, doorSlightlyOpen = false }) => {
  const wallColor = lightsOut ? '#030712' : '#0d1d38';
  const sideWall = lightsOut ? '#02050c' : '#091529';
  const floorColor = lightsOut ? '#010308' : '#060e1f';

  return (
    <g>
      {/* Dinding Belakang, Samping, & Lantai */}
      <rect x="0" y="0" width="1080" height="1420" fill={wallColor} />
      <polygon points="0,0 130,180 130,1420 0,1650" fill={sideWall} stroke="#020612" strokeWidth="4" />
      <polygon points="1080,0 950,180 950,1420 1080,1650" fill={sideWall} stroke="#020612" strokeWidth="4" />
      <rect x="0" y="1420" width="1080" height="500" fill={floorColor} stroke="#020612" strokeWidth="5" />

      {/* Jendela Kamar Berteralis & Cahaya Bulan */}
      <rect x="190" y="420" width="260" height="320" fill={lightsOut ? '#08152e' : '#132c57'} stroke="#020612" strokeWidth="8" />
      <line x1="255" y1="420" x2="255" y2="740" stroke="#020612" strokeWidth="6" />
      <line x1="320" y1="420" x2="320" y2="740" stroke="#020612" strokeWidth="6" />
      <line x1="385" y1="420" x2="385" y2="740" stroke="#020612" strokeWidth="6" />
      <line x1="190" y1="580" x2="450" y2="580" stroke="#020612" strokeWidth="6" />

      {/* Jam Dinding Digital / Analog Kos */}
      <rect x="515" y="430" width="160" height="72" rx="10" fill="#020612" stroke="#334155" strokeWidth="4" />
      <text x="595" y="478" textAnchor="middle" fill="#ef4444" fontSize="38" fontWeight="bold" fontFamily="monospace">
        {clockTime}
      </text>

      {/* Lemari Pakaian Kayu di Kanan */}
      <g transform="translate(720, 680)">
        <rect x="0" y="0" width="230" height="740" fill={lightsOut ? '#070b14' : '#1e293b'} stroke="#020612" strokeWidth="6" />
        {/* Bagian Dalam Lemari Gelap + Gantungan Baju */}
        {wardrobeOpen > 0.05 && (
          <g>
            <rect x="14" y="16" width="202" height="708" fill="#010308" />
            <line x1="16" y1="110" x2="214" y2="110" stroke="#64748b" strokeWidth="6" />
            {/* Gantungan & Baju Menggantung */}
            <path d="M55,110 L35,140 L75,140 Z" fill="none" stroke="#94a3b8" strokeWidth="3" />
            <rect x="30" y="140" width="50" height="190" rx="6" fill="#1e3a5f" />
            <path d="M165,110 L145,140 L185,140 Z" fill="none" stroke="#94a3b8" strokeWidth="3" />
            <rect x="140" y="140" width="50" height="210" rx="6" fill="#334155" />
          </g>
        )}
        {/* Daun Pintu Lemari Kiri & Kanan */}
        <rect
          x={-wardrobeOpen * 65}
          y="10"
          width={110 * (1 - wardrobeOpen * 0.45)}
          height="720"
          fill={lightsOut ? '#0a101f' : '#26354d'}
          stroke="#020612"
          strokeWidth="5"
        />
        <rect
          x={115 + wardrobeOpen * 65}
          y="10"
          width={110 * (1 - wardrobeOpen * 0.45)}
          height="720"
          fill={lightsOut ? '#0a101f' : '#26354d'}
          stroke="#020612"
          strokeWidth="5"
        />
      </g>

      {/* Meja Belajar + Laptop + Gelas Air */}
      <g transform="translate(150, 1060)">
        <rect x="0" y="0" width="290" height="24" fill="#1e293b" stroke="#020612" strokeWidth="4" />
        <rect x="16" y="24" width="22" height="336" fill="#0f172a" stroke="#020612" strokeWidth="4" />
        <rect x="252" y="24" width="22" height="336" fill="#0f172a" stroke="#020612" strokeWidth="4" />
        {/* Laptop Terbuka */}
        <polygon points="45,0 155,0 140,-75 30,-75" fill="#334155" stroke="#020612" strokeWidth="3" />
        <rect x="40" y="-8" width="120" height="10" fill="#475569" />
        {/* Gelas Minum */}
        <rect x="210" y="-42" width="26" height="42" rx="4" fill="#93c5fd" opacity="0.45" stroke="#020612" strokeWidth="2.5" />
      </g>

      {/* Kasur Kos + Bantal + Selimut */}
      <g transform="translate(110, 1310)">
        <rect x="0" y="45" width="560" height="115" rx="14" fill="#172554" stroke="#020612" strokeWidth="5" />
        <rect x="14" y="10" width="135" height="45" rx="16" fill="#cbd5e1" stroke="#020612" strokeWidth="4" />
        <path d="M120,45 L550,45 L550,155 L110,155 Z" fill="#1e3a8a" stroke="#020612" strokeWidth="4" />
      </g>

      {/* Pintu Kamar (jika terlihat terbuka di kiri) */}
      {doorSlightlyOpen && (
        <rect x="0" y="620" width="85" height="820" fill="#020612" stroke="#ef4444" strokeWidth="3" />
      )}
    </g>
  );
};

// Close-Up Pintu Kamar 04 & Gembok Berkarat
export const DoorNumberFourCloseUp: React.FC<{ showGlow?: boolean; frame?: number }> = ({
  showGlow = false,
  frame = 0,
}) => (
  <g>
    <rect x="0" y="0" width="1080" height="1920" fill="#081326" />
    {/* Kusen & Daun Pintu Kayu Tua */}
    <rect x="140" y="180" width="800" height="1480" fill="#1b263b" stroke="#020612" strokeWidth="14" />
    <rect x="210" y="280" width="660" height="520" fill="#141e30" stroke="#020612" strokeWidth="6" />
    <rect x="210" y="880" width="660" height="660" fill="#141e30" stroke="#020612" strokeWidth="6" />

    {/* Plat Nomor 04 */}
    <rect x="455" y="430" width="170" height="110" rx="12" fill="#450a0a" stroke="#ef4444" strokeWidth="5" />
    <text x="540" y="508" textAnchor="middle" fill="#fecaca" fontSize="68" fontWeight="bold" fontFamily="monospace">04</text>

    {/* Gembok Besi Berkarat Tebal */}
    <g transform={`translate(760, 1020) rotate(${Math.sin(frame * 0.15) * 1.5})`}>
      <path d="M-32,-10 C-32,-75 32,-75 32,-10" fill="none" stroke="#78350f" strokeWidth="16" />
      <rect x="-48" y="-12" width="96" height="105" rx="14" fill="#92400e" stroke="#020612" strokeWidth="6" />
      {/* Bercak Karat */}
      <circle cx="-18" cy="25" r="16" fill="#451a03" opacity="0.6" />
      <circle cx="22" cy="58" r="14" fill="#451a03" opacity="0.6" />
      <circle cx="0" cy="40" r="10" fill="#020612" />
      <rect x="-4" y="44" width="8" height="22" fill="#020612" />
    </g>

    {/* Celah Bawah Pintu dengan Cahaya Kuning Remang */}
    <rect x="140" y="1645" width="800" height="26" fill={showGlow ? '#fde047' : '#020612'} />
    {showGlow && (
      <polygon points="140,1671 940,1671 1060,1920 20,1920" fill="#facc15" opacity="0.24" />
    )}
  </g>
);

// === REVISI #3: KAMAR NOMOR 4 KUMUH & BERANTAKAN (POSISI CCTV POJOK ATAS) ===
export const Room4CCTVView: React.FC<{ frame: number; chairSlideProgress: number }> = ({
  frame,
  chairSlideProgress,
}) => {
  const flicker = Math.sin(frame * 1.9) > -0.45 ? 1 : 0.35;
  const chairX = 680 - chairSlideProgress * 240;
  const chairY = 1280 + chairSlideProgress * 90;

  return (
    <g>
      {/* Dinding Kiri & Kanan Perspektif Pojok Atas (CCTV High Angle) */}
      <polygon points="0,0 580,260 580,1040 0,1360" fill="#0c1524" stroke="#020612" strokeWidth="5" />
      <polygon points="1080,0 580,260 580,1040 1080,1360" fill="#09101c" stroke="#020612" strokeWidth="5" />
      {/* Lantai Kamar 4 Kotor & Berdebu */}
      <polygon points="0,1360 580,1040 1080,1360 1080,1920 0,1920" fill="#060a14" stroke="#020612" strokeWidth="5" />

      {/* Noda Lembab, Jamur, & Retakan Dinding */}
      <path d="M120,420 L155,540 L138,650 L170,740" stroke="#020612" strokeWidth="4" fill="none" opacity="0.8" />
      <path d="M760,360 L795,490 L775,610" stroke="#020612" strokeWidth="4" fill="none" opacity="0.8" />
      <ellipse cx="260" cy="640" rx="85" ry="120" fill="#020612" opacity="0.35" />
      <ellipse cx="880" cy="720" rx="95" ry="130" fill="#020612" opacity="0.35" />

      {/* Jaring Laba-Laba di Pojok Dinding */}
      <path d="M580,260 L490,340 M580,260 L540,380 M580,260 L660,340 M515,318 Q580,350 635,318" stroke="#64748b" strokeWidth="2" fill="none" opacity="0.35" />

      {/* Jendela Rusak / Papan Kayu di Dinding Kanan */}
      <polygon points="730,450 960,360 960,680 730,760" fill="#0f1e36" stroke="#020612" strokeWidth="6" />
      <line x1="720" y1="530" x2="970" y2="480" stroke="#3f2718" strokeWidth="22" />
      <line x1="720" y1="640" x2="970" y2="600" stroke="#2c1a10" strokeWidth="20" />

      {/* Kasur Rusak Miring & Bantal Kotor di Sudut Kiri */}
      <g transform="translate(80, 1080)">
        <polygon points="0,120 340,-30 490,50 150,220" fill="#1e293b" stroke="#020612" strokeWidth="5" />
        <polygon points="0,120 150,220 150,265 0,165" fill="#0f172a" stroke="#020612" strokeWidth="4" />
        <polygon points="150,220 490,50 490,95 150,265" fill="#090f1d" stroke="#020612" strokeWidth="4" />
        {/* Sobekan Busa Kasur */}
        <polygon points="180,85 240,60 225,115" fill="#475569" opacity="0.7" />
        <ellipse cx="320" cy="35" rx="52" ry="28" fill="#64748b" stroke="#020612" strokeWidth="3" transform="rotate(-18 320 35)" />
      </g>

      {/* Meja Patah & Kardus Penyok Berserakan */}
      <polygon points="620,1040 810,960 940,1030 750,1115" fill="#2c1a10" stroke="#020612" strokeWidth="4" />
      <polygon points="140,1480 260,1430 330,1485 210,1540" fill="#451a03" stroke="#020612" strokeWidth="4" />
      <polygon points="820,1460 950,1410 1010,1475 880,1530" fill="#3f2718" stroke="#020612" strokeWidth="4" />
      {/* Kertas/Sampah Berserakan di Lantai */}
      <polygon points="440,1340 495,1325 510,1360 455,1375" fill="#94a3b8" opacity="0.45" />
      <polygon points="610,1520 665,1505 680,1545 625,1555" fill="#cbd5e1" opacity="0.35" />

      {/* Bekas Goresan Kaki Kursi di Lantai Berdebu */}
      <line x1="680" y1="1335" x2={chairX} y2={chairY + 55} stroke="#475569" strokeWidth="5" opacity="0.45" strokeDasharray="10 6" />
      <line x1="740" y1="1310" x2={chairX + 60} y2={chairY + 30} stroke="#475569" strokeWidth="5" opacity="0.45" strokeDasharray="10 6" />

      {/* === KURSI KAYU BERGESER SENDIRI === */}
      <g transform={`translate(${chairX}, ${chairY}) scale(1.15)`} filter="url(#paperShadow)">
        <rect x="-46" y="-128" width="13" height="205" rx="3" fill="#451a03" stroke="#020612" strokeWidth="3.5" />
        <rect x="33" y="-128" width="13" height="205" rx="3" fill="#451a03" stroke="#020612" strokeWidth="3.5" />
        <rect x="-46" y="-116" width="92" height="26" rx="4" fill="#78350f" stroke="#020612" strokeWidth="3.5" />
        <rect x="-54" y="-26" width="108" height="20" rx="4" fill="#78350f" stroke="#020612" strokeWidth="3.5" />
        <rect x="-46" y="-6" width="12" height="84" rx="2" fill="#2c1a10" stroke="#020612" strokeWidth="3" />
        <rect x="34" y="-6" width="12" height="84" rx="2" fill="#2c1a10" stroke="#020612" strokeWidth="3" />
      </g>

      {/* Cahaya Lampu Kuning Remang Berkedip + Partikel Debu */}
      <circle cx="580" cy="520" r="460" fill="#facc15" opacity={0.07 * flicker} />
      {[...Array(14)].map((_, i) => (
        <circle
          key={i}
          cx={(i * 89 + frame * 1.4) % 1080}
          cy={(i * 137 + Math.sin(frame * 0.08 + i) * 35) % 1650}
          r="2.8"
          fill="#cbd5e1"
          opacity="0.32"
        />
      ))}

      {/* Overlay HUD CCTV Pojok Kamar 04 */}
      <g opacity="0.78">
        <path d="M55,140 L55,95 L105,95" stroke="#cbd5e1" strokeWidth="4" fill="none" />
        <path d="M1025,140 L1025,95 L975,95" stroke="#cbd5e1" strokeWidth="4" fill="none" />
        <path d="M55,1760 L55,1805 L105,1805" stroke="#cbd5e1" strokeWidth="4" fill="none" />
        <path d="M1025,1760 L1025,1805 L975,1805" stroke="#cbd5e1" strokeWidth="4" fill="none" />
        <circle cx="95" cy="145" r="9" fill="#ef4444" opacity={Math.floor(frame / 15) % 2 === 0 ? 1 : 0.2} />
        <text x="116" y="154" fill="#f8fafc" fontSize="26" fontWeight="bold" fontFamily="monospace">
          REC • CAM 04 (KAMAR KOSONG)
        </text>
        <text x="985" y="154" textAnchor="end" fill="#cbd5e1" fontSize="24" fontFamily="monospace">
          02:00:{String(Math.floor(frame / 30)).padStart(2, '0')}
        </text>
      </g>
    </g>
  );
};

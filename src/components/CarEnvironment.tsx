import React from 'react';

// REVISI #1 & #10: Jalanan Malam (Gunung Melengkung Realistis, Ruko Tutup, atau Perkampungan Gelap + Pagar Kayu + Pohon)
export const NightRoadBackdrop: React.FC<{
  frame: number;
  foggy?: boolean;
  mode?: 'city_ruko' | 'village_dark';
}> = ({ frame, foggy = false, mode = 'city_ruko' }) => {
  const dashOffset = (frame * 16) % 160;
  return (
    <g>
      <rect x="0" y="0" width="1080" height="1920" fill="url(#nightSky)" />

      {/* Gunung Melengkung Realistis di Kejauhan (Tidak Lancip) */}
      <path
        d="M0,1080 C120,920 260,880 410,950 C540,1010 660,860 820,900 C940,930 1020,980 1080,1080 Z"
        fill="#081326"
      />
      <path
        d="M0,1080 C180,980 340,960 520,1030 C700,1080 860,950 1080,1010 L1080,1080 Z"
        fill="#060e1c"
      />

      {mode === 'city_ruko' ? (
        <g>
          {/* Ruko-Ruko Tutup (Rolling Door) di Kiri & Kanan Jalan */}
          <rect x="0" y="760" width="230" height="340" fill="#0b1526" stroke="#020612" strokeWidth="5" />
          <rect x="20" y="920" width="175" height="175" fill="#1e293b" stroke="#020612" strokeWidth="4" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={`l${i}`} x1="22" y1={945 + i * 26} x2="193" y2={945 + i * 26} stroke="#0f172a" strokeWidth="3" />
          ))}
          <rect x="850" y="740" width="230" height="360" fill="#0b1526" stroke="#020612" strokeWidth="5" />
          <rect x="880" y="910" width="175" height="185" fill="#1e293b" stroke="#020612" strokeWidth="4" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={`r${i}`} x1="882" y1={935 + i * 26} x2="1053" y2={935 + i * 26} stroke="#0f172a" strokeWidth="3" />
          ))}
        </g>
      ) : (
        <g>
          {/* Perkampungan Gelap + Pagar Kayu di Kiri & Kanan */}
          <polygon points="0,920 150,820 290,920" fill="#09111f" stroke="#020612" strokeWidth="4" />
          <rect x="20" y="920" width="250" height="170" fill="#0d1729" stroke="#020612" strokeWidth="4" />
          <rect x="65" y="960" width="55" height="65" fill="#030712" stroke="#1e293b" strokeWidth="3" />
          <polygon points="790,910 940,810 1080,910" fill="#09111f" stroke="#020612" strokeWidth="4" />
          <rect x="810" y="910" width="250" height="180" fill="#0d1729" stroke="#020612" strokeWidth="4" />
          {/* Pagar Kayu Kiri & Kanan */}
          {[...Array(6)].map((_, i) => (
            <rect key={`fl${i}`} x={15 + i * 48} y="1025" width="16" height="85" fill="#3f2718" stroke="#020612" strokeWidth="2.5" />
          ))}
          <line x1="0" y1="1055" x2="310" y2="1055" stroke="#2c1a10" strokeWidth="10" />
          {[...Array(6)].map((_, i) => (
            <rect key={`fr${i}`} x={780 + i * 48} y="1025" width="16" height="85" fill="#3f2718" stroke="#020612" strokeWidth="2.5" />
          ))}
          <line x1="770" y1="1055" x2="1080" y2="1055" stroke="#2c1a10" strokeWidth="10" />
        </g>
      )}

      {/* Pepohonan Rimbun di Samping Jalan */}
      <g fill="#050d1a" stroke="#020612" strokeWidth="3">
        <circle cx="290" cy="960" r="78" />
        <circle cx="350" cy="990" r="60" />
        <rect x="280" y="1010" width="24" height="90" />
        <circle cx="790" cy="950" r="82" />
        <circle cx="725" cy="985" r="62" />
        <rect x="780" y="1005" width="24" height="95" />
      </g>

      {/* Aspal Jalan Basah Perspektif */}
      <polygon points="430,1080 650,1080 1080,1920 0,1920" fill="#09111f" stroke="#020612" strokeWidth="4" />
      <line x1="540" y1="1080" x2="540" y2="1920" stroke="#94a3b8" strokeWidth="10" strokeDasharray="60 100" strokeDashoffset={-dashOffset} opacity="0.5" />

      {/* Lampu Jalan Oranye */}
      <g>
        <line x1="210" y1="540" x2="210" y2="1280" stroke="#1e293b" strokeWidth="12" />
        <line x1="210" y1="540" x2="310" y2="540" stroke="#1e293b" strokeWidth="10" />
        <circle cx="305" cy="548" r="18" fill="#fb923c" />
        <circle cx="305" cy="548" r="160" fill="#f97316" opacity="0.14" />
      </g>
      <g>
        <line x1="870" y1="620" x2="870" y2="1280" stroke="#1e293b" strokeWidth="12" />
        <line x1="870" y1="620" x2="770" y2="620" stroke="#1e293b" strokeWidth="10" />
        <circle cx="775" cy="628" r="16" fill="#fb923c" />
        <circle cx="775" cy="628" r="140" fill="#f97316" opacity="0.14" />
      </g>

      {foggy && (
        <g opacity="0.35">
          <ellipse cx="320" cy="1260" rx="480" ry="180" fill="#93c5fd" />
          <ellipse cx="780" cy="1380" rx="500" ry="200" fill="#64748b" />
        </g>
      )}
    </g>
  );
};

// REVISI #2: Interior Mobil Detail (2 Jok Depan Terpisah + Pemisah Konsol, 3 Jok Baris 2 Terhubung + Baris 3, Kaca Belakang, Jendela Kiri-Kanan, Spion Depan)
export const DetailedCarInterior: React.FC<{
  showRearview?: boolean;
  emptyRearviewReflection?: boolean;
  acOffHighlight?: boolean;
  coldMist?: boolean;
  frame?: number;
}> = ({
  showRearview = true,
  emptyRearviewReflection = false,
  acOffHighlight = false,
  coldMist = false,
  frame = 0,
}) => (
  <g>
    {/* Plafon & Pilar Kabin Mobil */}
    <polygon points="0,0 1080,0 960,260 120,260" fill="#070e1c" stroke="#020612" strokeWidth="6" />
    {/* Kaca Belakang Mobil */}
    <polygon points="180,310 900,310 940,680 140,680" fill="#0a162b" stroke="#020612" strokeWidth="10" />
    {/* Jendela Samping Kiri & Kanan */}
    <polygon points="0,220 120,280 120,980 0,1180" fill="#0a1830" stroke="#020612" strokeWidth="10" />
    <polygon points="1080,220 960,280 960,980 1080,1180" fill="#0a1830" stroke="#020612" strokeWidth="10" />

    {/* Siluet Jok Baris ke-3 di Belakang */}
    <rect x="230" y="540" width="620" height="160" rx="18" fill="#0b1426" stroke="#020612" strokeWidth="5" />
    <rect x="280" y="485" width="90" height="60" rx="14" fill="#111c33" stroke="#020612" strokeWidth="4" />
    <rect x="495" y="485" width="90" height="60" rx="14" fill="#111c33" stroke="#020612" strokeWidth="4" />
    <rect x="710" y="485" width="90" height="60" rx="14" fill="#111c33" stroke="#020612" strokeWidth="4" />

    {/* 3 Kursi/Jok Baris ke-2 Terhubung */}
    <g>
      <rect x="120" y="720" width="840" height="440" rx="28" fill="#13223b" stroke="#020612" strokeWidth="8" />
      <line x1="400" y1="720" x2="400" y2="1160" stroke="#091324" strokeWidth="5" />
      <line x1="680" y1="720" x2="680" y2="1160" stroke="#091324" strokeWidth="5" />
      {/* 3 Headrest Baris 2 */}
      <rect x="195" y="640" width="130" height="82" rx="20" fill="#1e293b" stroke="#020612" strokeWidth="5" />
      <rect x="475" y="640" width="130" height="82" rx="20" fill="#1e293b" stroke="#020612" strokeWidth="5" />
      <rect x="755" y="640" width="130" height="82" rx="20" fill="#1e293b" stroke="#020612" strokeWidth="5" />
      {/* Dudukan Jok Baris 2 */}
      <polygon points="120,1140 960,1140 1020,1360 60,1360" fill="#182b4a" stroke="#020612" strokeWidth="7" />
    </g>

    {/* 2 Jok Depan Terpisah + Konsol Pemisah Tengah */}
    <rect x="455" y="1380" width="170" height="540" rx="16" fill="#0b1324" stroke="#020612" strokeWidth="6" />
    <rect x="495" y="1430" width="90" height="120" rx="12" fill="#131e33" stroke={acOffHighlight ? '#ef4444' : '#334155'} strokeWidth="4" />
    {acOffHighlight && (
      <text x="540" y="1500" textAnchor="middle" fill="#ef4444" fontSize="22" fontWeight="bold" fontFamily="monospace">AC OFF</text>
    )}

    {/* Spion Tengah Depan */}
    {showRearview && (
      <g>
        <rect x="525" y="0" width="30" height="145" fill="#090e1a" />
        <rect x="330" y="135" width="420" height="118" rx="22" fill="#1e293b" stroke="#020612" strokeWidth="8" />
        <rect x="346" y="150" width="388" height="88" rx="14" fill="#091529" />
        {emptyRearviewReflection && (
          <g>
            <path d="M360,238 L380,190 L700,190 L720,238 Z" fill="#13223b" />
            <rect x="415" y="168" width="55" height="26" rx="8" fill="#1e293b" />
            <rect x="512" y="168" width="55" height="26" rx="8" fill="#1e293b" />
            <rect x="610" y="168" width="55" height="26" rx="8" fill="#1e293b" />
          </g>
        )}
      </g>
    )}

    {/* Embun Dingin Kabin */}
    {coldMist && (
      <g opacity={0.2 + Math.sin(frame * 0.1) * 0.05}>
        <ellipse cx="260" cy="1120" rx="340" ry="150" fill="#bae6fd" />
        <ellipse cx="820" cy="1160" rx="360" ry="160" fill="#7dd3fc" />
      </g>
    )}
  </g>
);

// Gedung Lama Rumah Sakit & Gerbang Remang
export const OldHospitalGate: React.FC = () => (
  <g>
    <rect x="0" y="0" width="1080" height="1920" fill="url(#nightSky)" />
    <rect x="130" y="420" width="820" height="820" fill="#0d1b33" stroke="#020612" strokeWidth="6" />
    <rect x="515" y="470" width="50" height="140" fill="#991b1b" opacity="0.75" />
    <rect x="470" y="515" width="140" height="50" fill="#991b1b" opacity="0.75" />
    {[0, 1, 2, 3].map((col) =>
      [0, 1].map((row) => (
        <rect
          key={`${col}-${row}`}
          x={190 + col * 190}
          y={670 + row * 190}
          width="110"
          height="120"
          fill={col === 2 && row === 0 ? '#854d0e' : '#050c1a'}
          stroke="#020612"
          strokeWidth="5"
        />
      ))
    )}
    <rect x="0" y="1220" width="1080" height="700" fill="#060c18" />
    {[...Array(14)].map((_, i) => (
      <line key={i} x1={40 + i * 78} y1="980" x2={40 + i * 78} y2="1240" stroke="#1e293b" strokeWidth="8" />
    ))}
    <line x1="880" y1="380" x2="880" y2="1260" stroke="#1e293b" strokeWidth="14" />
    <line x1="880" y1="380" x2="540" y2="380" stroke="#1e293b" strokeWidth="10" />
    <polygon points="540,395 260,1520 820,1520" fill="#fb923c" opacity="0.14" />
    <circle cx="540" cy="390" r="22" fill="#fed7aa" />
  </g>
);

// Dashboard POV Depan
export const CarCabinDashboard: React.FC<{ acOffHighlight?: boolean; coldMist?: boolean; frame?: number }> = ({
  acOffHighlight = false,
  coldMist = false,
  frame = 0,
}) => (
  <g>
    <path d="M0,0 L1080,0 L1080,1920 L0,1920 Z" fill="none" stroke="#020612" strokeWidth="50" />
    <rect x="525" y="0" width="30" height="175" fill="#090e1a" />
    <rect x="330" y="165" width="420" height="115" rx="22" fill="#1e293b" stroke="#020612" strokeWidth="8" />
    <rect x="346" y="180" width="388" height="85" rx="14" fill="#071124" />
    <path d="M0,1320 Q540,1240 1080,1320 L1080,1920 L0,1920 Z" fill="#0b1324" stroke="#020612" strokeWidth="8" />
    <rect x="420" y="1380" width="240" height="110" rx="14" fill="#131e33" stroke={acOffHighlight ? '#ef4444' : '#020612'} strokeWidth={acOffHighlight ? 6 : 4} />
    <line x1="440" y1="1410" x2="640" y2="1410" stroke="#334155" strokeWidth="5" />
    <line x1="440" y1="1435" x2="640" y2="1435" stroke="#334155" strokeWidth="5" />
    <text x="540" y="1475" textAnchor="middle" fill={acOffHighlight ? '#ef4444' : '#64748b'} fontSize="28" fontWeight="bold" fontFamily="monospace">
      AC: OFF
    </text>
    <g transform="translate(800, 1580)" filter="url(#paperShadow)">
      <circle cx="0" cy="0" r="210" fill="none" stroke="#1e293b" strokeWidth="36" />
      <circle cx="0" cy="0" r="210" fill="none" stroke="#020612" strokeWidth="6" />
      <circle cx="0" cy="0" r="70" fill="#131e33" stroke="#020612" strokeWidth="6" />
      <line x1="-190" y1="0" x2="-65" y2="0" stroke="#1e293b" strokeWidth="26" />
      <line x1="65" y1="0" x2="190" y2="0" stroke="#1e293b" strokeWidth="26" />
      <line x1="0" y1="65" x2="0" y2="190" stroke="#1e293b" strokeWidth="28" />
    </g>
    {coldMist && (
      <g opacity={0.22 + Math.sin(frame * 0.1) * 0.05}>
        <ellipse cx="260" cy="1120" rx="340" ry="150" fill="#bae6fd" />
        <ellipse cx="820" cy="1160" rx="360" ry="160" fill="#7dd3fc" />
      </g>
    )}
  </g>
);

// REVISI #7: POV dari Raka Melirik Spion Tengah -> Pantulan Kursi Belakang Kosong
export const RearviewMirrorPOVFromRaka: React.FC = () => (
  <g>
    <rect x="0" y="0" width="1080" height="1920" fill="#030712" />
    {/* Kaca Depan & Plafon Mobil di Sekitar Spion */}
    <polygon points="0,0 1080,0 1080,520 0,520" fill="#070e1c" />
    <rect x="520" y="0" width="40" height="580" fill="#0f172a" />
    {/* Bingkai Spion Tengah */}
    <rect x="65" y="560" width="950" height="450" rx="54" fill="#1e293b" stroke="#020612" strokeWidth="14" filter="url(#paperShadow)" />
    <rect x="95" y="590" width="890" height="390" rx="36" fill="#091529" />
    {/* Pantulan 3 Jok Belakang Kosong Melompong */}
    <path d="M125,980 L175,770 L905,770 L955,980 Z" fill="#13223b" stroke="#020612" strokeWidth="5" />
    <line x1="420" y1="770" x2="400" y2="980" stroke="#091324" strokeWidth="4" />
    <line x1="660" y1="770" x2="680" y2="980" stroke="#091324" strokeWidth="4" />
    <rect x="220" y="690" width="150" height="82" rx="20" fill="#1e293b" stroke="#020612" strokeWidth="5" />
    <rect x="465" y="690" width="150" height="82" rx="20" fill="#1e293b" stroke="#020612" strokeWidth="5" />
    <rect x="710" y="690" width="150" height="82" rx="20" fill="#1e293b" stroke="#020612" strokeWidth="5" />
    {/* Refleksi Kaca */}
    <line x1="160" y1="600" x2="290" y2="970" stroke="#93c5fd" strokeWidth="18" opacity="0.08" />
    <line x1="220" y1="600" x2="350" y2="970" stroke="#93c5fd" strokeWidth="8" opacity="0.08" />
  </g>
);

// REVISI #11: Layar Ponsel Driver (GPS Map Detail dengan Blok Bangunan, Jaringan Jalan, Gang, Sungai)
export const PhoneScreenPOV: React.FC<{
  mode: 'order_0130' | 'gps_glitch' | 'chat_notif' | 'empty_history';
  frame: number;
}> = ({ mode, frame }) => {
  const isMorning = mode === 'empty_history';
  const blink = Math.floor(frame / 10) % 2 === 0;
  return (
    <g>
      <rect x="0" y="0" width="1080" height="1920" fill={isMorning ? '#1e293b' : '#040914'} />
      <rect x="165" y="340" width="750" height="1220" rx="58" fill="#0f172a" stroke="#334155" strokeWidth="12" filter="url(#paperShadow)" />
      <rect x="195" y="380" width="690" height="1140" rx="38" fill={isMorning ? '#f8fafc' : '#091529'} />

      <text x="240" y="435" fill={isMorning ? '#0f172a' : '#e2e8f0'} fontSize="30" fontWeight="bold" fontFamily="monospace">
        {isMorning ? '07:15' : '01:30'}
      </text>
      <text x="840" y="435" textAnchor="end" fill="#ef4444" fontSize="26" fontWeight="bold" fontFamily="monospace">
        {mode === 'gps_glitch' ? 'REROUTING...' : '4G • 18%'}
      </text>

      {mode === 'order_0130' && (
        <g>
          <rect x="235" y="520" width="610" height="440" rx="24" fill="#132544" stroke="#22c55e" strokeWidth="4" />
          <text x="540" y="595" textAnchor="middle" fill="#4ade80" fontSize="34" fontWeight="bold" fontFamily="monospace">ORDERAN MASUK</text>
          <text x="540" y="680" textAnchor="middle" fill="#f8fafc" fontSize="38" fontWeight="bold">Gedung Lama RS</text>
          <text x="540" y="745" textAnchor="middle" fill="#94a3b8" fontSize="28">Jarak: 8.4 km • Tunai</text>
          <rect x="295" y="820" width="490" height="90" rx="45" fill="#16a34a" />
          <text x="540" y="878" textAnchor="middle" fill="#ffffff" fontSize="36" fontWeight="bold">TERIMA ORDERAN</text>
        </g>
      )}

      {mode === 'gps_glitch' && (
        <g>
          {/* Grid Peta Detail: Blok Bangunan, Sungai, & Jalanan */}
          <rect x="210" y="465" width="660" height="820" rx="18" fill="#0b182e" />
          {/* Sungai */}
          <path d="M210,720 Q420,660 620,760 T870,710" fill="none" stroke="#1e3a8a" strokeWidth="36" opacity="0.55" />
          {/* Blok-Blok Bangunan */}
          <rect x="240" y="510" width="120" height="90" rx="8" fill="#132544" />
          <rect x="410" y="500" width="150" height="110" rx="8" fill="#132544" />
          <rect x="610" y="510" width="110" height="80" rx="8" fill="#132544" />
          <rect x="250" y="840" width="130" height="140" rx="8" fill="#132544" />
          <rect x="480" y="920" width="140" height="110" rx="8" fill="#132544" />
          <rect x="680" y="840" width="150" height="160" rx="8" fill="#132544" />
          {/* Jaringan Jalan Sekunder */}
          <path d="M210,630 L870,630 M210,820 L870,820 M210,1080 L870,1080 M390,465 L390,1285 M640,465 L640,1285" stroke="#1e293b" strokeWidth="12" />
          {/* Jalur Utama Merah Berkedip Masuk Gang Buntu */}
          <path d="M390,1260 L390,1080 L640,1080 L640,820 L755,820 L755,610" fill="none" stroke={blink ? '#ef4444' : '#7f1d1d'} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          {/* Titik Posisi Mobil (Biru) & Titik Tujuan (Merah Berkedip) */}
          <circle cx="390" cy="1180" r="18" fill="#38bdf8" stroke="#ffffff" strokeWidth="4" />
          <circle cx="755" cy="610" r={blink ? 28 : 18} fill="#ef4444" />
          <circle cx="755" cy="610" r="58" fill="#ef4444" opacity="0.25" />
          <text x="755" y="565" textAnchor="middle" fill="#fca5a5" fontSize="22" fontWeight="bold" fontFamily="monospace">GANG BUNTU</text>

          <rect x="235" y="1320" width="610" height="140" rx="18" fill="#450a0a" stroke="#ef4444" strokeWidth="4" />
          <text x="540" y="1385" textAnchor="middle" fill="#fecaca" fontSize="32" fontWeight="bold" fontFamily="monospace">RUTE DIALIHKAN</text>
          <text x="540" y="1430" textAnchor="middle" fill="#fca5a5" fontSize="26">Gang Sempit Buntu • 120m</text>
        </g>
      )}

      {mode === 'chat_notif' && (
        <g>
          <rect x="235" y="560" width="610" height="340" rx="24" fill="#1e293b" stroke="#ef4444" strokeWidth="5" />
          <text x="275" y="625" fill="#ef4444" fontSize="28" fontWeight="bold" fontFamily="monospace">PESAN PENUMPANG • BARU SAJA</text>
          <text x="275" y="700" fill="#f8fafc" fontSize="34" fontWeight="bold">"Terima kasih Mas,</text>
          <text x="275" y="755" fill="#f8fafc" fontSize="34" fontWeight="bold">tapi tolong jangan lihat</text>
          <text x="275" y="810" fill="#ef4444" fontSize="36" fontWeight="bold">ke jendela samping."</text>
        </g>
      )}

      {mode === 'empty_history' && (
        <g>
          <text x="240" y="530" fill="#0f172a" fontSize="36" fontWeight="bold">Riwayat Orderan</text>
          <rect x="235" y="580" width="610" height="120" rx="16" fill="#e2e8f0" />
          <text x="270" y="635" fill="#334155" fontSize="28" fontWeight="bold">23:45 WIB • Stasiun Kota</text>
          <text x="270" y="675" fill="#16a34a" fontSize="24">Selesai</text>
          <rect x="235" y="760" width="610" height="240" rx="18" fill="#fee2e2" stroke="#ef4444" strokeWidth="4" strokeDasharray="10 8" />
          <text x="540" y="860" textAnchor="middle" fill="#b91c1c" fontSize="34" fontWeight="bold" fontFamily="monospace">01:30 WIB</text>
          <text x="540" y="920" textAnchor="middle" fill="#7f1d1d" fontSize="30" fontWeight="bold">TIDAK ADA RIWAYAT ORDERAN</text>
        </g>
      )}
    </g>
  );
};

// REVISI #12: Rumah Tua 2 Lantai Horor + Pohon Beringin Berakar Gantung + Akar Menjalar di Pagar + Semak Tinggi
export const AbandonedHouseGate: React.FC = () => (
  <g>
    <rect x="0" y="0" width="1080" height="1920" fill="url(#nightSky)" />
    {/* Bulan Samar di Balik Awan */}
    <circle cx="220" cy="360" r="85" fill="#cbd5e1" opacity="0.25" />

    {/* Rumah Tua 2 Lantai Kumuh */}
    <polygon points="100,660 440,440 780,660" fill="#070d18" stroke="#020612" strokeWidth="6" />
    {/* Lantai 2 */}
    <rect x="150" y="660" width="580" height="320" fill="#0d1626" stroke="#020612" strokeWidth="6" />
    <rect x="210" y="720" width="110" height="150" fill="#030712" stroke="#020612" strokeWidth="5" />
    <rect x="385" y="720" width="110" height="150" fill="#030712" stroke="#020612" strokeWidth="5" />
    <rect x="560" y="720" width="110" height="150" fill="#030712" stroke="#020612" strokeWidth="5" />
    {/* Balkon Lantai 2 Rusak */}
    <rect x="135" y="960" width="610" height="24" fill="#1e293b" stroke="#020612" strokeWidth="4" />
    {/* Lantai 1 */}
    <rect x="150" y="984" width="580" height="420" fill="#0a1220" stroke="#020612" strokeWidth="6" />
    <rect x="375" y="1060" width="130" height="300" fill="#030712" stroke="#020612" strokeWidth="5" />

    {/* Pohon Beringin Besar Berakar Gantung di Samping Kanan */}
    <g>
      <path d="M840,1440 C830,1160 850,920 880,740 L990,740 C960,940 970,1180 1010,1440 Z" fill="#050a14" stroke="#020612" strokeWidth="5" />
      <circle cx="880" cy="640" r="190" fill="#040912" stroke="#020612" strokeWidth="5" />
      <circle cx="740" cy="700" r="130" fill="#040912" />
      <circle cx="990" cy="720" r="145" fill="#040912" />
      {/* Akar Gantung Beringin */}
      <path d="M740,760 Q730,960 745,1180 M790,780 Q805,1000 785,1240 M850,790 Q835,1020 855,1260 M940,810 Q955,1040 930,1280" stroke="#020612" strokeWidth="8" fill="none" />
    </g>

    {/* Sorotan Lampu Mobil */}
    <polygon points="180,1920 900,1920 1040,1140 40,1140" fill="#fef08a" opacity="0.12" />

    {/* Pagar Besi Berkarat + Akar Menjalar */}
    <rect x="60" y="1080" width="960" height="360" fill="none" stroke="#78350f" strokeWidth="14" />
    {[...Array(11)].map((_, i) => (
      <line key={i} x1={120 + i * 84} y1="1080" x2={120 + i * 84} y2="1440" stroke="#78350f" strokeWidth="10" />
    ))}
    {/* Akar & Sulur Menjalar di Pagar */}
    <path d="M60,1360 Q240,1220 420,1310 T820,1180 T1020,1290" stroke="#14532d" strokeWidth="9" fill="none" opacity="0.85" />
    <path d="M120,1440 Q280,1150 520,1260 T940,1120" stroke="#052e16" strokeWidth="7" fill="none" opacity="0.9" />

    {/* Semak-Semak Tinggi di Sekitar Rumah */}
    <path d="M0,1520 Q120,1320 260,1500 Q400,1290 540,1510 Q700,1300 840,1500 Q960,1320 1080,1520 L1080,1920 L0,1920 Z" fill="#030812" />
  </g>
);

// REVISI #13: POV Luar Mobil (Bodi Mobil, Raka di Jok Depan, Hantu Keluar & Membanting Pintu Belakang)
export const ExteriorCarDoorSlam: React.FC<{ progress: number; frame: number }> = ({ progress, frame }) => {
  const doorSlam = progress > 0.55;
  return (
    <g>
      <AbandonedHouseGate />
      {/* Bodi Mobil Tampak Samping di Jalan */}
      <g transform="translate(80, 1180)" filter="url(#paperShadow)">
        {/* Bodi Utama */}
        <path d="M40,220 L140,90 L640,90 L790,210 L860,235 L860,360 L20,360 L20,245 Z" fill="#1e293b" stroke="#020612" strokeWidth="7" />
        {/* Jendela Depan (Raka Terlihat di Jok Depan) */}
        <polygon points="165,112 375,112 375,215 95,215" fill="#0f2547" stroke="#020612" strokeWidth="5" />
        {/* Siluet Raka di Jok Depan */}
        <circle cx="265" cy="162" r="26" fill="#cbd5e1" stroke="#020612" strokeWidth="3" />
        <path d="M230,215 C235,185 295,185 300,215 Z" fill="#0f172a" />

        {/* Jendela Belakang */}
        <polygon points="400,112 620,112 710,215 400,215" fill="#091529" stroke="#020612" strokeWidth="5" />

        {/* Pintu Belakang (Terbuka lalu Dibanting Tertutup) */}
        {!doorSlam && (
          <polygon points="400,105 565,65 565,345 400,350" fill="#131e33" stroke="#020612" strokeWidth="6" />
        )}

        {/* Efek Getaran Bantingan Pintu */}
        {doorSlam && (
          <circle cx="520" cy="240" r={45 + (frame % 15) * 10} stroke="#ef4444" strokeWidth="6" fill="none" opacity={1 - (frame % 15) / 15} />
        )}

        {/* Roda Mobil */}
        <circle cx="195" cy="360" r="64" fill="#090d16" stroke="#334155" strokeWidth="10" />
        <circle cx="685" cy="360" r="64" fill="#090d16" stroke="#334155" strokeWidth="10" />
      </g>
    </g>
  );
};

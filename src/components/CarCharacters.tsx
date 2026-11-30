import React from 'react';

export type DriverExpression = 'normal' | 'tense' | 'glancing_up' | 'shocked' | 'screaming';

export const RakaDriver: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  expression?: DriverExpression;
  turnHead?: 'none' | 'left' | 'right';
  showHandsOnWheel?: boolean;
}> = ({
  x = 330,
  y = 1180,
  scale = 1,
  expression = 'normal',
  turnHead = 'none',
  showHandsOnWheel = false,
}) => {
  const eyeShiftX = turnHead === 'right' ? 7 : turnHead === 'left' ? -7 : 0;
  const eyeShiftY = expression === 'glancing_up' ? -5 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} filter="url(#paperShadow)">
      {/* Sandaran Jok Mobil */}
      <path d="M-110,-60 C-110,-130 110,-130 110,-60 L125,360 L-125,360 Z" fill="#0f172a" stroke="#020612" strokeWidth="5" />
      <rect x="-58" y="-210" width="116" height="92" rx="28" fill="#1e293b" stroke="#020612" strokeWidth="4.5" />

      {/* Bahu & Jaket Driver Online */}
      <path
        d="M-128,340 C-122,165 -92,85 -42,72 L42,72 C92,85 122,165 128,340 Z"
        fill="url(#rakaJacket)"
        stroke="#020612"
        strokeWidth="5"
      />
      <line x1="0" y1="74" x2="0" y2="340" stroke="#020612" strokeWidth="5" />
      <path d="M-98,135 L-52,135 M52,135 L98,135" stroke="#22c55e" strokeWidth="7" opacity="0.65" />
      <path d="M-92,88 L72,340 L108,340 L-58,82 Z" fill="#090e1a" stroke="#020612" strokeWidth="3" />

      {/* Leher */}
      <path d="M-20,38 L20,38 L24,78 L-24,78 Z" fill="#9fb0c2" />

      {/* Kepala Lurus (Tidak Miring) */}
      <g transform="translate(0, -32)">
        <path
          d="M-56,-28 C-58,-98 58,-98 56,-28 C54,28 32,64 0,68 C-32,64 -54,28 -56,-28 Z"
          fill="url(#skinGrad)"
          stroke="#020612"
          strokeWidth="4"
        />
        <path
          d="M-58,-24 C-64,-104 64,-104 58,-24 C42,-64 -42,-64 -58,-24 Z"
          fill="#0b1120"
          stroke="#020612"
          strokeWidth="3"
        />

        {/* Alis */}
        <path
          d={expression === 'tense' || expression === 'shocked' || expression === 'screaming' ? 'M-38,-24 Q-22,-34 -8,-20' : 'M-38,-22 L-10,-20'}
          stroke="#020612"
          strokeWidth="4"
          fill="none"
        />
        <path
          d={expression === 'tense' || expression === 'shocked' || expression === 'screaming' ? 'M38,-24 Q22,-34 8,-20' : 'M38,-22 L10,-20'}
          stroke="#020612"
          strokeWidth="4"
          fill="none"
        />

        {/* Mata */}
        <ellipse cx="-22" cy="-6" rx="11" ry={expression === 'shocked' || expression === 'screaming' ? 11 : 7.5} fill="#f8fafc" stroke="#020612" strokeWidth="2.5" />
        <ellipse cx="22" cy="-6" rx="11" ry={expression === 'shocked' || expression === 'screaming' ? 11 : 7.5} fill="#f8fafc" stroke="#020612" strokeWidth="2.5" />
        <circle cx={-22 + eyeShiftX} cy={-6 + eyeShiftY} r={expression === 'shocked' || expression === 'screaming' ? 3.2 : 4.5} fill="#020612" />
        <circle cx={22 + eyeShiftX} cy={-6 + eyeShiftY} r={expression === 'shocked' || expression === 'screaming' ? 3.2 : 4.5} fill="#020612" />

        {/* Hidung & Mulut */}
        <path d="M0,-2 L-4,16 L5,16" stroke="#64748b" strokeWidth="3" fill="none" />
        {expression === 'screaming' ? (
          <ellipse cx="0" cy="40" rx="18" ry="22" fill="#020612" />
        ) : expression === 'shocked' ? (
          <ellipse cx="0" cy="38" rx="11" ry="14" fill="#020612" />
        ) : expression === 'tense' ? (
          <path d="M-16,38 Q0,30 16,38" stroke="#0f172a" strokeWidth="3.8" fill="none" />
        ) : (
          <path d="M-14,34 Q0,40 14,34" stroke="#0f172a" strokeWidth="3.2" fill="none" />
        )}
      </g>

      {/* Lengan & Tangan Mencengkeram Setir (untuk Scene Tancap Gas) */}
      {showHandsOnWheel && (
        <g>
          {/* Setir Mobil di Depan Raka */}
          <circle cx="0" cy="240" r="135" fill="none" stroke="#1e293b" strokeWidth="26" />
          <circle cx="0" cy="240" r="135" fill="none" stroke="#020612" strokeWidth="5" />
          <circle cx="0" cy="240" r="44" fill="#131e33" stroke="#020612" strokeWidth="4" />
          <line x1="-120" y1="240" x2="-40" y2="240" stroke="#1e293b" strokeWidth="18" />
          <line x1="40" y1="240" x2="120" y2="240" stroke="#1e293b" strokeWidth="18" />
          <line x1="0" y1="280" x2="0" y2="365" stroke="#1e293b" strokeWidth="20" />
          {/* Lengan Kiri & Kanan */}
          <path d="M-112,155 C-150,195 -148,225 -126,238 L-100,222 C-112,205 -106,182 -88,162 Z" fill="url(#rakaJacket)" stroke="#020612" strokeWidth="4" />
          <path d="M112,155 C150,195 148,225 126,238 L100,222 C112,205 106,182 88,162 Z" fill="url(#rakaJacket)" stroke="#020612" strokeWidth="4" />
          {/* Telapak Tangan Mencengkeram Setir */}
          <ellipse cx="-122" cy="232" rx="22" ry="18" fill="url(#skinGrad)" stroke="#020612" strokeWidth="3.5" />
          <ellipse cx="122" cy="232" rx="22" ry="18" fill="url(#skinGrad)" stroke="#020612" strokeWidth="3.5" />
        </g>
      )}
    </g>
  );
};

// Penumpang Wanita Berjaket Gelap (Full-Body Duduk / Berdiri dengan Jaket Berresleting, Rok/Celana Terpisah, Kaki Menapak, & Rambut ke Dada)
export const PassengerWoman: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  seated?: boolean;
  nodOffset?: number;
}> = ({ x = 540, y = 1240, scale = 1, seated = false, nodOffset = 0 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter="url(#paperShadow)">
    {seated ? (
      <g>
        {/* Lower Body Duduk: Rok Gelap + Kaki Menapak ke Lantai Mobil */}
        <path d="M-46,82 L46,82 L58,168 L-58,168 Z" fill="#090f1d" stroke="#020612" strokeWidth="4" />
        {/* Betis & Kaki */}
        <path d="M-32,165 L-28,265 L-8,265 L-10,165 Z" fill="#94a3b8" stroke="#020612" strokeWidth="3" />
        <path d="M10,165 L8,265 L28,265 L32,165 Z" fill="#94a3b8" stroke="#020612" strokeWidth="3" />
        <ellipse cx="-18" cy="270" rx="16" ry="8" fill="#020612" />
        <ellipse cx="18" cy="270" rx="16" ry="8" fill="#020612" />
      </g>
    ) : (
      <g>
        <ellipse cx="0" cy="248" rx="64" ry="14" fill="#010308" opacity="0.72" />
        {/* Lower Body Berdiri: Rok/Celana Gelap & Sepatu */}
        <path d="M-44,82 L44,82 L52,155 L-52,155 Z" fill="#090f1d" stroke="#020612" strokeWidth="4" />
        <path d="M-24,152 L-20,238 L-4,238 L-4,152 Z" fill="#0f172a" stroke="#020612" strokeWidth="3.5" />
        <path d="M4,152 L4,238 L20,238 L24,152 Z" fill="#0f172a" stroke="#020612" strokeWidth="3.5" />
      </g>
    )}

    {/* Upper Body: Jaket Gelap Detail (Resleting, Kancing, Kerah, Saku) */}
    <path
      d="M-48,-92 C-22,-104 22,-104 48,-92 C62,-20 60,40 48,86 L-48,86 C-60,40 -62,-20 -48,-92 Z"
      fill="url(#darkHoodie)"
      stroke="#020612"
      strokeWidth="4"
    />
    {/* Resleting Tengah & Kancing Jaket */}
    <line x1="0" y1="-92" x2="0" y2="86" stroke="#475569" strokeWidth="4" strokeDasharray="6 4" />
    <circle cx="-12" cy="-50" r="4" fill="#64748b" />
    <circle cx="-12" cy="-10" r="4" fill="#64748b" />
    <circle cx="-12" cy="30" r="4" fill="#64748b" />
    <rect x="-42" y="20" width="24" height="36" rx="4" fill="#0b1120" stroke="#1e293b" strokeWidth="2.5" />
    <rect x="18" y="20" width="24" height="36" rx="4" fill="#0b1120" stroke="#1e293b" strokeWidth="2.5" />

    {/* Lengan Jaket & Tangan Pucat di Pangkuan */}
    <path d="M-48,-82 C-66,-25 -64,25 -46,72 L-30,68 C-42,25 -42,-20 -34,-74 Z" fill="url(#darkHoodie)" stroke="#020612" strokeWidth="3.5" />
    <path d="M48,-82 C66,-25 64,25 46,72 L30,68 C42,25 42,-20 34,-74 Z" fill="url(#darkHoodie)" stroke="#020612" strokeWidth="3.5" />
    <ellipse cx="-34" cy="76" rx="11" ry="8" fill="#cbd5e1" stroke="#020612" strokeWidth="2.5" />
    <ellipse cx="34" cy="76" rx="11" ry="8" fill="#cbd5e1" stroke="#020612" strokeWidth="2.5" />

    {/* Kepala Tertunduk dalam Hoodie + Animasi Mengangguk + Rambut Panjang Menutup Bahu sampai Dada */}
    <g transform={`translate(0, ${-134 + nodOffset})`}>
      <ellipse cx="0" cy="0" rx="48" ry="52" fill="#0b1120" stroke="#020612" strokeWidth="4" />
      <ellipse cx="0" cy="10" rx="28" ry="32" fill="#94a3b8" opacity="0.55" />
      {/* Rambut Hitam Panjang Menutup Wajah, Bahu, hingga Dada */}
      <path
        d="M-40,-18 C-48,35 -54,105 -42,155 L-22,120 L-12,148 L0,115 L14,150 L26,122 L44,155 C54,105 48,35 40,-18 C20,-46 -20,-46 -40,-18 Z"
        fill="#050811"
        stroke="#020612"
        strokeWidth="3"
      />
    </g>
  </g>
);

// Hantu Detail Lengkap (Rambut Basah Penuh & Smooth, Tanpa Bagian Botak, Hidung Jelas, Gigi Berlumuran Darah)
export const WindowGhostDetailed: React.FC<{ x?: number; y?: number; scale?: number }> = ({
  x = 790,
  y = 980,
  scale = 1.15,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter="url(#paperShadow)">
    {/* Tubuh Lengkap (Jaket Gelap Basah) */}
    <path
      d="M-66,-102 C-28,-116 28,-116 66,-102 C84,-20 82,45 72,140 L-72,140 C-82,45 -84,-20 -66,-102 Z"
      fill="url(#darkHoodie)"
      stroke="#020612"
      strokeWidth="4.5"
    />
    <line x1="0" y1="-102" x2="0" y2="140" stroke="#475569" strokeWidth="4" strokeDasharray="6 4" />
    {/* Kedua Tangan Pucat Menempel di Kaca */}
    <path d="M-74,-20 C-94,-15 -98,25 -82,42 C-66,52 -52,32 -54,4 C-56,-14 -64,-22 -74,-20 Z" fill="url(#ghostSkin)" stroke="#020612" strokeWidth="3.5" />
    <path d="M74,-20 C94,-15 98,25 82,42 C66,52 52,32 54,4 C56,-14 64,-22 74,-20 Z" fill="url(#ghostSkin)" stroke="#020612" strokeWidth="3.5" />

    {/* Kepala & Rambut Basah Smooth */}
    <g transform="translate(0, -168)">
      {/* Lapisan Rambut Belakang Penuh & Mengalir Halus */}
      <path
        d="M-72,-32 C-76,-118 76,-118 72,-32 C84,48 80,138 66,205 C48,175 44,115 44,45 C44,-12 36,-48 0,-48 C-36,-48 -44,-12 -44,45 C-44,115 -48,175 -66,205 C-80,138 -84,48 -72,-32 Z"
        fill="#050811"
      />

      {/* Wajah Pucat Pasi */}
      <path
        d="M-54,-26 C-56,-90 56,-90 54,-26 C52,28 32,74 0,78 C-32,74 -52,28 -54,-26 Z"
        fill="url(#ghostSkin)"
        stroke="#1e293b"
        strokeWidth="3.8"
      />

      {/* Pipi Cekung */}
      <path d="M-46,4 C-30,12 -24,32 -36,48 Z" fill="#64748b" opacity="0.55" />
      <path d="M46,4 C30,12 24,32 36,48 Z" fill="#64748b" opacity="0.55" />

      {/* Mata Almond Hitam + Pupil Merah Menyala */}
      <path d="M-40,-12 Q-22,-28 -6,-12 Q-22,4 -40,-12 Z" fill="#020612" />
      <path d="M6,-12 Q22,-28 40,-12 Q22,4 6,-12 Z" fill="#020612" />
      <circle cx="-22" cy="-12" r="5" fill="#ef4444" />
      <circle cx="22" cy="-12" r="5" fill="#ef4444" />
      <circle cx="-22" cy="-12" r="12" fill="#ef4444" opacity="0.35" />
      <circle cx="22" cy="-12" r="12" fill="#ef4444" opacity="0.35" />

      {/* Hidung Detail */}
      <path d="M-3,-2 L-7,18 L0,22 L7,18 L3,-2" fill="none" stroke="#334155" strokeWidth="3" />
      <circle cx="-4" cy="18" r="2.2" fill="#020612" />
      <circle cx="4" cy="18" r="2.2" fill="#020612" />

      {/* Mulut Menyeringai Lebar + Gigi Berlumuran Darah */}
      <path d="M-40,32 Q0,72 40,32 Q0,50 -40,32 Z" fill="#020612" stroke="#450a0a" strokeWidth="3.5" />
      <path d="M-30,38 L-24,50 L-18,40 L-12,52 L-6,41 L0,53 L6,41 L12,52 L18,40 L24,50 L30,38" fill="#e2e8f0" stroke="#991b1b" strokeWidth="2.5" />
      <path d="M-24,44 L-22,60 M-4,46 L-2,66 M16,44 L18,58" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" opacity="0.9" />

      {/* Mahkota Rambut Depan Smooth Menutup Penuh Puncak Kepala (Tidak Botak) + Belahan Natural */}
      <path
        d="M-66,-28 C-70,-112 70,-112 66,-28 C64,18 62,75 56,125 C48,85 50,25 48,-22 C44,-54 22,-66 4,-62 C-16,-66 -44,-54 -48,-22 C-50,25 -48,85 -56,125 C-62,75 -64,18 -66,-28 Z"
        fill="#050811"
      />
      {/* Helaian Poni Basah Smooth Melengkung Halus */}
      <path d="M-24,-68 C-34,-34 -36,8 -42,48 C-32,18 -24,-22 -14,-64 Z" fill="#050811" />
      <path d="M22,-68 C32,-34 36,6 40,44 C30,16 24,-20 12,-64 Z" fill="#050811" />
      <path d="M-4,-66 C-10,-36 -8,-8 -14,18 C-4,-4 2,-32 4,-64 Z" fill="#050811" />
      {/* Kilau Tipis Rambut Basah */}
      <path d="M-36,-76 Q0,-92 36,-76" stroke="#334155" strokeWidth="3.5" fill="none" opacity="0.45" />
      <circle cx="-44" cy="118" r="3" fill="#93c5fd" opacity="0.6" />
      <circle cx="46" cy="112" r="2.8" fill="#93c5fd" opacity="0.6" />
    </g>
  </g>
);
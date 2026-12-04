import React from 'react';

export type WorkerExpression = 'normal' | 'tense' | 'shocked' | 'screaming' | 'pale';

// Tokoh Utama: Bima (Pekerja Proyek Full-Body Proporsional)
export const BimaWorker: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  expression?: WorkerExpression;
  holding?: 'none' | 'coffee' | 'flashlight';
  running?: boolean;
  steppedFrame?: number;
}> = ({
  x = 340,
  y = 1280,
  scale = 1,
  expression = 'normal',
  holding = 'none',
  running = false,
  steppedFrame = 0,
}) => {
  const walkSwing = running ? Math.sin(steppedFrame * 0.45) * 24 : Math.sin(steppedFrame * 0.15) * 4;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} filter="url(#dioramaShadow)">
      {/* Bayangan di Tanah */}
      <ellipse cx="0" cy="262" rx="76" ry="16" fill="#02050d" opacity="0.65" />

      {/* Kaki & Sepatu Boots Proyek */}
      <g transform={`rotate(${walkSwing} -20 95)`}>
        <path d="M-34,90 L-38,235 L-10,235 L-6,90 Z" fill="#1e293b" stroke="#090d16" strokeWidth="4" />
        <path d="M-44,230 L-6,230 L-4,256 L-48,256 Z" fill="#3f2e21" stroke="#090d16" strokeWidth="4" />
      </g>
      <g transform={`rotate(${-walkSwing} 20 95)`}>
        <path d="M6,90 L10,235 L38,235 L34,90 Z" fill="#1e293b" stroke="#090d16" strokeWidth="4" />
        <path d="M6,230 L44,230 L48,256 L4,256 Z" fill="#3f2e21" stroke="#090d16" strokeWidth="4" />
      </g>

      {/* Badan: Kaos Gelap + Rompi Proyek Oranye Reflektif */}
      <path d="M-54,-82 C-24,-96 24,-96 54,-82 L64,95 L-64,95 Z" fill="#334155" stroke="#090d16" strokeWidth="4.5" />
      <path d="M-50,-80 L-12,-80 L-10,92 L-58,92 Z" fill="url(#orangeVest)" stroke="#090d16" strokeWidth="4" />
      <path d="M12,-80 L50,-80 L58,92 L10,92 Z" fill="url(#orangeVest)" stroke="#090d16" strokeWidth="4" />
      {/* Garis Reflektif Rompi */}
      <rect x="-54" y="12" width="108" height="16" fill="#e2e8f0" opacity="0.85" />
      <rect x="-56" y="48" width="112" height="14" fill="#e2e8f0" opacity="0.85" />

      {/* Lengan Kiri & Kanan */}
      <path d="M-54,-74 C-78,-20 -76,35 -58,76 L-36,70 C-48,32 -48,-16 -36,-64 Z" fill="#334155" stroke="#090d16" strokeWidth="4" />
      <path d="M54,-74 C78,-20 82,25 66,64 L44,58 C54,24 50,-16 36,-64 Z" fill="#334155" stroke="#090d16" strokeWidth="4" />
      <circle cx="-46" cy="78" r="14" fill="url(#warmSkin)" stroke="#090d16" strokeWidth="3.5" />
      <circle cx="56" cy="64" r="14" fill="url(#warmSkin)" stroke="#090d16" strokeWidth="3.5" />

      {/* Properti: Gelas Kopi Hitam Panas atau Senter */}
      {holding === 'coffee' && (
        <g transform="translate(62, 46)">
          <rect x="-14" y="-12" width="28" height="36" rx="4" fill="#cbd5e1" stroke="#090d16" strokeWidth="3.5" />
          <rect x="-11" y="-6" width="22" height="26" fill="#291d14" />
          <path d="M-4,-18 Q-10,-32 0,-42 M6,-18 Q12,-30 4,-40" stroke="#e2e8f0" strokeWidth="3" fill="none" opacity="0.65" />
        </g>
      )}
      {holding === 'flashlight' && (
        <g transform="translate(66, 58) rotate(-14)">
          <rect x="-10" y="-8" width="44" height="18" rx="4" fill="#1e293b" stroke="#090d16" strokeWidth="3.5" />
          <polygon points="34,-12 46,-16 46,16 34,12" fill="#fbbf24" stroke="#090d16" strokeWidth="3" />
        </g>
      )}

      {/* Kepala & Helm Proyek Putih */}
      <g transform="translate(0, -142)">
        <path d="M-44,-14 C-46,-68 46,-68 44,-14 C42,32 24,58 0,62 C-24,58 -42,32 -44,-14 Z" fill="url(#warmSkin)" stroke="#090d16" strokeWidth="4" />
        {/* Helm Proyek */}
        <path d="M-54,-22 C-56,-84 56,-84 54,-22 Z" fill="#e2e8f0" stroke="#090d16" strokeWidth="4.5" />
        <rect x="-62" y="-26" width="124" height="14" rx="7" fill="#cbd5e1" stroke="#090d16" strokeWidth="4" />

        {/* Alis & Mata */}
        <path d={expression === 'normal' ? 'M-28,-8 L-8,-6' : 'M-30,-10 Q-18,-20 -6,-6'} stroke="#090d16" strokeWidth="3.5" fill="none" />
        <path d={expression === 'normal' ? 'M28,-8 L8,-6' : 'M30,-10 Q18,-20 6,-6'} stroke="#090d16" strokeWidth="3.5" fill="none" />
        <ellipse cx="-18" cy="6" rx="8" ry={expression === 'shocked' || expression === 'screaming' ? 9 : 6} fill="#f8fafc" stroke="#090d16" strokeWidth="2.5" />
        <ellipse cx="18" cy="6" rx="8" ry={expression === 'shocked' || expression === 'screaming' ? 9 : 6} fill="#f8fafc" stroke="#090d16" strokeWidth="2.5" />
        <circle cx="-18" cy="6" r="3.2" fill="#090d16" />
        <circle cx="18" cy="6" r="3.2" fill="#090d16" />

        {/* Hidung & Mulut */}
        <path d="M0,10 L-3,24 L4,24" stroke="#78716c" strokeWidth="2.8" fill="none" />
        {expression === 'screaming' ? (
          <ellipse cx="0" cy="42" rx="14" ry="17" fill="#090d16" />
        ) : expression === 'shocked' ? (
          <ellipse cx="0" cy="40" rx="9" ry="11" fill="#090d16" />
        ) : expression === 'tense' ? (
          <path d="M-12,40 Q0,34 12,40" stroke="#090d16" strokeWidth="3.2" fill="none" />
        ) : (
          <path d="M-12,38 Q0,44 12,38" stroke="#090d16" strokeWidth="3" fill="none" />
        )}
      </g>
    </g>
  );
};

// Pak Eko (Mandor Lama — Tampak Normal / Membelakangi, Rompi Kotor Lumpur, Helm Kuning Pudar)
export const PakEkoMandor: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  backView?: boolean;
  muddy?: boolean;
}> = ({ x = 680, y = 1240, scale = 1.05, backView = false, muddy = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter="url(#dioramaShadow)">
    <ellipse cx="0" cy="262" rx="78" ry="16" fill="#02050d" opacity="0.7" />
    {/* Kaki & Boots Kotor */}
    <path d="M-34,90 L-36,245 L-8,245 L-6,90 Z" fill="#1c1917" stroke="#090d16" strokeWidth="4" />
    <path d="M6,90 L8,245 L36,245 L34,90 Z" fill="#1c1917" stroke="#090d16" strokeWidth="4" />

    {/* Badan & Rompi Proyek Kotor */}
    <path d="M-56,-84 C-24,-98 24,-98 56,-84 L66,95 L-66,95 Z" fill="#292524" stroke="#090d16" strokeWidth="4.5" />
    <path d="M-52,-82 L52,-82 L60,92 L-60,92 Z" fill="#854d0e" opacity="0.88" stroke="#090d16" strokeWidth="4" />
    <rect x="-56" y="20" width="112" height="14" fill="#a8a29e" opacity="0.65" />

    {/* Noda Lumpur Pekat jika muddy = true */}
    {muddy && (
      <g fill="#271c15" opacity="0.85">
        <ellipse cx="-24" cy="45" rx="22" ry="32" />
        <ellipse cx="26" cy="65" rx="26" ry="24" />
        <path d="M-45,-10 Q-20,15 -35,60 M20,-20 Q40,25 32,75" stroke="#1c140f" strokeWidth="8" fill="none" />
      </g>
    )}

    {/* Lengan */}
    <path d="M-56,-74 C-74,-18 -72,38 -56,82 L-38,76 C-46,35 -46,-15 -38,-66 Z" fill="#292524" stroke="#090d16" strokeWidth="4" />
    <path d="M56,-74 C74,-18 72,38 56,82 L38,76 C46,35 46,-15 38,-66 Z" fill="#292524" stroke="#090d16" strokeWidth="4" />

    {/* Kepala & Helm Kuning Pudar */}
    <g transform="translate(0, -142)">
      <path d="M-44,-14 C-46,-68 46,-68 44,-14 C42,32 24,58 0,62 C-24,58 -42,32 -44,-14 Z" fill={backView ? '#1c1917' : '#94a3b8'} stroke="#090d16" strokeWidth="4" />
      {/* Helm Kuning Pudar */}
      <path d="M-54,-22 C-56,-84 56,-84 54,-22 Z" fill="#ca8a04" stroke="#090d16" strokeWidth="4.5" />
      <rect x="-62" y="-26" width="124" height="14" rx="7" fill="#a16207" stroke="#090d16" strokeWidth="4" />
      {!backView && (
        <g>
          {/* Wajah Samar Tertutup Bayangan Helm */}
          <rect x="-42" y="-12" width="84" height="32" fill="#090d16" opacity="0.55" />
          <path d="M-12,38 L12,38" stroke="#1e293b" strokeWidth="3.5" />
        </g>
      )}
    </g>
  </g>
);

// Hantu Pak Eko (Wajah Pucat Berlumuran Semen Basah, Mata Merah Menyala, Kaki Tertanam di Cor Beton, Tangan Terulur)
export const PakEkoGhostConcrete: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  reaching?: boolean;
  steppedFrame?: number;
}> = ({ x = 540, y = 1140, scale = 1.25, reaching = false, steppedFrame = 0 }) => {
  const reachOffset = reaching ? Math.sin(steppedFrame * 0.35) * 14 : 0;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} filter="url(#dioramaShadow)">
      {/* Gundukan Cor-Coran Beton Basah yang Menanam Kakinya */}
      <path d="M-135,175 Q-65,140 0,152 Q65,138 135,175 L155,280 L-155,280 Z" fill="#475569" stroke="#090d16" strokeWidth="5" />
      <ellipse cx="0" cy="185" rx="110" ry="26" fill="#334155" />

      {/* Tubuh Kaku Berlumuran Semen Basah */}
      <path d="M-58,-84 C-24,-98 24,-98 58,-84 L68,165 L-68,165 Z" fill="#334155" stroke="#090d16" strokeWidth="4.5" />
      <path d="M-52,-80 L52,-80 L58,105 L-58,105 Z" fill="#64748b" opacity="0.85" stroke="#090d16" strokeWidth="4" />
      {/* Lapisan Semen Basah Menetes */}
      <path d="M-42,-40 Q-20,10 -34,90 M18,-50 Q38,15 24,110 M-8,-20 Q4,45 -4,125" stroke="#94a3b8" strokeWidth="9" strokeLinecap="round" fill="none" opacity="0.8" />

      {/* Tangan Kaku Terulur ke Depan */}
      <g transform={`translate(${reachOffset}, 0)`}>
        <path d="M-58,-64 C-110,-40 -145,-10 -168,25 L-142,42 C-116,12 -86,-12 -46,-36 Z" fill="#475569" stroke="#090d16" strokeWidth="4" />
        <path d="M58,-64 C110,-40 145,-10 168,25 L142,42 C116,12 86,-12 46,-36 Z" fill="#475569" stroke="#090d16" strokeWidth="4" />
        <circle cx="-158" cy="34" r="18" fill="#cbd5e1" stroke="#090d16" strokeWidth="3.5" />
        <circle cx="158" cy="34" r="18" fill="#cbd5e1" stroke="#090d16" strokeWidth="3.5" />
      </g>

      {/* Kepala Miring + Helm Retak + Wajah Pucat Berlumuran Semen + Mata Merah */}
      <g transform="translate(0, -144) rotate(8)">
        <path d="M-48,-16 C-50,-74 50,-74 48,-16 C46,34 26,64 0,68 C-26,64 -46,34 -48,-16 Z" fill="url(#ghostConcreteSkin)" stroke="#090d16" strokeWidth="4" />
        {/* Helm Kuning Retak & Penuh Semen */}
        <path d="M-56,-22 C-58,-86 58,-86 56,-22 Z" fill="#a16207" stroke="#090d16" strokeWidth="4.5" />
        <path d="M-12,-72 L4,-45 L-6,-24" stroke="#090d16" strokeWidth="4" fill="none" />
        <rect x="-62" y="-26" width="124" height="14" rx="7" fill="#713f12" stroke="#090d16" strokeWidth="4" />

        {/* Mata Hitam Dalam + Pupil Merah Menyala */}
        <path d="M-34,-2 Q-18,-18 -4,-2 Q-18,12 -34,-2 Z" fill="#020612" />
        <path d="M4,-2 Q18,-18 34,-2 Q18,12 4,-2 Z" fill="#020612" />
        <circle cx="-18" cy="-2" r="5" fill="#ef4444" />
        <circle cx="18" cy="-2" r="5" fill="#ef4444" />
        <circle cx="-18" cy="-2" r="14" fill="#ef4444" opacity="0.4" />
        <circle cx="18" cy="-2" r="14" fill="#ef4444" opacity="0.4" />

        {/* Hidung & Mulut Menganga Penuh Semen */}
        <path d="M-2,6 L-6,22 L0,25 L6,22 L2,6" fill="none" stroke="#334155" strokeWidth="3" />
        <path d="M-28,36 Q0,66 28,36 Q0,48 -28,36 Z" fill="#020612" stroke="#334155" strokeWidth="3" />
      </g>
    </g>
  );
};

// Kepala Tukang (Scene Pagi Hari)
export const KepalaTukang: React.FC<{ x?: number; y?: number; scale?: number; pale?: boolean }> = ({
  x = 700,
  y = 1280,
  scale = 1.05,
  pale = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter="url(#dioramaShadow)">
    <ellipse cx="0" cy="262" rx="76" ry="16" fill="#02050d" opacity="0.45" />
    <path d="M-34,90 L-36,248 L-8,248 L-6,90 Z" fill="#334155" stroke="#090d16" strokeWidth="4" />
    <path d="M6,90 L8,248 L36,248 L34,90 Z" fill="#334155" stroke="#090d16" strokeWidth="4" />
    <path d="M-54,-82 C-24,-96 24,-96 54,-82 L62,95 L-62,95 Z" fill="#1e3a8a" stroke="#090d16" strokeWidth="4.5" />
    <g transform="translate(0, -142)">
      <path d="M-44,-14 C-46,-68 46,-68 44,-14 C42,32 24,58 0,62 C-24,58 -42,32 -44,-14 Z" fill={pale ? '#cbd5e1' : 'url(#warmSkin)'} stroke="#090d16" strokeWidth="4" />
      <path d="M-52,-22 C-54,-80 54,-80 52,-22 Z" fill="#b91c1c" stroke="#090d16" strokeWidth="4" />
      <rect x="-60" y="-26" width="120" height="14" rx="7" fill="#991b1b" stroke="#090d16" strokeWidth="4" />
      <ellipse cx="-18" cy="6" rx="8" ry={pale ? 9 : 6} fill="#f8fafc" stroke="#090d16" strokeWidth="2.5" />
      <ellipse cx="18" cy="6" rx="8" ry={pale ? 9 : 6} fill="#f8fafc" stroke="#090d16" strokeWidth="2.5" />
      <circle cx="-18" cy="6" r="3" fill="#090d16" />
      <circle cx="18" cy="6" r="3" fill="#090d16" />
      <path d={pale ? 'M-14,42 Q0,34 14,42' : 'M-14,38 Q0,42 14,38'} stroke="#090d16" strokeWidth="3.5" fill="none" />
    </g>
  </g>
);

import React from 'react';

export type KosExpression = 'normal' | 'sleepy' | 'annoyed' | 'scared' | 'shocked' | 'covering_mouth' | 'screaming';
export type KosPose = 'standing' | 'walking' | 'running' | 'crouching_peep' | 'lying_side' | 'back_view';

interface KosCharProps {
  x?: number;
  y?: number;
  scale?: number;
  role?: 'aku' | 'ibu_kos';
  expression?: KosExpression;
  pose?: KosPose;
  flip?: boolean;
  frame?: number;
}

export const KosCharacterFullBody: React.FC<KosCharProps> = ({
  x = 540,
  y = 1220,
  scale = 1,
  role = 'aku',
  expression = 'normal',
  pose = 'standing',
  flip = false,
  frame = 0,
}) => {
  const dir = flip ? -1 : 1;
  const isAku = role === 'aku';
  const swing = pose === 'walking' ? Math.sin(frame * 0.24) * 16 : pose === 'running' ? Math.sin(frame * 0.5) * 32 : 0;

  // === REVISI #1: POSE BERBARING HORIZONTAL DENGAN PROPORSI WAJAH PROPORSIONAL ===
  if (pose === 'lying_side') {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} filter="url(#paperShadow)">
        {/* Bantal Empuk */}
        <path d="M-25,30 C-30,-4 30,-14 102,-4 C126,2 128,36 104,48 L-14,48 Z" fill="url(#pillowGrad)" stroke="#020612" strokeWidth="3.5" />

        {/* Rambut Ponytail Terurai ke Belakang Bantal */}
        <path d="M16,6 C-12,-6 -40,8 -48,34 C-32,44 -8,38 14,24 Z" fill="#090e1a" stroke="#020612" strokeWidth="3" />
        <ellipse cx="14" cy="14" rx="5.5" ry="9" fill="#dc2626" transform="rotate(-18 14 14)" />

        {/* Leher Menyambung ke Bahu */}
        <path d="M74,18 L98,20 L96,42 L70,38 Z" fill="#9fb0c2" />

        {/* Kepala & Profil Wajah Proporsional (Menghadap ke Atas/Serong) */}
        <g transform="translate(56, 12) rotate(-10)">
          {/* Bentuk Kepala + Dahi + Hidung + Dagu Halus */}
          <path
            d="M-32,-8 C-34,-34 18,-38 30,-16 C36,-6 38,2 34,8 C38,14 34,24 24,28 C10,34 -18,30 -28,16 C-32,10 -32,0 -32,-8 Z"
            fill="url(#skinGrad)"
            stroke="#020612"
            strokeWidth="3.2"
          />
          {/* Telinga */}
          <ellipse cx="-8" cy="8" rx="6" ry="8" fill="#a8b8c8" stroke="#020612" strokeWidth="2" />
          {/* Rambut Atas & Poni Rapi Membingkai Dahi */}
          <path
            d="M-34,-6 C-38,-38 14,-44 30,-20 C16,-24 0,-22 -12,-10 C-18,-2 -20,10 -14,22 C-26,18 -34,8 -34,-6 Z"
            fill="#0b1120"
            stroke="#020612"
            strokeWidth="2.5"
          />

          {/* Mata, Alis, & Mulut Sejajar Proporsional */}
          {expression === 'sleepy' ? (
            <g>
              <path d="M8,-6 Q16,-2 24,-6" stroke="#0f172a" strokeWidth="2.8" fill="none" />
              <path d="M18,14 Q23,16 27,13" stroke="#334155" strokeWidth="2.4" fill="none" />
            </g>
          ) : (
            <g>
              {/* Alis */}
              <path
                d={expression === 'scared' ? 'M6,-15 Q14,-20 23,-14' : 'M6,-14 Q14,-17 23,-13'}
                stroke="#0f172a"
                strokeWidth="2.5"
                fill="none"
              />
              {/* Mata */}
              <ellipse cx="15" cy="-5" rx="7" ry={expression === 'shocked' ? 6.5 : 4.8} fill="#f8fafc" stroke="#020612" strokeWidth="2" />
              <circle cx="17" cy="-5" r={expression === 'shocked' ? 2.2 : 2.8} fill="#020612" />
              {/* Mulut */}
              {expression === 'shocked' ? (
                <ellipse cx="22" cy="14" rx="4.5" ry="5.5" fill="#0f172a" />
              ) : (
                <path d="M17,14 Q22,11 27,15" stroke="#0f172a" strokeWidth="2.4" fill="none" />
              )}
            </g>
          )}
        </g>

        {/* Bahu & Tubuh Berbaring Tertutup Selimut Berkontur */}
        <path
          d="M88,24 C115,0 165,-4 220,4 C295,12 375,8 445,22 C465,26 472,45 468,62 L82,62 Z"
          fill="url(#blanketGrad)"
          stroke="#020612"
          strokeWidth="4"
        />
        <path d="M135,14 Q155,38 140,60" stroke="#0f172a" strokeWidth="3" fill="none" opacity="0.45" />
        <path d="M260,12 Q285,36 270,60" stroke="#0f172a" strokeWidth="3" fill="none" opacity="0.45" />
        <path d="M375,18 Q390,40 380,60" stroke="#0f172a" strokeWidth="3" fill="none" opacity="0.45" />
        {/* Tangan Memegang Ujung Selimut */}
        <ellipse cx="102" cy="24" rx="13" ry="9" fill="url(#skinGrad)" stroke="#020612" strokeWidth="2.8" />
      </g>
    );
  }

  const crouchY = pose === 'crouching_peep' ? 84 : 0;
  const lean = pose === 'crouching_peep' ? 30 : pose === 'running' ? 12 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * dir}, ${scale})`} filter="url(#paperShadow)">
      <ellipse cx="0" cy="248" rx="64" ry="13" fill="#010308" opacity="0.68" />

      {/* Kaki Smooth Proporsional */}
      <g transform={`translate(-18, 66) rotate(${swing})`}>
        <path
          d={
            pose === 'crouching_peep'
              ? 'M-14,0 C-26,35 -36,65 -34,92 C-32,118 -18,145 -10,168 L12,168 C8,142 6,115 8,90 C10,65 18,35 16,0 Z'
              : 'M-16,0 C-18,55 -15,112 -11,168 L11,168 C15,112 17,55 15,0 Z'
          }
          fill={isAku ? 'url(#pantsAku)' : 'url(#pantsIbu)'}
          stroke="#020612"
          strokeWidth="3.5"
        />
        <path d="M-13,164 C-16,174 -12,180 0,180 L22,180 C26,180 26,170 16,164 Z" fill="#0b1120" stroke="#020612" strokeWidth="3" />
      </g>

      <g transform={`translate(18, 66) rotate(${-swing})`}>
        <path
          d={
            pose === 'crouching_peep'
              ? 'M-16,0 C-18,35 -10,65 -8,90 C-6,115 -8,142 -12,168 L10,168 C18,145 32,118 34,92 C36,65 26,35 14,0 Z'
              : 'M-15,0 C-17,55 -15,112 -11,168 L11,168 C15,112 18,55 16,0 Z'
          }
          fill={isAku ? 'url(#pantsAku)' : 'url(#pantsIbu)'}
          stroke="#020612"
          strokeWidth="3.5"
        />
        <path d="M-13,164 C-16,174 -12,180 0,180 L22,180 C26,180 26,170 16,164 Z" fill="#0b1120" stroke="#020612" strokeWidth="3" />
      </g>

      {/* Torso, Lengan, & Kepala Smooth */}
      <g transform={`translate(0, ${crouchY}) rotate(${lean}, 0, 70)`}>
        {expression !== 'covering_mouth' && (
          <>
            <g transform={`translate(-40, -82) rotate(${-swing * 0.75 + 8})`}>
              <path d="M-10,0 C-18,38 -18,78 -14,114 L6,114 C10,78 12,38 10,0 Z" fill={isAku ? 'url(#shirtAku)' : 'url(#shirtIbu)'} stroke="#020612" strokeWidth="3.5" />
              <ellipse cx="-4" cy="122" rx="10" ry="12" fill="url(#skinGrad)" stroke="#020612" strokeWidth="2.5" />
            </g>
            <g transform={`translate(40, -82) rotate(${swing * 0.75 - 8})`}>
              <path d="M-10,0 C-12,38 -10,78 -6,114 L14,114 C18,78 18,38 10,0 Z" fill={isAku ? 'url(#shirtAku)' : 'url(#shirtIbu)'} stroke="#020612" strokeWidth="3.5" />
              <ellipse cx="4" cy="122" rx="10" ry="12" fill="url(#skinGrad)" stroke="#020612" strokeWidth="2.5" />
            </g>
          </>
        )}

        <path
          d={
            isAku
              ? 'M-38,-92 C-18,-98 18,-98 38,-92 C48,-45 44,18 36,74 C12,80 -12,80 -36,74 C-44,18 -48,-45 -38,-92 Z'
              : 'M-44,-92 C-20,-98 20,-98 44,-92 C58,-20 62,55 58,132 C20,140 -20,140 -58,132 C-62,55 -58,-20 -44,-92 Z'
          }
          fill={isAku ? 'url(#shirtAku)' : 'url(#shirtIbu)'}
          stroke="#020612"
          strokeWidth="4"
        />
        <path d="M-18,-94 Q0,-76 18,-94" fill="none" stroke="#0f172a" strokeWidth="3.5" />
        <path d="M-10,-116 L10,-116 L12,-90 L-12,-90 Z" fill="#9fb0c2" />

        <g transform="translate(0, -150)">
          {isAku ? (
            <g>
              <path
                d={pose === 'back_view' ? 'M-10,-8 C-22,55 -6,112 8,128 C24,96 26,45 12,-8 Z' : 'M26,-16 C66,-22 78,24 58,74 C45,52 48,18 24,-2 Z'}
                fill="#090e1a"
                stroke="#020612"
                strokeWidth="3"
              />
              <ellipse cx={pose === 'back_view' ? 0 : 32} cy={pose === 'back_view' ? -10 : -12} rx="7.5" ry="10" fill="#dc2626" />
            </g>
          ) : (
            <circle cx="34" cy="-16" r="18" fill="#1e293b" stroke="#020612" strokeWidth="3" />
          )}

          {pose === 'back_view' ? (
            <ellipse cx="0" cy="-4" rx="34" ry="40" fill="#0b1120" stroke="#020612" strokeWidth="3.5" />
          ) : (
            <>
              <path d="M-32,-16 C-34,-54 34,-54 32,-16 C31,14 18,38 0,40 C-18,38 -31,14 -32,-16 Z" fill="url(#skinGrad)" stroke="#020612" strokeWidth="3.5" />
              <path d="M-34,-12 C-38,-56 38,-56 34,-12 C22,-34 -22,-34 -34,-12 Z" fill={isAku ? '#0b1120' : '#1e293b'} />

              {expression === 'annoyed' ? (
                <>
                  <path d="M-22,-18 L-6,-11" stroke="#020612" strokeWidth="3" />
                  <path d="M22,-18 L6,-11" stroke="#020612" strokeWidth="3" />
                </>
              ) : (
                <>
                  <path d="M-22,-16 Q-13,-22 -5,-16" stroke="#020612" strokeWidth="2.5" fill="none" />
                  <path d="M5,-16 Q13,-22 22,-16" stroke="#020612" strokeWidth="2.5" fill="none" />
                </>
              )}

              <ellipse cx="-13" cy="-5" rx="6.8" ry={expression === 'shocked' || expression === 'screaming' || expression === 'covering_mouth' ? 7.8 : 4.8} fill="#f8fafc" stroke="#020612" strokeWidth="1.8" />
              <ellipse cx="13" cy="-5" rx="6.8" ry={expression === 'shocked' || expression === 'screaming' || expression === 'covering_mouth' ? 7.8 : 4.8} fill="#f8fafc" stroke="#020612" strokeWidth="1.8" />
              <circle cx="-13" cy="-5" r={expression === 'covering_mouth' || expression === 'shocked' ? 2.2 : 3} fill="#020612" />
              <circle cx="13" cy="-5" r={expression === 'covering_mouth' || expression === 'shocked' ? 2.2 : 3} fill="#020612" />

              {expression !== 'covering_mouth' && (
                expression === 'screaming' ? (
                  <ellipse cx="0" cy="18" rx="11" ry="14" fill="#020612" />
                ) : expression === 'shocked' ? (
                  <ellipse cx="0" cy="18" rx="7" ry="9" fill="#020612" />
                ) : expression === 'scared' || expression === 'annoyed' ? (
                  <path d="M-10,18 Q0,11 10,18" stroke="#0f172a" strokeWidth="3" fill="none" />
                ) : (
                  <path d="M-8,16 Q0,20 8,16" stroke="#0f172a" strokeWidth="2.5" fill="none" />
                )
              )}
            </>
          )}
        </g>

        {expression === 'covering_mouth' && (
          <g>
            <path d="M-38,-82 C-68,-45 -68,-25 -48,-62 C-34,-88 -24,-118 -14,-132 L-2,-124 C-14,-95 -28,-58 -42,-28 C-56,-15 -68,-35 -54,-78 Z" fill="url(#shirtAku)" stroke="#020612" strokeWidth="3.5" />
            <path d="M38,-82 C68,-45 68,-25 48,-62 C34,-88 24,-118 14,-132 L2,-124 C14,-95 28,-58 42,-28 C56,-15 68,-35 54,-78 Z" fill="url(#shirtAku)" stroke="#020612" strokeWidth="3.5" />
            <path d="M-24,-136 C-24,-146 -4,-146 0,-138 C4,-146 24,-146 24,-136 C24,-118 12,-112 0,-114 C-12,-112 -24,-118 -24,-136 Z" fill="url(#skinGrad)" stroke="#020612" strokeWidth="3" />
            <line x1="0" y1="-138" x2="0" y2="-115" stroke="#020612" strokeWidth="2" />
            <line x1="-12" y1="-135" x2="-12" y2="-118" stroke="#64748b" strokeWidth="1.5" />
            <line x1="12" y1="-135" x2="12" y2="-118" stroke="#64748b" strokeWidth="1.5" />
          </g>
        )}
      </g>
    </g>
  );
};

// === REVISI #2: HANTU WANITA ORGANIK (GAUN LUSUH MENYATU + BERCAK DARAH + LEHER MIRING + RAMBUT TUTUP SEBAGIAN MUKA) ===
export const KosGhostFullBody: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  headTilt?: number;
  wideGrin?: boolean;
}> = ({ x = 540, y = 1180, scale = 1, headTilt = -24, wideGrin = true }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter="url(#paperShadow)">
    <ellipse cx="0" cy="248" rx="68" ry="14" fill="#010308" opacity="0.78" />

    {/* Kaki Pucat Kurus di Bawah Gaun Sobek */}
    <path d="M-22,160 C-24,195 -20,224 -18,244 L-8,244 C-8,224 -8,195 -10,160 Z" fill="#94a3b8" stroke="#020612" strokeWidth="2.8" />
    <path d="M10,160 C8,195 8,224 8,244 L18,244 C20,224 24,195 22,160 Z" fill="#94a3b8" stroke="#020612" strokeWidth="2.8" />

    {/* Siluet Tubuh + Bahu + Lengan Panjang Gaun Lusuh Menyatu (Tidak Blok-Blok) */}
    <path
      d="M-16,-102 C-38,-98 -54,-78 -62,-32 C-68,6 -68,42 -62,62 L-48,54 C-48,26 -46,-10 -40,-34 C-46,34 -62,114 -72,186 L-52,172 L-38,196 L-18,176 L0,198 L20,174 L40,194 L56,174 L74,188 C62,114 48,34 40,-34 C46,-10 48,26 48,54 L62,62 C68,42 68,6 62,-32 C54,-78 38,-98 16,-102 Z"
      fill="url(#ghostDress)"
      stroke="#020612"
      strokeWidth="3.8"
    />

    {/* Jari-jari Tangan Pucat Menggantung dari Lengan Lusuh */}
    <path d="M-62,60 L-66,76 M-56,58 L-58,78 M-50,55 L-50,74" stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M62,60 L66,76 M56,58 L58,78 M50,55 L50,74" stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />

    {/* Lipatan Kain & Bercak Darah Gelap di Gaun */}
    <path d="M-24,-55 Q-10,35 -28,155" stroke="#1e293b" strokeWidth="3.5" fill="none" opacity="0.55" />
    <path d="M22,-48 Q8,45 26,160" stroke="#1e293b" strokeWidth="3.5" fill="none" opacity="0.55" />
    {/* Bercak Darah Utama di Dada & Perut */}
    <path d="M-26,-52 C-12,-66 18,-58 24,-34 C30,-10 12,18 -4,32 C-18,22 -32,-12 -26,-52 Z" fill="#7f1d1d" opacity="0.72" />
    <path d="M-6,26 L-10,72 M8,14 L12,56 M-18,4 L-22,42" stroke="#7f1d1d" strokeWidth="4.5" strokeLinecap="round" opacity="0.75" />
    {/* Bercak Darah di Bagian Bawah Gaun */}
    <path d="M-42,128 C-20,118 4,136 18,168 L-34,178 Z" fill="#991b1b" opacity="0.52" />

    {/* Leher Miring Patah & Kepala Pucat */}
    <g transform={`translate(0, -102) rotate(${headTilt})`}>
      {/* Leher */}
      <path d="M-11,4 L-9,-28 L9,-28 L11,4 Z" fill="#94a3b8" stroke="#020612" strokeWidth="2.8" />

      <g transform="translate(0, -56)">
        {/* Rambut Panjang Kusut Bagian Belakang */}
        <path
          d="M-46,-18 C-56,-74 56,-74 46,-18 C62,40 54,102 38,132 C24,80 30,36 28,-8 C18,-42 -18,-42 -28,-8 C-30,36 -24,80 -38,132 C-54,102 -62,40 -46,-18 Z"
          fill="#050811"
        />

        {/* Wajah Pucat Pasi */}
        <path d="M-35,-20 C-37,-62 37,-62 35,-20 C35,16 21,48 0,50 C-21,48 -35,16 -35,-20 Z" fill="url(#ghostSkin)" stroke="#1e293b" strokeWidth="3.2" />

        {/* Pipi Cekung */}
        <path d="M-30,2 C-20,8 -16,22 -24,32 Z" fill="#64748b" opacity="0.6" />
        <path d="M30,2 C20,8 16,22 24,32 Z" fill="#64748b" opacity="0.6" />

        {/* Mata Almond Hitam + Pupil Merah Menyala */}
        <path d="M-26,-8 Q-15,-18 -4,-8 Q-15,2 -26,-8 Z" fill="#020612" />
        <path d="M4,-8 Q15,-18 26,-8 Q15,2 4,-8 Z" fill="#020612" />
        <circle cx="-15" cy="-8" r="3.2" fill="#ef4444" />
        <circle cx="15" cy="-8" r="3.2" fill="#ef4444" />
        <circle cx="-15" cy="-8" r="8" fill="#ef4444" opacity="0.35" />
        <circle cx="15" cy="-8" r="8" fill="#ef4444" opacity="0.35" />

        {/* Senyum Lebar Mengerikan */}
        {wideGrin ? (
          <path d="M-26,18 Q0,46 26,18 Q0,32 -26,18 Z" fill="#020612" stroke="#475569" strokeWidth="2" />
        ) : (
          <ellipse cx="0" cy="24" rx="11" ry="14" fill="#020612" />
        )}

        {/* Helai Rambut Acak-acakan Menutupi Sebagian Wajah (Sisi Kiri & Poni Panjang) */}
        <path
          d="M-38,-36 C-28,-58 6,-56 18,-36 C2,-32 -10,-10 -14,22 C-16,42 -22,68 -32,88 C-34,54 -36,12 -38,-36 Z"
          fill="#050811"
        />
        <path d="M-6,-44 Q-12,0 -4,52" stroke="#050811" strokeWidth="5.5" fill="none" />
        <path d="M24,-42 Q32,4 22,58" stroke="#050811" strokeWidth="5" fill="none" />
        <path d="M8,-46 Q2,-12 10,18" stroke="#050811" strokeWidth="3.5" fill="none" />
      </g>
    </g>
  </g>
);

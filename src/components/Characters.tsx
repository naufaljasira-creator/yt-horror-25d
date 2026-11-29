import React from 'react';

export type HumanPose = 'standing' | 'walking' | 'running' | 'crouching' | 'lying' | 'back_view';

interface HikerProps {
  x?: number;
  y?: number;
  scale?: number;
  jacketColor?: string;
  pantsColor?: string;
  hoodUp?: boolean;
  expression?: 'normal' | 'scared' | 'shocked' | 'sleeping';
  hasHeadlamp?: boolean;
  flip?: boolean;
  isFemale?: boolean;
  pose?: HumanPose;
  frame?: number;
}

export const HikerFullBody: React.FC<HikerProps> = ({
  x = 540,
  y = 1200,
  scale = 1,
  jacketColor = '#1e3a5f',
  pantsColor = '#1e293b',
  hoodUp = false,
  expression = 'scared',
  hasHeadlamp = false,
  flip = false,
  isFemale = false,
  pose = 'standing',
  frame = 0,
}) => {
  const dir = flip ? -1 : 1;
  const swing = pose === 'walking' ? Math.sin(frame * 0.22) * 18 : pose === 'running' ? Math.sin(frame * 0.45) * 34 : 0;

  // Pose berbaring di dalam sleeping bag (tampak atas / samping)
  if (pose === 'lying') {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale * dir}, ${scale})`}>
        {/* Sleeping Bag Full Body */}
        <path
          d="M-75,-120 C-85,-185 85,-185 75,-120 L65,240 C60,295 -60,295 -65,240 Z"
          fill={jacketColor}
          stroke="#020612"
          strokeWidth="5"
        />
        {/* Lipatan Kain Sleeping Bag */}
        <line x1="-65" y1="-20" x2="65" y2="-20" stroke="#091529" strokeWidth="4" opacity="0.6" />
        <line x1="-62" y1="90" x2="62" y2="90" stroke="#091529" strokeWidth="4" opacity="0.6" />
        <line x1="-58" y1="190" x2="58" y2="190" stroke="#091529" strokeWidth="4" opacity="0.6" />
        {/* Kepala di Bantal */}
        <rect x="-65" y="-245" width="130" height="75" rx="18" fill="#0f172a" stroke="#020612" strokeWidth="4" />
        {isFemale && !hoodUp && (
          <path d="M35,-215 C85,-220 95,-150 65,-125 C55,-155 50,-180 30,-195 Z" fill="#090e1a" />
        )}
        <ellipse cx="0" cy="-198" rx="46" ry="52" fill={hoodUp ? jacketColor : isFemale ? '#c4d2e0' : '#a8b8c8'} stroke="#020612" strokeWidth="4" />
        {!hoodUp && (
          <path d="M-46,-205 C-48,-258 48,-258 46,-205 C32,-228 -32,-228 -46,-205 Z" fill="#090e1a" />
        )}
        {!hoodUp && (
          <g>
            {expression === 'sleeping' ? (
              <>
                <path d="M-24,-195 Q-14,-188 -6,-195" stroke="#0f172a" strokeWidth="3.5" fill="none" />
                <path d="M6,-195 Q14,-188 24,-195" stroke="#0f172a" strokeWidth="3.5" fill="none" />
              </>
            ) : (
              <>
                <ellipse cx="-16" cy="-198" rx="8" ry="8" fill="#f8fafc" stroke="#020612" strokeWidth="2" />
                <ellipse cx="16" cy="-198" rx="8" ry="8" fill="#f8fafc" stroke="#020612" strokeWidth="2" />
                <circle cx="-16" cy="-198" r="3" fill="#020612" />
                <circle cx="16" cy="-198" r="3" fill="#020612" />
                <ellipse cx="0" cy="-170" rx="8" ry="10" fill="#0f172a" />
              </>
            )}
          </g>
        )}
      </g>
    );
  }

  // Offset untuk pose membungkuk
  const crouchY = pose === 'crouching' ? 58 : 0;
  const torsoLean = pose === 'crouching' ? 22 : pose === 'running' ? 14 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * dir}, ${scale})`}>
      {/* Bayangan Kaki di Tanah */}
      <ellipse cx="0" cy="245" rx="68" ry="14" fill="#010308" opacity="0.7" />

      {/* === KAKI KIRI & KANAN (PROPORSIONAL FULL BODY) === */}
      <g transform={`translate(-22, 65) rotate(${swing})`}>
        {/* Paha & Betis */}
        <path
          d={pose === 'crouching' ? 'M-16,0 L-32,85 L-10,165 L14,165 L4,85 L18,0 Z' : 'M-18,0 L-14,168 L14,168 L18,0 Z'}
          fill={pantsColor}
          stroke="#020612"
          strokeWidth="4"
        />
        {/* Sepatu Gunung */}
        <path d="M-16,162 L24,162 L30,180 L-20,180 Z" fill="#0b1120" stroke="#020612" strokeWidth="3.5" />
      </g>

      <g transform={`translate(22, 65) rotate(${-swing})`}>
        <path
          d={pose === 'crouching' ? 'M-18,0 L-4,85 L-14,165 L10,165 L32,85 L16,0 Z' : 'M-18,0 L-14,168 L14,168 L18,0 Z'}
          fill={pantsColor}
          stroke="#020612"
          strokeWidth="4"
        />
        <path d="M-16,162 L24,162 L30,180 L-20,180 Z" fill="#0b1120" stroke="#020612" strokeWidth="3.5" />
      </g>

      {/* === TORSO, LENGAN, & KEPALA === */}
      <g transform={`translate(0, ${crouchY}) rotate(${torsoLean}, 0, 70)`}>
        {/* Tas Gunung Carrier (Tampak di Belakang jika Back View atau Samping) */}
        {pose === 'back_view' && (
          <rect x="-46" y="-95" width="92" height="145" rx="18" fill="#0f172a" stroke="#020612" strokeWidth="4" />
        )}

        {/* Lengan Belakang */}
        <g transform={`translate(-46, -85) rotate(${-swing * 0.8 + 8})`}>
          <path d="M-12,0 L-22,118 L2,120 L12,0 Z" fill={jacketColor} stroke="#020612" strokeWidth="4" />
          <circle cx="-10" cy="126" r="11" fill={isFemale ? '#c4d2e0' : '#a8b8c8'} stroke="#020612" strokeWidth="3" />
        </g>

        {/* Torso / Jaket Gunung */}
        <path
          d={
            isFemale
              ? 'M-44,-95 L44,-95 L38,72 L-38,72 Z'
              : 'M-52,-98 L52,-98 L44,74 L-44,74 Z'
          }
          fill={jacketColor}
          stroke="#020612"
          strokeWidth="4.5"
        />
        {/* Resleting & Tali Tas */}
        {pose !== 'back_view' && (
          <>
            <line x1="0" y1="-95" x2="0" y2="72" stroke="#091529" strokeWidth="4.5" />
            <line x1="-28" y1="-95" x2="-24" y2="72" stroke="#070f1e" strokeWidth="9" />
            <line x1="28" y1="-95" x2="24" y2="72" stroke="#070f1e" strokeWidth="9" />
          </>
        )}

        {/* Lengan Depan */}
        <g transform={`translate(46, -85) rotate(${swing * 0.8 - 8})`}>
          <path d="M-12,0 L-2,120 L22,118 L12,0 Z" fill={jacketColor} stroke="#020612" strokeWidth="4" />
          <circle cx="10" cy="126" r="11" fill={isFemale ? '#c4d2e0' : '#a8b8c8'} stroke="#020612" strokeWidth="3" />
        </g>

        {/* Leher */}
        <rect x="-11" y="-118" width="22" height="26" rx="6" fill="#899cb0" />

        {/* === KEPALA PROPORSIONAL (Skala ~1:7 terhadap tubuh) === */}
        <g transform="translate(0, -152)">
          {/* Ponytail Wanita */}
          {isFemale && !hoodUp && (
            <g>
              <path
                d={pose === 'back_view' ? 'M-10,-8 C-20,55 -5,110 8,125 C22,95 25,45 12,-8 Z' : 'M26,-16 C64,-22 76,22 58,72 C46,50 48,18 24,-2 Z'}
                fill="#090e1a"
                stroke="#020612"
                strokeWidth="3"
              />
              <ellipse cx={pose === 'back_view' ? 0 : 32} cy={pose === 'back_view' ? -10 : -12} rx="8" ry="10" fill="#dc2626" />
            </g>
          )}

          {hoodUp && (
            <ellipse cx="0" cy="-2" rx="44" ry="48" fill={jacketColor} stroke="#020612" strokeWidth="4" />
          )}

          {pose === 'back_view' ? (
            <ellipse cx="0" cy="-4" rx="36" ry="40" fill={hoodUp ? jacketColor : '#0b1120'} stroke="#020612" strokeWidth="4" />
          ) : (
            <>
              <ellipse cx="0" cy="-2" rx={isFemale ? 33 : 36} ry="40" fill={isFemale ? '#c4d2e0' : '#a8b8c8'} stroke="#020612" strokeWidth="3.5" />
              {!hoodUp && (
                <path d="M-36,-6 C-38,-48 38,-48 36,-6 C24,-28 -24,-28 -36,-6 Z" fill="#0b1120" />
              )}
              {hasHeadlamp && (
                <g>
                  <rect x="-35" y="-26" width="70" height="8" rx="3" fill="#1e293b" />
                  <rect x="-11" y="-30" width="22" height="14" rx="4" fill="#334155" />
                  <circle cx="0" cy="-23" r="4.5" fill="#fef08a" />
                </g>
              )}
              {/* Ekspresi Wajah */}
              {expression === 'sleeping' ? (
                <>
                  <path d="M-18,-2 Q-11,4 -4,-2" stroke="#0f172a" strokeWidth="3" fill="none" />
                  <path d="M4,-2 Q11,4 18,-2" stroke="#0f172a" strokeWidth="3" fill="none" />
                </>
              ) : (
                <>
                  <ellipse cx="-12" cy="-4" rx="6.5" ry={expression === 'shocked' ? 6.5 : 4.5} fill="#f8fafc" stroke="#020612" strokeWidth="1.8" />
                  <ellipse cx="12" cy="-4" rx="6.5" ry={expression === 'shocked' ? 6.5 : 4.5} fill="#f8fafc" stroke="#020612" strokeWidth="1.8" />
                  <circle cx="-12" cy="-4" r="2.5" fill="#020612" />
                  <circle cx="12" cy="-4" r="2.5" fill="#020612" />
                  {expression === 'shocked' ? (
                    <ellipse cx="0" cy="18" rx="7" ry="9" fill="#0f172a" />
                  ) : expression === 'scared' ? (
                    <path d="M-9,18 Q0,12 9,18" stroke="#0f172a" strokeWidth="2.8" fill="none" />
                  ) : (
                    <path d="M-8,16 Q0,20 8,16" stroke="#0f172a" strokeWidth="2.5" fill="none" />
                  )}
                </>
              )}
            </>
          )}
        </g>
      </g>
    </g>
  );
};

// Over-the-Shoulder Wanita Ponytail (Foreground)
export const OverTheShoulderFemale: React.FC<{ side?: 'left' | 'right' }> = ({ side = 'left' }) => {
  const isLeft = side === 'left';
  return (
    <g transform={isLeft ? 'translate(170, 1500)' : 'translate(910, 1500) scale(-1, 1)'}>
      <path d="M-260,520 C-240,180 -120,60 40,80 C160,95 230,220 260,520 Z" fill="#0f2547" stroke="#020612" strokeWidth="8" />
      <circle cx="-10" cy="-70" r="118" fill="#070c18" stroke="#020612" strokeWidth="6" />
      <path d="M-100,-55 C-185,-30 -220,90 -170,215 C-140,155 -120,90 -80,15 Z" fill="#050811" stroke="#020612" strokeWidth="5" />
      <ellipse cx="-98" cy="-48" rx="15" ry="22" fill="#dc2626" transform="rotate(20 -98 -48)" />
    </g>
  );
};

interface GhostProps {
  x?: number;
  y?: number;
  scale?: number;
  pose?: 'standing' | 'crouching' | 'lying' | 'looming';
  headRotate?: number;
  redEyes?: boolean;
  wideGrin?: boolean;
  tornJacket?: boolean;
  flip?: boolean;
}

export const GhostFullBody: React.FC<GhostProps> = ({
  x = 540,
  y = 1150,
  scale = 1,
  pose = 'standing',
  headRotate = 0,
  redEyes = true,
  wideGrin = true,
  tornJacket = true,
  flip = false,
}) => {
  const dir = flip ? -1 : 1;

  if (pose === 'lying') {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale * dir}, ${scale})`}>
        <path d="M-75,-120 C-85,-185 85,-185 75,-120 L65,240 C60,295 -60,295 -65,240 Z" fill="#111827" stroke="#020612" strokeWidth="5" />
        {tornJacket && <polygon points="-22,-60 14,-20 -12,45 18,95 -8,30 22,-25" fill="#020612" stroke="#475569" strokeWidth="2.5" />}
        <g transform={`translate(0, -195) rotate(${headRotate})`}>
          <ellipse cx="0" cy="0" rx="46" ry="54" fill="#d1dbe6" stroke="#1e293b" strokeWidth="4" />
          <ellipse cx="-18" cy="-8" rx="11" ry="9" fill="#020612" />
          <ellipse cx="18" cy="-8" rx="11" ry="9" fill="#020612" />
          <circle cx="-18" cy="-8" r="3" fill={redEyes ? '#ef4444' : '#f8fafc'} />
          <circle cx="18" cy="-8" r="3" fill={redEyes ? '#ef4444' : '#f8fafc'} />
          {wideGrin && <path d="M-26,18 Q0,42 26,18 Q0,30 -26,18 Z" fill="#020612" />}
        </g>
      </g>
    );
  }

  const stretchY = pose === 'looming' ? 1.25 : 1;
  const crouchY = pose === 'crouching' ? 75 : 0;
  const lean = pose === 'crouching' ? 28 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * dir}, ${scale * stretchY})`}>
      <ellipse cx="0" cy="248" rx="72" ry="15" fill="#010308" opacity="0.75" />

      {/* Kaki Proporsional (Jenjang & Kotor) */}
      <path d={pose === 'crouching' ? 'M-36,65 L-54,155 L-28,235 L-6,235 L-18,155 L-8,65 Z' : 'M-36,65 L-30,235 L-6,235 L-10,65 Z'} fill="#0f172a" stroke="#020612" strokeWidth="4" />
      <path d={pose === 'crouching' ? 'M8,65 L18,155 L6,235 L28,235 L54,155 L36,65 Z' : 'M10,65 L6,235 L30,235 L36,65 Z'} fill="#0f172a" stroke="#020612" strokeWidth="4" />
      <rect x="-34" y="230" width="32" height="16" rx="4" fill="#020612" />
      <rect x="4" y="230" width="32" height="16" rx="4" fill="#020612" />

      {/* Torso, Lengan & Kepala Pucat */}
      <g transform={`translate(0, ${crouchY}) rotate(${lean}, 0, 70)`}>
        {/* Lengan Kiri & Kanan Kurus */}
        <path d="M-50,-92 L-72,48 L-54,52 L-34,-88 Z" fill="#111827" stroke="#020612" strokeWidth="4" />
        <path d="M50,-92 L72,48 L54,52 L34,-88 Z" fill="#111827" stroke="#020612" strokeWidth="4" />
        {/* Tangan Pucat */}
        <circle cx="-63" cy="56" r="11" fill="#cbd5e1" stroke="#020612" strokeWidth="2.5" />
        <circle cx="63" cy="56" r="11" fill="#cbd5e1" stroke="#020612" strokeWidth="2.5" />

        {/* Jaket Sobek */}
        <path d="M-52,-98 L52,-98 L44,74 L-44,74 Z" fill="#111827" stroke="#020612" strokeWidth="4.5" />
        {tornJacket && (
          <polygon points="-18,-60 12,-25 -14,20 16,58 -6,12 20,-30" fill="#020612" stroke="#475569" strokeWidth="2.5" />
        )}

        {/* Kepala Pucat Menyeramkan */}
        <g transform={`translate(0, -152) rotate(${headRotate})`}>
          <path d="M-46,-16 C-52,-65 52,-65 46,-16 C52,22 44,58 34,68 C26,38 30,12 28,-12 C18,-42 -18,-42 -28,-12 C-30,12 -26,38 -34,68 C-44,58 -52,22 -46,-16 Z" fill="#050811" />
          <path d="M-38,-20 C-38,-62 38,-62 38,-20 C38,14 24,46 0,48 C-24,46 -38,14 -38,-20 Z" fill="#d1dbe6" stroke="#1e293b" strokeWidth="3.5" />
          {/* Tulang Pipi Cekung */}
          <path d="M-33,2 C-22,8 -18,22 -26,32 Z" fill="#64748b" opacity="0.6" />
          <path d="M33,2 C22,8 18,22 26,32 Z" fill="#64748b" opacity="0.6" />
          {/* Rongga Mata Hitam + Pupil Merah */}
          <ellipse cx="-15" cy="-8" rx="11" ry="9" fill="#020612" />
          <ellipse cx="15" cy="-8" rx="11" ry="9" fill="#020612" />
          <circle cx="-15" cy="-8" r="3" fill={redEyes ? '#ef4444' : '#f8fafc'} />
          <circle cx="15" cy="-8" r="3" fill={redEyes ? '#ef4444' : '#f8fafc'} />
          {redEyes && (
            <>
              <circle cx="-15" cy="-8" r="7" fill="#ef4444" opacity="0.35" />
              <circle cx="15" cy="-8" r="7" fill="#ef4444" opacity="0.35" />
            </>
          )}
          {/* Senyum Lebar */}
          {wideGrin ? (
            <path d="M-26,18 Q0,44 26,18 Q0,30 -26,18 Z" fill="#020612" stroke="#475569" strokeWidth="2" />
          ) : (
            <ellipse cx="0" cy="24" rx="11" ry="13" fill="#020612" />
          )}
        </g>
      </g>
    </g>
  );
};

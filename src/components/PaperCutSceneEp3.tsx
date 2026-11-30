import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneItemEp3 } from '../scenes/sceneDataEp3';
import { PassengerWoman, RakaDriver, WindowGhostDetailed } from './CarCharacters';
import {
  AbandonedHouseGate,
  CarCabinDashboard,
  DetailedCarInterior,
  ExteriorCarDoorSlam,
  NightRoadBackdrop,
  OldHospitalGate,
  PhoneScreenPOV,
  RearviewMirrorPOVFromRaka,
} from './CarEnvironment';

interface Props {
  scene: SceneItemEp3;
  durationInFrames: number;
}

export const PaperCutSceneEp3: React.FC<Props> = ({ scene, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const progress = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateRight: 'clamp',
  });

  let camScale = 1;
  let camX = 0;
  let camY = 0;
  let camRot = 0;

  switch (scene.camera) {
    case 'wide_road_pan':
      camScale = interpolate(progress, [0, 1], [1.0, 1.14]);
      break;
    case 'dashboard_pov':
      camScale = interpolate(progress, [0, 1], [1.02, 1.15]);
      camY = Math.sin(frame * 0.25) * 4;
      break;
    case 'ext_three_quarter':
      camScale = interpolate(progress, [0, 1], [1.02, 1.14]);
      camX = interpolate(progress, [0, 1], [-22, 22]);
      break;
    case 'ots_driver':
      // REVISI #5: Zoom in ke sosok hantu saat mengangguk
      camScale = interpolate(progress, [0, 1], [1.04, 1.32]);
      camX = interpolate(progress, [0, 1], [0, -85]);
      camY = interpolate(progress, [0, 1], [0, 40]);
      break;
    case 'ots_look_back':
      camScale = interpolate(progress, [0, 1], [1.04, 1.16]);
      break;
    case 'cabin_side_pan':
      camScale = 1.06;
      camX = interpolate(progress, [0, 1], [-25, 25]);
      break;
    case 'closeup_eyes':
    case 'mirror_pov':
      camScale = interpolate(progress, [0, 1], [1.04, 1.2]);
      break;
    case 'gps_pov':
    case 'backseat_pov':
      camScale = interpolate(progress, [0, 1], [1.0, 1.1]);
      break;
    case 'low_angle_exterior':
      camScale = interpolate(progress, [0, 1], [1.04, 1.18]);
      camY = interpolate(progress, [0, 1], [35, -25]);
      break;
    case 'dutch_panic':
      camScale = interpolate(progress, [0, 1], [1.06, 1.18]);
      camRot = interpolate(progress, [0, 1], [-2.8, 2.8]) + Math.sin(frame * 2.1) * 1.4;
      camX = Math.sin(frame * 2.4) * 8;
      camY = Math.cos(frame * 2.6) * 6;
      break;
    case 'window_jumpscare':
      camScale = interpolate(progress, [0, 0.25, 1], [1.0, 1.14, 1.22]);
      camX = Math.sin(frame * 2.4) * 5;
      break;
  }

  const opacity = interpolate(
    frame,
    [0, 8, Math.max(9, durationInFrames - 8), Math.max(10, durationInFrames)],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const renderScene = () => {
    switch (scene.visual) {
      case 'intro_night_road':
        return (
          <g>
            <NightRoadBackdrop frame={frame} mode="city_ruko" />
            <CarCabinDashboard frame={frame} />
          </g>
        );
      case 'order_0130_hospital':
        return <PhoneScreenPOV mode="order_0130" frame={frame} />;
      case 'passenger_under_lamp':
        return (
          <g>
            <OldHospitalGate />
            <PassengerWoman x={540} y={1240} scale={1.1} seated={false} />
          </g>
        );

      // REVISI #2, #3, #5: Interior Mobil 3 Baris + Penumpang Full-Body Duduk + Animasi Mengangguk
      case 'passenger_enters_nods': {
        const nod = Math.sin(frame * 0.22) > 0 ? Math.sin(frame * 0.22) * 16 : 0;
        return (
          <g>
            <DetailedCarInterior showRearview={true} />
            <PassengerWoman x={680} y={1080} scale={1.25} seated={true} nodOffset={nod} />
            <RakaDriver x={245} y={1420} scale={1.1} expression="normal" turnHead="right" />
          </g>
        );
      }

      case 'cabin_cold_ac_off':
        return (
          <g>
            <NightRoadBackdrop frame={frame} foggy={true} mode="city_ruko" />
            <CarCabinDashboard acOffHighlight={true} coldMist={true} frame={frame} />
          </g>
        );

      // REVISI #6: Raka jelas berada DI DALAM KABIN MOBIL saat tercium aroma melati
      case 'jasmine_scent_mist':
        return (
          <g>
            <DetailedCarInterior showRearview={true} coldMist={true} frame={frame} />
            <PassengerWoman x={710} y={1080} scale={1.15} seated={true} />
            <RakaDriver x={310} y={1390} scale={1.2} expression="tense" />
            <ellipse cx={420 + progress * 160} cy={920 - progress * 70} rx="260" ry="90" fill="#cbd5e1" opacity="0.18" />
            <ellipse cx={640 - progress * 120} cy={1040 - progress * 60} rx="220" ry="75" fill="#f8fafc" opacity="0.15" />
          </g>
        );

      // REVISI #7: POV dari Raka melirik ke spion tengah yang memantulkan kursi belakang kosong
      case 'glance_rearview_mirror':
        return (
          <g>
            <DetailedCarInterior showRearview={true} emptyRearviewReflection={true} />
            <RakaDriver x={540} y={1360} scale={1.45} expression="glancing_up" />
          </g>
        );

      case 'mirror_empty_backseat':
        return <RearviewMirrorPOVFromRaka />;

      // REVISI #8: Kamera sejajar kepala Raka yang menoleh ke belakang + sosok hantu duduk di belakang
      case 'look_over_shoulder_still_there':
        return (
          <g>
            <DetailedCarInterior showRearview={false} />
            <PassengerWoman x={700} y={1090} scale={1.25} seated={true} />
            <RakaDriver x={265} y={1360} scale={1.22} expression="shocked" turnHead="right" />
          </g>
        );

      // REVISI #10: Melewati perkampungan gelap + pagar kayu + pepohonan
      case 'speeding_foggy_village':
        return (
          <g>
            <NightRoadBackdrop frame={frame * 2} foggy={true} mode="village_dark" />
            <CarCabinDashboard frame={frame} />
          </g>
        );

      case 'gps_glitch_red_alley':
        return <PhoneScreenPOV mode="gps_glitch" frame={frame} />;
      case 'abandoned_house_gate':
        return <AbandonedHouseGate />;

      // REVISI #13: POV dari luar mobil -> mobil, Raka di jok depan, hantu keluar & membanting pintu
      case 'back_door_slams':
        return (
          <g>
            <ExteriorCarDoorSlam progress={progress} frame={frame} />
            <PassengerWoman x={640 + progress * 140} y={1360} scale={0.92} seated={false} />
          </g>
        );

      // REVISI #14: Raka menoleh ke belakang + detail kursi basah & kelopak melati
      case 'empty_seat_jasmine_water':
        return (
          <g>
            <DetailedCarInterior showRearview={false} />
            {/* Bercak Air Kotor & Kelopak Melati di Jok Baris 2 */}
            <ellipse cx="640" cy="1230" rx="185" ry="62" fill="#020612" opacity="0.72" />
            {[
              { x: 560, y: 1215, r: 20 },
              { x: 635, y: 1245, r: -15 },
              { x: 705, y: 1210, r: 40 },
              { x: 670, y: 1265, r: -25 },
            ].map((p, idx) => (
              <ellipse key={idx} cx={p.x} cy={p.y} rx="18" ry="9" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" transform={`rotate(${p.r} ${p.x} ${p.y})`} />
            ))}
            <RakaDriver x={245} y={1390} scale={1.18} expression="shocked" turnHead="right" />
          </g>
        );

      case 'chat_notif_dont_look':
        return <PhoneScreenPOV mode="chat_notif" frame={frame} />;

            // REVISI: Kamera dari arah kaca depan -> Raka di jok depan kiri, Hantu BENAR-BENAR DI LUAR JENDELA KANAN
      case 'window_ghost_pressed':
        return (
          <g>
            {/* Latar Belakang Kabin & Jok Belakang */}
            <DetailedCarInterior showRearview={true} />

            {/* Area Jendela Samping Kanan yang Jelas (Luar Mobil Gelap) */}
            <defs>
              <clipPath id="rightSideWindowClip">
                <polygon points="560,360 1050,240 1050,1180 560,1120" />
              </clipPath>
            </defs>

            {/* Langit Malam & Hutan Gelap di Luar Jendela Kanan */}
            <polygon points="560,360 1050,240 1050,1180 560,1120" fill="#030814" />

            {/* Sosok Hantu DI LUAR Jendela Kanan (Terpotong Rapi oleh Bingkai Jendela) */}
            <g clipPath="url(#rightSideWindowClip)">
              <WindowGhostDetailed x={805} y={1020} scale={1.18} />
              {/* Lapisan Embun & Tetesan Hujan di Kaca Jendela */}
              <rect x="550" y="230" width="520" height="960" fill="#bae6fd" opacity="0.14" />
              {[...Array(7)].map((_, i) => (
                <line
                  key={i}
                  x1={610 + i * 68}
                  y1={340 + (i % 3) * 45}
                  x2={606 + i * 68}
                  y2={460 + (i % 2) * 90}
                  stroke="#e0f2fe"
                  strokeWidth="3.5"
                  opacity="0.25"
                />
              ))}
            </g>

            {/* Bingkai Jendela, Pilar B, & Panel Pintu Samping Kanan (Di Depan Hantu agar Hantu Tampak di Luar) */}
            <polygon points="560,360 1050,240 1050,1180 560,1120" fill="none" stroke="#0b1324" strokeWidth="26" />
            <polygon points="545,1110 1080,1165 1080,1920 545,1920" fill="#09111f" stroke="#020612" strokeWidth="8" />
            <rect x="528" y="340" width="38" height="820" fill="#070e1c" stroke="#020612" strokeWidth="5" />

            {/* Raka di Jok Depan Menoleh Ketakutan ke Kanan ke Arah Hantu di Luar Jendela */}
            <RakaDriver x={290} y={1340} scale={1.25} expression="shocked" turnHead="right" />
          </g>
        );

      // REVISI #16: Tancap gas -> Interior mobil utuh, kedua tangan Raka mencengkeram setir
      case 'raka_screams_flees':
        return (
          <g>
            <NightRoadBackdrop frame={frame * 3} foggy={true} mode="village_dark" />
            <DetailedCarInterior showRearview={true} />
            <RakaDriver x={540} y={1280} scale={1.32} expression="screaming" showHandsOnWheel={true} />
          </g>
        );

      case 'morning_no_history':
      default:
        return <PhoneScreenPOV mode="empty_history" frame={frame} />;
    }
  };

  return (
    <AbsoluteFill style={{ opacity, backgroundColor: '#020612', overflow: 'hidden' }}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{
          transform: `translate(${camX}px, ${camY}px) scale(${camScale}) rotate(${camRot}deg)`,
          transformOrigin: '50% 50%',
        }}
      >
        <defs>
          <filter id="paperShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#010308" floodOpacity="0.72" />
          </filter>
          <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#020612" />
            <stop offset="60%" stopColor="#091529" />
            <stop offset="100%" stopColor="#0f203d" />
          </linearGradient>
          <linearGradient id="skinGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d8e3ee" />
            <stop offset="100%" stopColor="#94a8bd" />
          </linearGradient>
          <linearGradient id="rakaJacket" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#090e1a" />
          </linearGradient>
          <linearGradient id="darkHoodie" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#050811" />
          </linearGradient>
          <linearGradient id="ghostSkin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
        </defs>

        {renderScene()}
      </svg>

      {/* Vignette */}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 45%, transparent 40%, rgba(2, 6, 18, 0.88) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

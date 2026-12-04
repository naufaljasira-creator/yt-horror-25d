export interface ClueCardEp4 {
  number: number;
  title: string;
  detail: string;
}

export type CameraModeEp4 =
  | 'diorama_pan'
  | 'diorama_zoom_in'
  | 'low_angle_pillar'
  | 'ots_worker'
  | 'flashlight_pov'
  | 'dutch_panic'
  | 'morning_static';

export type SfxEp4 =
  | 'rain_night'
  | 'mud_footsteps'
  | 'floodlight_buzz'
  | 'flashlight_click'
  | 'concrete_rumble'
  | 'boom_deep'
  | 'heartbeat'
  | 'riser_tense'
  | 'whisper_eerie';

export interface SceneItemEp4 {
  id: number;
  start: number;
  end: number;
  visual: string;
  camera: CameraModeEp4;
  sfx?: SfxEp4;
  sfxVolume?: number;
  clue?: ClueCardEp4;
}

export interface SubtitleChunkEp4 {
  id: number;
  start: number;
  end: number;
  text: string;
  highlight?: string;
}

export const TOTAL_DURATION_EP4 = 151.5;
export const FPS = 30;

export const SCENES_EP4: SceneItemEp4[] = [
  { id: 1, start: 0.00, end: 9.00, visual: 'intro_bridge_project', camera: 'diorama_pan', sfx: 'rain_night', sfxVolume: 0.85 },
  { id: 2, start: 9.00, end: 18.04, visual: 'bedeng_0030_rain', camera: 'diorama_zoom_in', sfx: 'rain_night', sfxVolume: 0.8 },
  { id: 3, start: 18.04, end: 25.64, visual: 'pakeko_arrives_dark', camera: 'ots_worker', sfx: 'mud_footsteps', sfxVolume: 0.9 },
  { id: 4, start: 25.64, end: 32.24, visual: 'pakeko_intro_mandor', camera: 'diorama_zoom_in', sfx: 'concrete_rumble', sfxVolume: 0.85 },
  { id: 5, start: 32.24, end: 40.24, visual: 'ask_black_coffee', camera: 'ots_worker', sfx: 'whisper_eerie', sfxVolume: 0.85 },
  { id: 6, start: 40.24, end: 48.16, visual: 'bima_walks_mud_coffee', camera: 'diorama_pan', sfx: 'mud_footsteps', sfxVolume: 0.92 },
  { id: 7, start: 48.16, end: 56.52, visual: 'pillar_four_silent', camera: 'low_angle_pillar', sfx: 'riser_tense', sfxVolume: 0.88 },
  { id: 8, start: 56.52, end: 64.68, visual: 'floodlight_flicker_back', camera: 'diorama_zoom_in', sfx: 'floodlight_buzz', sfxVolume: 0.95 },
  { id: 9, start: 64.68, end: 71.44, visual: 'put_coffee_on_wood', camera: 'ots_worker', sfx: 'heartbeat', sfxVolume: 0.9 },
  {
    id: 10,
    start: 71.44,
    end: 80.88,
    visual: 'muddy_vest_concrete_smell',
    camera: 'diorama_zoom_in',
    sfx: 'boom_deep',
    sfxVolume: 0.92,
    clue: { number: 1, title: 'ROMPI PENUH LUMPUR', detail: 'Basah kuyup dengan bau amis & semen basah.' },
  },
  { id: 11, start: 80.88, end: 90.24, visual: 'pakeko_whispers_help', camera: 'ots_worker', sfx: 'whisper_eerie', sfxVolume: 0.95 },
  { id: 12, start: 90.24, end: 97.24, visual: 'floodlight_dies_dark', camera: 'dutch_panic', sfx: 'floodlight_buzz', sfxVolume: 1.0 },
  { id: 13, start: 97.24, end: 107.96, visual: 'flashlight_ghost_face', camera: 'flashlight_pov', sfx: 'flashlight_click', sfxVolume: 1.0 },
  {
    id: 14,
    start: 107.96,
    end: 114.88,
    visual: 'feet_buried_in_concrete',
    camera: 'dutch_panic',
    sfx: 'concrete_rumble',
    sfxVolume: 1.0,
    clue: { number: 2, title: 'TERTANAM DI BETON', detail: 'Kakinya menyatu dengan cor-coran tiang 04.' },
  },
  { id: 15, start: 114.88, end: 122.92, visual: 'bima_runs_heavy_rain', camera: 'dutch_panic', sfx: 'mud_footsteps', sfxVolume: 1.0 },
  { id: 16, start: 122.92, end: 132.00, visual: 'morning_tell_foreman', camera: 'morning_static', sfx: 'heartbeat', sfxVolume: 0.85 },
  { id: 17, start: 132.00, end: 138.80, visual: 'foreman_turns_pale', camera: 'diorama_zoom_in', sfx: 'riser_tense', sfxVolume: 0.92 },
  {
    id: 18,
    start: 138.80,
    end: 151.50,
    visual: 'truth_pillar_four',
    camera: 'low_angle_pillar',
    sfx: 'boom_deep',
    sfxVolume: 1.0,
    clue: { number: 3, title: 'TRAGEDI SETAHUN LALU', detail: 'Jasad Pak Eko tidak pernah diangkat dari tiang 04.' },
  },
];

export const SUBTITLES_EP4: SubtitleChunkEp4[] = [
  { id: 1, start: 0.00, end: 2.92, text: 'Ini adalah kisah nyata dari seorang pekerja proyek,' },
  { id: 2, start: 2.92, end: 8.20, text: 'sebut saja Bima, yang baru dua hari lembur di jembatan besar.', highlight: 'Bima' },
  { id: 3, start: 9.00, end: 12.36, text: 'Malam itu hujan gerimis, hampir semua pekerja' },
  { id: 4, start: 12.36, end: 16.92, text: 'sudah istirahat di bedeng karena pukul setengah satu dini hari.', highlight: 'setengah satu' },
  { id: 5, start: 18.04, end: 21.36, text: 'Bima yang jaga alat tiba-tiba didatangi seorang pria' },
  { id: 6, start: 21.36, end: 24.68, text: 'berhelm kuning pudar dan rompi kotor dari arah gelap.', highlight: 'helm kuning' },
  { id: 7, start: 25.64, end: 31.24, text: 'Pria itu mengaku Pak Eko, mandor lama di tiang pancang nomor empat.', highlight: 'Pak Eko' },
  { id: 8, start: 32.24, end: 37.16, text: 'Dengan suara serak, ia minta dibuatkan segelas kopi hitam panas,' },
  { id: 9, start: 37.36, end: 39.32, text: 'lalu diantar ke tiang beton paling ujung.' },
  { id: 10, start: 40.24, end: 47.04, text: 'Bima menyeduh kopi dan berjalan menyusuri tanah becek membawa senter.' },
  { id: 11, start: 48.16, end: 52.24, text: 'Makin dekat ke tiang nomor empat, suasana proyek mendadak sunyi,', highlight: 'mendadak sunyi' },
  { id: 12, start: 52.84, end: 55.52, text: 'bahkan suara jangkrik dan mesin genset menghilang.' },
  { id: 13, start: 56.52, end: 63.68, text: 'Lampu sorot berkedip, menyorot Pak Eko berdiri membelakangi Bima.', highlight: 'membelakangi' },
  { id: 14, start: 64.68, end: 70.52, text: 'Bima meletakkan kopi di papan kayu, tapi pria itu tidak menoleh.' },
  { id: 15, start: 71.44, end: 76.32, text: 'Bima baru sadar rompi Pak Eko basah kuyup oleh lumpur pekat,', highlight: 'lumpur pekat' },
  { id: 16, start: 76.64, end: 79.96, text: 'dan tercium bau amis bercampur aroma semen basah menyengat.', highlight: 'semen basah' },
  { id: 17, start: 80.88, end: 85.12, text: 'Saat hendak pamit, Pak Eko berbisik lirih tanpa memutar badan:' },
  { id: 18, start: 85.80, end: 89.52, text: '"Bilang ke bos proyek... tolong keluarkan saya dari dalam sini."', highlight: 'keluarkan saya' },
  { id: 19, start: 90.24, end: 96.52, text: 'Bulu kuduk Bima merinding, lalu lampu sorot mendadak padam total.', highlight: 'padam total' },
  { id: 20, start: 97.24, end: 101.96, text: 'Dalam gelap, Bima menyalakan senter ke depan tiang beton—' },
  { id: 21, start: 101.96, end: 107.16, text: 'wajah pucat berlumuran semen dengan mata merah menatap tajam.', highlight: 'mata merah' },
  { id: 22, start: 107.96, end: 114.40, text: 'Kakinya tertanam di cor beton, tangannya terulur hendak meraih Bima.', highlight: 'tertanam di cor' },
  { id: 23, start: 114.88, end: 122.12, text: 'Bima menjatuhkan senter dan berlari menembus hujan sambil berteriak.', highlight: 'berlari' },
  { id: 24, start: 122.92, end: 131.20, text: 'Keesokan paginya, Bima menceritakan kejadian itu ke kepala tukang.' },
  { id: 25, start: 132.00, end: 138.00, text: 'Wajah kepala tukang langsung pucat dan menarik Bima menjauh.', highlight: 'berubah pucat' },
  { id: 26, start: 138.80, end: 145.60, text: 'Ia berbisik: Pak Eko jatuh ke lubang cor tiang nomor empat setahun lalu,', highlight: 'jatuh ke lubang cor' },
  { id: 27, start: 146.32, end: 150.56, text: 'dan jasadnya tidak pernah berhasil diangkat sampai proyek dilanjutkan.', highlight: 'tidak pernah diangkat' },
];

export interface ClueCardEp3 {
  number: number;
  title: string;
  detail: string;
}

export type CameraModeEp3 =
  | 'wide_road_pan'
  | 'dashboard_pov'
  | 'ext_three_quarter'
  | 'ots_driver'
  | 'cabin_side_pan'
  | 'closeup_eyes'
  | 'mirror_pov'
  | 'ots_look_back'
  | 'gps_pov'
  | 'low_angle_exterior'
  | 'dutch_panic'
  | 'backseat_pov'
  | 'window_jumpscare';

export type SfxEp3 =
  | 'boom_deep'
  | 'heartbeat'
  | 'riser_tense'
  | 'whisper_eerie'
  | 'car_engine_idle'
  | 'phone_notif'
  | 'car_door_slam'
  | 'gps_glitch'
  | 'car_accelerate';

export interface SceneItemEp3 {
  id: number;
  start: number;
  end: number;
  visual: string;
  camera: CameraModeEp3;
  sfx?: SfxEp3;
  sfxVolume?: number;
  clue?: ClueCardEp3;
}

export interface SubtitleChunkEp3 {
  id: number;
  start: number;
  end: number;
  text: string;
  highlight?: string;
}

export const TOTAL_DURATION_EP3 = 152.5;
export const FPS = 30;

export const SCENES_EP3: SceneItemEp3[] = [
  { id: 1, start: 0.00, end: 10.50, visual: 'intro_night_road', camera: 'wide_road_pan', sfx: 'car_engine_idle', sfxVolume: 0.5 },
  { id: 2, start: 10.50, end: 19.64, visual: 'order_0130_hospital', camera: 'gps_pov', sfx: 'phone_notif', sfxVolume: 0.7 },
  { id: 3, start: 19.64, end: 26.66, visual: 'passenger_under_lamp', camera: 'ext_three_quarter', sfx: 'riser_tense', sfxVolume: 0.5 },
  { id: 4, start: 26.66, end: 34.82, visual: 'passenger_enters_nods', camera: 'ots_driver', sfx: 'car_door_slam', sfxVolume: 0.65 },
  {
    id: 5,
    start: 34.82,
    end: 42.40,
    visual: 'cabin_cold_ac_off',
    camera: 'dashboard_pov',
    sfx: 'boom_deep',
    sfxVolume: 0.65,
    clue: { number: 1, title: 'AC MOBIL MATI', detail: 'Kabin mendadak dingin membeku.' },
  },
  { id: 6, start: 42.40, end: 49.74, visual: 'jasmine_scent_mist', camera: 'cabin_side_pan', sfx: 'whisper_eerie', sfxVolume: 0.65 },
  { id: 7, start: 49.74, end: 57.72, visual: 'glance_rearview_mirror', camera: 'closeup_eyes', sfx: 'heartbeat', sfxVolume: 0.7 },
  {
    id: 8,
    start: 57.72,
    end: 66.20,
    visual: 'mirror_empty_backseat',
    camera: 'mirror_pov',
    sfx: 'boom_deep',
    sfxVolume: 0.8,
    clue: { number: 2, title: 'KACA SPION KOSONG', detail: 'Tidak ada siapa pun di pantulan kursi belakang.' },
  },
  { id: 9, start: 66.20, end: 74.94, visual: 'look_over_shoulder_still_there', camera: 'ots_look_back', sfx: 'riser_tense', sfxVolume: 0.7 },
  { id: 10, start: 74.94, end: 83.16, visual: 'speeding_foggy_village', camera: 'wide_road_pan', sfx: 'car_accelerate', sfxVolume: 0.65 },
  { id: 11, start: 83.16, end: 91.20, visual: 'gps_glitch_red_alley', camera: 'gps_pov', sfx: 'gps_glitch', sfxVolume: 0.75 },
  { id: 12, start: 91.20, end: 97.94, visual: 'abandoned_house_gate', camera: 'low_angle_exterior', sfx: 'boom_deep', sfxVolume: 0.7 },
  { id: 13, start: 97.94, end: 104.96, visual: 'back_door_slams', camera: 'dutch_panic', sfx: 'car_door_slam', sfxVolume: 0.9 },
  { id: 14, start: 104.96, end: 112.74, visual: 'empty_seat_jasmine_water', camera: 'backseat_pov', sfx: 'heartbeat', sfxVolume: 0.75 },
  { id: 15, start: 112.74, end: 120.64, visual: 'chat_notif_dont_look', camera: 'gps_pov', sfx: 'phone_notif', sfxVolume: 0.8 },
  { id: 16, start: 120.64, end: 134.60, visual: 'window_ghost_pressed', camera: 'window_jumpscare', sfx: 'boom_deep', sfxVolume: 0.95 },
  { id: 17, start: 134.60, end: 140.54, visual: 'raka_screams_flees', camera: 'dutch_panic', sfx: 'car_accelerate', sfxVolume: 0.85 },
  {
    id: 18,
    start: 140.54,
    end: 152.50,
    visual: 'morning_no_history',
    camera: 'gps_pov',
    sfx: 'boom_deep',
    sfxVolume: 0.8,
    clue: { number: 3, title: 'RIWAYAT KOSONG', detail: 'Orderan pukul 01.30 itu tidak pernah ada.' },
  },
];

export const SUBTITLES_EP3: SubtitleChunkEp3[] = [
  { id: 1, start: 0.00, end: 4.74, text: 'Ini pengalaman nyata seorang driver taksi online, sebut saja Raka,', highlight: 'Raka' },
  { id: 2, start: 4.74, end: 9.42, text: 'yang sampai sekarang masih trauma melewati jalanan sepi tengah malam.', highlight: 'trauma' },
  { id: 3, start: 10.50, end: 14.24, text: 'Dua tahun lalu, tepat pukul setengah dua dini hari habis hujan,', highlight: 'setengah dua' },
  { id: 4, start: 14.24, end: 18.86, text: 'Raka menerima satu orderan terakhir dari depan gedung lama rumah sakit.', highlight: 'rumah sakit' },
  { id: 5, start: 19.64, end: 25.86, text: 'Di gerbang remang, seorang perempuan berjaket gelap menunggu sendirian.', highlight: 'berjaket gelap' },
  { id: 6, start: 26.66, end: 31.12, text: 'Tanpa sepatah kata, ia masuk ke kursi belakang dan cuma mengangguk,' },
  { id: 7, start: 31.12, end: 33.52, text: 'saat Raka memastikan titik tujuan di aplikasi.' },
  { id: 8, start: 34.82, end: 38.72, text: 'Sepuluh menit perjalanan, kabin mobil mendadak sangat dingin,', highlight: 'sangat dingin' },
  { id: 9, start: 38.72, end: 41.64, text: 'padahal AC mobil Raka sejak awal dalam posisi mati.', highlight: 'posisi mati' },
  { id: 10, start: 42.40, end: 46.02, text: 'Tercium aroma bunga melati yang sangat menyengat,', highlight: 'bunga melati' },
  { id: 11, start: 46.02, end: 48.48, text: 'bercampur bau anyir seperti tanah basah.', highlight: 'bau anyir' },
  { id: 12, start: 49.74, end: 55.00, text: 'Merasa janggal, Raka melirik sekilas ke kaca spion tengah,', highlight: 'kaca spion' },
  { id: 13, start: 55.10, end: 56.86, text: 'untuk mengecek apakah ia tertidur.' },
  { id: 14, start: 57.72, end: 62.10, text: 'Seketika bulu kuduknya berdiri, karena di pantulan kaca spion,' },
  { id: 15, start: 62.10, end: 64.94, text: 'kursi belakang mobilnya terlihat kosong melompong.', highlight: 'kosong melompong' },
  { id: 16, start: 66.20, end: 68.50, text: 'Tangannya langsung mencengkeram setir erat,' },
  { id: 17, start: 68.50, end: 70.86, text: 'namun saat ia nekat menoleh lewat bahu,' },
  { id: 18, start: 70.86, end: 73.94, text: 'perempuan berjaket gelap itu masih duduk diam di sana.', highlight: 'masih duduk diam' },
  { id: 19, start: 74.94, end: 79.10, text: 'Jantung berdegup kencang, Raka diam dan menginjak gas lebih dalam,' },
  { id: 20, start: 79.10, end: 82.26, text: 'melewati jalanan perkampungan yang gelap dan berkabut tebal.', highlight: 'berkabut tebal' },
  { id: 21, start: 83.16, end: 86.16, text: 'Tiba-tiba layar GPS di ponselnya berkedip merah,', highlight: 'berkedip merah' },
  { id: 22, start: 86.16, end: 88.54, text: 'dan titik tujuannya bergeser sendiri,' },
  { id: 23, start: 88.54, end: 90.16, text: 'masuk ke sebuah gang sempit buntu.', highlight: 'gang sempit buntu' },
  { id: 24, start: 91.20, end: 92.46, text: 'Mobilnya berhenti,' },
  { id: 25, start: 92.46, end: 97.10, text: 'di depan pagar berkarat rumah tua terbengkalai berilalang tinggi.', highlight: 'rumah tua' },
  { id: 26, start: 97.94, end: 100.30, text: 'Baru saja Raka mau bilang titiknya salah,' },
  { id: 27, start: 100.30, end: 103.94, text: 'terdengar pintu belakang terbuka lalu dibanting keras sendiri.', highlight: 'dibanting keras' },
  { id: 28, start: 104.96, end: 106.36, text: 'Saat Raka menoleh ke belakang,' },
  { id: 29, start: 106.36, end: 107.94, text: 'kursi penumpang benar-benar kosong,', highlight: 'benar-benar kosong' },
  { id: 30, start: 107.94, end: 111.64, text: 'hanya menyisakan bercak air kotor dan kelopak melati di jok.', highlight: 'kelopak melati' },
  { id: 31, start: 112.74, end: 114.54, text: 'Tepat ketika hendak memutar balik,' },
  { id: 32, start: 114.54, end: 117.28, text: 'ponselnya berdering dengan notifikasi pesan aplikasi:', highlight: 'notifikasi pesan' },
  { id: 33, start: 117.78, end: 118.84, text: '"Terima kasih Mas,' },
  { id: 34, start: 118.84, end: 120.64, text: 'tapi tolong jangan lihat ke jendela samping."', highlight: 'jangan lihat' },
  { id: 35, start: 120.64, end: 123.92, text: 'Refleks, mata Raka melirik ke kaca jendela kanan.' },
  { id: 36, start: 124.76, end: 126.76, text: 'Di luar kaca yang berembun itu,' },
  { id: 37, start: 126.76, end: 130.40, text: 'wajah pucat bermata merah dengan senyum lebar,', highlight: 'wajah pucat' },
  { id: 38, start: 130.90, end: 133.64, text: 'sedang menempel rapat menatap ke arahnya.', highlight: 'menempel rapat' },
  { id: 39, start: 134.60, end: 139.58, text: 'Raka langsung tancap gas sambil berteriak meninggalkan gang gelap itu.', highlight: 'tancap gas' },
  { id: 40, start: 140.54, end: 145.50, text: 'Keesokan paginya ia sadar satu hal yang membuatnya berhenti narik malam:', highlight: 'berhenti narik' },
  { id: 41, start: 146.10, end: 151.66, text: 'di riwayat aplikasinya, orderan pukul 01.30 itu tidak pernah ada.', highlight: 'tidak pernah ada' },
];

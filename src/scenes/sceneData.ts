export interface ClueCard {
  number: number;
  title: string;
  detail: string;
}

export type CameraMode =
  | 'high_angle_wide'
  | 'third_person_pan'
  | 'third_person_aku_back'
  | 'ext_three_quarter'
  | 'int_looking_out'
  | 'top_down_tent'
  | 'ots_left'
  | 'ots_right'
  | 'pov_push'
  | 'low_angle_up'
  | 'dutch_panic'
  | 'closeup_slow';

export type SfxName =
  | 'boom_deep'
  | 'heartbeat'
  | 'knock_panic'
  | 'crack_bone'
  | 'riser_tense'
  | 'zipper'
  | 'footsteps_run'
  | 'rain_night'
  | 'whisper_eerie'
  | 'campfire_crackle';

export interface SceneItem {
  id: number;
  start: number;
  end: number;
  visual: string;
  camera: CameraMode;
  sfx?: SfxName;
  sfxVolume?: number;
  clue?: ClueCard;
}

export interface SubtitleChunk {
  id: number;
  start: number;
  end: number;
  text: string;
  highlight?: string;
}

export const TOTAL_DURATION_SECONDS = 158.2;
export const FPS = 30;

export const SCENES: SceneItem[] = [
  { id: 1, start: 0.00, end: 9.28, visual: 'mountain_hook', camera: 'high_angle_wide', sfx: 'boom_deep', sfxVolume: 0.6 },
  { id: 2, start: 9.28, end: 17.12, visual: 'camp_pos4', camera: 'third_person_pan', sfx: 'campfire_crackle', sfxVolume: 0.55 },
  { id: 3, start: 17.12, end: 25.52, visual: 'dimas_leaves', camera: 'third_person_aku_back', sfx: 'zipper', sfxVolume: 0.5 },
  { id: 4, start: 25.52, end: 35.20, visual: 'zipper_open_return', camera: 'ext_three_quarter', sfx: 'zipper', sfxVolume: 0.65 },
  { id: 5, start: 35.20, end: 42.40, visual: 'hood_up_rain', camera: 'top_down_tent', sfx: 'rain_night', sfxVolume: 0.5 },
  { id: 6, start: 42.40, end: 50.48, visual: 'running_footsteps', camera: 'third_person_pan', sfx: 'footsteps_run', sfxVolume: 0.7 },
  { id: 7, start: 50.48, end: 57.80, visual: 'tent_knocking', camera: 'dutch_panic', sfx: 'knock_panic', sfxVolume: 0.8 },
  { id: 8, start: 57.80, end: 65.00, visual: 'frozen_beside_me', camera: 'top_down_tent', sfx: 'boom_deep', sfxVolume: 0.7 },
  {
    id: 9,
    start: 65.00,
    end: 73.80,
    visual: 'dry_jacket_touch',
    camera: 'pov_push',
    sfx: 'heartbeat',
    sfxVolume: 0.65,
    clue: { number: 1, title: 'JAKET KERING KERONTANG', detail: 'Padahal di luar sedang hujan deras sejak sore.' },
  },
  { id: 10, start: 73.80, end: 82.52, visual: 'whisper_fabric', camera: 'ots_left', sfx: 'whisper_eerie', sfxVolume: 0.7 },
  { id: 11, start: 82.52, end: 87.64, visual: 'dilemma_split', camera: 'high_angle_wide', sfx: 'heartbeat', sfxVolume: 0.7 },
  { id: 12, start: 87.64, end: 93.72, visual: 'headlamp_beam', camera: 'pov_push', sfx: 'riser_tense', sfxVolume: 0.55 },
  {
    id: 13,
    start: 93.72,
    end: 100.40,
    visual: 'torn_jacket_grave',
    camera: 'closeup_slow',
    sfx: 'boom_deep',
    sfxVolume: 0.75,
    clue: { number: 2, title: 'BAU TANAH KUBURAN', detail: 'Robekan panjang di punggung jaketnya.' },
  },
  { id: 14, start: 100.40, end: 108.28, visual: 'dead_silence', camera: 'int_looking_out' },
  { id: 15, start: 108.28, end: 114.68, visual: 'tall_shadow_outside', camera: 'low_angle_up', sfx: 'boom_deep', sfxVolume: 0.8 },
  { id: 16, start: 114.68, end: 124.32, visual: 'dual_voice_reveal', camera: 'dutch_panic', sfx: 'whisper_eerie', sfxVolume: 0.75 },
  { id: 17, start: 124.32, end: 130.36, visual: 'neck_twist', camera: 'closeup_slow', sfx: 'crack_bone', sfxVolume: 0.9 },
  { id: 18, start: 130.36, end: 137.32, visual: 'rescue_zipper_open', camera: 'int_looking_out', sfx: 'zipper', sfxVolume: 0.75 },
  { id: 19, start: 137.32, end: 143.96, visual: 'empty_tent_orange', camera: 'ots_right', sfx: 'boom_deep', sfxVolume: 0.55 },
  { id: 20, start: 143.96, end: 149.92, visual: 'morning_sar_bushes', camera: 'high_angle_wide', sfx: 'footsteps_run', sfxVolume: 0.4 },
  {
    id: 21,
    start: 149.92,
    end: 158.20,
    visual: 'final_twist_ending',
    camera: 'low_angle_up',
    sfx: 'boom_deep',
    sfxVolume: 0.8,
    clue: { number: 3, title: 'PENGAKUAN DIMAS', detail: 'Ia sama sekali tidak pernah kembali ke tenda.' },
  },
];

export const SUBTITLES: SubtitleChunk[] = [
  { id: 1, start: 0.00, end: 2.72, text: 'Kalau di gunung kamu mendengar temanmu menangis', highlight: 'menangis' },
  { id: 2, start: 2.72, end: 4.92, text: 'minta masuk tenda tengah malam,', highlight: 'tengah malam' },
  { id: 3, start: 4.92, end: 9.28, text: 'jangan buka resletingnya sebelum lihat orang di sebelahmu.', highlight: 'jangan buka' },
  { id: 4, start: 9.28, end: 12.88, text: 'Malam itu aku mendaki berdua dengan Dimas', highlight: 'Dimas' },
  { id: 5, start: 12.88, end: 17.12, text: 'dan mendirikan tenda di Pos Empat karena badai kabut.', highlight: 'Pos Empat' },
  { id: 6, start: 17.12, end: 22.32, text: 'Jam satu dini hari, Dimas izin keluar ke balik semak pinus', highlight: 'Jam satu' },
  { id: 7, start: 22.32, end: 25.52, text: 'sementara aku menunggu di dalam kantong tidur.' },
  { id: 8, start: 25.52, end: 29.80, text: 'Sepuluh menit kemudian, resleting tenda terbuka pelan.', highlight: 'terbuka pelan' },
  { id: 9, start: 29.80, end: 35.20, text: 'Dimas masuk menggigil dan berbaring membelakangiku.', highlight: 'membelakangiku' },
  { id: 10, start: 35.20, end: 37.80, text: 'Aku bertanya apakah di luar masih hujan,' },
  { id: 11, start: 37.80, end: 42.40, text: 'tapi dia membisu dan menarik kupluk menutupi kepala.', highlight: 'membisu' },
  { id: 12, start: 42.40, end: 44.60, text: 'Baru saja aku memejamkan mata,' },
  { id: 13, start: 44.60, end: 47.60, text: 'terdengar langkah kaki berlari kencang dari hutan', highlight: 'berlari kencang' },
  { id: 14, start: 47.60, end: 50.48, text: 'dan berhenti tepat di depan tenda.', highlight: 'depan tenda' },
  { id: 15, start: 50.48, end: 52.28, text: 'Kain tenda langsung digedor panik,', highlight: 'digedor panik' },
  { id: 16, start: 52.28, end: 54.84, text: 'diikuti suara Dimas yang terengah-engah.' },
  { id: 17, start: 54.88, end: 57.80, text: '"Woy buka! Ada sesuatu yang ngikutin aku!"', highlight: 'ngikutin aku' },
  { id: 18, start: 57.80, end: 59.56, text: 'Darahku langsung beku,', highlight: 'langsung beku' },
  { id: 19, start: 59.56, end: 65.00, text: 'karena sosok Dimas jelas berbaring kaku di sebelahku.', highlight: 'berbaring kaku' },
  { id: 20, start: 65.00, end: 69.40, text: 'Aku mengulurkan tangan gemetar menepuk bahunya,' },
  { id: 21, start: 69.40, end: 71.28, text: 'tapi jaketnya kering kerontang,', highlight: 'kering kerontang' },
  { id: 22, start: 71.28, end: 73.80, text: 'padahal di luar hujan deras.' },
  { id: 23, start: 73.80, end: 78.36, text: 'Tiba-tiba suara di luar berbisik di balik kain tipis:' },
  { id: 24, start: 78.36, end: 82.52, text: '"Jangan lihat ke belakang, itu bukan aku."', highlight: 'bukan aku' },
  { id: 25, start: 82.52, end: 87.64, text: 'Aku tidak tahu mana Dimas yang asli dan mana penipunya.', highlight: 'mana yang asli' },
  { id: 26, start: 87.64, end: 89.52, text: 'Pelan-pelan aku meraih headlamp,' },
  { id: 27, start: 89.52, end: 93.72, text: 'lalu menyorotkannya ke punggung sosok di sebelahku.', highlight: 'menyorotkannya' },
  { id: 28, start: 93.72, end: 97.56, text: 'Napasku terhenti melihat robekan panjang di jaketnya', highlight: 'robekan panjang' },
  { id: 29, start: 97.56, end: 100.40, text: 'yang mengeluarkan bau tanah kuburan.', highlight: 'tanah kuburan' },
  { id: 30, start: 100.40, end: 103.00, text: 'Saat aku mau melompat membuka tenda,' },
  { id: 31, start: 103.00, end: 105.32, text: 'suara gedoran di luar berhenti total,', highlight: 'berhenti total' },
  { id: 32, start: 105.32, end: 108.24, text: 'dan hutan mendadak sunyi senyap.' },
  { id: 33, start: 108.28, end: 114.68, text: 'Di luar terlihat bayangan tinggi melebihi puncak tenda.', highlight: 'bayangan tinggi' },
  { id: 34, start: 114.68, end: 118.84, text: 'Tanpa menoleh, sosok di sebelahku bersuara datar' },
  { id: 35, start: 118.84, end: 121.48, text: 'seperti dua orang berbicara bersamaan:', highlight: 'dua orang' },
  { id: 36, start: 121.48, end: 124.32, text: '"Bagus, kamu nggak jadi buka resletingnya."', highlight: 'nggak jadi buka' },
  { id: 37, start: 124.32, end: 130.36, text: 'Lehernya mulai berputar dengan bunyi tulang patah.', highlight: 'tulang patah' },
  { id: 38, start: 130.36, end: 132.28, text: 'Sebelum kepalanya berputar penuh,' },
  { id: 39, start: 132.28, end: 137.32, text: 'resleting tenda ditarik paksa dua pendaki lain.', highlight: 'ditarik paksa' },
  { id: 40, start: 137.32, end: 140.12, text: 'Mereka menarikku keluar dengan cahaya senter oranye,' },
  { id: 41, start: 140.12, end: 143.96, text: 'dan di dalam tenda tidak ada siapa-siapa.', highlight: 'tidak ada siapa-siapa' },
  { id: 42, start: 143.96, end: 147.48, text: 'Paginya, tim SAR menemukan Dimas pingsan di semak,', highlight: 'pingsan' },
  { id: 43, start: 147.48, end: 149.92, text: 'dua ratus meter dari lokasi tenda.' },
  { id: 44, start: 149.92, end: 154.80, text: 'Yang paling membuatku merinding adalah pengakuan Dimas:' },
  { id: 45, start: 154.80, end: 158.00, text: 'malam itu dia tidak pernah kembali ke tenda.', highlight: 'tidak pernah kembali' },
];

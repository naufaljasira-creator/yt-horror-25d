export interface ClueCardEp2 {
  number: number;
  title: string;
  detail: string;
}

export type CameraModeEp2 =
  | 'corridor_end_pov'
  | 'third_person_pan'
  | 'pov_aku'
  | 'ots_left'
  | 'top_down_bed'
  | 'floor_peep_pov'
  | 'dutch_panic'
  | 'closeup_slow';

export type SfxEp2 =
  | 'boom_deep'
  | 'heartbeat'
  | 'riser_tense'
  | 'footsteps_run'
  | 'whisper_eerie'
  | 'wall_knock_3x'
  | 'chair_drag'
  | 'wall_scratch'
  | 'doorknob_rattle'
  | 'wardrobe_creak';

export interface SceneItemEp2 {
  id: number;
  start: number;
  end: number;
  visual: string;
  camera: CameraModeEp2;
  sfx?: SfxEp2;
  sfxVolume?: number;
  clue?: ClueCardEp2;
}

export interface SubtitleChunkEp2 {
  id: number;
  start: number;
  end: number;
  text: string;
  highlight?: string;
}

export const TOTAL_DURATION_EP2 = 170.5;
export const FPS = 30;

export const SCENES_EP2: SceneItemEp2[] = [
  { id: 1, start: 0.00, end: 8.30, visual: 'hook_corridor_chair', camera: 'corridor_end_pov', sfx: 'chair_drag', sfxVolume: 0.7 },
  { id: 2, start: 8.30, end: 15.20, visual: 'moving_in_room3', camera: 'third_person_pan' },
  { id: 3, start: 15.20, end: 24.10, visual: 'ibu_kos_warning', camera: 'ots_left', sfx: 'boom_deep', sfxVolume: 0.5 },
  { id: 4, start: 24.10, end: 32.30, visual: 'wake_up_2am', camera: 'top_down_bed', sfx: 'wall_knock_3x', sfxVolume: 0.75 },
  { id: 5, start: 32.30, end: 41.80, visual: 'wall_knock_pattern', camera: 'pov_aku', sfx: 'wall_knock_3x', sfxVolume: 0.8 },
  { id: 6, start: 41.80, end: 49.20, visual: 'pull_blanket_sleep', camera: 'third_person_pan' },
  { id: 7, start: 49.20, end: 58.20, visual: 'crying_wall_scratch', camera: 'closeup_slow', sfx: 'wall_scratch', sfxVolume: 0.8 },
  { id: 8, start: 58.20, end: 64.60, visual: 'step_out_corridor', camera: 'corridor_end_pov', sfx: 'riser_tense', sfxVolume: 0.5 },
  {
    id: 9,
    start: 64.60,
    end: 70.70,
    visual: 'rusty_padlock_door4',
    camera: 'pov_aku',
    sfx: 'boom_deep',
    sfxVolume: 0.65,
    clue: { number: 1, title: 'GEMBOK BERKARAT TEBAL', detail: 'Kamar nomor 4 terkunci rapat dari luar.' },
  },
  {
    id: 10,
    start: 70.70,
    end: 77.10,
    visual: 'yellow_light_gap',
    camera: 'pov_aku',
    sfx: 'heartbeat',
    sfxVolume: 0.65,
    clue: { number: 2, title: 'CAHAYA LAMPU KUNING', detail: 'Menyala remang dari celah bawah pintu.' },
  },
  { id: 11, start: 77.10, end: 83.60, visual: 'crouch_peep_door4', camera: 'third_person_pan', sfx: 'riser_tense', sfxVolume: 0.6 },
  { id: 12, start: 83.60, end: 95.40, visual: 'pale_eyes_gap_pov', camera: 'floor_peep_pov', sfx: 'boom_deep', sfxVolume: 0.85 },
  { id: 13, start: 95.40, end: 101.20, visual: 'run_back_lock_room3', camera: 'dutch_panic', sfx: 'footsteps_run', sfxVolume: 0.8 },
  { id: 14, start: 101.20, end: 109.70, visual: 'dragging_steps_corridor', camera: 'corridor_end_pov', sfx: 'chair_drag', sfxVolume: 0.7 },
  { id: 15, start: 109.70, end: 119.80, visual: 'doorknob_rattle_whisper', camera: 'pov_aku', sfx: 'doorknob_rattle', sfxVolume: 0.85 },
  { id: 16, start: 119.80, end: 126.60, visual: 'cover_mouth_lights_out', camera: 'closeup_slow', sfx: 'heartbeat', sfxVolume: 0.75 },
  { id: 17, start: 126.60, end: 134.50, visual: 'knock_moves_wardrobe', camera: 'pov_aku', sfx: 'wall_knock_3x', sfxVolume: 0.85 },
  { id: 18, start: 134.50, end: 143.70, visual: 'wardrobe_creak_ghost', camera: 'closeup_slow', sfx: 'wardrobe_creak', sfxVolume: 0.9 },
  { id: 19, start: 143.70, end: 150.30, visual: 'scream_run_corridor', camera: 'dutch_panic', sfx: 'footsteps_run', sfxVolume: 0.85 },
  {
    id: 20,
    start: 150.30,
    end: 159.50,
    visual: 'morning_ibu_kos_truth',
    camera: 'third_person_pan',
    sfx: 'boom_deep',
    sfxVolume: 0.65,
    clue: { number: 3, title: 'TRAGEDI 3 TAHUN LALU', detail: 'Penghuni kamar 4 meninggal terkunci dari luar.' },
  },
  { id: 21, start: 159.50, end: 170.50, visual: 'final_twist_swap_rooms', camera: 'corridor_end_pov', sfx: 'boom_deep', sfxVolume: 0.8 },
];

export const SUBTITLES_EP2: SubtitleChunkEp2[] = [
  { id: 1, start: 0.00, end: 3.80, text: 'Kalau di kos murah dengar kursi diseret jam dua pagi,', highlight: 'kursi diseret' },
  { id: 2, start: 3.80, end: 7.50, text: 'jangan pernah mengetuk pintunya.', highlight: 'jangan pernah' },
  { id: 3, start: 8.30, end: 14.60, text: 'Bulan lalu aku menyewa kamar nomor tiga di kos tua.', highlight: 'kamar nomor tiga' },
  { id: 4, start: 15.20, end: 18.20, text: 'Ibu kos cuma berpesan satu hal sebelum kasih kunci:' },
  { id: 5, start: 18.70, end: 23.40, text: 'Kamar nomor empat kosong, abaikan kalau ada suara aneh.', highlight: 'nomor empat kosong' },
  { id: 6, start: 24.10, end: 31.70, text: 'Pukul dua dini hari, aku terbangun karena ketukan di dinding.', highlight: 'pukul dua' },
  { id: 7, start: 32.30, end: 36.30, text: 'Tok... tok... tok... temponya selalu sama.', highlight: 'Tok... tok... tok...' },
  { id: 8, start: 36.60, end: 41.30, text: 'Tiga kali ketukan, jeda lima detik, seperti memberi kode.', highlight: 'memberi kode' },
  { id: 9, start: 41.80, end: 48.80, text: 'Kupikir cuma tikus, jadi aku tarik selimut dan tidur lagi.' },
  { id: 10, start: 49.20, end: 57.70, text: 'Malam kedua, terdengar perempuan terisak menggaruk tembok.', highlight: 'menggaruk tembok' },
  { id: 11, start: 58.20, end: 64.20, text: 'Karena kesal, aku nekat keluar mengecek kamar nomor empat.', highlight: 'nekat keluar' },
  { id: 12, start: 64.60, end: 70.40, text: 'Anehnya, gembok besi di pintunya terkunci dan berkarat tebal.', highlight: 'berkarat tebal' },
  { id: 13, start: 70.70, end: 76.70, text: 'Tapi dari celah bawah pintu, terlihat lampu kuning menyala.', highlight: 'lampu kuning' },
  { id: 14, start: 77.10, end: 83.10, text: 'Aku menunduk pelan untuk mengintip lewat celah bawah pintu.', highlight: 'mengintip' },
  { id: 15, start: 83.60, end: 90.90, text: 'Jantungku nyaris berhenti, itu bukan ruangan kosong,', highlight: 'nyaris berhenti' },
  { id: 16, start: 91.10, end: 95.10, text: 'melainkan sepasang mata pucat yang menatap balik ke arahku.', highlight: 'mata pucat' },
  { id: 17, start: 95.40, end: 100.80, text: 'Aku melompat mundur, lari ke kamar dan mengunci pintu.', highlight: 'mengunci pintu' },
  { id: 18, start: 101.20, end: 109.00, text: 'Terdengar langkah menyeret di lorong, berhenti di depan kamarku.', highlight: 'langkah menyeret' },
  { id: 19, start: 109.70, end: 114.40, text: 'Gagang pintu diputar pelan, diikuti bisikan serak:', highlight: 'diputar pelan' },
  { id: 20, start: 115.00, end: 119.30, text: '"Mbak, pintuku nggak bisa dibuka dari dalam, tolong bukain."', highlight: 'tolong bukain' },
  { id: 21, start: 119.80, end: 125.90, text: 'Aku membekap mulutku, sementara lampu kamar padam total.', highlight: 'padam total' },
  { id: 22, start: 126.60, end: 133.80, text: 'Di dalam gelap, ketukan pindah ke dalam lemari pakaianku.', highlight: 'lemari pakaianku' },
  { id: 23, start: 134.50, end: 138.50, text: 'Pintu lemari terbuka pelan dengan bunyi decit panjang,', highlight: 'decit panjang' },
  { id: 24, start: 139.10, end: 143.10, text: 'memperlihatkan wajah pucat tersenyum lebar di balik baju.', highlight: 'wajah pucat' },
  { id: 25, start: 143.70, end: 149.60, text: 'Aku berteriak, membuka pintu, dan lari ke rumah ibu kos.', highlight: 'berteriak' },
  { id: 26, start: 150.30, end: 152.30, text: 'Keesokan paginya ibu kos baru mengaku:' },
  { id: 27, start: 152.70, end: 158.70, text: 'Penghuni kamar 4 meninggal tiga tahun lalu terkunci dari luar.', highlight: 'meninggal' },
  { id: 28, start: 159.50, end: 163.30, text: 'Aku langsung angkat koper saat aku sadar:' },
  { id: 29, start: 163.80, end: 169.70, text: 'Sosok itu cuma ingin bertukar kamar denganku.', highlight: 'bertukar kamar' },
];

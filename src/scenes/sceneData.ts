export interface SceneItem {
  id: number;
  start: number;
  end: number;
  text: string;
  visual: string;
  sfx?: 'boom_deep' | 'heartbeat' | 'knock_panic' | 'crack_bone' | 'riser_tense';
  sfxVolume?: number;
}

export const TOTAL_DURATION_SECONDS = 158.2;
export const FPS = 30;

export const SCENES: SceneItem[] = [
  { id: 1, start: 0.00, end: 9.28, visual: 'mountain_hook', sfx: 'boom_deep', sfxVolume: 0.55, text: 'Kalau di gunung kamu mendengar temanmu menangis minta masuk tenda tengah malam, jangan langsung buka resletingnya sebelum kamu melihat orang di sebelahmu.' },
  { id: 2, start: 9.28, end: 17.12, visual: 'camp_pos4', text: 'Malam itu aku mendaki berdua dengan Dimas, dan kami terpaksa mendirikan tenda di Pos Empat karena badai kabut.' },
  { id: 3, start: 17.12, end: 25.52, visual: 'dimas_leaves', text: 'Jam satu dini hari, Dimas izin keluar buang air kecil di balik semak pinus, sementara aku menunggu di dalam kantong tidur.' },
  { id: 4, start: 25.52, end: 35.20, visual: 'zipper_open_return', sfx: 'riser_tense', sfxVolume: 0.4, text: 'Sepuluh menit kemudian, resleting tenda terbuka pelan, lalu Dimas masuk dengan tubuh menggigil dan langsung berbaring membelakangiku.' },
  { id: 5, start: 35.20, end: 42.40, visual: 'hood_up_rain', text: 'Aku bertanya apakah di luar masih hujan, tapi dia membisu dan menarik kupluk jaketnya sampai menutupi kepala.' },
  { id: 6, start: 42.40, end: 50.48, visual: 'running_footsteps', sfx: 'riser_tense', sfxVolume: 0.45, text: 'Baru saja aku memejamkan mata, terdengar langkah kaki berlari kencang dari arah hutan dan berhenti tepat di depan tenda.' },
  { id: 7, start: 50.48, end: 57.80, visual: 'tent_knocking', sfx: 'knock_panic', sfxVolume: 0.75, text: 'Kain tenda langsung digedor panik, diikuti suara Dimas yang terengah-engah, "Woy, buka! Ada sesuatu yang ngikutin aku!"' },
  { id: 8, start: 57.80, end: 65.00, visual: 'frozen_beside_me', sfx: 'boom_deep', sfxVolume: 0.65, text: 'Darahku langsung beku, karena sosok Dimas yang tadi masuk jelas-jelas berbaring kaku sejengkal di sebelahku.' },
  { id: 9, start: 65.00, end: 73.80, visual: 'dry_jacket_touch', sfx: 'heartbeat', sfxVolume: 0.6, text: 'Aku mengulurkan tangan gemetar untuk menepuk bahu sosok di sebelahku, tapi jaketnya kering kerontang padahal di luar hujan deras.' },
  { id: 10, start: 73.80, end: 82.52, visual: 'whisper_fabric', sfx: 'riser_tense', sfxVolume: 0.5, text: 'Tiba-tiba, suara di luar berbisik tepat di balik kain tipis, "Jangan lihat ke belakang, yang tidur di sebelahmu itu bukan aku."' },
  { id: 11, start: 82.52, end: 87.64, visual: 'dilemma_split', sfx: 'heartbeat', sfxVolume: 0.65, text: 'Aku benar-benar tidak tahu mana Dimas yang asli dan mana yang sedang menipuku.' },
  { id: 12, start: 87.64, end: 93.72, visual: 'headlamp_beam', text: 'Pelan-pelan aku meraih headlamp, lalu menyorotkannya tepat ke punggung sosok yang berbaring di sebelahku.' },
  { id: 13, start: 93.72, end: 100.40, visual: 'torn_jacket_grave', sfx: 'boom_deep', sfxVolume: 0.7, text: 'Napasku terhenti saat melihat robekan panjang di punggung jaketnya yang mengeluarkan bau tanah kuburan.' },
  { id: 14, start: 100.40, end: 108.28, visual: 'dead_silence', text: 'Tepat saat aku mau melompat membuka tenda, suara gedoran di luar berhenti total dan hutan mendadak sunyi senyap.' },
  { id: 15, start: 108.28, end: 114.68, visual: 'tall_shadow_outside', sfx: 'boom_deep', sfxVolume: 0.75, text: 'Di luar kain tenda, terlihat bayangan hitam berdiri tegak dengan kepala jauh lebih tinggi dari puncak tenda kami.' },
  { id: 16, start: 114.68, end: 124.32, visual: 'dual_voice_reveal', sfx: 'riser_tense', sfxVolume: 0.55, text: 'Lalu, tanpa menoleh, sosok di sebelahku bersuara datar seperti dua orang berbicara bersamaan, "Bagus, kamu nggak jadi buka resletingnya."' },
  { id: 17, start: 124.32, end: 130.36, visual: 'neck_twist', sfx: 'crack_bone', sfxVolume: 0.85, text: 'Aku membeku saat melihat lehernya mulai berputar ke arahku dengan bunyi tulang patah yang sangat jelas.' },
  { id: 18, start: 130.36, end: 137.32, visual: 'rescue_zipper_open', sfx: 'boom_deep', sfxVolume: 0.6, text: 'Sebelum kepalanya berputar penuh, resleting tenda ditarik paksa dari luar oleh dua pendaki lain yang kebetulan melintas.' },
  { id: 19, start: 137.32, end: 143.96, visual: 'empty_tent_orange', text: 'Mereka menarikku keluar dengan cahaya senter oranye, dan saat aku menoleh ke dalam tenda, tidak ada siapa-siapa di sana.' },
  { id: 20, start: 143.96, end: 149.92, visual: 'morning_sar_bushes', text: 'Paginya, tim SAR menemukan Dimas pingsan di dasar semak, dua ratus meter dari lokasi tenda kami.' },
  { id: 21, start: 149.92, end: 158.20, visual: 'final_twist_ending', sfx: 'boom_deep', sfxVolume: 0.75, text: 'Hal yang paling membuatku merinding sampai hari ini adalah pengakuan Dimas saat siuman: malam itu, dia sama sekali tidak pernah kembali ke tenda.' }
];

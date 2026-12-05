export interface SceneItemEp5 {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
  visual: string;
  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';
}

export const EP5_AUDIO_FILE = 'vo_ep5.mp3';
export const EP5_DURATION_SEC = 147.48;

export const sceneDataEp5: SceneItemEp5[] = [
  { id: 1, startSec: 0.0, endSec: 10.52, text: 'Ini adalah kisah nyata pendakian kami di salah satu gunung di Jawa, yang sampai hari ini membuat saya tidak pernah lagi berani naik gunung saat cuaca mendung.', visual: 'ep5_01_intro_mountain', camera: 'wide' },
  { id: 2, startSec: 10.52, endSec: 18.7, text: 'Waktu itu saya, Bagas, dan Rina sepakat mendaki lewat jalur lama karena ingin suasana yang lebih sepi.', visual: 'ep5_02_trio_old_trail', camera: 'pan' },
  { id: 3, startSec: 18.7, endSec: 28.94, text: 'Awalnya semua berjalan lancar, sampai pukul lima sore, kabut tebal mendadak turun saat kami baru melewati Pos Empat di ketinggian dua ribu delapan ratus meter.', visual: 'ep5_03_pos4_fog_drops', camera: 'push_in' },
  { id: 4, startSec: 28.94, endSec: 36.5, text: 'Suhu langsung anjlok, jarak pandang tinggal tiga meter, dan Rina sudah mulai menggigil kelelahan.', visual: 'ep5_04_rina_shivering', camera: 'close_up' },
  { id: 5, startSec: 36.5, endSec: 44.42, text: 'Saya menyarankan untuk buka tenda darurat di pinggir jalur, tapi Bagas menolak karena katanya area camp sabana tinggal setengah jam lagi.', visual: 'ep5_05_bagas_refuses', camera: 'pan' },
  { id: 6, startSec: 44.42, endSec: 50.82, text: 'Karena tidak mau berdebat di tengah dingin, kami terpaksa lanjut berjalan menembus kabut dengan mengandalkan cahaya headlamp.', visual: 'ep5_06_walk_headlamp', camera: 'pan' },
  { id: 7, startSec: 50.82, endSec: 60.52, text: 'Entah sejak kapan, pita penanda jalur di pohon-pohon mulai jarang terlihat, dan tanjakan yang kami lewati terasa jauh lebih datar dari biasanya.', visual: 'ep5_07_missing_ribbons', camera: 'push_in' },
  { id: 8, startSec: 60.52, endSec: 68.32, text: 'Tepat saat jam tangan saya menunjukkan pukul setengah tujuh malam, angin gunung yang tadinya kencang mendadak berhenti total.', visual: 'ep5_08_watch_1830_wind_stops', camera: 'close_up' },
  { id: 9, startSec: 68.32, endSec: 75.34, text: 'Hutan di sekitar kami menjadi sangat sunyi, sampai-sampai suara langkah kaki kami di atas daun kering terdengar begitu jelas.', visual: 'ep5_09_dead_silence', camera: 'wide' },
  { id: 10, startSec: 75.34, endSec: 83.1, text: 'Lalu, dari arah depan di balik kabut, terdengar suara samar yang membuat langkah saya langsung terhenti.', visual: 'ep5_10_dito_stops', camera: 'push_in' },
  { id: 11, startSec: 83.1, endSec: 89.54, text: 'Bukan suara binatang buas, melainkan suara keramaian orang banyak yang sedang mengobrol dan tawar-menawar.', visual: 'ep5_11_market_voices_fog', camera: 'dutch' },
  { id: 12, startSec: 89.54, endSec: 97.16, text: 'Makin kami dengarkan, terdengar jelas suara dentingan piring seng, langkah kaki ratusan orang, dan tawa yang bergema pelan.', visual: 'ep5_12_clinking_plates_echo', camera: 'dutch' },
  { id: 13, startSec: 97.16, endSec: 100.96, text: 'Rina langsung mencengkeram jaket saya sambil berbisik...', visual: 'ep5_13_rina_grabs_dito', camera: 'close_up' },
  { id: 14, startSec: 100.96, endSec: 107.32, text: '"Dit, di atas sini kan nggak ada warung." Saya berusaha tetap tenang dan meminta mereka putar balik,', visual: 'ep5_14_dito_turn_back', camera: 'shake' },
  { id: 15, startSec: 107.32, endSec: 111.64, text: 'karena saya langsung teringat pantangan lama soal pasar setan di gunung ini.', visual: 'ep5_15_pasar_setan_taboo', camera: 'push_in' },
  { id: 16, startSec: 111.64, endSec: 115.5, text: 'Tapi Bagas justru tertawa pelan dan menunjuk ke arah depan.', visual: 'ep5_16_bagas_laughs_points', camera: 'close_up' },
  { id: 17, startSec: 115.5, endSec: 123.4, text: 'Di kejauhan, di balik tebalnya kabut putih, tiba-tiba menyala deretan cahaya kuning hangat seperti lampu minyak dari tenda-tenda warung.', visual: 'ep5_17_yellow_lights_appear', camera: 'wide' },
  { id: 18, startSec: 123.4, endSec: 130.08, text: 'Tanpa menunggu saya, Bagas langsung melangkah maju mendekati cahaya itu sambil berkata,', visual: 'ep5_18_bagas_walks_forward', camera: 'pan' },
  { id: 19, startSec: 130.08, endSec: 133.4, text: '"Tuh kan, beneran ada warung pendaki!"', visual: 'ep5_19_bagas_warung_line', camera: 'close_up' },
  { id: 20, startSec: 133.4, endSec: 141.78, text: 'Kami belum sadar, langkah nekat Bagas malam itu justru membawa kami masuk ke tempat yang bukan milik manusia.', visual: 'ep5_20_entering_forbidden', camera: 'pull_out' },
  { id: 21, startSec: 141.78, endSec: 145.4, text: 'Apa yang sebenarnya ada di balik cahaya kuning itu?', visual: 'ep5_21_cliffhanger_glow', camera: 'push_in' },
  { id: 22, startSec: 145.4, endSec: 147.48, text: 'Tunggu kelanjutannya di Part Dua.', visual: 'ep5_22_part2_tease', camera: 'pull_out' },
];
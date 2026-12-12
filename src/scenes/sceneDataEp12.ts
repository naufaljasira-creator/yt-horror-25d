export interface SceneItemEp12 {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
  visual: string;
  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';
}

export const EP12_AUDIO_FILE = 'audio/vo_ep12.wav';
export const EP12_DURATION_SEC = 174.64;

export const sceneDataEp12: SceneItemEp12[] = [
  { id: 1, startSec: 0.0, endSec: 7.9, text: 'Bapak penjaga Basecamp terdiam sejenak, lalu meminta Ambon mengulang kembali ciri-ciri pendaki wanita bertopi rimba yang ia temui semalam.', visual: 'ep12_01_ask_desc', camera: 'wide' },
  { id: 2, startSec: 7.9, endSec: 17.98, text: 'Dengan suara bergetar, Ambon menyebutkan detail topi rimba, rambut panjang terurai, jaket marun pudar, hingga jam tangan di pergelangannya.', visual: 'ep12_02_ambon_details', camera: 'close_up' },
  { id: 3, startSec: 17.98, endSec: 27.52, text: 'Mendengar penjelasan itu, raut wajah Bapak penjaga Basecamp langsung menegang, ia beranjak menuju lemari kayu tua di sudut ruangan.', visual: 'ep12_03_walk_cabinet', camera: 'pan' },
  { id: 4, startSec: 27.52, endSec: 35.92, text: 'Ia membuka laci arsip yang berdebu dan mengeluarkan sebuah map plastik berisi selebaran lama yang kertasnya sudah menguning.', visual: 'ep12_04_open_drawer', camera: 'push_in' },
  { id: 5, startSec: 35.92, endSec: 45.72, text: 'Selebaran itu ternyata catatan kejadian bertahun-tahun lalu, tentang seorang pendaki wanita yang dilaporkan hilang di sekitar jurang Pasar Watu.', visual: 'ep12_05_old_flyer', camera: 'close_up' },
  { id: 6, startSec: 45.72, endSec: 53.28, text: 'Begitu foto di selebaran lama itu diletakkan di atas tikar, darah Ambon seketika terasa berhenti mengalir.', visual: 'ep12_06_photo_mat', camera: 'dutch' },
  { id: 7, startSec: 53.28, endSec: 61.92, text: 'Wajah, topi rimba, hingga jaket di foto lama itu persis sama dengan wanita yang mengobrol dengannya pukul setengah dua dini hari tadi.', visual: 'ep12_07_exact_match', camera: 'shake' },
  { id: 8, startSec: 61.92, endSec: 71.54, text: 'Saya pun ikut terpaku dingin, sosok yang hampir membuat saya melangkah ke jurang Pasar Watu ternyata sudah bertahun-tahun hilang di gunung ini.', visual: 'ep12_08_flashback_cliff', camera: 'push_in' },
  { id: 9, startSec: 71.54, endSec: 79.48, text: 'Bapak penjaga Basecamp lalu menjelaskan tentang kakek berusia 121 tahun yang saya temui di jalur kiri selepas Pos 2.', visual: 'ep12_09_explain_kakek', camera: 'pan' },
  { id: 10, startSec: 79.48, endSec: 87.8, text: 'Menurutnya, kakek itu adalah sosok penjaga jalur lama yang kerap menampakkan diri saat pendaki tersesat di malam Jumat Kliwon.', visual: 'ep12_10_guardian_spirit', camera: 'push_in' },
  { id: 11, startSec: 87.8, endSec: 96.3, text: 'Ubi dan singkong hangat yang berubah menjadi daun kering dan tanah hitam adalah bukti nyata bahwa makanan itu berasal dari alam sebelah.', visual: 'ep12_11_other_realm', camera: 'dutch' },
  { id: 12, startSec: 96.3, endSec: 104.98, text: 'Itulah sebabnya selama dua hari penuh, jalur Garung terasa sunyi senyap tanpa satu pun pendaki lain yang berpapasan dengan kami.', visual: 'ep12_12_empty_trail', camera: 'wide' },
  { id: 13, startSec: 104.98, endSec: 113.02, text: 'Kalau saja temanmu telat menarikmu satu langkah lagi di Pasar Watu, ceritanya pasti sudah berbeda, ujar Bapak Basecamp lirih.', visual: 'ep12_13_one_step_away', camera: 'close_up' },
  { id: 14, startSec: 113.02, endSec: 121.5, text: 'Kami berempat saling berpandangan dalam diam, menyadari betapa tipisnya batas antara selamat dan hilang selamanya di gunung.', visual: 'ep12_14_silent_realize', camera: 'wide' },
  { id: 15, startSec: 121.5, endSec: 130.9, text: 'Malam semakin larut di kaki Gunung Sumbing; setelah berpamitan dan mengucapkan terima kasih, kami bergegas meninggalkan Basecamp Garung.', visual: 'ep12_15_leave_basecamp', camera: 'pan' },
  { id: 16, startSec: 130.9, endSec: 140.74, text: 'Sepanjang perjalanan pulang menuruni lereng Wonosobo, tidak ada satu pun dari kami yang sanggup bercanda seperti saat berangkat.', visual: 'ep12_16_ride_down', camera: 'pull_out' },
  { id: 17, startSec: 140.74, endSec: 147.28, text: 'Pengalaman pendakian jalur lama via Garung tahun 2014 itu menjadi pelajaran paling membekas dalam hidup kami.', visual: 'ep12_17_lesson_learned', camera: 'wide' },
  { id: 18, startSec: 147.28, endSec: 155.62, text: 'Bahwa gunung bukan sekadar tempat menaklukkan ketinggian, melainkan ruang sunyi yang menyimpan batas-batas tak kasat mata.', visual: 'ep12_18_unseen_border', camera: 'push_in' },
  { id: 19, startSec: 155.62, endSec: 165.54, text: 'Sampai hari ini, setiap kali teringat aroma singkong bakar dan dentuman gong di Pos 3 Pestan, bulu kuduk saya masih meremang.', visual: 'ep12_19_lingering_chill', camera: 'pan' },
  { id: 20, startSec: 165.54, endSec: 174.64, text: 'Terima kasih sudah mengikuti kisah nyata pendakian Gunung Sumbing dari awal hingga akhir, sampai jumpa di cerita horor berikutnya.', visual: 'ep12_20_outro_finale', camera: 'pull_out' },
];

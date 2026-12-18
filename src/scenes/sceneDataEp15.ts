export interface SceneItemEp15 {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
  visual: string;
  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';
}

export const EP15_AUDIO_FILE = 'audio/vo_ep15.wav';
export const EP15_DURATION_SEC = 177.17;

export const sceneDataEp15: SceneItemEp15[] = [
  { id: 1, startSec: 0.0, endSec: 9.42, text: 'Setelah kejadian tiga pendaki pemakan daging mentah itu, malam itu juga kami langsung bongkar tenda dan pindah ke area camp utama yang lebih ramai.', visual: 'ep15_01_move_main_camp', camera: 'wide' },
  { id: 2, startSec: 9.42, endSec: 18.38, text: 'Kami kira dengan pindah ke tempat yang banyak tenda pendaki lain, teror pocong Ranca Upas bakal berhenti dan kami bisa tidur tenang.', visual: 'ep15_02_hope_safe', camera: 'push_in' },
  { id: 3, startSec: 18.38, endSec: 27.86, text: 'Tapi ternyata kami salah besar—masuk malam kedua, hawa dingin di sekitar tenda baru kami malah terasa jauh lebih berat dan nggak wajar.', visual: 'ep15_03_second_night_cold', camera: 'wide' },
  { id: 4, startSec: 27.86, endSec: 35.64, text: 'Tengah malam, pas sebagian besar teman udah tidur kelelahan, suara langkah kaki diseret dan ketukan pelan mulai terdengar mengelilingi tenda.', visual: 'ep15_04_tent_knocks', camera: 'shake' },
  { id: 5, startSec: 35.64, endSec: 42.08, text: 'Hendra yang masih melek langsung ngasih kode supaya kami semua diam dan nggak ada satu pun yang boleh ngintip keluar.', visual: 'ep15_05_hendra_hush', camera: 'close_up' },
  { id: 6, startSec: 42.08, endSec: 51.08, text: 'Katanya, sosok pocong bermuka gosong itu ternyata ikut pindah dan sekarang lagi berdiri diam tepat di depan resleting tenda kami.', visual: 'ep15_06_pocong_zipper', camera: 'dutch' },
  { id: 7, startSec: 51.08, endSec: 59.72, text: 'Bukan cuma itu, Dozer yang dari awal paling kalem mendadak menggigil hebat sambil mengigau pelan, seolah ada yang lagi manggil-manggil namanya dari luar.', visual: 'ep15_07_dozer_shivers', camera: 'push_in' },
  { id: 8, startSec: 59.72, endSec: 68.18, text: 'Malam kedua itu benar-benar jadi malam terpanjang buat kami—nggak ada yang berani merem sampai akhirnya suara azan subuh terdengar samar dari kejauhan.', visual: 'ep15_08_longest_night', camera: 'wide' },
  { id: 9, startSec: 68.18, endSec: 74.62, text: 'Begitu matahari pagi mulai naik, tanpa mikir panjang kami langsung bongkar tenda dan sepakat buru-buru pulang ke Bandung.', visual: 'ep15_09_pack_morning', camera: 'pan' },
  { id: 10, startSec: 74.62, endSec: 80.92, text: 'Di gerbang keluar, kami nyewa satu angkot carteran biar semua anak-anak dan barang bawaan bisa langsung turun bareng-bareng.', visual: 'ep15_10_rent_angkot', camera: 'wide' },
  { id: 11, startSec: 80.92, endSec: 90.56, text: 'Awalnya perjalanan turun dari Ranca Upas terasa lega banget, semua mulai bisa ketawa kecil lagi sambil ngerasa akhirnya lepas dari tempat terkutuk itu.', visual: 'ep15_11_brief_relief', camera: 'pan' },
  { id: 12, startSec: 90.56, endSec: 98.62, text: 'Tapi pas angkot kami melintas di jalur hutan berkabut dekat arah Kawah Putih, suasana di dalam mobil mendadak berubah hening dan dingin.', visual: 'ep15_12_kawah_putih_fog', camera: 'wide' },
  { id: 13, startSec: 98.62, endSec: 105.96, text: 'Tiba-tiba mesin angkot batuk-batuk keras, lalu mati total tepat di tikungan sepi yang kanan kirinya cuma jurang dan pohon pinus gelap.', visual: 'ep15_13_engine_dies', camera: 'shake' },
  { id: 14, startSec: 105.96, endSec: 114.22, text: 'Bapak sopir angkot langsung turun buat ngecek kap mesin sambil garuk-garuk kepala, karena sebelumnya mesin mobil itu nggak pernah bermasalah sama sekali.', visual: 'ep15_14_driver_checks', camera: 'push_in' },
  { id: 15, startSec: 114.22, endSec: 124.78, text: 'Pas kami semua lagi nunggu dengan cemas di dalam angkot, kabut tebal tiba-tiba turun nutupin kaca jendela sampai pandangan ke luar hampir putih semua.', visual: 'ep15_15_fog_windows', camera: 'wide' },
  { id: 16, startSec: 124.78, endSec: 134.08, text: 'Dari balik kabut di pinggir jalan, Hendra mendadak melotot ke arah spion luar dan bisik pelan, \'Jangan ada yang nengok ke kanan!\'', visual: 'ep15_16_dont_look_right', camera: 'close_up' },
  { id: 17, startSec: 134.08, endSec: 146.68, text: 'Gue yang penasaran nggak sengaja ngelirik sekilas ke jendela kaca—dan di luar sana, sosok pocong muka gosong itu lagi berdiri mepet banget natap lurus ke arah Dozer!', visual: 'ep15_17_pocong_window', camera: 'dutch' },
  { id: 18, startSec: 146.68, endSec: 158.12, text: 'Angkot langsung terasa berat banget kayak lagi diisi puluhan orang, sampai suspensinya amblas dan bau tanah basah menyengat masuk ke dalam kabin.', visual: 'ep15_18_heavy_angkot', camera: 'shake' },
  { id: 19, startSec: 158.12, endSec: 168.56, text: 'Bapak sopir yang ikut merinding akhirnya cuma bisa baca doa sambil maksa nyalain starter berkali-kali, sampai akhirnya mesin angkot nyala lagi dengan suara meraung.', visual: 'ep15_19_driver_prays', camera: 'push_in' },
  { id: 20, startSec: 168.56, endSec: 177.17, text: 'Kami langsung tancap gas meninggalkan Ciwidey—tanpa sadar, teror yang sebenarnya baru saja ikut pulang sampai ke rumah Dozer.', visual: 'ep15_20_follow_home', camera: 'pull_out' },
];

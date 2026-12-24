export interface SceneItemEp18 {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
  visual: string;
  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';
}

export const EP18_AUDIO_FILE = 'audio/vo_ep18.wav';
export const EP18_DURATION_SEC = 177.17;

export const sceneDataEp18: SceneItemEp18[] = [
  { id: 1, startSec: 0.0, endSec: 6.84, text: 'Sepulang dari Ranca Upas, Bapaknya Hendra langsung curiga dan mendesak Hendra mengaku barang apa yang sempat ia bawa pulang.', visual: 'ep18_01_bapak_suspect', camera: 'wide' },
  { id: 2, startSec: 6.84, endSec: 16.24, text: 'Setelah kami paksa jujur, Hendra akhirnya mengeluarkan potongan ujung tanduk rusa melengkung yang ia pungut saat mengecek pocong di luar tenda.', visual: 'ep18_02_antler_confession', camera: 'push_in' },
  { id: 3, startSec: 16.24, endSec: 24.9, text: 'Bapaknya Hendra langsung meletakkan tanduk itu di atas piring bersama secangkir kopi dan sebatang rokok kretek.', visual: 'ep18_03_plate_ritual', camera: 'wide' },
  { id: 4, startSec: 24.9, endSec: 34.14, text: 'Anehnya, tanpa ada angin sedikit pun, rokok kretek itu habis terbakar sangat cepat—dan tanduk rusa di piring itu mendadak bergerak sendiri.', visual: 'ep18_04_antler_moves', camera: 'shake' },
  { id: 5, startSec: 34.14, endSec: 41.26, text: 'Sejak malam itu teror sempat mereda, hingga delapan tahun berlalu dan kami semua sudah lulus SMA.', visual: 'ep18_05_eight_years_later', camera: 'wide' },
  { id: 6, startSec: 41.26, endSec: 51.86, text: 'Di tahun 2006, kami berenam—gue, Hendra, Dozer, Doni, Sunanto, dan Asep—mengadakan reuni camping ke salah satu gunung di Bogor.', visual: 'ep18_06_bogor_reunion', camera: 'pan' },
  { id: 7, startSec: 51.86, endSec: 58.8, text: 'Sampai di pos perkemahan siang hari, kami sengaja memilih lahan sepi di sisi kanan yang jauh dari tenda pendaki lain.', visual: 'ep18_07_secluded_camp', camera: 'push_in' },
  { id: 8, startSec: 58.8, endSec: 67.94, text: 'Malam harinya sekitar jam sepuluh, saat kami semua nongkrong di api unggun, Hendra tiba-tiba mengeluarkan sesuatu yang bikin gue geleng kepala.', visual: 'ep18_08_campfire_night', camera: 'wide' },
  { id: 9, startSec: 67.94, endSec: 76.42, text: 'Dia bawa boneka Jelangkung dari batok kelapa berbaju kain putih, lalu mengajak kami main untuk cari tahu makhluk apa saja yang ada di gunung itu.', visual: 'ep18_09_bring_jelangkung', camera: 'push_in' },
  { id: 10, startSec: 76.42, endSec: 84.66, text: 'Begitu kami berlima mulai memegangnya, boneka Jelangkung itu mendadak terasa sangat berat lalu berputar kencang dengan sendirinya.', visual: 'ep18_10_jelangkung_spins', camera: 'dutch' },
  { id: 11, startSec: 84.66, endSec: 93.02, text: 'Belum sempat kami menghentikan permainan, boneka itu terlempar keras—dan di detik yang sama, sosoknya langsung merasuki tubuh Doni!', visual: 'ep18_11_doni_possessed_hit', camera: 'shake' },
  { id: 12, startSec: 93.02, endSec: 101.76, text: 'Doni mendadak duduk bersila kaku, lalu berbicara dengan suara berat dan dingin, mengaku sebagai penunggu gunung yang murka karena tidurnya diganggu.', visual: 'ep18_12_host_angry', camera: 'dutch' },
  { id: 13, startSec: 101.76, endSec: 108.04, text: 'Ia marah besar karena sejak datang kami terus bersikap sompral dan bicara kasar di wilayahnya.', visual: 'ep18_13_sompral_blame', camera: 'push_in' },
  { id: 14, startSec: 108.04, endSec: 115.84, text: 'Dengan tatapan tajam, sosok di tubuh Doni itu mengancam keras: \'Salah satu dari kalian akan saya ambil!\'', visual: 'ep18_14_threat_take_one', camera: 'close_up' },
  { id: 15, startSec: 115.84, endSec: 120.78, text: 'Hendra langsung panik memijat jempol kaki Doni sambil membaca doa untuk mengeluarkan sosok tersebut.', visual: 'ep18_15_hendra_exorcise', camera: 'wide' },
  { id: 16, startSec: 120.78, endSec: 130.9, text: 'Tapi ada satu hal yang bikin gue curiga—Dozer yang biasanya nggak paham hal mistis, tiba-tiba ikut membantu mengeluarkan makhluk itu sampai Doni sadar.', visual: 'ep18_16_dozer_strange_help', camera: 'push_in' },
  { id: 17, startSec: 130.9, endSec: 143.76, text: 'Belum sampai lima menit Doni siuman, dari kegelapan hutan mendadak muncul seorang bapak paruh baya berpakaian desa mendekati api unggun.', visual: 'ep18_17_pak_komar_appears', camera: 'dutch' },
  { id: 18, startSec: 143.76, endSec: 153.5, text: 'Bapak yang kami sebut Pak Komar itu langsung melotot marah besar, menegur kami karena nekat memainkan hal yang tak kami pahami.', visual: 'ep18_18_pak_komar_scolds', camera: 'push_in' },
  { id: 19, startSec: 153.5, endSec: 165.84, text: 'Meski kami sudah memohon maaf, ia cuma pergi menjauh sambil tertawa sinis dan berkata, \'Tunggu aja... pasti ada kesialan yang menimpa kalian!\'', visual: 'ep18_19_sinister_laugh', camera: 'pan' },
  { id: 20, startSec: 165.84, endSec: 177.17, text: 'Malam itu juga Sunanto langsung demam panas dingin—tanpa kami sadari, ancaman penunggu gunung itu baru saja mulai menagih korbannya.', visual: 'ep18_20_sunanto_fever', camera: 'pull_out' },
];

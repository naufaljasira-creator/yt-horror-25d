export interface SceneItemEp9 {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
  visual: string;
  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';
}

export const EP9_AUDIO_FILE = 'audio/vo_ep9.wav';
export const EP9_DURATION_SEC = 175.84;

export const sceneDataEp9: SceneItemEp9[] = [
  { id: 1, startSec: 0.0, endSec: 8.48, text: 'Semakin jauh melangkah, saya baru sadar jalur ini turun ke lembahan dan tertutup ilalang rapat—jelas bukan jalur pendakian Gunung Sumbing.', visual: 'ep9_01_valley', camera: 'pull_out' },
  { id: 2, startSec: 8.48, endSec: 16.76, text: 'Jam sudah menunjukkan pukul empat sore; saya mengeluarkan golok untuk menandai batang pohon sambil menenangkan diri agar tidak panik.', visual: 'ep9_02_golok', camera: 'close_up' },
  { id: 3, startSec: 16.76, endSec: 26.46, text: 'Saya mengecek ransel—logistik, kompor, dan gas masih aman untuk bertahan dua hari, tapi saya harus segera naik ke atas punggungan sebelum gelap.', visual: 'ep9_03_backpack', camera: 'push_in' },
  { id: 4, startSec: 26.46, endSec: 34.96, text: 'Langkah saya mentok di sebuah batu besar di bawah tebing curam, namun dari arah atas samar-samar terdengar suara ramai seperti area perkemahan.', visual: 'ep9_04_boulder', camera: 'wide' },
  { id: 5, startSec: 34.96, endSec: 44.18, text: 'Saya langsung meniup peluit darurat SOS sekuat tenaga, dan syukurlah, dari atas punggungan terdengar balasan peluit yang saya kenal milik Ambon.', visual: 'ep9_05_whistle', camera: 'pan' },
  { id: 6, startSec: 44.18, endSec: 52.7, text: 'Dengan bantuan tali webbing sepuluh meter yang diikat ke pohon, saya merayap naik menyusuri tebing miring hingga akhirnya sampai di atas.', visual: 'ep9_06_climb', camera: 'push_in' },
  { id: 7, startSec: 52.7, endSec: 59.98, text: 'Begitu bertemu, Ambon langsung memeluk saya sambil menangis—lalu melontarkan kalimat yang membuat bulu kuduk saya berdiri.', visual: 'ep9_07_meet_ambon', camera: 'close_up' },
  { id: 8, startSec: 59.98, endSec: 67.72, text: 'Bukannya tadi jam setengah empat lo udah nyampe sini, Mang? Lo sendiri yang bilang mau cari tempat camp ke arah Pasar Watu, kata Ambon heran.', visual: 'ep9_08_ambon_shocked', camera: 'pan' },
  { id: 9, startSec: 67.72, endSec: 75.58, text: 'Saya terdiam dingin; di jam yang sama, saya masih terjebak di bawah lembahan bersama kakek berusia 121 tahun itu.', visual: 'ep9_09_chilled', camera: 'dutch' },
  { id: 10, startSec: 75.58, endSec: 83.34, text: 'Menjelang magrib kami mendirikan tenda di Pos 3 Pestan, melapisinya dengan flysheet sehingga ruang pandang ke luar menjadi sempit.', visual: 'ep9_10_pitch_tent', camera: 'wide' },
  { id: 11, startSec: 83.34, endSec: 91.26, text: 'Malamnya, saat Arif dan Engkoh sudah tertidur pulas, saya asyik memasak di mulut tenda sementara Ambon merokok di sebelah saya.', visual: 'ep9_11_cooking', camera: 'close_up' },
  { id: 12, startSec: 91.26, endSec: 102.28, text: 'Tiba-tiba Ambon menegang dan berteriak panik, Tutup! Tutup! Tutup! menyuruh saya segera menutup pintu tenda tanpa mau menjelaskan apa yang ia lihat.', visual: 'ep9_12_tutup_tenda', camera: 'shake' },
  { id: 13, startSec: 102.28, endSec: 110.98, text: 'Karena pengap asap rokok, pintu tenda sempat kami buka sedikit lagi—dan untuk kedua hingga ketiga kalinya, Ambon kembali histeris menyuruh tenda ditutup rapat.', visual: 'ep9_13_open_again', camera: 'push_in' },
  { id: 14, startSec: 110.98, endSec: 118.64, text: 'Sambil menenangkan suasana, saya mengeluarkan kresek hitam pemberian kakek tadi dan menceritakan pertemuan aneh saya di jalur kiri.', visual: 'ep9_14_kresek_talk', camera: 'pan' },
  { id: 15, startSec: 118.64, endSec: 131.14, text: 'Tepat sekitar pukul sepuluh malam, obrolan kami terhenti mendadak oleh suara dentuman gong yang berat: deng... gong... deng...', visual: 'ep9_15_gong', camera: 'dutch' },
  { id: 16, startSec: 131.14, endSec: 140.56, text: 'Suara gamelan itu bergerak perlahan dari bawah, melintas tepat di depan tenda kami, lalu semakin ramai naik menuju arah Pasar Watu.', visual: 'ep9_16_gamelan_pass', camera: 'pan' },
  { id: 17, startSec: 140.56, endSec: 149.14, text: 'Setelah suara gamelan menghilang, saya rebahan menempel di dinding tenda sebelah kiri, sementara Ambon pamit keluar sebentar untuk buang air kecil.', visual: 'ep9_17_lying_down', camera: 'close_up' },
  { id: 18, startSec: 149.14, endSec: 158.64, text: 'Begitu langkah sendal Ambon menjauh, saya merasakan punggung saya seperti disenderi sesuatu yang berat dari balik kain tenda—padahal tidak ada angin sama sekali.', visual: 'ep9_18_tent_wall', camera: 'shake' },
  { id: 19, startSec: 158.64, endSec: 167.54, text: 'Belum sempat tenang, saat Ambon menyetel musik pelan di depan tenda, tiba-tiba terdengar suara gemuruh keras seperti pohon raksasa tumbang tepat di belakang kami.', visual: 'ep9_19_tree_fall', camera: 'shake' },
  { id: 20, startSec: 167.54, endSec: 175.84, text: 'Kami saling berpandangan dengan wajah pucat—karena saya tahu persis, di belakang tenda kami sama sekali tidak ada pohon besar... dan malam ini belum berakhir.', visual: 'ep9_20_cliffhanger', camera: 'pull_out' },
];

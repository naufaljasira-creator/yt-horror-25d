export interface SceneItemEp7 {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
  visual: string;
  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';
}

export const EP7_AUDIO_FILE = 'audio/vo_ep7.wav';
export const EP7_DURATION_SEC = 138.43;

export const sceneDataEp7: SceneItemEp7[] = [
  { id: 1, startSec: 0.0, endSec: 5.6, text: 'Kami masih terduduk lemas di tengah jalur yang gelap, napas memburu, memastikan tenda-tenda itu benar-benar sudah hilang.', visual: 'ep7_01_sit_shock', camera: 'wide' },
  { id: 2, startSec: 5.6, endSec: 11.36, text: 'Saya meraba pergelangan tangan yang terasa ringan, jam tangan saya benar-benar sudah tidak ada di sana.', visual: 'ep7_02_empty_wrist', camera: 'close_up' },
  { id: 3, startSec: 11.36, endSec: 17.14, text: 'Tanpa banyak bicara, saya mengajak Rina dan Bagas segera bangkit dan turun menyusuri jalur secepat mungkin.', visual: 'ep7_03_stand_descend', camera: 'pan' },
  { id: 4, startSec: 17.14, endSec: 24.3, text: 'Sepanjang perjalanan turun menembus kabut dini hari, Bagas berjalan paling belakang dengan langkah kaku dan tatapan kosong.', visual: 'ep7_04_bagas_stiff', camera: 'pan' },
  { id: 5, startSec: 24.3, endSec: 29.82, text: 'Rina sempat menoleh ke belakang, dan merasa seperti ada bayangan bungkuk yang ikut berjalan di kejauhan.', visual: 'ep7_05_rina_shadow', camera: 'dutch' },
  { id: 6, startSec: 29.82, endSec: 36.26, text: 'Anehnya, bau harum melati bercampur tanah basah itu tidak pernah benar-benar hilang dari sekitar kami.', visual: 'ep7_06_jasmine_smell', camera: 'push_in' },
  { id: 7, startSec: 36.26, endSec: 42.08, text: 'Menjelang subuh, lampu-lampu Basecamp akhirnya terlihat di bawah sana, membuat saya dan Rina menghela napas lega.', visual: 'ep7_07_basecamp_lights', camera: 'wide' },
  { id: 8, startSec: 42.08, endSec: 47.38, text: 'Kami tiba di teras Basecamp yang dingin, disambut seorang bapak penjaga pos yang sedang menyeduh kopi.', visual: 'ep7_08_arrive_porch', camera: 'pan' },
  { id: 9, startSec: 47.38, endSec: 54.02, text: 'Melihat wajah kami yang pucat pasi, penjaga Basecamp langsung bertanya pelan, Kalian lewat jalur lama, ya?', visual: 'ep7_09_caretaker_asks', camera: 'close_up' },
  { id: 10, startSec: 54.02, endSec: 61.08, text: 'Saya mengangguk lemas dan menceritakan semuanya, tentang pasar di tengah kabut, dan jam tangan yang saya lempar sebagai ganti.', visual: 'ep7_10_dito_explains', camera: 'pan' },
  { id: 11, startSec: 61.08, endSec: 64.94, text: 'Raut wajah penjaga Basecamp mendadak berubah tegang begitu mendengar cerita saya.', visual: 'ep7_11_caretaker_tense', camera: 'push_in' },
  { id: 12, startSec: 64.94, endSec: 73.7, text: 'Bagus kamu sudah bayar, katanya pelan, tapi, nggak ada satu pun dari kalian yang sempat bawa barang dari sana, kan?', visual: 'ep7_12_did_you_take', camera: 'close_up' },
  { id: 13, startSec: 73.7, endSec: 79.64, text: 'Saya dan Rina langsung menggeleng cepat, lalu menoleh bersamaan ke arah Bagas yang sejak tadi hanya diam.', visual: 'ep7_13_look_at_bagas', camera: 'pan' },
  { id: 14, startSec: 79.64, endSec: 86.1, text: 'Di bawah cahaya lampu teras, Bagas perlahan menunduk dan merogoh saku jaket oranyenya dengan tangan gemetar.', visual: 'ep7_14_bagas_pocket', camera: 'close_up' },
  { id: 15, startSec: 86.1, endSec: 94.12, text: 'Ia mengeluarkan bungkusan yang sempat ia ambil di warung tadi, namun di pagi hari, isinya hanyalah segenggam tanah basah dan daun kering.', visual: 'ep7_15_dirt_leaf', camera: 'push_in' },
  { id: 16, startSec: 94.12, endSec: 100.7, text: 'Belum sempat kami bicara, sebuah benda berat jatuh dari dalam tas saya ke lantai kayu Basecamp.', visual: 'ep7_16_watch_drops', camera: 'shake' },
  { id: 17, startSec: 100.7, endSec: 107.18, text: 'Itu adalah jam tangan saya, penuh lumpur, kacanya retak, dan jarumnya berhenti tepat di angka 18:30.', visual: 'ep7_17_cracked_watch', camera: 'push_in' },
  { id: 18, startSec: 107.18, endSec: 117.48, text: 'Penjaga Basecamp terdiam ngeri, lalu berbisik, Kalau barang penggantinya dikembalikan, berarti transaksi kalian ditolak.', visual: 'ep7_18_rejected', camera: 'dutch' },
  { id: 19, startSec: 117.48, endSec: 128.48, text: 'Tepat saat itu, dari arah jalur hutan yang masih berkabut di belakang Basecamp, suara keramaian pasar kembali terdengar samar.', visual: 'ep7_19_market_returns', camera: 'wide' },
  { id: 20, startSec: 128.48, endSec: 138.43, text: 'Dan di balik pepohonan, sepasang mata hitam pekat menatap lurus ke arah kami, menunggu kami kembali melunasi utang malam itu.', visual: 'ep7_20_eyes_trees', camera: 'push_in' },
];

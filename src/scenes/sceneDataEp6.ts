export interface SceneItemEp6 {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
  visual: string;
  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';
}

export const EP6_AUDIO_FILE = 'audio/vo_ep6.wav';
export const EP6_DURATION_SEC = 157.91;

export const sceneDataEp6: SceneItemEp6[] = [
  { id: 1, startSec: 0.0, endSec: 5.76, text: 'Bau harum melati bercampur tanah basah yang menyengat tiba-tiba menusuk hidung saya begitu kami melangkah mendekat.', visual: 'ep6_01_entrance', camera: 'push_in' },
  { id: 2, startSec: 5.76, endSec: 15.72, text: 'Di sekeliling kami, puluhan orang hilir mudik dengan pakaian lusuh dan kepala tertunduk, bertransaksi dalam kegelapan tanpa ada suara yang wajar.', visual: 'ep6_02_crowd', camera: 'pan' },
  { id: 3, startSec: 15.72, endSec: 22.06, text: 'Bagas tanpa ragu langsung menghampiri salah satu lapak yang menjajakan makanan hangat di bawah temaram lampu minyak.', visual: 'ep6_03_warung_approach', camera: 'pan' },
  { id: 4, startSec: 22.06, endSec: 29.52, text: 'Mas, kopi hitam tiga sama gorengannya ya, kata Bagas kepada si penjual yang hanya diam tanpa mendongak sedikit pun.', visual: 'ep6_04_bagas_orders', camera: 'close_up' },
  { id: 5, startSec: 29.52, endSec: 37.74, text: 'Saya perhatikan tangan si penjual saat menyodorkan gelas seng, kulitnya pucat luar biasa, dan gerakannya terasa sangat kaku.', visual: 'ep6_05_tin_mug', camera: 'push_in' },
  { id: 6, startSec: 37.74, endSec: 46.66, text: 'Saat Bagas merogoh dompet untuk membayar dengan uang kertas, penjual itu menggeleng lambat, lalu menunjuk ke arah tanah.', visual: 'ep6_06_money_rejected', camera: 'pan' },
  { id: 7, startSec: 46.66, endSec: 53.38, text: 'Uang ini tidak laku di sini, Mas, bisik seorang nenek yang tiba-tiba ada di sebelah Rina, membuat kami semua tersentak.', visual: 'ep6_07_nenek_appears', camera: 'shake' },
  { id: 8, startSec: 53.38, endSec: 63.04, text: 'Nenek itu menatap kami dengan mata yang seolah tidak memiliki bagian putih, lalu berkata, Bayar pakai daun, atau barang milik kalian.', visual: 'ep6_08_nenek_closeup', camera: 'push_in' },
  { id: 9, startSec: 63.04, endSec: 68.8, text: 'Menyadari ada yang tidak beres, saya langsung menarik paksa tangan Bagas dan Rina untuk segera mundur.', visual: 'ep6_09_dito_pulls_back', camera: 'shake' },
  { id: 10, startSec: 68.8, endSec: 76.46, text: 'Tapi begitu kami berbalik, jalan setapak yang tadi kami lewati sudah hilang, tertutup rapat oleh barisan pohon tua dan kabut hitam.', visual: 'ep6_10_deadend', camera: 'wide' },
  { id: 11, startSec: 76.46, endSec: 88.38, text: 'Suasana pasar yang tadinya ramai mendadak sunyi senyap. Semua orang di sana berhenti beraktivitas, lalu perlahan membalikkan tubuh, menatap kami tanpa bersuara.', visual: 'ep6_11_crowd_turns', camera: 'dutch' },
  { id: 12, startSec: 88.38, endSec: 96.46, text: 'Wajah-wajah mereka hancur, pucat, dan beberapa di antaranya bahkan tidak memiliki bentuk yang utuh di bawah temaram lampu minyak.', visual: 'ep6_12_ghosts_stare', camera: 'push_in' },
  { id: 13, startSec: 96.46, endSec: 104.96, text: 'Dit, gimana ini? Kita terjebak, suara Rina bergetar hebat, sementara Bagas hanya bisa terpaku dengan wajah yang mulai pucat.', visual: 'ep6_13_rina_panics', camera: 'close_up' },
  { id: 14, startSec: 104.96, endSec: 111.82, text: 'Saya mencoba mengingat kembali semua mitos dan pantangan yang pernah saya dengar tentang tempat ini.', visual: 'ep6_14_remember_myth', camera: 'push_in' },
  { id: 15, startSec: 111.82, endSec: 122.16, text: 'Satu-satunya cara untuk keluar dari transaksi gaib ini adalah dengan meninggalkan barang berharga sebagai pengganti apa yang sudah ditawarkan.', visual: 'ep6_15_rule_sacrifice', camera: 'dutch' },
  { id: 16, startSec: 122.16, endSec: 128.74, text: 'Dengan tangan gemetar, saya merogoh tas dan mengeluarkan satu-satunya barang paling berharga yang saya bawa malam itu.', visual: 'ep6_16_reach_bag', camera: 'close_up' },
  { id: 17, startSec: 128.74, endSec: 136.78, text: 'Saya melemparkan jam tangan saya ke tanah sambil berbisik, Kami tidak berniat buruk, ini sebagai penggantinya, biarkan kami pergi.', visual: 'ep6_17_watch_ground', camera: 'push_in' },
  { id: 18, startSec: 136.78, endSec: 143.94, text: 'Tepat saat jam itu menyentuh tanah, hembusan angin dingin yang sangat kencang menerpa kami, membuat mata kami terpejam.', visual: 'ep6_18_wind_blast', camera: 'shake' },
  { id: 19, startSec: 143.94, endSec: 151.3, text: 'Dan ketika saya membuka mata kembali, semua cahaya, tenda, dan ratusan orang itu telah lenyap tanpa bekas.', visual: 'ep6_19_market_gone', camera: 'wide' },
  { id: 20, startSec: 151.3, endSec: 157.91, text: 'Kami terduduk di tengah kegelapan hutan yang dingin dan sunyi. Tapi, apakah teror ini benar-benar sudah berakhir?', visual: 'ep6_20_ending_sit', camera: 'pull_out' },
];

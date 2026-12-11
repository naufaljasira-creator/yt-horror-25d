export interface SceneItemEp11 {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
  visual: string;
  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';
}

export const EP11_AUDIO_FILE = 'audio/vo_ep11.wav';
export const EP11_DURATION_SEC = 153.66;

export const sceneDataEp11: SceneItemEp11[] = [
  { id: 1, startSec: 0.0, endSec: 4.66, text: 'Setelah kejadian mengerikan di bibir jurang Pasar Watu itu, nyali kami benar-benar runtuh.', visual: 'ep11_01_shaken', camera: 'wide' },
  { id: 2, startSec: 4.66, endSec: 13.44, text: 'Begitu langit mulai terang oleh cahaya fajar pucat, kami memutuskan tidak berlama-lama di atas dan langsung bergegas turun kembali ke Pos 3 Pestan.', visual: 'ep11_02_descend_dawn', camera: 'pan' },
  { id: 3, startSec: 13.44, endSec: 19.46, text: 'Sesampainya di tenda, suasana pagi yang seharusnya hangat justru terasa dingin dan mencekam.', visual: 'ep11_03_pos3_cold', camera: 'wide' },
  { id: 4, startSec: 19.46, endSec: 26.78, text: 'Tanpa banyak bicara, kami langsung membongkar tenda dan merapikan semua barang secepat mungkin untuk segera turun ke Basecamp.', visual: 'ep11_04_pack_fast', camera: 'push_in' },
  { id: 5, startSec: 26.78, endSec: 35.14, text: 'Namun saat saya hendak mengangkat ransel, mata saya tertuju pada sebuah tongkat kayu tua yang tergeletak persis di samping pintu tenda.', visual: 'ep11_05_see_stick', camera: 'close_up' },
  { id: 6, startSec: 35.14, endSec: 44.18, text: 'Tongkat itu jelas bukan milik kami berempat, di bagian pegangannya terdapat ukiran simbol bintang yang tampak sangat rapi sekaligus janggal.', visual: 'ep11_06_star_carving', camera: 'dutch' },
  { id: 7, startSec: 44.18, endSec: 51.38, text: 'Bulu kuduk saya kembali meremang; saya memilih membiarkan tongkat itu di sana dan menyuruh teman-teman segera berjalan turun.', visual: 'ep11_07_leave_stick', camera: 'pull_out' },
  { id: 8, startSec: 51.38, endSec: 58.7, text: 'Sepanjang perjalanan turun melewati Pos 2 hingga batas hutan, tidak ada satu pun dari kami yang berani menoleh ke belakang.', visual: 'ep11_08_walk_down', camera: 'pan' },
  { id: 9, startSec: 58.7, endSec: 68.46, text: 'Anehnya, selama hampir dua hari di gunung ini, kami sama sekali tidak berpapasan dengan satu pun pendaki lain, seolah Gunung Sumbing benar-benar kosong.', visual: 'ep11_09_empty_mountain', camera: 'wide' },
  { id: 10, startSec: 68.46, endSec: 74.26, text: 'Menjelang sore, kami akhirnya tiba kembali di Basecamp Garung dengan tubuh lemas dan napas tersengal.', visual: 'ep11_10_arrive_basecamp', camera: 'wide' },
  { id: 11, startSec: 74.26, endSec: 79.7, text: 'Bapak penjaga Basecamp yang melihat kami datang langsung menyambut dengan tatapan heran dan sedikit lega.', visual: 'ep11_11_caretaker_greet', camera: 'pan' },
  { id: 12, startSec: 79.7, endSec: 87.08, text: 'Sambil duduk meluruskan kaki dan menyeruput teh hangat, saya mulai menceritakan seluruh kejadian aneh yang kami alami sejak semalam.', visual: 'ep11_12_tell_story', camera: 'close_up' },
  { id: 13, startSec: 87.08, endSec: 95.62, text: 'Wajah Bapak penjaga Basecamp seketika berubah serius begitu saya menyebut jalur kiri selepas Pos 2 dan pertemuan dengan kakek berusia 121 tahun.', visual: 'ep11_13_caretaker_grave', camera: 'push_in' },
  { id: 14, startSec: 95.62, endSec: 103.14, text: 'Ia terdiam sejenak, lalu bertanya dengan suara pelan, Mas, kakek itu tadi sempat menitipkan sesuatu?', visual: 'ep11_14_ask_gift', camera: 'close_up' },
  { id: 15, startSec: 103.14, endSec: 110.5, text: 'Dengan tangan sedikit gemetar, saya langsung merogoh ransel dan mengeluarkan kresek hitam pemberian sang kakek ke atas tikar.', visual: 'ep11_15_pull_kresek', camera: 'push_in' },
  { id: 16, startSec: 110.5, endSec: 117.6, text: 'Padahal semalam, di dalam kresek itu jelas-jelas berisi ubi dan singkong bakar yang masih hangat dan mengepul asap.', visual: 'ep11_16_remember_food', camera: 'pan' },
  { id: 17, startSec: 117.6, endSec: 126.94, text: 'Namun begitu ikatan kresek hitam itu saya buka di hadapan mereka semua, kami berempat langsung terlonjak kaget hingga mundur menjauh.', visual: 'ep11_17_open_shock', camera: 'shake' },
  { id: 18, startSec: 126.94, endSec: 137.26, text: 'Di dalam kresek itu sama sekali tidak ada ubi atau singkong, melainkan hanya tumpukan daun kering, ranting lapuk, dan gumpalan tanah hitam yang berbau lembap.', visual: 'ep11_18_leaves_soil', camera: 'dutch' },
  { id: 19, startSec: 137.26, endSec: 144.22, text: 'Bapak penjaga Basecamp langsung beristighfar pelan, menatap saya dan Ambon bergantian dengan raut wajah penuh kekhawatiran.', visual: 'ep11_19_istighfar', camera: 'close_up' },
  { id: 20, startSec: 144.22, endSec: 153.66, text: 'Kalian beruntung bisa turun dengan selamat, ucapnya lirih, tapi ada satu hal lagi tentang pendaki wanita bertopi rimba itu yang harus kalian tahu.', visual: 'ep11_20_cliffhanger', camera: 'pull_out' },
];

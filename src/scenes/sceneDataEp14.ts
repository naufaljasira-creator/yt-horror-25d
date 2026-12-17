export interface SceneItemEp14 {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
  visual: string;
  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';
}

export const EP14_AUDIO_FILE = 'audio/vo_ep14.wav';
export const EP14_DURATION_SEC = 172.75;

export const sceneDataEp14: SceneItemEp14[] = [
  { id: 1, startSec: 0.0, endSec: 8.04, text: 'Habis Doni pingsan karena kerasukan tadi, suasana camp langsung berubah mencekam, bahkan beberapa teman udah nangis minta pulang tengah malam.', visual: 'ep14_01_tense_camp', camera: 'wide' },
  { id: 2, startSec: 8.04, endSec: 18.68, text: 'Karena kopi dan rokok kebetulan habis, gue, Willy, sama Jejen mutusin jalan ke warung buat belanja sekalian nenangin pikiran.', visual: 'ep14_02_go_warung', camera: 'pan' },
  { id: 3, startSec: 18.68, endSec: 25.78, text: 'Anehnya, baru aja kami bilang nge-camp di ujung dekat penangkaran rusa, Bapak warung langsung kelihatan paham dan nyeletuk kalau tempat itu emang serem.', visual: 'ep14_03_warung_knows', camera: 'push_in' },
  { id: 4, startSec: 25.78, endSec: 36.86, text: 'Si Bapak cuma wanti-wanti satu hal: selama di situ jangan sompral, jaga sikap, dan jaga omongan, padahal gue sebenernya pengen cerita soal pocong tadi tapi nggak jadi.', visual: 'ep14_04_warung_warn', camera: 'close_up' },
  { id: 5, startSec: 36.86, endSec: 45.3, text: 'Balik ke tenda sekitar jam sebelas malam, kami malah ngelakuin kesalahan klasik: nongkrong di api unggun sambil ngobrolin hal-hal horor lagi.', visual: 'ep14_05_bonfire_talk', camera: 'wide' },
  { id: 6, startSec: 45.3, endSec: 53.32, text: 'Hendra bahkan sempat iseng ngajak main jelangkung, untung kami semua langsung nolak keras karena kejadian barusan aja masih bikin trauma.', visual: 'ep14_06_jelangkung', camera: 'push_in' },
  { id: 7, startSec: 53.32, endSec: 62.16, text: 'Eh, belum kelar ngobrol, Hendra mendadak bisik kalau pocongnya balik lagi di balik pohon, otomatis gue yang duduk paling belakang langsung ngelangkahin semua orang ke tengah!', visual: 'ep14_07_pocong_back', camera: 'shake' },
  { id: 8, startSec: 62.16, endSec: 72.0, text: 'Pas gue lirik sebentar, sosoknya beneran ada lagi di balik pohon dengan kain putih nutupin mukanya, sampai kami semua panik dan milih masuk ke satu tenda besar.', visual: 'ep14_08_pocong_covered', camera: 'dutch' },
  { id: 9, startSec: 72.0, endSec: 79.7, text: 'Di dalam tenda yang hening dan tegang itu, si Willy malah iseng nyalain senter dari bawah bikin bayangan lucu-lucuan di dinding tenda.', visual: 'ep14_09_tent_flashlight', camera: 'wide' },
  { id: 10, startSec: 79.7, endSec: 90.64, text: 'Tiba-tiba di antara bayangan tangan Willy, muncul bayangan sosok pocong asli persis di luar kain tenda, untung pas Hendra keluar baca doa, sosok itu langsung lenyap.', visual: 'ep14_10_tent_shadow', camera: 'shake' },
  { id: 11, startSec: 90.64, endSec: 96.76, text: 'Merasa udah nggak beres, jam setengah satu malam kami mutusin lapor ke pos penjagaan buat minta bantuan petugas.', visual: 'ep14_11_decide_report', camera: 'push_in' },
  { id: 12, startSec: 96.76, endSec: 104.02, text: 'Pas lagi rundingan di luar, tiba-tiba lewat tiga orang berpakaian pendaki turun dari arah atas menyeberangi sungai kecil dekat tenda kami.', visual: 'ep14_12_strangers_stream', camera: 'pan' },
  { id: 13, startSec: 104.02, endSec: 113.2, text: 'Mereka langsung ikut duduk santai di api unggun sambil ngopi, terus sempat nyeletuk pelan, Kenapa camping di sini? Di sini mah serem.', visual: 'ep14_13_strangers_sit', camera: 'wide' },
  { id: 14, startSec: 113.2, endSec: 123.68, text: 'Gue, Hendra, Sunanto, sama Jejen akhirnya berangkat lapor ke pos, sementara tiga teman kami tetap nongkrong di api unggun nemenin tiga pendaki asing itu.', visual: 'ep14_14_leave_to_post', camera: 'push_in' },
  { id: 15, startSec: 123.68, endSec: 131.54, text: 'Begitu kami ceritain soal gangguan pocong, Bapak petugas pos paruh baya itu langsung kaget dan ngajak kami balik ngecek ke tenda.', visual: 'ep14_15_guard_post', camera: 'pan' },
  { id: 16, startSec: 131.54, endSec: 139.34, text: 'Tapi pas kami sampai di lokasi, tiga pendaki yang tadi ngopi di api unggun udah lenyap entah ke mana.', visual: 'ep14_16_strangers_gone', camera: 'wide' },
  { id: 17, startSec: 139.34, endSec: 145.58, text: 'Sementara tiga teman kami yang tadi jagain api unggun cuma duduk bengong dengan tatapan kosong kayak orang linglung.', visual: 'ep14_17_friends_frozen', camera: 'push_in' },
  { id: 18, startSec: 145.58, endSec: 156.04, text: 'Begitu gue tepuk bahunya, mereka langsung teriak gemetar, katanya, tiga pendaki tadi ngeluarin daging kijang mentah yang masih berdarah dari ranselnya.', visual: 'ep14_18_raw_meat_insert', camera: 'shake' },
  { id: 19, startSec: 156.04, endSec: 162.66, text: 'Tanpa dibakar atau dimasak sedikit pun, ketiga sosok itu langsung melahap daging mentah berdarah itu tepat di depan mata mereka!', visual: 'ep14_19_eating_meat', camera: 'dutch' },
  { id: 20, startSec: 162.66, endSec: 172.75, text: 'Malam itu juga petugas pos langsung nyuruh kami bongkar tenda dan pindah ke area camp ramai, tapi ternyata, terornya nggak mau lepas gitu aja.', visual: 'ep14_20_move_camp', camera: 'pull_out' },
];

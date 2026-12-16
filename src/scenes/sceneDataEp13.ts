export interface SceneItemEp13 {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
  visual: string;
  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';
}

export const EP13_AUDIO_FILE = 'audio/vo_ep13.wav';
export const EP13_DURATION_SEC = 173.4;

export const sceneDataEp13: SceneItemEp13[] = [
  { id: 1, startSec: 0.0, endSec: 9.04, text: 'Tahun 1998, gue bareng 18 teman sekelas SMP berangkat ke Ranca Upas buat camping perpisahan selama tiga hari dua malam.', visual: 'ep13_01_camp_1998', camera: 'wide' },
  { id: 2, startSec: 9.04, endSec: 17.24, text: 'Waktu itu belum ada HP kayak sekarang, jadi kami beneran cuma modal tenda pinjaman sekolah, kopi, sama radio kecil buat hiburan.', visual: 'ep13_02_no_phones', camera: 'push_in' },
  { id: 3, startSec: 17.24, endSec: 27.8, text: 'Bareng sobat gue, Hendra, Doni, Sunanto, Jejen, sama Dozer, kami milih spot paling ujung yang sepi banget, sekitar dua puluh menit dari area camp utama.', visual: 'ep13_03_secluded_spot', camera: 'pan' },
  { id: 4, startSec: 27.8, endSec: 37.06, text: 'Tempatnya emang asyik parah: di sampingnya ada sungai kecil berair bening, dua pohon besar berhadapan, dan langsung mepet pagar penangkaran rusa.', visual: 'ep13_04_stream_trees', camera: 'wide' },
  { id: 5, startSec: 37.06, endSec: 44.16, text: 'Sorenya, pas lagi santai ngopi, si Sunanto iseng bercanda niru-niru suara rusa sampai rusanya berdiri melongok dari balik rumput.', visual: 'ep13_05_tease_deer', camera: 'pan' },
  { id: 6, startSec: 44.16, endSec: 53.74, text: 'Eh, si Doni malah ikut-ikutan iseng, dia ngelempar batu persis kena kepala rusa itu, dan waktu itu kami cuma ketawa-ketawa aja tanpa mikir panjang.', visual: 'ep13_06_throw_stone', camera: 'shake' },
  { id: 7, startSec: 53.74, endSec: 63.32, text: 'Masuk malam Jumat sekitar jam delapan, kami semua duduk melingkari api unggun sambil dengerin acara horor legendaris di radio, Nightmare Side.', visual: 'ep13_07_nightmare_side', camera: 'wide' },
  { id: 8, startSec: 63.32, endSec: 73.3, text: 'Nah, di sini mulai aneh, cerita di radio malam itu kebetulan banget ngambil lokasi di Ranca Upas, persis di spot sungai kecil dengan dua pohon besar.', visual: 'ep13_08_radio_match', camera: 'close_up' },
  { id: 9, startSec: 73.3, endSec: 81.1, text: 'Pas penyiarnya bilang si pocong turun dari atas pohon ke belakang tenda, tiba-tiba radio di depan kami kelempar sendiri mengarah ke belakang tenda!', visual: 'ep13_09_radio_thrown', camera: 'shake' },
  { id: 10, startSec: 81.1, endSec: 88.82, text: 'Hendra yang emang indigo sejak lahir langsung nyeletuk, Pocong! dan waktu Doni disuruh ngecek keliling tenda, bulu kuduk gue langsung merinding parah.', visual: 'ep13_10_hendra_spots', camera: 'push_in' },
  { id: 11, startSec: 88.82, endSec: 97.14, text: 'Di belakang punggung Doni, gue lihat jelas ada sosok pocong bermuka hitam gosong kayak kebakar ikut ngikutin persis setiap dia muter badan.', visual: 'ep13_11_burnt_pocong', camera: 'dutch' },
  { id: 12, startSec: 97.14, endSec: 103.9, text: 'Kami semua langsung panik masuk tenda, tapi karena masih nekat pengen nongkrong, sebagian dari kami keluar lagi ke api unggun.', visual: 'ep13_12_bonfire_again', camera: 'wide' },
  { id: 13, startSec: 103.9, endSec: 114.58, text: 'Nggak lama, terdengar suara rusa ribut dari arah penangkaran, pas kami nengok, di sana berdiri sosok pocong raksasa setinggi truk yang diberdirikan!', visual: 'ep13_13_giant_pocong', camera: 'push_in' },
  { id: 14, startSec: 114.58, endSec: 123.56, text: 'Lebih gila lagi, persis di sebelah pocong raksasa itu berdiri seekor rusa yang diam mematung sambil natap kami dengan kedua mata menyala merah.', visual: 'ep13_14_red_eye_deer', camera: 'dutch' },
  { id: 15, startSec: 123.56, endSec: 133.78, text: 'Dalam sekejap, pocong raksasa itu melompat ke atas pohon besar dan ukurannya langsung menyusut normal, sementara rusanya ikut naik ngegantiin posisinya.', visual: 'ep13_15_jump_to_tree', camera: 'pan' },
  { id: 16, startSec: 133.78, endSec: 143.72, text: 'Hendra yang emang nyalinya gede malah nantangin pakai bahasa Sunda, Kalau berani turun sini! dan beneran aja, sosok itu langsung melayang turun berasap.', visual: 'ep13_16_hendra_dares', camera: 'push_in' },
  { id: 17, startSec: 143.72, endSec: 149.76, text: 'Bukannya nyerang Hendra, asap sosok itu malah langsung masuk ke tubuh Doni yang berdiri tepat di sebelahnya.', visual: 'ep13_17_enter_doni', camera: 'shake' },
  { id: 18, startSec: 149.76, endSec: 158.56, text: 'Doni mendadak mematung, lalu melabrak Hendra dengan suara sesak parau, Mau ngapain kamu?! Binatang saya digimanain sama kamu?!', visual: 'ep13_18_doni_confronts', camera: 'dutch' },
  { id: 19, startSec: 158.56, endSec: 163.04, text: 'Hendra buru-buru baca doa sebisanya sampai sosok itu keluar dan Doni langsung jatuh kepentok tanah.', visual: 'ep13_19_hendra_prays', camera: 'close_up' },
  { id: 20, startSec: 163.04, endSec: 173.4, text: 'Kami kira teror malam Jumat di Ranca Upas itu bakal berhenti di situ, padahal baru beberapa jam, tamu tengah malam yang jauh lebih gila udah nunggu di api unggun.', visual: 'ep13_20_cliffhanger', camera: 'pull_out' },
];

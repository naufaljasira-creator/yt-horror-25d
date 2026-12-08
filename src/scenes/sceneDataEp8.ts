export interface SceneItemEp8 {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
  visual: string;
  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';
}

export const EP8_AUDIO_FILE = 'audio/vo_ep8.wav';
export const EP8_DURATION_SEC = 174.95;

export const sceneDataEp8: SceneItemEp8[] = [
  { id: 1, startSec: 0.0, endSec: 11.14, text: 'Tahun 2014 saat liburan semester, saya bersama sahabat saya Ambon, serta dua pendaki pemula, Arif dan Engkoh, memutuskan mendaki Gunung Sumbing via Garung jalur lama.', visual: 'ep8_01_intro_garung', camera: 'wide' },
  { id: 2, startSec: 11.14, endSec: 19.86, text: 'Sesampainya di Basecamp Garung, suasana terasa agak janggal karena sepi sekali, tidak ada satu pun rombongan pendaki lain yang naik hari itu.', visual: 'ep8_02_basecamp_sepi', camera: 'pan' },
  { id: 3, startSec: 19.86, endSec: 28.66, text: 'Keesokan siangnya setelah hujan deras reda, kami naik ojek melewati jalan berbatu terjal menuju Pos 1 di ketinggian 1.900 meter.', visual: 'ep8_03_ojek_rocky', camera: 'push_in' },
  { id: 4, startSec: 28.66, endSec: 39.46, text: 'Di dekat gubuk Pos 1, saya menyapa seorang petani bertopi rotan yang sedang mencabut daun bawang, tapi ia hanya melirik kami dengan tatapan sinis tanpa menjawab.', visual: 'ep8_04_petani_pos1', camera: 'pan' },
  { id: 5, startSec: 39.46, endSec: 47.14, text: 'Perjalanan menuju Pos 2 berjalan sangat lambat karena Arif dan Engkoh masih pemula, dengan formasi Ambon di depan dan saya menjaga di paling belakang.', visual: 'ep8_05_pos1_to_pos2', camera: 'pan' },
  { id: 6, startSec: 47.14, endSec: 56.38, text: 'Setelah tiga jam berjalan, kami tiba di Pos 2 yang ditandai batang pohon besar melintang, lalu sempat makan siang bersama lima pendaki lokal asal Wonosobo.', visual: 'ep8_06_pos2_log', camera: 'wide' },
  { id: 7, startSec: 56.38, endSec: 63.8, text: 'Selesai melepas lelah, sekitar pukul satu siang kami kembali melanjutkan pendakian menuju Pos 3 dengan jarak yang tetap berdekatan.', visual: 'ep8_07_to_pos3', camera: 'pan' },
  { id: 8, startSec: 63.8, endSec: 71.98, text: 'Satu jam selepas Pos 2, saya kebelet buang air kecil di dekat persimpangan antara tanjakan curam dan jalur yang melipir ke kiri.', visual: 'ep8_08_fork_pee', camera: 'wide' },
  { id: 9, startSec: 71.98, endSec: 78.76, text: 'Saya berteriak bertanya ke arah depan, dan terdengar suara yang saya kira milik Ambon menjawab, Ambil kiri, Mang!', visual: 'ep8_09_voice_left', camera: 'close_up' },
  { id: 10, startSec: 78.76, endSec: 83.94, text: 'Begitu selesai, saya langsung melangkah menyusul ke jalur kiri yang jalannya terasa datar.', visual: 'ep8_10_take_left', camera: 'pan' },
  { id: 11, startSec: 83.94, endSec: 91.98, text: 'Namun setelah dua puluh menit hingga satu jam berjalan, bayangan Ambon, Arif, dan Engkoh sama sekali tidak terlihat.', visual: 'ep8_11_no_one', camera: 'push_in' },
  { id: 12, startSec: 91.98, endSec: 99.06, text: 'Padahal tadi di bawah mereka berjalan sangat pelan dan sering berhenti mengatur napas, mustahil mereka bisa melesat sejauh ini.', visual: 'ep8_12_impossible', camera: 'close_up' },
  { id: 13, startSec: 99.06, endSec: 105.72, text: 'Saya berhenti menyalakan rokok untuk berpikir, sempat ragu bolak-balik turun dan naik karena merasa ada yang tidak beres dengan jalur ini.', visual: 'ep8_13_smoke_doubt', camera: 'dutch' },
  { id: 14, startSec: 105.72, endSec: 115.02, text: 'Tepat saat saya mengisap rokok kedua, seorang kakek tua muncul dari belakang sambil memikul tumpukan kayu bakar dengan bambu dan menenteng kresek hitam.', visual: 'ep8_14_kakek_appears', camera: 'pan' },
  { id: 15, startSec: 115.02, endSec: 124.86, text: 'Mau ke mana, Mas? Temannya yang tiga orang itu ya? tanya si kakek ramah, membuat saya sempat lega karena mengira jalur saya benar.', visual: 'ep8_15_kakek_greets', camera: 'close_up' },
  { id: 16, startSec: 124.86, endSec: 131.7, text: 'Kakek itu lalu duduk menemani saya mengobrol, menawarkan rokok lintingan daun tebu yang ia taburi minyak beraroma menyengat.', visual: 'ep8_16_klobot_oil', camera: 'push_in' },
  { id: 17, startSec: 131.7, endSec: 141.04, text: 'Ia bercerita hidup sebatang kara, lalu menyodorkan kresek hitam berisi ubi dan singkong bakar yang anehnya masih mengepulkan asap hangat.', visual: 'ep8_17_kresek_ubi', camera: 'push_in' },
  { id: 18, startSec: 141.04, endSec: 151.48, text: 'Tak terasa waktu berlalu cepat hingga saya pamit menyusul teman-teman, dan sebelum berpisah, kakek itu berujar, Umur saya 121 tahun, Mas.', visual: 'ep8_18_age_121', camera: 'dutch' },
  { id: 19, startSec: 151.48, endSec: 162.94, text: 'Saya tertegun, di usia setua itu, posturnya masih gagah dan tidak bungkuk sama sekali; ia pun menitipkan kresek hitam itu sambil berpesan, Bawa turun ya, Mas.', visual: 'ep8_19_give_kresek', camera: 'close_up' },
  { id: 20, startSec: 162.94, endSec: 174.95, text: 'Kami pun berjalan saling membelakangi, tanpa saya sadari jalur di depan perlahan menghilang ke lembahan gelap, dan sesuatu yang mengerikan tersembunyi di dalam kresek hitam itu.', visual: 'ep8_20_valley_cliff', camera: 'pull_out' },
];

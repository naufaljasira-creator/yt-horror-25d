export interface SceneItemEp16 {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
  visual: string;
  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';
}

export const EP16_AUDIO_FILE = 'audio/vo_ep16.wav';
export const EP16_DURATION_SEC = 178.25;

export const sceneDataEp16: SceneItemEp16[] = [
  { id: 1, startSec: 0.0, endSec: 6.76, text: 'Sampai di Bandung, kami semua langsung bubar pulang ke rumah masing-masing dengan badan remuk dan pikiran masih penuh trauma.', visual: 'ep16_01_home_bandung', camera: 'wide' },
  { id: 2, startSec: 6.76, endSec: 15.02, text: 'Awalnya gue kira semuanya beneran udah selesai begitu kami keluar dari kawasan Ciwidey—apalagi dua hari pertama nggak ada kabar aneh apa-apa.', visual: 'ep16_02_two_days_calm', camera: 'push_in' },
  { id: 3, startSec: 15.02, endSec: 24.0, text: 'Tapi di hari ketiga, Hendra mendadak datang ke rumah gue dengan muka panik, ngabarin kalau Dozer udah dua hari nggak keluar kamar dan badannya panas tinggi.', visual: 'ep16_03_hendra_news', camera: 'pan' },
  { id: 4, startSec: 24.0, endSec: 30.36, text: 'Sore itu juga gue sama Hendra langsung nyamperin ke rumah Dozer buat ngejenguk sekaligus mastiin keadaannya.', visual: 'ep16_04_visit_dozer', camera: 'push_in' },
  { id: 5, startSec: 30.36, endSec: 40.44, text: 'Begitu pintu dibuka sama ibunya Dozer, suasana rumah mereka terasa aneh banget—dingin, lembap, dan samar-samar kecium bau tanah basah kayak di hutan Ranca Upas.', visual: 'ep16_05_ibu_opens', camera: 'wide' },
  { id: 6, startSec: 40.44, endSec: 50.48, text: 'Ibunya cerita sambil hampir nangis, katanya sejak pulang camping, Dozer sering ngigau ketakutan dan terus-terusan bilang ada orang berdiri di luar jendela kamarnya.', visual: 'ep16_06_ibu_story', camera: 'push_in' },
  { id: 7, startSec: 50.48, endSec: 59.86, text: 'Pas kami masuk ke kamar Dozer, kondisi dia beneran bikin merinding—mukanya pucat banget, tatapannya kosong, dan badannya terus menggigil di atas kasur.', visual: 'ep16_07_dozer_sick', camera: 'wide' },
  { id: 8, startSec: 59.86, endSec: 65.66, text: 'Padahal waktu itu belum terlalu malam, tapi lampu kamar Dozer mendadak berkedip-kedip pelan sebelum akhirnya meredup.', visual: 'ep16_08_lamp_flicker', camera: 'push_in' },
  { id: 9, startSec: 65.66, endSec: 73.64, text: 'Tiba-tiba Dozer noleh pelan ke arah jendela kayu kamarnya sambil nunjuk gemetar dan bisik, \'Tuh... dia masih nungguin gue di luar.\'', visual: 'ep16_09_points_window', camera: 'close_up' },
  { id: 10, startSec: 73.64, endSec: 83.32, text: 'Gue sama Hendra refleks ikut nengok ke arah jendela—dan di balik kaca yang berembun, ada siluet kain putih kusam dengan wajah hitam gosong lagi melotot lurus ke dalam!', visual: 'ep16_10_window_pocong', camera: 'dutch' },
  { id: 11, startSec: 83.32, endSec: 91.06, text: 'Belum sempat kami mundur, suara ketukan keras langsung terdengar dari kaca jendela, diikuti suara pintu lorong belakang yang kebanting sendiri.', visual: 'ep16_11_window_knock', camera: 'shake' },
  { id: 12, startSec: 91.06, endSec: 98.5, text: 'Ayahnya Dozer yang dengar ribut-ribut langsung lari masuk kamar, tapi begitu gorden dibuka, sosok di luar jendela itu udah lenyap gitu aja.', visual: 'ep16_12_ayah_checks', camera: 'pan' },
  { id: 13, startSec: 98.5, endSec: 105.02, text: 'Malamnya, karena orang tua Dozer ketakutan, gue sama Hendra sepakat ikut nginep buat nemenin mereka di ruang tamu.', visual: 'ep16_13_stay_night', camera: 'wide' },
  { id: 14, startSec: 105.02, endSec: 113.98, text: 'Sekitar jam satu malam, pas rumah udah hening total, bau anyir dan tanah kuburan mendadak menyengat tajam dari arah lorong menuju kamar Dozer.', visual: 'ep16_14_smell_hallway', camera: 'push_in' },
  { id: 15, startSec: 113.98, endSec: 124.36, text: 'Dari ujung lorong yang gelap, sosok pocong bermuka gosong itu beneran muncul lagi—kali ini bukan di luar rumah, tapi berdiri tegak di dalam lorong!', visual: 'ep16_15_pocong_hallway', camera: 'dutch' },
  { id: 16, startSec: 124.36, endSec: 132.58, text: 'Di detik yang sama, dari dalam kamar terdengar suara Dozer berteriak keras, lalu disusul suara benda-benda jatuh berantakan.', visual: 'ep16_16_dozer_scream', camera: 'shake' },
  { id: 17, startSec: 132.58, endSec: 145.4, text: 'Pas kami dobrak pintu kamarnya, Dozer udah berdiri di pojokan dengan mata melotot merah, napas berat, dan suara parau yang jelas bukan suara dia lagi.', visual: 'ep16_17_dozer_possessed', camera: 'dutch' },
  { id: 18, startSec: 145.4, endSec: 157.24, text: 'Dengan nada dingin dan serak, sosok di tubuh Dozer itu ngomong pelan, \'Kalian udah ganggu tempat kami... sekarang satu dari kalian harus ikut.\'', visual: 'ep16_18_possessed_threat', camera: 'close_up' },
  { id: 19, startSec: 157.24, endSec: 168.08, text: 'Hendra langsung maju baca doa sekuat tenaga bareng ayahnya Dozer, tapi tenaga Dozer saat itu bener-bener di luar nalar sampai kami bertiga kewalahan nahan tubuhnya.', visual: 'ep16_19_struggle_pray', camera: 'shake' },
  { id: 20, startSec: 168.08, endSec: 178.25, text: 'Malam itu juga ayahnya Dozer langsung nyuruh memanggil seorang kiai kenalan keluarga—karena kalau dibiarkan sampai subuh, nyawa Dozer bisa jadi taruhannya.', visual: 'ep16_20_call_kiai', camera: 'pull_out' },
];

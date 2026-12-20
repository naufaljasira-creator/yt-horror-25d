export interface SceneItemEp17 {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
  visual: string;
  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';
}

export const EP17_AUDIO_FILE = 'audio/vo_ep17.wav';
export const EP17_DURATION_SEC = 124.67;

export const sceneDataEp17: SceneItemEp17[] = [
  { id: 1, startSec: 0.0, endSec: 4.66, text: 'Jam dua pagi, Kiai sepuh kenalan keluarga Dozer akhirnya tiba di rumah.', visual: 'ep17_01_kiai_arrives', camera: 'wide' },
  { id: 2, startSec: 4.66, endSec: 10.08, text: 'Baru masuk pintu, Pak Kiai langsung berhenti—katanya hawa rumah ini terlalu berat.', visual: 'ep17_02_heavy_aura', camera: 'push_in' },
  { id: 3, startSec: 10.08, endSec: 14.88, text: 'Beliau langsung masuk ke kamar Dozer, sementara kami diminta menunggu sambil berzikir.', visual: 'ep17_03_enter_room', camera: 'pan' },
  { id: 4, startSec: 14.88, endSec: 20.6, text: 'Begitu pintu dibuka, Dozer yang kerasukan langsung mendesis tajam dan melotot marah.', visual: 'ep17_04_dozer_hiss', camera: 'dutch' },
  { id: 5, startSec: 20.6, endSec: 26.02, text: 'Dengan tenang, Pak Kiai memegang tasbih lalu membacakan ayat suci dengan berwibawa.', visual: 'ep17_05_kiai_recites', camera: 'push_in' },
  { id: 6, startSec: 26.02, endSec: 32.16, text: 'Seketika suhu kamar berubah panas pengap, disusul angin kencang menabrak kaca jendela.', visual: 'ep17_06_wind_window', camera: 'shake' },
  { id: 7, startSec: 32.16, endSec: 37.68, text: 'Sosok di tubuh Dozer berteriak kesakitan saat Pak Kiai menanyakan alasannya mengikuti kami.', visual: 'ep17_07_dialog_entity', camera: 'close_up' },
  { id: 8, startSec: 37.68, endSec: 46.34, text: 'Ternyata semua berawal dari sore pertama di Ranca Upas—saat teman melempar batu ke rusa dan kami bersikap sompral.', visual: 'ep17_08_flashback_deer', camera: 'wide' },
  { id: 9, startSec: 46.34, endSec: 52.14, text: 'Penunggu di sana sengaja mengincar Dozer karena batinnya yang paling kosong dan kelelahan.', visual: 'ep17_09_target_dozer', camera: 'push_in' },
  { id: 10, startSec: 52.14, endSec: 58.84, text: 'Setelah Pak Kiai memohonkan maaf atas kelalaian kami, suasana kamar perlahan mulai mereda.', visual: 'ep17_10_apology_calm', camera: 'wide' },
  { id: 11, startSec: 58.84, endSec: 65.9, text: 'Di puncak doa, Pak Kiai menepuk bahu Dozer sambil bertakbir—seketika Dozer roboh lemas ke kasur.', visual: 'ep17_11_takbir_collapse', camera: 'shake' },
  { id: 12, startSec: 65.9, endSec: 72.02, text: 'Bau tanah basah mendadak hilang, digantikan hembusan angin dingin keluar lewat jendela.', visual: 'ep17_12_smell_gone', camera: 'push_in' },
  { id: 13, startSec: 72.02, endSec: 79.02, text: 'Di balik gorden berkibar, sekelebat siluet kain putih kusam memudar lalu lenyap ditelan malam.', visual: 'ep17_13_pocong_fades', camera: 'dutch' },
  { id: 14, startSec: 79.02, endSec: 84.82, text: 'Tak lama kemudian Dozer siuman bermandi keringat dingin, sama sekali lupa kejadian barusan.', visual: 'ep17_14_dozer_wakes', camera: 'wide' },
  { id: 15, startSec: 84.82, endSec: 90.66, text: 'Ibu Dozer memeluk anaknya menangis lega, sementara gue dan Hendra terduduk lemas.', visual: 'ep17_15_mother_relief', camera: 'pan' },
  { id: 16, startSec: 90.66, endSec: 99.4, text: 'Menjelang subuh, Pak Kiai berpesan: di mana pun berada, terutama di gunung, jaga lisan dan adab.', visual: 'ep17_16_kiai_advice', camera: 'push_in' },
  { id: 17, startSec: 99.4, endSec: 106.14, text: 'Karena tempat sunyi seperti Ranca Upas punya \'penghuni\' lain yang tak suka diganggu.', visual: 'ep17_17_unseen_hosts', camera: 'close_up' },
  { id: 18, startSec: 106.14, endSec: 111.74, text: 'Pagi harinya kami pamit pulang, serasa baru keluar dari mimpi buruk paling panjang.', visual: 'ep17_18_morning_leave', camera: 'wide' },
  { id: 19, startSec: 111.74, endSec: 117.9, text: 'Sejak tahun 1998 itu, tak ada lagi dari kami yang berani sompral saat naik gunung.', visual: 'ep17_19_lesson_1998', camera: 'pan' },
  { id: 20, startSec: 117.9, endSec: 124.67, text: 'Kisah Ranca Upas ini jadi pengingat: tak semua yang kau ganggu di hutan akan diam saat kau pulang.', visual: 'ep17_20_ending_tamat', camera: 'pull_out' },
];

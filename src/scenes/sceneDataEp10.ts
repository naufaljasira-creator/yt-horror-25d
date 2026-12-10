export interface SceneItemEp10 {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
  visual: string;
  camera: 'wide' | 'push_in' | 'pan' | 'close_up' | 'dutch' | 'shake' | 'pull_out';
}

export const EP10_AUDIO_FILE = 'audio/vo_ep10.wav';
export const EP10_DURATION_SEC = 170.67;

export const sceneDataEp10: SceneItemEp10[] = [
  { id: 1, startSec: 0.0, endSec: 6.68, text: 'Setelah suara pohon tumbang itu, Ambon menyuruh saya kembali tidur sambil membereskan sisa peralatan masak di depan tenda.', visual: 'ep10_01_sleep_again', camera: 'wide' },
  { id: 2, startSec: 6.68, endSec: 14.52, text: 'Padahal sebelumnya HP saya, Arif, dan Engkoh semuanya sudah mati total karena kehabisan baterai dan dinginnya suhu gunung.', visual: 'ep10_02_dead_phones', camera: 'push_in' },
  { id: 3, startSec: 14.52, endSec: 22.3, text: 'Namun tepat pukul setengah empat pagi, alarm dari HP kami yang seharusnya mati itu mendadak berbunyi bersamaan.', visual: 'ep10_03_alarm_0330', camera: 'shake' },
  { id: 4, startSec: 22.3, endSec: 30.74, text: 'Saya langsung terbangun kaget, dan kejanggalan makin terasa saat saya melihat seluruh headlamp kami di tiap sudut tenda menyala terang dengan sendirinya.', visual: 'ep10_04_headlamps_on', camera: 'wide' },
  { id: 5, startSec: 30.74, endSec: 38.0, text: 'Di bawah sorot cahaya headlamp yang menyala itu, saya menoleh ke samping dan melihat sesuatu yang membuat darah saya berdesir.', visual: 'ep10_05_look_aside', camera: 'close_up' },
  { id: 6, startSec: 38.0, endSec: 45.38, text: 'Ambon sedang duduk sambil menggerak-gerakkan tangan dan kepalanya, menari gemulai seolah mengikuti alunan musik tradisional.', visual: 'ep10_06_ambon_dance', camera: 'push_in' },
  { id: 7, startSec: 45.38, endSec: 52.68, text: 'Awalnya saya mengira ia memakai headset, tapi tidak ada headset di telinganya, dan music box miliknya pun dalam keadaan mati.', visual: 'ep10_07_no_music', camera: 'dutch' },
  { id: 8, startSec: 52.68, endSec: 60.38, text: 'Begitu saya tepuk bahunya, Ambon tersadar sambil bergumam pelan, Enak banget lagunya, Mang, padahal di luar tenda sunyi senyap.', visual: 'ep10_08_ambon_wakes', camera: 'close_up' },
  { id: 9, startSec: 60.38, endSec: 67.88, text: 'Saya langsung membangunkan Arif dan Engkoh untuk mengalihkan suasana, tapi Ambon malah bercerita tentang kejadian pukul setengah dua dini hari tadi.', visual: 'ep10_09_wake_friends', camera: 'pan' },
  { id: 10, startSec: 67.88, endSec: 74.82, text: 'Saat kami semua tertidur, Ambon mengaku didatangi seorang pendaki wanita berambut panjang terurai yang mengenakan topi rimba.', visual: 'ep10_10_flashback_0130', camera: 'wide' },
  { id: 11, startSec: 74.82, endSec: 83.18, text: 'Ia mengobrol cukup lama dengan pendaki itu, bahkan sempat memberinya ubi dan singkong bakar pemberian kakek 121 tahun tadi.', visual: 'ep10_11_give_cassava', camera: 'pan' },
  { id: 12, startSec: 83.18, endSec: 92.18, text: 'Ambon menggambarkan penampilannya dengan sangat detail, dari topi rimba, jaket, jam tangan, hingga warna sepatunya, seolah ia benar-benar terpesona.', visual: 'ep10_12_detail_desc', camera: 'close_up' },
  { id: 13, startSec: 92.18, endSec: 99.14, text: 'Saya tidak mau memperpanjang obrolan aneh itu; pukul setengah lima pagi, kami segera bersiap melakukan summit attack menuju puncak.', visual: 'ep10_13_summit_prep', camera: 'wide' },
  { id: 14, startSec: 99.14, endSec: 105.04, text: 'Kali ini saya mengambil posisi paling depan untuk berjaga-jaga, diikuti Arif, Engkoh, dan Ambon di belakang.', visual: 'ep10_14_umang_leads', camera: 'pan' },
  { id: 15, startSec: 105.04, endSec: 117.54, text: 'Kami melangkah pelan melewati jalur sempit Pasar Watu, di sisi kanan menjulang tebing batu curam, sementara di sisi kiri langsung jurang gelap tanpa batas.', visual: 'ep10_15_pasar_watu', camera: 'wide' },
  { id: 16, startSec: 117.54, endSec: 126.1, text: 'Karena kelelahan, jarak kami sempat sedikit merenggang sekitar tujuh hingga delapan meter di tengah kabut tipis dini hari.', visual: 'ep10_16_gap_distance', camera: 'pan' },
  { id: 17, startSec: 126.1, endSec: 137.34, text: 'Tepat saat melewati sisi jurang di sebelah kiri, langkah saya terhenti, di pinggir jurang sana, saya melihat persis sosok pendaki wanita bertopi rimba yang diceritakan Ambon.', visual: 'ep10_17_see_woman', camera: 'dutch' },
  { id: 18, startSec: 137.34, endSec: 150.78, text: 'Ia berdiri sendirian terlalu dekat dengan bibir jurang; mengira ia tersesat atau terkena hipotermia, saya melangkah mendekat sambil bertanya, Mbak, temannya mana?', visual: 'ep10_18_walk_closer', camera: 'push_in' },
  { id: 19, startSec: 150.78, endSec: 158.08, text: 'Namun belum sempat saya menyentuhnya, Ambon tiba-tiba berlari dari belakang, langsung menarik tubuh saya mundur sambil beristighfar kencang.', visual: 'ep10_19_ambon_pulls', camera: 'shake' },
  { id: 20, startSec: 158.08, endSec: 170.67, text: 'Ambon memeluk saya erat sambil menangis gemetar, Jangan, Mang! Lo hampir melangkah ke jurang, dan saat saya menoleh lagi, pendaki wanita itu sudah lenyap tanpa jejak.', visual: 'ep10_20_vanished', camera: 'pull_out' },
];

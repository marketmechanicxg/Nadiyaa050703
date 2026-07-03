/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║           OCEAN BIRTHDAY — SEMUA PENGATURAN DI SINI         ║
 * ║  Kamu HANYA perlu edit file ini. Tidak perlu buka file lain. ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 *  Cara pakai:
 *  1. Baca setiap bagian (1–7)
 *  2. Ganti nilai yang ada tanda  ← GANTI INI
 *  3. Simpan file → refresh browser
 */

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   1. PIN MASUK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PIN 4–6 angka yang harus diketik tamu untuk membuka website.  */
const WEBSITE_PIN = "050703";              // ← GANTI PIN

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   2. NAMA PENERIMA
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nama yang muncul di halaman utama (hero).                      */
const RECIPIENT_NAME = "Nadiyaaa";           // ← GANTI NAMA


/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   3. MUSIK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FILE MUSIK  → taruh di:  assets/music/song1.mp3
   FOTO COVER  → taruh di:  assets/music/song1.jpeg  (rasio 3:4)
   Lalu ganti judul dan nama artis di bawah ini.                  */
const MUSIC_TRACKS = [
  {
    title:  "Shape of My Heart",             // ← GANTI JUDUL LAGU
    artist: "Backstreet Boys",                   // ← GANTI NAMA ARTIS
    src:    "assets/music/song1.mp3",    //   (nama file mp3 — jangan diubah kecuali nama filenya beda)
    cover:  "assets/music/song1.jpeg",   //   (nama file cover — jangan diubah kecuali nama filenya beda)
    startTime: 0,                           // ← MULAI DARI DETIK KE BERAPA
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   4. FOTO GALERI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Taruh foto di:  assets/images/
   Nama file harus:  img1.jpeg  img2.jpeg  … img8.jpeg
   Ganti caption (keterangan foto) di setiap baris.               */
const GALLERY_PHOTOS = [
  { file: "img1.jpeg", caption: "Satu senyum kamu aja udah cukup bikin hari-hariku jadi baik banget." },  // ← GANTI CAPTION
  { file: "img2.jpeg", caption: "Kamu alasan kenapa hatiku ini berasa penuh banget." },
  { file: "img3.jpeg", caption: "Tiap detik bareng kamu tuh momen favoritku." },
  { file: "img4.jpeg", caption: "Orang lain masih nyari-nyari kebahagiaan, aku udah nemuin punyaku, di kamu." },
  { file: "img5.jpeg", caption: "Kamu yang bikin hidupku yang biasa aja jadi indah banget." },
  { file: "img6.jpeg", caption: "Hatiku paling ngerasa aman kalau lagi sama kamu." },
  { file: "img7.jpeg", caption: "Kalau aku bisa ngulang satu momen aja, aku bakal pilih momen kita, terus-terusan." },
  { file: "img8.jpeg", caption: "Tetap jadi orang favoritku, sampai kapanpun. " },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   5. ISI SURAT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Setiap string adalah satu paragraf.
   Bisa ditambah atau dikurangi paragrafnya.                       */
const LETTER_PARAGRAPHS = [
  "Selamat ulang tahun untuk orang favoritku. 🤍 Hari ini adalah hari spesial untuk seseorang yang selalu berhasil membuat hari-hariku terasa lebih baik dan hatiku merasa aman. Memiliki kamu di hidupku adalah salah satu anugerah terbesar yang pernah aku dapatkan. Hari ini aku cuma ingin merayakan sosok luar biasa yang selalu berhasil membawa kebahagiaan ke dalam hidupku. Selamat ulang tahun, orang favoritku.",
  "Terima kasih karena sudah bertahan di setiap versi diriku. Terima kasih karena selalu berusaha memahami aku, bahkan di hari-hari saat aku sendiri sulit memahami diriku. Terima kasih karena selalu sabar, selalu memberi rasa nyaman, dan selalu hadir di saat aku paling membutuhkan seseorang. Kehadiranmu membawa begitu banyak ketenangan dan kebahagiaan dalam hidupku, dan aku tidak akan pernah berhenti bersyukur untuk itu. Makasih ya udah selalu milih buat tetap ada.",
  "Di umurmu yang baru ini, aku berharap semua mimpi yang sedang kamu perjuangkan perlahan menjadi kenyataan. Semoga setiap doa yang kamu panjatkan dikabulkan, setiap langkahmu selalu mengarah pada hal-hal baik, dan semoga hidupmu dipenuhi kebahagiaan, cinta, serta kesuksesan. Yang paling penting, jangan pernah lupa kalau kamu sangat dicintai. Bukan hanya hari ini, tetapi setiap hari. Kamu emang pantas dapetin yang terbaik, titik.",
  "Terima kasih karena sudah menjadi dirimu sendiri, terima kasih karena sudah mencintaiku, dan terima kasih karena sudah mengizinkan aku mencintaimu. Selamat ulang tahun, sayangku. Semoga tahun ini menjadi salah satu bab terbaik dalam hidupmu dan dipenuhi begitu banyak alasan untuk tersenyum. Aku sayang kamu lebih dari apa yang bisa diungkapin lewat kata-kata. 🤍",
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   6. KENANGAN (TIMELINE)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   depth  = kedalaman yang ditampilkan (label saja)
   year   = judul bab
   title  = judul kenangan
   text   = isi cerita                                             */
const MEMORIES = [
  {
    depth: "2m",
    year:  "Babak Satu",
    title: "Awal Mula Semuanya",
    text:  "Momen waktu semuanya tiba-tiba klik dan jadi masuk akal aja gitu.",
  },
  {
    depth: "8m",
    year:  "Babak Dua",
    title: "Hari-Hari yang Tenang",
    text:  "Cuma kamu, aku, sama momen-momen simpel yang ternyata artinya segalanya.",
  },
  {
    depth: "16m",
    year:  "Babak Tiga",
    title: "Lewatin Badai Bareng",
    text:  "Kita pernah ngelewatin hari-hari susah, tapi jujur, kita selalu nemuin jalan buat balik lagi.",
  },
  {
    depth: "24m",
    year:  "Babak Empat",
    title: "Nemuin Cahaya",
    text:  "Kamu tuh literally bagian paling terang dari perjalananku, bahkan di lautan paling dalam sekalipun.",
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   7. UCAPAN ULANG TAHUN
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   icon: wave | shell | star | compass | anchor | heart
   text: isi ucapannya                                            */
const WISHES = [
  { icon: "wave",    text: "Semoga tahun ini bawa ketenangan kayak lautan dan sedalam kebaikan hati kamu." },
  { icon: "shell",   text: "Semoga hari-harimu secerah matahari di atas air, dan malammu setenang air laut yang lagi surut." },
  { icon: "star",    text: "Semoga setiap harapan kecilmu dateng pas banget waktu kamu paling butuh." },
  { icon: "compass", text: "Ke manapun tahun ini bawa kamu pergi, semoga kamu selalu nemuin jalan balik ke orang-orang yang sayang sama kamu." },
  { icon: "anchor",  text: "Tetap membumi, tetap bersyukur, dan jujur aja, tetap cantik kayak kamu yang sekarang ini." },
  { icon: "heart",   text: "Selamat ulang tahun — cheers buat satu tahun lagi kenangan yang bener-bener sayang buat dilewatin gitu aja." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   JANGAN EDIT DI BAWAH INI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
(function (window) {
  window.WEBSITE_PIN = String(WEBSITE_PIN);
  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   8. WHATSAPP REPLY BUTTON
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nomor WA untuk membalas pesan setelah lilin ditiup.
   Gunakan format internasional tanpa tanda + (contoh: 62812...) */
const WHATSAPP_NUMBER = "6282198026150";   // ← GANTI NOMOR WA YANG ORDER
const WHATSAPP_MESSAGE = "Hai, aku baru aja buka botolnya. Makasih udah bikin hariku jadi spesial! ✨"; // ← GANTI PESAN OTOMATIS

window.OCEAN_SETTINGS = {
    recipientName:    String(RECIPIENT_NAME),
    galleryPhotos:    GALLERY_PHOTOS,
    musicTracks:      MUSIC_TRACKS,
    letterParagraphs: LETTER_PARAGRAPHS,
    memories:         MEMORIES,
    wishes:           WISHES,
    whatsappNumber:   WHATSAPP_NUMBER,
    whatsappMessage:  WHATSAPP_MESSAGE
  };
})(window);
const promptInput = document.querySelector("#promptInput");
const copyPromptButton = document.querySelector("#copyPromptButton");
const copyPromptStatus = document.querySelector("#copyPromptStatus");

const PROMPT_TEMPLATE = `Tuliskan Perencanaan Pembelajaran Mendalam (RPM) dengan struktur format berikut dalam bentuk tabel:

A. Identitas
Penyusun: ...
Sekolah: ...
Tahun Pelajaran: ...
Semester: ...
Mata Pelajaran: ...
Kelas/Fase Capaian: ...
Usia Mental: 9 tahun (Tunagrahita Ringan) [opsional, bisa diganti]
Topik: ...
Alokasi Waktu: 2x40 Menit [opsional, bisa diganti]

B. Identifikasi
Identifikasi Murid (uraikan pengetahuan awal, minat belajar, kebutuhan belajar).
Materi Pelajaran (faktual, konseptual, prosedural, metakognitif).
Dimensi Profil Lulusan (pilih dimensi yang sesuai yaitu keimanan dan ketakwaan kepada Tuhan Yang Maha Esa, kewargaan, penalaran kritis, kreativitas, kolaborasi, kemandirian, kesehatan, atau komunikasi).

C. Desain Pembelajaran
Capaian Pembelajaran (Membaca, menulis, dan membandingkan bilangan bulat)
Lintas Disiplin Ilmu
Tujuan Pembelajaran (berdasarkan capaian pembelajaran, tuliskan tujuan pembelajaran yang merinci kompetensi yang harus dikuasai murid dalam satu pertemuan sesuai alokasi waktu diatas. Tujuan dibuat untuk murid berkebutuhan khusus sesuai usia mental dan kebutuhan diidentitas diatas).
Topik Pembelajaran
Praktik Pedagogis (Tuliskan Pendekatan Pembelajaran Mendalam, Model (Tuliskan juga sintaks/Langkah-langkahnya), Metode yang digunakan)
Kemitraan Pembelajaran
Lingkungan Pembelajaran
Pemanfaatan Digital

D. Pengalaman Belajar
Buatkan secara ringkas dan jelas langkah kegiatan awal dengan durasi 15 menit berdasarkan tujuan pembelajaran diatas, Susunlah kegiatan awal yang menerapkan prinsip pembelajaran berkesadaran, bermakna, dan menggembirakan. Prinsip tidak harus ketiganya. Kegiatan ini mencakup apersepsi, motivasi, dan pengkondisian yang membangun semangat serta keterhubungan dengan pengalaman siswa. Awali dengan mengucap salam kemudian kegiatan berdoa dan mengecek kehadiran. Identifikasi prinsip pembelajaran yang digunakan misal berkesadaran, bermakna, menggembirakan
Buatkan Langkah-langkah kegiatan inti dengan durasi 60 menit berdasarkan tujuan pembelajaran diatas Prinsip pembelajaran yang digunakan tetap mindful (berkesadaran), meaningful (bermakna), dan joyful (menggembirakan) agar murid aktif menggali makna dari materi. Identifikasi prinsip pembelajaran yang digunakan misal berkesadaran, bermakna, menggembirakan. Buatkan aktivitas pembelajaran pada pembelajaran mendalam dengan tahapan sebagai berikut:
Memahami
Mengaplikasikan
Merefleksi.
Aktifitas pembelajaran yang memuat memahami, mengaplikasikan, merefleksi memiliki kaitan dengan sintaks pembelajaran lengkap (sesuai model pembelajaran pada praktik pedagogis) dan juga memuat metode pembelajaran sesuai pada praktik pedagogis. Sintaks pembelajaran diintegrasikan dengan pengalaman belajar dan dituliskan setelah pengalaman belajar dan diberi batas dengan tanda kurung (misal Memahami (Orientasi pada masalah)). Kegiatan pembelajaran inti untuk menggali Dimensi Profil Lulusan (DPL) sesuai dengan yang ada diatas. DPL dituliskan diakhir kalimat pada aktivitas dengan diberi tanda kurung. Topik pembelajaran sesuai dengan diatas. Ketentuan pengembangan:
Setiap tahap mencantumkan estimasi waktu.
Setiap tahap diuraikan menjadi beberapa poin bernomor (minimal 4 poin aktivitas).
Setiap poin menjelaskan aktivitas konkret guru dan/atau Murid.
Gunakan bahasa formal, dan sistematis.
Format yang diharapkan:
[Nama Tahap Pembelajaran] (Sintaks Model) (Estimasi Waktu)
...
...
...
...
Buatkan secara ringkas dan jelas langkah kegiatan penutup dengan durasi 5 menit berdasarkan tujuan pembelajaran diatas. Penutup pembelajaran dilakukan dengan menyimpulkan materi, memberikan umpan balik, merencanakan kegiatan selanjutnya dan doa kemudian diakhiri salam. Identifikasi prinsip pembelajaran yang digunakan misal berkesadaran, bermakna, menggembirakan.

E. Asesmen Pembelajaran
Awal (tuliskan jenis, Bentuk dan Teknik asesmen yang digunakan)
Proses (tuliskan jenis, Bentuk dan Teknik asesmen yang digunakan)
Akhir (tuliskan jenis, Bentuk dan Teknik asesmen yang digunakan)

Tuliskan Tanda Tangan Kepala Sekolah bernama Soleh, S.Pd., M.Pd.
Dan tanda tangan guru mapel

Lampiran (Terpisah dengan Tabel RPP)
Lampiran berikut berdasarkan asesmen awal, proses, dan akhir diatas
Soal asesmen awal (5 soal lisan/essay/uraian/pilihan ganda + jawaban)
Rubrik Penilaian Sikap (4 skala)
Rubrik Penilaian Pengetahuan (4 skala)
Rubrik Penilaian Keterampilan (4 skala)

Tampilkan dalam bentuk tabel mulai dari identitas, identifikasi, pengalaman belajar, hingga asesmen pembelajaran (tabel dua kolom dengan rincian kolom pertama untuk menuliskan komponen sesuai struktur dan kolom kedua isi RPP). Pada format tersebut ada Komponen kemudian Sub-komponen, Tuliskan Sub-Komponennya dibawah Komponen. Sub-komponen seperti Penyusun, Sekolah, dll

Buatkan Lembar Kerja Peserta Didik (LKPD) yang lengkap dan terstruktur berdasarkan sintaks pembelajaran diatas, dengan topik diatas. Tujuan pembelajaran yang menjadi acuan adalah tujuan diatas LKPD ini bertujuan untuk mengembangkan dimensi profil lulusan diatas. Isi LKPD harus sesuai dengan kegiatan inti.
LKPD harus mencakup bagian-bagian berikut secara lengkap:
1. Identitas diri di LKPD: nama peserta didik, mata pelajaran, no absen, kelas, tanggal
2. Petunjuk penggunaan LKPD: berisi instruksi langkah-langkah mengerjakan, alat yang dibutuhkan, dan cara menjawab.
3. Sintaks Pembelajaran, tuliskan tahapan kegiatan belajar sesuai sintaks, lalu berikan aktivitas siswa dan kolom untuk siswa mengerjakan.
4. Pengalaman Belajar Mendalam, mencakup:
- Memahami: sajikan materi, gambar, atau teks ringkas yang harus diamati/dibaca, lalu berikan pertanyaan pemahaman (minimal 3 soal).
- Mengaplikasikan: buat tugas kasus nyata yang sesuai konteks kehidupan siswa, berikan instruksi kerja yang jelas, dan ruang jawaban siswa.
- Merefleksikan: berikan pertanyaan refleksi (2-3 soal) yang menuntun siswa untuk meninjau proses belajarnya, kesulitan yang dihadapi, serta rencana perbaikan atau tindak lanjut.
- Bagian Penutup: ucapan penyemangat, catatan guru (opsional), serta kolom cek pemahaman diri siswa (checklist atau skala sederhana). Sintaks pembelajaran dan pengalaman belajar mendalam diintegrasikan menjadi satu dan ditampilkan tidak dalam bentuk tabel.
Gunakan bahasa yang komunikatif, sesuai jenjang, dan dorong pembelajaran aktif, bermakna, berkesadaran, dan menggembirakan. LKPD harus muncul secara utuh dengan isi yang lengkap, bukan hanya berupa kerangka atau daftar isi.

Output: Buat outputnya dalam bentuk file word (docs) yang rapi siap pakai tanpa perlu edit kembali dengan orientasi potrait siap download langsung`;

function initializePrompt() {
  if (promptInput && !promptInput.value.trim()) {
    promptInput.value = PROMPT_TEMPLATE;
  }
}

async function copyPrompt() {
  if (!promptInput) {
    return;
  }

  const text = promptInput.value.trim();
  if (!text) {
    copyPromptStatus.textContent = "Prompt masih kosong.";
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    copyPromptStatus.textContent = "Prompt berhasil disalin.";
  } catch (error) {
    copyPromptStatus.textContent = "Gagal menyalin prompt.";
  }
}

initializePrompt();

if (copyPromptButton) {
  copyPromptButton.addEventListener("click", copyPrompt);
}

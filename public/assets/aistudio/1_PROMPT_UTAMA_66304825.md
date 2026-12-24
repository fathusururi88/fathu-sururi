# TUGAS

Buatkan website profil pribadi untuk **Ust. Fathu Sururi, S.H.I.**, Ketua Yayasan dan Direktur Eksekutif Yayasan Al-Iman Linahdlatil Ulama, serta Pengasuh Pondok Pesantren Al-Iman di Tulang Bawang, Lampung.

Tujuan website: menjadi wajah resmi beliau di internet. Pengunjung utamanya wali santri, calon wali santri, panitia pengajian, mitra lembaga, dan sesama pengelola pendidikan. Dalam 10 detik pertama mereka harus paham siapa beliau, apa yang dipimpin, dan bagaimana menghubunginya.

Seluruh teks website berbahasa Indonesia. Gunakan teks pada bagian ISI WEBSITE apa adanya.

# ATURAN DATA (WAJIB)

1. JANGAN mengarang data apa pun: riwayat pendidikan, tahun, gelar, penghargaan, jumlah, testimoni, jadwal, nama media, atau kutipan. Pakai hanya data di prompt ini.
2. Data yang belum ada sudah disiapkan sebagai daftar kosong di file data. Jika daftarnya kosong, bagian itu TIDAK ditampilkan sama sekali di website, termasuk tautannya di menu. Jangan menampilkan "segera hadir", "lorem ipsum", atau tanda kurung siku.
3. Jangan membuat atau mengganti foto dengan gambar AI atau foto stok. Pakai hanya foto yang saya lampirkan.
4. Jangan mengubah teks ayat, hadis, dan terjemahnya.

# TEKNIS

- React + TypeScript + Vite + Tailwind CSS, satu halaman (single page) dengan navigasi ke tiap bagian.
- Website statis murni: tanpa backend, tanpa database, tanpa login, tanpa Gemini API, tanpa API key. Hasil `npm run build` (folder `dist`) harus bisa langsung diunggah ke Hostinger. Pakai path relatif (`base: './'`).
- Semua teks dan data disimpan di SATU file `src/data/profil.ts`, dengan komentar bahasa Indonesia yang menjelaskan cara mengubahnya. Komponen hanya membaca dari file itu.
- Sediakan di file itu daftar kosong yang siap diisi: `pendidikan`, `organisasi`, `penghargaan`, `jadwalKajian`, `video`. Masing-masing diberi contoh format dalam komentar.
- Utamakan tampilan ponsel (mulai lebar 360 px), lalu tablet dan desktop. Tidak boleh ada geser ke samping.
- Ikon memakai `lucide-react`.
- SEO: `<html lang="id">`, title "Ust. Fathu Sururi, S.H.I. | Ketua Yayasan Al-Iman & Pengasuh Pesantren", meta description, Open Graph, favicon, dan JSON-LD bertipe Person.
- Aksesibilitas: kontras teks minimal WCAG AA, semua foto punya teks alt, menu bisa dipakai dengan keyboard, dan animasi dimatikan bila `prefers-reduced-motion` aktif.

# FOTO

Letakkan foto lampiran di `public/foto/` dengan nama yang sama persis.

| File | Isi | Dipakai di |
|---|---|---|
| potret-fathu-sururi.png | Potret setengah badan, latar transparan | Hero |
| potret-kotak.jpg | Potret wajah persegi | Favicon, Open Graph, bagian Kontak |
| logo-yayasan.png | Logo bundar yayasan | Bagian Lembaga dan footer |
| kampus-upacara.jpg | Upacara di halaman kampus | Pembuka bagian Lembaga (lebar penuh) |
| kampus-masjid.jpg | Masjid dan gedung kampus | Tentang |
| pesantren-asrama.jpg | Asrama santri | Kartu Pesantren |
| ruang-kelas.jpg | Ruang kelas | Galeri |
| perpustakaan.jpg | Perpustakaan | Galeri |
| kampus-lapangan.jpg | Lapangan olahraga | Galeri |

Jika lampiran tidak bisa disimpan ke `public/foto/`, beri tahu saya nama file yang harus saya unggah lewat panel file. Sementara itu, potret boleh memakai `https://www.yayasanaliman.com/assets/fathu-sururi.jpg` dan logo `https://www.yayasanaliman.com/assets/logo-yayasan.png`. Untuk foto lain, sediakan kotak warna polos hijau muda, bukan gambar pengganti.

# ARAH DESAIN

Kesan: teduh, berwibawa, dan hangat. Seperti buku yang dicetak rapi oleh sebuah pesantren modern, bukan halaman perusahaan rintisan.

- Warna: hijau tua `#1A3A28` (utama), hijau sedang `#2D5A3D`, amber `#BA7517` (aksen, hemat), gading `#F7F3EA` (latar), tinta `#1C231F` (teks). Teks amber kecil di atas gading memakai `#8A5510` agar tetap terbaca.
- Huruf (Google Fonts): judul `Source Serif 4`, isi `Plus Jakarta Sans`, teks Arab `Amiri` dengan `dir="rtl"` dan `lang="ar"`, ukuran minimal 28 px serta jarak baris 2.
- Hero berlatar GADING, bukan hijau atau gelap, karena jas pada potret berwarna biru tua. Desktop: teks di kiri, potret besar di kanan yang kakinya menempel ke garis bawah hero. Ponsel: nama dan jabatan dulu, lalu potret, lalu tombol.
- Satu motif khas: ornamen garis bintang segi delapan yang tipis, hanya di belakang potret hero dan di footer.
- Susunan antarbagian harus bervariasi. Jangan semua bagian berupa kartu tiga kolom. Lima nilai ditampilkan sebagai satu rangkaian berurutan, karya sebagai daftar bergaya daftar isi buku, dan sejarah sebagai garis waktu.
- Hindari: gradasi ungu/biru, efek kaca, emoji, bayangan tebal, sudut terlalu membulat, angka yang berhitung naik, dan carousel otomatis.
- Animasi cukup satu: bagian muncul halus saat digulir, maksimal 400 ms.

# ISI WEBSITE

## Menu
Tentang · Lembaga · Gagasan · Karya · Catatan · Kontak
Tombol di kanan menu: "Hubungi"

## 1. Hero
- Teks kecil: Ketua Yayasan & Direktur Eksekutif Al-Iman · Pengasuh Pesantren
- Judul: Ust. Fathu Sururi, S.H.I.
- Kalimat utama: Merawat tradisi pesantren, menyiapkan generasi yang siap mendunia.
- Penjelasan: Memimpin Yayasan Al-Iman Linahdlatil Ulama di Tulang Bawang, Lampung, yang menaungi tiga sekolah formal dan satu pondok pesantren.
- Tombol utama: "Undang mengisi kajian" (ke WhatsApp)
- Tombol kedua: "Kenali lebih dekat" (ke bagian Tentang)

## 2. Tentang
Judul: Meneruskan amanah para perintis

Paragraf 1: Fathu Sururi adalah putra KH. Muhammad Fuad Abdurrahman dan generasi kedua yang memimpin Yayasan Al-Iman Linahdlatil Ulama. Yayasan ini dirintis ayahandanya pada tahun 1990 di Dwi Warga Tunggal Jaya, Kecamatan Banjar Agung, Tulang Bawang.

Paragraf 2: Sebagai Ketua Yayasan dan Direktur Eksekutif, beliau memimpin arah pengembangan lembaga, tata kelola, dan mutu pendidikan. Di Pondok Pesantren Al-Iman, beliau adalah Pengasuh yang membidangi pendidikan dan mutu, sekaligus pengajar kitab bagi para santri.

Paragraf 3: Di luar kampus, beliau mengisi ceramah dan pengajian di masyarakat. Minat keilmuannya meliputi fikih perbandingan, filsafat pendidikan Islam, dan pemanfaatan teknologi untuk tata kelola lembaga. Di waktu senggang, beliau bermain bulu tangkis.

Sisipan "Akar keilmuan": KH. Muhammad Fuad Abdurrahman adalah cucu KH. Mas Abdurrahman, tokoh utama pendiri Mathla'ul Anwar di Banten.

Fakta ringkas:
- Peran: Ketua Yayasan, Direktur Eksekutif, Pengasuh Pesantren
- Domisili kegiatan: Tulang Bawang, Lampung
- Bidang: Pendidikan Islam, fikih, tata kelola lembaga

## 3. Lembaga
Judul: Tiga sekolah, satu pesantren, satu ekosistem
Pengantar: Pagi hari para santri belajar di sekolah formal, malam hari mereka mengaji Al-Qur'an dan kitab. Per November 2026, 813 siswa dan santri belajar di Al-Iman.

1. MTs Al-Iman IBS Secondary. Berdiri 1996, akreditasi B. Madrasah berbasis Integrated Boarding School dengan pengayaan kurikulum internasional. Instagram: https://instagram.com/alimanibs_secondary
2. SMP Sains Qur'an Al-Iman. Berdiri 2022, akreditasi A. Memadukan Al-Qur'an, sains, dan bahasa Inggris aktif. Instagram: https://instagram.com/smpsqaliman
3. SMK Al-Iman IBS. Berdiri 1994, akreditasi A. Tujuh kompetensi keahlian: Akuntansi, Manajemen Perkantoran, Farmasi, Keperawatan, Teknik Komputer Jaringan, Teknik Kendaraan Ringan, dan Teknik Bisnis Sepeda Motor. Instagram: https://instagram.com/alimanibs
4. Pondok Pesantren Al-Iman. Madrasah Diniyah dan Madrasah Al-Qur'an, dengan tradisi makna gandul Jawa yang disertai terjemah bahasa Indonesia. Instagram: https://instagram.com/ppm.alimanlampung

Tautan: "Kunjungi situs resmi yayasan" ke https://www.yayasanaliman.com

Garis waktu yayasan:
- 1990: Dirintis dengan nama Yayasan Al-Istiqomah Tulang Bawang
- 1994: SMK Al-Iman berdiri
- 1996: MTs Al-Iman berdiri
- 2009: Berganti nama menjadi Yayasan Al-Iman Linahdlatil Ulama
- 2022: SMP Sains Qur'an Al-Iman berdiri

## 4. Gagasan
Judul: Pendidikan yang membentuk manusia seutuhnya

Kutipan besar: "Pendidikan bukan sekadar memindahkan ilmu dari guru kepada murid, melainkan proses membentuk manusia seutuhnya."
Keterangan: Fathu Sururi, Sambutan Ketua Yayasan

Ayat:
يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنْكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ
"Allah akan mengangkat derajat orang-orang yang beriman di antara kamu dan orang-orang yang diberi ilmu beberapa derajat." (QS. Al-Mujadilah: 11)

Lima nilai Al-Iman, tampil berurutan:
- Iman: keyakinan yang kokoh sebagai landasan setiap langkah
- Ilmu: semangat menuntut ilmu agama dan umum sepanjang hayat
- Akhlak: adab mulia yang berlandaskan Al-Qur'an dan teladan Rasulullah
- Amal: kesungguhan mewujudkan ilmu dalam tindakan nyata
- Impact: manfaat yang luas bagi umat, bangsa, dan peradaban

Penutup bagian: From Al-Iman to Lasting Global Impact

## 5. Karya
Judul: Karya dan ikhtiar

Kelompok "Kitab dan pendidikan":
- Syarah Taqrib (sedang ditulis): Syarah matan Abu Syuja' untuk santri, dengan contoh kehidupan masa kini dan kaitannya dengan hukum di Indonesia.
- Jurnal Cita-Cita & Ibadah: Buku pegangan siswa MTs dan SMP Sains Qur'an Al-Iman. Edisi uji coba tahun ajaran 2026/2027.
- Program Kosakata Bahasa: Pembiasaan kosakata bahasa Inggris bertahap untuk santri selama enam tahun, dari jenjang MTs/SMP hingga SMK.

Kelompok "Digitalisasi lembaga":
- Situs resmi Yayasan Al-Iman: Profil yayasan dan lembaga pendidikannya. https://www.yayasanaliman.com
- Prestasi Al-Iman: Pencatatan prestasi siswa di setiap lembaga. https://prestasi.yayasanaliman.com
- Buku Tamu Digital: Pencatatan kunjungan tamu yayasan. https://bukutamu.yayasanaliman.com
- AIMS (sedang dikembangkan): Sistem manajemen terpadu untuk yayasan.

Tampilkan status "Sedang ditulis" atau "Sedang dikembangkan" sebagai label kecil.

## 6. Catatan
Judul: Catatan singkat
Tiga tulisan, tampil utuh saat dibuka (accordion atau halaman baca sederhana):

A. "Mengapa kami menjaga makna gandul"
Tidak semua santri kami orang Jawa, tetapi makna gandul tetap kami pakai dalam mengaji kitab. Inilah cara para guru dahulu menjaga ketelitian. Dengan makna gandul, santri tidak hanya memahami isi kitab, tetapi juga kedudukan setiap kata dalam kalimat. Kami menyertainya dengan terjemah bahasa Indonesia, agar tradisi terjaga dan pemahaman tetap utuh.

B. "Fikih yang dekat dengan kehidupan santri"
Di ruang kelas, santri sering bertanya, "Lalu bagaimana dengan keadaan sekarang?" Contoh dalam kitab lahir dari masyarakat yang berbeda dengan kehidupan hari ini, ketika orang berwudu dari keran dan berbelanja lewat ponsel. Dari kegelisahan itulah Syarah Taqrib ditulis: bukan untuk menggantikan syarah para ulama, melainkan menjadi jembatan bagi santri.

C. "Rumah dan pondok berjalan seiring"
Rasulullah ﷺ bersabda, "Setiap kalian adalah pemimpin, dan setiap kalian akan dimintai pertanggungjawaban atas yang dipimpinnya." (HR. Al-Bukhari no. 893 dan Muslim no. 1829). Pendidikan anak tidak selesai di gerbang sekolah atau pondok. Guru membimbing di kelas, orang tua membimbing di rumah. Kebiasaan baik tumbuh paling kuat ketika keduanya berjalan seiring.

## 7. Galeri
Judul: Suasana Al-Iman
Tiga foto (ruang kelas, perpustakaan, lapangan) dengan keterangan singkat. Susunan tidak simetris.

## 8. Kontak
Judul: Mari bersilaturahmi
Teks: Untuk undangan kajian, kunjungan lembaga, atau kerja sama pendidikan, silakan menghubungi melalui WhatsApp.
- WhatsApp: 0823-8070-9088
- Alamat: Jl. Al-Iman, Kampung Dwi Warga Tunggal Jaya, Kec. Banjar Agung, Kab. Tulang Bawang, Lampung 34682 (belakang BRI Cabang Unit 2)

Tiga tombol WhatsApp ke https://wa.me/6282380709088 dengan pesan awal berbeda (encode dengan benar):
- "Undangan kajian": Assalamu'alaikum Ustadz, saya [nama] dari [tempat] ingin mengundang Ustadz mengisi kajian pada [tanggal].
- "Kunjungan lembaga": Assalamu'alaikum Ustadz, saya [nama] dari [lembaga] ingin berkunjung ke Al-Iman pada [tanggal].
- "Kerja sama": Assalamu'alaikum Ustadz, saya [nama] dari [lembaga] ingin membicarakan kerja sama pendidikan.
(Tanda kurung siku di dalam pesan WhatsApp ini memang sengaja, untuk diisi pengirim.)

Tidak perlu formulir isian.

## Footer
Logo yayasan, nama lengkap, tautan menu, tautan situs yayasan, dan "© 2026 Fathu Sururi".

# SETELAH SELESAI

Periksa sendiri lalu laporkan singkat dalam bahasa Indonesia: (1) semua foto tampil, (2) tidak ada geser samping di lebar 360 px, (3) semua tautan benar, (4) tidak ada data di luar prompt ini, (5) `npm run build` berhasil.

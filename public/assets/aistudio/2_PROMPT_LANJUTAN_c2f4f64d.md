# PROMPT LANJUTAN
Kirim satu per satu di chat AI Studio, setelah website pertama jadi. Ganti bagian dalam [kurung siku] sebelum dikirim.

## A. Jika foto tidak muncul
Foto sudah saya unggah lewat panel file. Pindahkan semuanya ke `public/foto/` tanpa mengubah nama, perbaiki path-nya, dan pastikan tampil di pratinjau maupun hasil build. Jangan ganti dengan gambar lain.

## B. Mengisi riwayat pendidikan
Isi daftar `pendidikan` di `src/data/profil.ts` dengan data berikut, lalu tampilkan sebagai garis waktu di bagian Tentang. Jangan menambah data lain.
- [tahun masuk]-[tahun lulus], [nama pesantren/sekolah/kampus], [jurusan/program]

## C. Mengisi organisasi dan penghargaan
Isi daftar `organisasi` dan `penghargaan` dengan data berikut dan tampilkan ringkas setelah bagian Tentang.
- Organisasi: [jabatan], [nama organisasi], [periode]
- Penghargaan: [nama penghargaan], [pemberi], [tahun]

## D. Menambah jadwal kajian
Isi `jadwalKajian` dan tampilkan sebelum bagian Kontak. Jadwal yang tanggalnya sudah lewat disembunyikan otomatis.
- [hari, tanggal], [jam] WIB, [tema], [tempat]

## E. Merapikan tampilan ponsel
Periksa website di lebar 360 px dan 390 px. Perbaiki teks yang terlalu kecil, tombol yang lebih kecil dari 44 px, jarak yang terlalu rapat, dan potret yang terpotong. Jangan mengubah isi teks.

## F. Sebelum diunggah ke Hostinger
Pastikan website statis murni tanpa API key. Jalankan `npm run build`, pastikan folder `dist` memuat semua foto, lalu jelaskan langkah mengunggah isi `dist` ke `public_html` di Hostinger untuk pemula.

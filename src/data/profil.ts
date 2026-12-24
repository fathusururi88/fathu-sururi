/**
 * =============================================================================
 * FILE DATA UTAMA: src/data/profil.ts
 * =============================================================================
 * Seluruh teks, tautan, foto, dan data opsional pada website ini bersumber
 * dari SATU file ini. Untuk memperbarui isi website, cukup ubah nilai di bawah
 * lalu jalankan ulang `npm run build`.
 *
 * Aturan penting:
 * - Biarkan daftar opsional (`pendidikan`, `organisasi`, `penghargaan`,
 *   `jadwalKajian`, `video`) tetap kosong `[]` bila datanya belum tersedia.
 *   Bagian tersebut (serta tautan menunya) otomatis disembunyikan dari website.
 * - Pastikan foto disimpan di folder `public/foto/` dengan nama file yang sama
 *   persis agar terbaca di pratinjau maupun hasil build statis (Hostinger).
 * =============================================================================
 */

export interface MediaAsset {
  /** Path relatif ke folder public/foto/ */
  src: string;
  /** URL cadangan resmi (khusus potret & logo yayasan bila file lokal belum diunggah) */
  fallbackSrc?: string;
  /** Teks alternatif untuk aksesibilitas */
  alt: string;
  /** Keterangan singkat bila foto belum diunggah (hanya tampil pada kotak polos hijau muda) */
  labelPolos: string;
  /** Keterangan foto untuk galeri atau arsip */
  caption?: string;
}

export interface FaktaRingkas {
  label: string;
  nilai: string;
}

export interface LembagaItem {
  nama: string;
  berdiri?: string;
  akreditasi?: string;
  deskripsi: string;
  detailTambahan?: string;
  instagramUrl: string;
  instagramLabel: string;
  adalahPesantren?: boolean;
}

export interface GarisWaktuItem {
  tahun: string;
  peristiwa: string;
}

export interface NilaiItem {
  urutan: string;
  judul: string;
  keterangan: string;
}

export interface KaryaItem {
  judul: string;
  deskripsi: string;
  status?: 'Sedang ditulis' | 'Sedang dikembangkan';
  url?: string;
  urlLabel?: string;
}

export interface KelompokKarya {
  nama: string;
  items: KaryaItem[];
}

export interface CatatanItem {
  id: string;
  kode: string;
  judul: string;
  isi: string;
}

export interface TombolWhatsApp {
  label: string;
  pesan: string;
}

/* ---------- TIPE DATA OPSIONAL (siap diisi ketika data tersedia) ---------- */

export interface PendidikanItem {
  periode?: string;
  institusi: string;
  program?: string;
}

export interface OrganisasiItem {
  jabatan?: string;
  nama: string;
  periode?: string;
}

export interface PenghargaanItem {
  nama: string;
  pemberi: string;
  tahun: string;
}

export interface JadwalKajianItem {
  /** Format ISO YYYY-MM-DD agar jadwal yang sudah lewat disembunyikan otomatis */
  tanggalIso: string;
  hariTanggal: string;
  jam: string;
  tema: string;
  tempat: string;
}

export interface VideoItem {
  judul: string;
  url: string;
  keterangan?: string;
}

/* ============================================================================
 * 1. DATA IDENTITAS & FOTO
 * ============================================================================ */

export const profil = {
  identitas: {
    namaPendek: 'Ust. Fathu Sururi',
    namaLengkap: 'Ust. Fathu Sururi, S.H.I.',
    namaKaki: 'Fathu Sururi',
    jabatanRingkas: 'Ketua Yayasan & Direktur Eksekutif Al-Iman · Pengasuh Pesantren',
    situsYayasanUrl: 'https://www.yayasanaliman.com',
    situsYayasanLabel: 'yayasanaliman.com',
    whatsappNomorTampil: '0823-8070-9088',
    whatsappNomorE164: '6282380709088',
    alamat:
      'Jl. Al-Iman, Kampung Dwi Warga Tunggal Jaya, Kec. Banjar Agung, Kab. Tulang Bawang, Lampung 34682 (belakang BRI Cabang Unit 2)',
    copyright: '© 2026 Fathu Sururi',
  },

  foto: {
    potretHero: {
      src: './foto/potret-fathu-sururi.png',
      fallbackSrc: 'https://www.yayasanaliman.com/assets/fathu-sururi.jpg',
      alt: 'Potret Ust. Fathu Sururi, S.H.I., Ketua Yayasan dan Pengasuh Pondok Pesantren Al-Iman',
      labelPolos: 'Potret Ust. Fathu Sururi, S.H.I.',
    } satisfies MediaAsset,
    potretKotak: {
      src: './foto/potret-kotak.jpg',
      fallbackSrc: 'https://www.yayasanaliman.com/assets/fathu-sururi.jpg',
      alt: 'Potret wajah Ust. Fathu Sururi, S.H.I.',
      labelPolos: 'Potret Ust. Fathu Sururi, S.H.I.',
    } satisfies MediaAsset,
    logoYayasan: {
      src: './foto/logo-yayasan.png',
      fallbackSrc: 'https://www.yayasanaliman.com/assets/logo-yayasan.png',
      alt: 'Logo Yayasan Al-Iman Linahdlatil Ulama',
      labelPolos: 'Logo Yayasan Al-Iman',
    } satisfies MediaAsset,
    kampusUpacara: {
      src: './foto/kampus-upacara.jpg',
      alt: 'Kegiatan upacara di halaman kampus Yayasan Al-Iman Linahdlatil Ulama',
      labelPolos: 'Halaman Kampus Al-Iman',
    } satisfies MediaAsset,
    kampusMasjid: {
      src: './foto/kampus-masjid.jpg',
      alt: 'Masjid dan gedung kampus Yayasan Al-Iman Linahdlatil Ulama',
      labelPolos: 'Masjid dan Gedung Kampus',
    } satisfies MediaAsset,
    pesantrenAsrama: {
      src: './foto/pesantren-asrama.jpg',
      alt: 'Asrama santri Pondok Pesantren Al-Iman',
      labelPolos: 'Asrama Santri Pondok Pesantren Al-Iman',
    } satisfies MediaAsset,
  },

  /* ==========================================================================
   * 2. HERO
   * ========================================================================== */
  hero: {
    teksKecil: 'Ketua Yayasan & Direktur Eksekutif Al-Iman · Pengasuh Pesantren',
    judul: 'Ust. Fathu Sururi, S.H.I.',
    kalimatUtama: 'Merawat tradisi pesantren, menyiapkan generasi yang siap mendunia.',
    penjelasan:
      'Memimpin Yayasan Al-Iman Linahdlatil Ulama di Tulang Bawang, Lampung, yang menaungi tiga sekolah formal dan satu pondok pesantren.',
    tombolUtamaLabel: 'Undang mengisi kajian',
    tombolKeduaLabel: 'Kenali lebih dekat',
  },

  /* ==========================================================================
   * 3. TENTANG
   * ========================================================================== */
  tentang: {
    judul: 'Meneruskan amanah para perintis',
    paragraf: [
      'Fathu Sururi adalah putra KH. Muhammad Fuad Abdurrahman dan generasi kedua yang memimpin Yayasan Al-Iman Linahdlatil Ulama. Yayasan ini dirintis ayahandanya pada tahun 1990 di Dwi Warga Tunggal Jaya, Kecamatan Banjar Agung, Tulang Bawang.',
      'Sebagai Ketua Yayasan dan Direktur Eksekutif, beliau memimpin arah pengembangan lembaga, tata kelola, dan mutu pendidikan. Di Pondok Pesantren Al-Iman, beliau adalah Pengasuh yang membidangi pendidikan dan mutu, sekaligus pengajar kitab bagi para santri.',
      'Di luar kampus, beliau mengisi ceramah dan pengajian di masyarakat. Minat keilmuannya meliputi fikih perbandingan, filsafat pendidikan Islam, dan pemanfaatan teknologi untuk tata kelola lembaga. Di waktu senggang, beliau bermain bulu tangkis.',
    ],
    sisipanJudul: 'Akar keilmuan',
    sisipanIsi:
      "KH. Muhammad Fuad Abdurrahman adalah cucu KH. Mas Abdurrahman, tokoh utama pendiri Mathla'ul Anwar di Banten.",
    faktaRingkas: [
      {
        label: 'Peran',
        nilai: 'Ketua Yayasan, Direktur Eksekutif, Pengasuh Pesantren',
      },
      {
        label: 'Domisili kegiatan',
        nilai: 'Tulang Bawang, Lampung',
      },
      {
        label: 'Bidang',
        nilai: 'Pendidikan Islam, fikih, tata kelola lembaga',
      },
    ] satisfies FaktaRingkas[],
  },

  /* ==========================================================================
   * 4. LEMBAGA & GARIS WAKTU YAYASAN
   * ========================================================================== */
  lembaga: {
    judul: 'Tiga sekolah, satu pesantren, satu ekosistem',
    pengantar:
      'Pagi hari para santri belajar di sekolah formal, malam hari mereka mengaji Al-Qur\'an dan kitab. Per November 2026, 813 siswa dan santri belajar di Al-Iman.',
    tautanYayasanLabel: 'Kunjungi situs resmi yayasan',
    tautanYayasanUrl: 'https://www.yayasanaliman.com',
    daftar: [
      {
        nama: 'MTs Al-Iman IBS Secondary',
        berdiri: 'Berdiri 1996',
        akreditasi: 'Akreditasi B',
        deskripsi:
          'Madrasah berbasis Integrated Boarding School dengan pengayaan kurikulum internasional.',
        instagramUrl: 'https://instagram.com/alimanibs_secondary',
        instagramLabel: '@alimanibs_secondary',
      },
      {
        nama: "SMP Sains Qur'an Al-Iman",
        berdiri: 'Berdiri 2022',
        akreditasi: 'Akreditasi A',
        deskripsi: "Memadukan Al-Qur'an, sains, dan bahasa Inggris aktif.",
        instagramUrl: 'https://instagram.com/smpsqaliman',
        instagramLabel: '@smpsqaliman',
      },
      {
        nama: 'SMK Al-Iman IBS',
        berdiri: 'Berdiri 1994',
        akreditasi: 'Akreditasi A',
        deskripsi:
          'Tujuh kompetensi keahlian: Akuntansi, Manajemen Perkantoran, Farmasi, Keperawatan, Teknik Komputer Jaringan, Teknik Kendaraan Ringan, dan Teknik Bisnis Sepeda Motor.',
        instagramUrl: 'https://instagram.com/alimanibs',
        instagramLabel: '@alimanibs',
      },
      {
        nama: 'Pondok Pesantren Al-Iman',
        deskripsi:
          "Madrasah Diniyah dan Madrasah Al-Qur'an, dengan tradisi makna gandul Jawa yang disertai terjemah bahasa Indonesia.",
        instagramUrl: 'https://instagram.com/ppm.alimanlampung',
        instagramLabel: '@ppm.alimanlampung',
        adalahPesantren: true,
      },
    ] satisfies LembagaItem[],
    garisWaktuJudul: 'Garis waktu yayasan',
    garisWaktu: [
      {
        tahun: '1990',
        peristiwa: 'Dirintis dengan nama Yayasan Al-Istiqomah Tulang Bawang',
      },
      {
        tahun: '1994',
        peristiwa: 'SMK Al-Iman berdiri',
      },
      {
        tahun: '1996',
        peristiwa: 'MTs Al-Iman berdiri',
      },
      {
        tahun: '2009',
        peristiwa: 'Berganti nama menjadi Yayasan Al-Iman Linahdlatil Ulama',
      },
      {
        tahun: '2022',
        peristiwa: "SMP Sains Qur'an Al-Iman berdiri",
      },
    ] satisfies GarisWaktuItem[],
  },

  /* ==========================================================================
   * 5. GAGASAN
   * ========================================================================== */
  gagasan: {
    judul: 'Pendidikan yang membentuk manusia seutuhnya',
    kutipan:
      'Pendidikan bukan sekadar memindahkan ilmu dari guru kepada murid, melainkan proses membentuk manusia seutuhnya.',
    kutipanKeterangan: 'Fathu Sururi, Sambutan Ketua Yayasan',
    ayatArab:
      'يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنْكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ',
    ayatTerjemah:
      'Allah akan mengangkat derajat orang-orang yang beriman di antara kamu dan orang-orang yang diberi ilmu beberapa derajat.',
    ayatSumber: 'QS. Al-Mujadilah: 11',
    nilaiJudul: 'Lima nilai Al-Iman',
    nilai: [
      {
        urutan: '01',
        judul: 'Iman',
        keterangan: 'keyakinan yang kokoh sebagai landasan setiap langkah',
      },
      {
        urutan: '02',
        judul: 'Ilmu',
        keterangan: 'semangat menuntut ilmu agama dan umum sepanjang hayat',
      },
      {
        urutan: '03',
        judul: 'Akhlak',
        keterangan: "adab mulia yang berlandaskan Al-Qur'an dan teladan Rasulullah",
      },
      {
        urutan: '04',
        judul: 'Amal',
        keterangan: 'kesungguhan mewujudkan ilmu dalam tindakan nyata',
      },
      {
        urutan: '05',
        judul: 'Impact',
        keterangan: 'manfaat yang luas bagi umat, bangsa, dan peradaban',
      },
    ] satisfies NilaiItem[],
    penutup: 'From Al-Iman to Lasting Global Impact',
  },

  /* ==========================================================================
   * 6. KARYA
   * ========================================================================== */
  karya: {
    judul: 'Karya dan ikhtiar',
    kelompok: [
      {
        nama: 'Kitab dan pendidikan',
        items: [
          {
            judul: 'Syarah Taqrib',
            status: 'Sedang ditulis',
            deskripsi:
              "Syarah matan Abu Syuja' untuk santri, dengan contoh kehidupan masa kini dan kaitannya dengan hukum di Indonesia.",
          },
          {
            judul: 'Jurnal Cita-Cita & Ibadah',
            deskripsi:
              "Buku pegangan siswa MTs dan SMP Sains Qur'an Al-Iman. Edisi uji coba tahun ajaran 2026/2027.",
          },
          {
            judul: 'Program Kosakata Bahasa',
            deskripsi:
              'Pembiasaan kosakata bahasa Inggris bertahap untuk santri selama enam tahun, dari jenjang MTs/SMP hingga SMK.',
          },
        ],
      },
      {
        nama: 'Digitalisasi lembaga',
        items: [
          {
            judul: 'Situs resmi Yayasan Al-Iman',
            deskripsi: 'Profil yayasan dan lembaga pendidikannya.',
            url: 'https://www.yayasanaliman.com',
            urlLabel: 'www.yayasanaliman.com',
          },
          {
            judul: 'Prestasi Al-Iman',
            deskripsi: 'Pencatatan prestasi siswa di setiap lembaga.',
            url: 'https://prestasi.yayasanaliman.com',
            urlLabel: 'prestasi.yayasanaliman.com',
          },
          {
            judul: 'Buku Tamu Digital',
            deskripsi: 'Pencatatan kunjungan tamu yayasan.',
            url: 'https://bukutamu.yayasanaliman.com',
            urlLabel: 'bukutamu.yayasanaliman.com',
          },
          {
            judul: 'AIMS',
            status: 'Sedang dikembangkan',
            deskripsi: 'Sistem manajemen terpadu untuk yayasan.',
          },
        ],
      },
    ] as KelompokKarya[],
  },

  /* ==========================================================================
   * 7. CATATAN
   * ========================================================================== */
  catatan: {
    judul: 'Catatan singkat',
    daftar: [
      {
        id: 'makna-gandul',
        kode: 'A',
        judul: 'Mengapa kami menjaga makna gandul',
        isi: 'Tidak semua santri kami orang Jawa, tetapi makna gandul tetap kami pakai dalam mengaji kitab. Inilah cara para guru dahulu menjaga ketelitian. Dengan makna gandul, santri tidak hanya memahami isi kitab, tetapi juga kedudukan setiap kata dalam kalimat. Kami menyertainya dengan terjemah bahasa Indonesia, agar tradisi terjaga dan pemahaman tetap utuh.',
      },
      {
        id: 'fikih-dekat-kehidupan',
        kode: 'B',
        judul: 'Fikih yang dekat dengan kehidupan santri',
        isi: 'Di ruang kelas, santri sering bertanya, "Lalu bagaimana dengan keadaan sekarang?" Contoh dalam kitab lahir dari masyarakat yang berbeda dengan kehidupan hari ini, ketika orang berwudu dari keran dan berbelanja lewat ponsel. Dari kegelisahan itulah Syarah Taqrib ditulis: bukan untuk menggantikan syarah para ulama, melainkan menjadi jembatan bagi santri.',
      },
      {
        id: 'rumah-dan-pondok',
        kode: 'C',
        judul: 'Rumah dan pondok berjalan seiring',
        isi: 'Rasulullah ﷺ bersabda, "Setiap kalian adalah pemimpin, dan setiap kalian akan dimintai pertanggungjawaban atas yang dipimpinnya." (HR. Al-Bukhari no. 893 dan Muslim no. 1829). Pendidikan anak tidak selesai di gerbang sekolah atau pondok. Guru membimbing di kelas, orang tua membimbing di rumah. Kebiasaan baik tumbuh paling kuat ketika keduanya berjalan seiring.',
      },
    ] satisfies CatatanItem[],
  },

  /* ==========================================================================
   * 8. GALERI
   * ========================================================================== */
  galeri: {
    judul: 'Suasana Al-Iman',
    foto: [
      {
        src: './foto/ruang-kelas.jpg',
        alt: 'Suasana ruang kelas di Yayasan Al-Iman Linahdlatil Ulama',
        labelPolos: 'Ruang Kelas',
        caption: 'Ruang kelas',
      },
      {
        src: './foto/perpustakaan.jpg',
        alt: 'Suasana perpustakaan di Yayasan Al-Iman Linahdlatil Ulama',
        labelPolos: 'Perpustakaan',
        caption: 'Perpustakaan',
      },
      {
        src: './foto/kampus-lapangan.jpg',
        alt: 'Lapangan olahraga di kawasan kampus Yayasan Al-Iman Linahdlatil Ulama',
        labelPolos: 'Lapangan Olahraga',
        caption: 'Lapangan olahraga',
      },
    ] satisfies MediaAsset[],
  },

  /* ==========================================================================
   * 9. KONTAK
   * ========================================================================== */
  kontak: {
    judul: 'Mari bersilaturahmi',
    teks: 'Untuk undangan kajian, kunjungan lembaga, atau kerja sama pendidikan, silakan menghubungi melalui WhatsApp.',
    tombolWhatsApp: [
      {
        label: 'Undangan kajian',
        pesan:
          "Assalamu'alaikum Ustadz, saya [nama] dari [tempat] ingin mengundang Ustadz mengisi kajian pada [tanggal].",
      },
      {
        label: 'Kunjungan lembaga',
        pesan:
          "Assalamu'alaikum Ustadz, saya [nama] dari [lembaga] ingin berkunjung ke Al-Iman pada [tanggal].",
      },
      {
        label: 'Kerja sama',
        pesan:
          "Assalamu'alaikum Ustadz, saya [nama] dari [lembaga] ingin membicarakan kerja sama pendidikan.",
      },
    ] satisfies TombolWhatsApp[],
  },

  /* ==========================================================================
   * 10. DAFTAR OPSIONAL (Sengaja dikosongkan — otomatis tersembunyi bila [])
   * --------------------------------------------------------------------------
   * Isi masing-masing daftar di bawah bila data resmi sudah tersedia.
   * Selama masih `[]`, bagian dan tautannya di menu tidak ditampilkan.
   * ========================================================================== */

  /**
   * Riwayat pendidikan (ditampilkan sebagai daftar berurutan di bagian Tentang).
   * Tambahkan `periode` (mis. '2006-2010') kapan saja bila tahunnya siap diisi.
   */
  pendidikan: [
    { institusi: 'SDN 1 Dwi Warga Tunggal Jaya' },
    { institusi: 'MTs Al-Iman Banjar Agung' },
    { institusi: 'Ponpes Darul Rahman Jakarta' },
    { institusi: 'SMK Al-Iman' },
    { institusi: 'MA Al-Hikmah Bandar Lampung' },
    { institusi: 'S1 IAIN Sunan Ampel Surabaya' },
    { institusi: 'S2 Universitas Saburai', program: 'Manajemen' },
    { institusi: 'S2 UMALA Metro' },
  ] as PendidikanItem[],

  /**
   * Riwayat organisasi (ditampilkan setelah bagian Tentang).
   * Tambahkan `periode` (mis. '2020-2025') kapan saja bila tahunnya siap diisi.
   */
  organisasi: [
    { nama: 'OSIS MTs sampai MA' },
    { jabatan: 'Pradana', nama: 'MA Al-Hikmah' },
    { jabatan: 'Presiden Mahasantri', nama: 'Ponpes Mahasantri Sunan Ampel' },
    { nama: 'IPNU IAIN Sunan Ampel' },
    { nama: 'PAC GP Ansor Banjar Agung' },
    { nama: 'PC GP Ansor Tulang Bawang' },
    { nama: 'FKUB (Forum Kerukunan Umat Beragama) Tulang Bawang' },
    { nama: 'MUI Tulang Bawang' },
    { nama: 'TDA (Tangan Di Atas) Tulang Bawang' },
    { nama: 'IIBF Tulang Bawang' },
    { nama: "Da'i Kamtibmas Tulang Bawang" },
    { nama: 'IKA (Ikatan Alumni Al-Hikmah) Tulang Bawang' },
  ] as OrganisasiItem[],

  /**
   * Penghargaan dan pelatihan (ditampilkan setelah bagian Tentang).
   * Contoh pengisian:
   * {
   *   nama: 'Nama Penghargaan',
   *   pemberi: 'Lembaga Pemberi',
   *   tahun: '2024',
   * },
   */
  penghargaan: [] as PenghargaanItem[],

  /**
   * Jadwal kajian mendatang (ditampilkan sebelum bagian Kontak).
   * Jadwal yang `tanggalIso`-nya sudah lewat otomatis disembunyikan.
   * Contoh pengisian:
   * {
   *   tanggalIso: '2027-01-15',
   *   hariTanggal: 'Jumat, 15 Januari 2027',
   *   jam: '19.30',
   *   tema: 'Tema Kajian',
   *   tempat: 'Nama Masjid / Lokasi',
   * },
   */
  jadwalKajian: [] as JadwalKajianItem[],

  /**
   * Tautan video ceramah atau dokumentasi (ditampilkan sebelum bagian Kontak).
   * Contoh pengisian:
   * {
   *   judul: 'Judul Video',
   *   url: 'https://youtube.com/watch?v=...',
   *   keterangan: 'Keterangan singkat acara',
   * },
   */
  video: [] as VideoItem[],
};

/** Helper untuk membentuk tautan WhatsApp dengan pesan ter-encode rapi. */
export function buatTautanWhatsApp(pesan: string): string {
  return `https://wa.me/${profil.identitas.whatsappNomorE164}?text=${encodeURIComponent(pesan)}`;
}

/** Mengambil daftar jadwal kajian yang tanggalnya hari ini atau belum lewat. */
export function ambilJadwalKajianAktif(): JadwalKajianItem[] {
  const sekarang = new Date();
  sekarang.setHours(0, 0, 0, 0);

  return profil.jadwalKajian.filter((item) => {
    const tanggal = new Date(`${item.tanggalIso}T00:00:00`);
    return !Number.isNaN(tanggal.getTime()) && tanggal >= sekarang;
  });
}

export interface NavItem {
  id: string;
  label: string;
}

/** Daftar navigasi dinamis: bagian opsional hanya masuk menu jika berisi data. */
export function ambilDaftarMenu(): NavItem[] {
  const jadwalAktif = ambilJadwalKajianAktif();
  const menu: NavItem[] = [
    { id: 'tentang', label: 'Tentang' },
    ...(profil.organisasi.length > 0 || profil.penghargaan.length > 0
      ? [{ id: 'kiprah', label: 'Organisasi' }]
      : []),
    { id: 'lembaga', label: 'Lembaga' },
    { id: 'gagasan', label: 'Gagasan' },
    { id: 'karya', label: 'Karya' },
    { id: 'catatan', label: 'Catatan' },
    ...(jadwalAktif.length > 0 ? [{ id: 'jadwal', label: 'Jadwal' }] : []),
    ...(profil.video.length > 0 ? [{ id: 'video', label: 'Video' }] : []),
    { id: 'kontak', label: 'Kontak' },
  ];

  return menu;
}

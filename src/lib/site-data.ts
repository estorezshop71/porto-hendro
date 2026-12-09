export const jenjangOptions = [
  "SMA/SMK",
  "D3",
  "D4/S1",
  "S2",
  "S3",
  "Lainnya",
] as const;

export type Jenjang = (typeof jenjangOptions)[number];

export const platformKeys = [
  "linkedin",
  "github",
  "instagram",
  "behance",
  "dribbble",
  "website",
] as const;

export type Platform = (typeof platformKeys)[number];

export const platformLabels: Record<Platform, string> = {
  linkedin: "LinkedIn",
  github: "GitHub",
  instagram: "Instagram",
  behance: "Behance",
  dribbble: "Dribbble",
  website: "Website",
};

export type TautanSosial = Record<Platform, string>;

export type Profil = {
  nama: string;
  headline: string;
  headlineEn?: string | null;
  bio: string;
  bioEn?: string | null;
  fotoUrl: string | null;
  tautan: TautanSosial;
};

export type Pendidikan = {
  id: number;
  institusi: string;
  jenjang: Jenjang;
  jurusan: string | null;
  jurusanEn?: string | null;
  tahunMulai: number;
  tahunSelesai: number | null;
};

export type Pengalaman = {
  id: number;
  jabatan: string;
  jabatanEn?: string | null;
  perusahaan: string;
  tanggalMulai: string;
  tanggalSelesai: string | null;
  deskripsi: string | null;
  deskripsiEn?: string | null;
};

export type Proyek = {
  id: number;
  judul: string;
  judulEn?: string | null;
  slug: string;
  ringkasan: string;
  ringkasanEn?: string | null;
  deskripsi: string;
  deskripsiEn?: string | null;
  gambarUrl: string | null;
  tanggalProyek: string;
  tautanProyek: string | null;
};

export type CvFile = {
  fileUrl: string;
  namaFile: string;
  ukuranByte: number;
  updatedAt: string;
};

export type PesanKontak = {
  id: number;
  nama: string;
  email: string;
  pesan: string;
  createdAt: string;
};

export const tautanKosong: TautanSosial = {
  linkedin: "",
  github: "",
  instagram: "",
  behance: "",
  dribbble: "",
  website: "",
};

export const profilKosong: Profil = {
  nama: "Hendro Wahyudi",
  headline: "",
  headlineEn: null,
  bio: "",
  bioEn: null,
  fotoUrl: null,
  tautan: tautanKosong,
};

export const profilDummy: Profil = {
  nama: "Hendro Wahyudi",
  headline:
    "Information Technology Officer dengan pengalaman lebih dari 20 tahun di infrastruktur dan operasional TI",
  headlineEn:
    "Information Technology Officer with over 20 years of experience in IT infrastructure and operations",
  bio: "Saya mengelola infrastruktur TI, analisis sistem, dan dukungan teknologi untuk operasional perusahaan. Fokus saya adalah perencanaan teknologi, pengendalian anggaran, dan memastikan jaringan serta layanan TI tetap stabil.",
  bioEn:
    "I manage IT infrastructure, systems analysis, and technology support for enterprise operations. My focus is technology planning, budget control, and keeping networks and IT services reliable.",
  fotoUrl: "/images/profil-hendro.jpg",
  tautan: {
    linkedin: "https://www.linkedin.com/in/hendro-wahyudi",
    github: "https://github.com/estorezshop71",
    instagram: "",
    behance: "",
    dribbble: "",
    website: "",
  },
};

export const pendidikanDummy: Pendidikan[] = [
  {
    id: 1,
    institusi: "Universitas Budi Luhur",
    jenjang: "D4/S1",
    jurusan: "Sistem Informasi, Komputerisasi Akuntansi",
    jurusanEn: "Information Systems, Computerized Accounting",
    tahunMulai: 1996,
    tahunSelesai: 2000,
  },
];

export const pengalamanDummy: Pengalaman[] = [
  {
    id: 1,
    jabatan: "Chief Information Technology",
    jabatanEn: "Chief Information Technology",
    perusahaan: "PT Roki Indonesia",
    tanggalMulai: "2014-01",
    tanggalSelesai: "2024-12",
    deskripsi:
      "Mengelola infrastruktur perangkat keras penting, termasuk server, kinerja CPU, firewall enterprise, dan bandwidth internet. Menyusun rencana investasi TI tahunan, mengawasi kepatuhan lisensi perangkat lunak, serta memimpin tim dukungan teknis untuk instalasi dan perbaikan sistem.",
    deskripsiEn:
      "Managed critical hardware infrastructure including servers, CPU performance, enterprise firewalls, and internet bandwidth. Prepared annual IT investment plans, oversaw software license compliance, and led technical support teams for system installations and troubleshooting.",
  },
  {
    id: 2,
    jabatan: "Information Technology Executive",
    jabatanEn: "Information Technology Executive",
    perusahaan: "PT Araya Steel Tube Indonesia",
    tanggalMulai: "2013-01",
    tanggalSelesai: "2014-12",
    deskripsi:
      "Menjaga jaringan lokal dan kestabilan koneksi internet untuk operasional kantor. Menyusun perencanaan kegiatan TI dan menjalin kerja sama dengan vendor teknologi untuk mendukung kebutuhan perangkat keras dan perangkat lunak.",
    deskripsiEn:
      "Maintained local area networks and reliable internet connectivity for office operations. Planned IT initiatives and coordinated with technology vendors to fulfill hardware and software needs.",
  },
  {
    id: 3,
    jabatan: "IT Specialist",
    jabatanEn: "IT Specialist",
    perusahaan: "PT Suzuran Indonesia",
    tanggalMulai: "2006-01",
    tanggalSelesai: "2013-12",
    deskripsi:
      "Menangani pemeliharaan, penerapan, dan konfigurasi perangkat keras serta perangkat lunak. Merawat konfigurasi LAN, sistem absensi fingerprint, dan berkoordinasi dengan vendor TI untuk pembaruan sistem.",
    deskripsiEn:
      "Handled maintenance, deployment, and configuration of hardware and software. Maintained LAN setups, fingerprint attendance systems, and coordinated with IT vendors for system upgrades.",
  },
];

export const proyekDummy: Proyek[] = [
  {
    id: 1,
    judul: "E-Storez71",
    judulEn: "E-Storez71",
    slug: "e-storez71",
    ringkasan:
      "Toko online tanpa akun pelanggan dengan pembayaran QRIS dan transfer BCA, ongkir otomatis dari RajaOngkir, serta dashboard admin.",
    ringkasanEn:
      "Guest-checkout online store with QRIS and BCA bank transfer payments, automated RajaOngkir shipping rates, and an admin dashboard.",
    deskripsi:
      "Saya membangun E-Storez71 sebagai toko online yang bisa dipakai pelanggan tanpa membuat akun. Katalog menampilkan produk beserta varian, berat, dan status stok. Keranjang tersimpan di browser dan harganya selalu disinkronkan dengan data terbaru dari server.\n\nDi halaman checkout, pembeli mengisi alamat, memilih kurir, dan menerapkan kode diskon. Ongkos kirim dihitung otomatis lewat RajaOngkir untuk JNE, J&T, dan SiCepat. Pembayaran dilakukan melalui transfer Bank BCA atau QRIS, lalu dikonfirmasi ke admin lewat WhatsApp. Pelanggan dapat memeriksa riwayat pesanan dengan kode pesanan dan email.\n\nAdmin mengelola produk, stok varian, pesanan, dan kode diskon melalui dashboard. Setelah pembayaran dikonfirmasi, stok berkurang otomatis dan email konfirmasi dikirim melalui Resend. Aplikasi ini dibangun dengan Next.js, PostgreSQL, Drizzle ORM, dan Better Auth.",
    deskripsiEn:
      "I built E-Storez71 as an online store that shoppers can use without creating an account. The catalog displays products with variants, weights, and stock status. The cart is stored in the browser with prices always synced against live server data.\n\nAt checkout, buyers enter their address, select a courier, and apply discount codes. Shipping costs are calculated automatically via RajaOngkir for JNE, J&T, and SiCepat. Payments support Bank BCA transfer or QRIS with WhatsApp confirmation, and customers can track orders using their order code and email.\n\nAdmins manage products, variant stock, orders, and discount codes from the dashboard. Once payment is confirmed, stock deducts automatically and confirmation emails are sent via Resend. Built with Next.js, PostgreSQL, Drizzle ORM, and Better Auth.",
    gambarUrl: "/images/proyek-e-storez71.jpg",
    tanggalProyek: "2026-12-07",
    tautanProyek: "https://github.com/estorezshop71/e-storez71",
  },
  {
    id: 2,
    judul: "Kopi Rasa POS",
    judulEn: "Kopi Rasa POS",
    slug: "kopi-rasa-pos",
    ringkasan:
      "Aplikasi kasir dan back office untuk kedai kopi dengan katalog, pembayaran, struk, laporan penjualan, dan pengelolaan pengguna.",
    ringkasanEn:
      "Point of sale and back-office app for coffee shops featuring menu catalog, checkout, receipts, sales reports, and user management.",
    deskripsi:
      "Kopi Rasa POS adalah aplikasi point of sale untuk kedai kopi yang mencakup alur pelanggan, kasir, back office, dan super admin. Pelanggan dapat memilih menu, meninjau pesanan, dan memantau status. Kasir memakai katalog produk dengan keranjang, proses pembayaran, serta struk digital.\n\nBack office menyediakan dashboard penjualan, laporan, pengelolaan produk dan kategori, transaksi, pengguna, dan pengaturan. Super admin dapat mengelola akun pengguna tingkat lanjut. Aplikasi dibangun dengan Next.js, TypeScript, dan Tailwind CSS, memakai penyimpanan lokal untuk demo MVP serta foto produk asli di katalog.\n\nSaya mengerjakan alur antarmuka, validasi, dan pengujian. Proyek ini memiliki 21 rute dan 94 unit test yang lulus saat rilis demo.",
    deskripsiEn:
      "Kopi Rasa POS is a point-of-sale application for coffee shops covering customer, cashier, back-office, and super-admin workflows. Customers browse menus, review orders, and track status, while cashiers handle cart management, payments, and digital receipts.\n\nThe back office provides sales dashboards, reporting, product and category management, transactions, users, and settings. Built with Next.js, TypeScript, and Tailwind CSS with local storage for the MVP demo and real product photography.\n\nI developed the interface flows, validation, and testing suite, covering 21 routes and 94 passing unit tests at demo release.",
    gambarUrl: "/images/proyek-kopi-rasa-pos.jpg",
    tanggalProyek: "2026-11-17",
    tautanProyek: "https://github.com/estorezshop71/kopi-rasa-pos",
  },
  {
    id: 3,
    judul: "E-Tamu PT Greentech Indonesia",
    judulEn: "E-Tamu PT Greentech Indonesia",
    slug: "e-tamu-pt-greentech-indonesia",
    ringkasan:
      "Buku tamu digital untuk PT Greentech Indonesia dengan formulir tamu, dashboard resepsionis, QR code, dan ekspor PDF.",
    ringkasanEn:
      "Digital guestbook for PT Greentech Indonesia featuring visitor registration, receptionist dashboard, QR codes, and PDF export.",
    deskripsi:
      "E-Tamu menggantikan buku tamu konvensional di kantor PT Greentech Indonesia. Pengunjung mengisi nama, instansi, dan tujuan kunjungan, lalu menerima nomor referensi serta tiket konfirmasi. Waktu pendaftaran dicatat otomatis dalam zona WIB dan tidak berubah saat data diedit.\n\nResepsionis memakai dashboard untuk memantau kunjungan hari ini, mencari tamu, mengubah status, dan melihat rincian kunjungan. Data tamu yang dihapus dicatat dalam audit log beserta alasannya. Laporan rekap dapat diunduh sebagai PDF, dan setiap pendaftaran menyediakan QR code untuk dibagikan.\n\nVersi MVP ini berjalan sepenuhnya di browser dengan LocalStorage, tanpa backend. Aplikasi dibangun dengan React, Vite, TypeScript, dan Tailwind CSS.",
    deskripsiEn:
      "E-Tamu replaces the traditional paper guestbook at PT Greentech Indonesia. Visitors submit their name, organization, and visit purpose, receiving a reference number and confirmation pass with immutable WIB registration timestamps.\n\nReceptionists use the dashboard to monitor daily visits, search guests, update statuses, and inspect details, with deletions tracked in an audit log. Summary reports export to PDF and each registration generates a shareable QR code.\n\nThis MVP runs completely client-side with LocalStorage using React, Vite, TypeScript, and Tailwind CSS.",
    gambarUrl: "/images/proyek-e-tamu.jpg",
    tanggalProyek: "2026-11-07",
    tautanProyek: "https://github.com/estorezshop71/e-tamu",
  },
];

export const cvDummy: CvFile = {
  fileUrl: "/cv/Hendro-Wahyudi-CV.pdf",
  namaFile: "CV_Hendro_Wahyudi.pdf",
  ukuranByte: 45898,
  updatedAt: "2026-11-20T10:00:00+07:00",
};

export const pesanDummy: PesanKontak[] = [
  {
    id: 1,
    nama: "Sari Puspita",
    email: "sari.puspita@example.com",
    pesan:
      "Selamat pagi Pak Hendro, saya dari tim rekrutmen sebuah perusahaan manufaktur di Bekasi. Kami sedang mencari kepala divisi TI yang berpengalaman dalam pengelolaan infrastruktur pabrik. Apakah Bapak terbuka untuk berdiskusi mengenai peluang ini?",
    createdAt: "2026-12-07T09:15:00+07:00",
  },
  {
    id: 2,
    nama: "Dimas Prakoso",
    email: "dimas.prakoso@example.com",
    pesan:
      "Pak Hendro, kami ingin menawarkan layanan audit keamanan jaringan untuk area pabrik. Apakah ada waktu minggu depan untuk membahas kebutuhan tim Bapak terlebih dahulu?",
    createdAt: "2026-12-05T14:30:00+07:00",
  },
  {
    id: 3,
    nama: "Rani Kusuma",
    email: "rani.kusuma@example.com",
    pesan:
      "Saya membaca proyek Kopi Rasa POS di portofolio Bapak. Kami sedang menyiapkan aplikasi kasir serupa untuk jaringan kedai kopi skala menengah dan ingin meminta masukan awal mengenai alur kasir serta laporannya. Terima kasih.",
    createdAt: "2026-11-28T10:05:00+07:00",
  },
  {
    id: 4,
    nama: "Agus Setiawan",
    email: "agus.setiawan@example.com",
    pesan:
      "Selamat siang, saya ingin menanyakan ketersediaan Bapak sebagai pembicara dalam forum internal perusahaan kami tentang tata kelola lisensi perangkat lunak. Acara direncanakan bulan depan secara daring.",
    createdAt: "2026-11-20T16:45:00+07:00",
  },
];

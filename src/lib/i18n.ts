import type { Jenjang } from "@/lib/site-data";

export const locales = ["id", "en"] as const;
export type Locale = (typeof locales)[number];

export const DEFAULT_LOCALE: Locale = "id";
export const LOCALE_COOKIE = "portofolio_locale";

export function normalizeLocale(value: string | null | undefined): Locale {
  return value === "en" ? "en" : "id";
}

export function pickLocalized(
  locale: Locale,
  idValue: string | null | undefined,
  enValue: string | null | undefined,
): string {
  if (locale === "en" && enValue && enValue.trim().length > 0) {
    return enValue;
  }

  return idValue ?? "";
}

export function pickLocalizedOptional(
  locale: Locale,
  idValue: string | null | undefined,
  enValue: string | null | undefined,
): string | null {
  if (locale === "en" && enValue && enValue.trim().length > 0) {
    return enValue;
  }

  return idValue ?? null;
}

const jenjangEn: Record<Jenjang, string> = {
  "SMA/SMK": "High School",
  D3: "Associate Degree (D3)",
  "D4/S1": "Bachelor's Degree",
  S2: "Master's Degree",
  S3: "Doctorate",
  Lainnya: "Other",
};

export function labelJenjang(jenjang: Jenjang, locale: Locale): string {
  return locale === "en" ? jenjangEn[jenjang] : jenjang;
}

export const kamus = {
  id: {
    skipToMain: "Lewati ke konten utama",
    nav: {
      pendidikan: "Pendidikan",
      pengalaman: "Pengalaman",
      proyek: "Proyek",
      kontak: "Kontak",
      mainLabel: "Navigasi utama",
      mobileLabel: "Navigasi mobile",
      openMenu: "Buka menu navigasi",
      menuDesc: "Navigasi halaman dan tautan profesional.",
      socialTitle: "Tautan profesional",
      langLabel: "Pilih bahasa",
    },
    profile: {
      eyebrow: "Portofolio Profesional",
      contactMe: "Hubungi Saya",
      socialTitle: "Tautan profesional",
      roleLabel: "Profil profesional",
      viewProjects: "Lihat proyek terbaru",
      photoPlaceholder: "Foto belum diunggah",
      photoAlt: (nama: string) => `Foto profil ${nama}`,
      cvUpdated: (ukuran: string, tanggal: string) =>
        `PDF, ${ukuran}. Diperbarui ${tanggal}.`,
      cvMissingHint: "Pemilik belum mengunggah file CV.",
      errorTitle: "Profil belum bisa dimuat.",
      errorDesc:
        "Data profil mengalami kendala saat diambil. Muat ulang halaman untuk mencoba lagi.",
    },
    education: {
      eyebrow: "Latar Belakang",
      title: "Pendidikan",
      description:
        "Riwayat pendidikan formal yang menjadi dasar kerja saya di bidang sistem informasi dan teknologi.",
      emptyTitle: "Belum ada riwayat pendidikan yang ditampilkan.",
      emptyDesc:
        "Data pendidikan akan muncul di bagian ini setelah ditambahkan dari panel admin.",
      errorTitle: "Riwayat pendidikan belum bisa dimuat.",
      errorDesc:
        "Data pendidikan mengalami kendala saat diambil. Muat ulang halaman untuk mencoba lagi.",
      majorMissing: "Jurusan belum diisi.",
      present: "Sekarang",
    },
    experience: {
      eyebrow: "Perjalanan Karier",
      title: "Pengalaman Kerja",
      description:
        "Peran yang saya jalani dalam mengelola infrastruktur, jaringan, dan dukungan teknologi untuk operasional perusahaan.",
      emptyTitle: "Belum ada pengalaman kerja yang ditampilkan.",
      emptyDesc:
        "Data pengalaman akan muncul di bagian ini setelah ditambahkan dari panel admin.",
      errorTitle: "Pengalaman kerja belum bisa dimuat.",
      errorDesc:
        "Data pengalaman mengalami kendala saat diambil. Muat ulang halaman untuk mencoba lagi.",
      descMissing: "Deskripsi pekerjaan belum diisi.",
    },
    projects: {
      eyebrow: "Karya Terpilih",
      title: "Proyek Terbaru",
      description:
        "Proyek yang saya bangun dari perancangan sampai implementasi. Setiap proyek memiliki halaman detail berisi ringkasan dan pekerjaan yang saya lakukan.",
      emptyTitle: "Belum ada proyek yang ditampilkan.",
      emptyDesc:
        "Proyek akan muncul di bagian ini setelah ditambahkan dari panel admin.",
      errorTitle: "Daftar proyek belum bisa dimuat.",
      errorDesc:
        "Data proyek mengalami kendala saat diambil. Muat ulang halaman untuk mencoba lagi.",
      viewProject: "Lihat Proyek",
      coverPlaceholder: "Gambar proyek belum diunggah",
      coverAlt: (judul: string) => `Gambar sampul proyek ${judul}`,
      detailBadge: "Detail Proyek",
      aboutHeading: "Tentang proyek",
      summaryHeading: "Ringkasan proyek",
      dateLabel: "Tanggal",
      linkLabel: "Tautan",
      linkAvailable: "Tersedia",
      linkUnavailable: "Tidak tersedia",
      visitProject: "Kunjungi Proyek",
      backToHome: "Kembali ke Beranda",
      seeMore: "Lihat proyek terbaru lainnya",
      breadcrumbHome: "Beranda",
      breadcrumbProjects: "Proyek",
      notFoundMeta: "Proyek tidak ditemukan",
    },
    cv: {
      eyebrow: "Dokumen",
      title: "Unduh CV (PDF)",
      description:
        "Unduh ringkasan pengalaman, pendidikan, dan keahlian saya dalam format PDF.",
      downloadButton: "Unduh CV (PDF)",
      unavailableButton: "CV belum tersedia",
      unavailableDesc: "CV belum tersedia untuk diunduh.",
      maxSize: "File PDF, maksimal 5 MB.",
      updatedMeta: (namaFile: string, ukuran: string, tanggal: string) =>
        `${namaFile} · ${ukuran} · Diperbarui ${tanggal}`,
      errorTitle: "Informasi CV belum bisa dimuat.",
      errorDesc: "Muat ulang halaman untuk mencoba lagi.",
    },
    contact: {
      eyebrow: "Hubungi Saya",
      title: "Kontak",
      description:
        "Saya terbuka untuk diskusi seputar pengelolaan infrastruktur TI, jaringan, keamanan sistem, dan dukungan operasional. Tuliskan kebutuhan Anda melalui formulir ini.",
      topics: [
        "Pengelolaan infrastruktur dan jaringan",
        "Perencanaan investasi dan anggaran TI",
        "Dukungan operasional serta kerja sama vendor",
      ],
      note: "Pesan disimpan di panel admin dan tidak dikirim ke email. Cantumkan alamat email yang aktif agar pemilik dapat membalas.",
      cardTitle: "Kirim Pesan",
      cardDesc:
        "Isi nama, email, dan pesan Anda. Kolom bertanda wajib harus dilengkapi.",
      errorTitle: "Formulir kontak belum bisa dimuat.",
      errorDesc: "Muat ulang halaman untuk mencoba lagi.",
      form: {
        nameLabel: "Nama",
        namePlaceholder: "Nama lengkap Anda",
        emailLabel: "Email",
        emailPlaceholder: "nama@email.com",
        messageLabel: "Pesan",
        messagePlaceholder:
          "Tuliskan pertanyaan atau topik yang ingin didiskusikan.",
        messageHint: "Minimal 10 karakter, maksimal 2000 karakter.",
        privacyNote:
          "Data nama dan email hanya dipakai untuk membaca dan membalas pesan.",
        submit: "Kirim Pesan",
        submitting: "Mengirim...",
        successTitle: "Pesan Anda sudah terkirim.",
        successDesc:
          "Terima kasih. Pesan akan dibaca langsung oleh pemilik situs.",
        failTitle: "Pesan belum terkirim.",
        failGeneric: "Pesan belum terkirim. Periksa koneksi lalu coba lagi.",
        rateLimit: "Terlalu banyak pesan. Coba lagi beberapa menit lagi.",
      },
    },
    social: {
      empty: "Tautan profesional belum diisi.",
      openInNewTab: (label: string) => `Buka ${label} di tab baru`,
    },
    footer: {
      backToProfile: "Kembali ke profil",
      sendMessage: "Kirim pesan",
      adminLogin: "Masuk admin",
      rights: (tahun: number, nama: string) =>
        `© ${tahun} ${nama}. Seluruh hak cipta dilindungi.`,
    },
    notFound: {
      eyebrow: "Halaman tidak ditemukan",
      title: "Konten yang Anda cari tidak tersedia.",
      description:
        "Alamat mungkin salah, atau proyek sudah tidak termasuk dalam enam proyek terbaru yang ditampilkan.",
      backHome: "Kembali ke Beranda",
      seeProjects: "Lihat Proyek Terbaru",
    },
    meta: {
      portfolioSuffix: "Portofolio",
      fallbackDesc: (nama: string, headline: string) =>
        `Portofolio ${nama}${headline ? `, ${headline}` : ""}.`,
    },
  },
  en: {
    skipToMain: "Skip to main content",
    nav: {
      pendidikan: "Education",
      pengalaman: "Experience",
      proyek: "Projects",
      kontak: "Contact",
      mainLabel: "Main navigation",
      mobileLabel: "Mobile navigation",
      openMenu: "Open navigation menu",
      menuDesc: "Page navigation and professional links.",
      socialTitle: "Professional links",
      langLabel: "Switch language",
    },
    profile: {
      eyebrow: "Professional Portfolio",
      contactMe: "Contact Me",
      socialTitle: "Professional links",
      roleLabel: "Professional profile",
      viewProjects: "View recent projects",
      photoPlaceholder: "Photo not uploaded yet",
      photoAlt: (nama: string) => `Profile photo of ${nama}`,
      cvUpdated: (ukuran: string, tanggal: string) =>
        `PDF, ${ukuran}. Updated ${tanggal}.`,
      cvMissingHint: "The owner has not uploaded a CV yet.",
      errorTitle: "Profile could not be loaded.",
      errorDesc:
        "There was a problem loading profile data. Reload the page to try again.",
    },
    education: {
      eyebrow: "Background",
      title: "Education",
      description:
        "Formal education that forms the foundation of my work in information systems and technology.",
      emptyTitle: "No education history to display yet.",
      emptyDesc:
        "Education records will appear here after they are added from the admin panel.",
      errorTitle: "Education history could not be loaded.",
      errorDesc:
        "There was a problem loading education data. Reload the page to try again.",
      majorMissing: "Major not specified.",
      present: "Present",
    },
    experience: {
      eyebrow: "Career Journey",
      title: "Work Experience",
      description:
        "Roles I have held in managing IT infrastructure, networks, and technology support for company operations.",
      emptyTitle: "No work experience to display yet.",
      emptyDesc:
        "Work experience entries will appear here after they are added from the admin panel.",
      errorTitle: "Work experience could not be loaded.",
      errorDesc:
        "There was a problem loading work experience data. Reload the page to try again.",
      descMissing: "Job description not provided.",
    },
    projects: {
      eyebrow: "Selected Work",
      title: "Recent Projects",
      description:
        "Projects I have built from planning to implementation. Each project has a detail page outlining the summary and the work completed.",
      emptyTitle: "No projects to display yet.",
      emptyDesc:
        "Projects will appear here after they are added from the admin panel.",
      errorTitle: "Projects could not be loaded.",
      errorDesc:
        "There was a problem loading project data. Reload the page to try again.",
      viewProject: "View Project",
      coverPlaceholder: "Project cover image not uploaded",
      coverAlt: (judul: string) => `Cover image for ${judul}`,
      detailBadge: "Project Details",
      aboutHeading: "About this project",
      summaryHeading: "Project summary",
      dateLabel: "Date",
      linkLabel: "Link",
      linkAvailable: "Available",
      linkUnavailable: "Not available",
      visitProject: "Visit Project",
      backToHome: "Back to Home",
      seeMore: "See other recent projects",
      breadcrumbHome: "Home",
      breadcrumbProjects: "Projects",
      notFoundMeta: "Project not found",
    },
    cv: {
      eyebrow: "Document",
      title: "Download CV (PDF)",
      description:
        "Download a summary of my experience, education, and skills in PDF format.",
      downloadButton: "Download CV (PDF)",
      unavailableButton: "CV not available",
      unavailableDesc: "CV is not available for download yet.",
      maxSize: "PDF file, maximum 5 MB.",
      updatedMeta: (namaFile: string, ukuran: string, tanggal: string) =>
        `${namaFile} · ${ukuran} · Updated ${tanggal}`,
      errorTitle: "CV information could not be loaded.",
      errorDesc: "Reload the page to try again.",
    },
    contact: {
      eyebrow: "Get in Touch",
      title: "Contact",
      description:
        "I am open to discussions about IT infrastructure management, networking, system security, and operational support. Share your inquiry using this form.",
      topics: [
        "IT infrastructure and network management",
        "IT investment planning and budgeting",
        "Operational support and vendor collaboration",
      ],
      note: "Messages are stored in the admin panel and are not forwarded to email. Include an active email address so the owner can reply.",
      cardTitle: "Send a Message",
      cardDesc:
        "Fill in your name, email, and message. Required fields must be completed.",
      errorTitle: "Contact form could not be loaded.",
      errorDesc: "Reload the page to try again.",
      form: {
        nameLabel: "Name",
        namePlaceholder: "Your full name",
        emailLabel: "Email",
        emailPlaceholder: "name@example.com",
        messageLabel: "Message",
        messagePlaceholder:
          "Write your question or topic you would like to discuss.",
        messageHint: "Minimum 10 characters, maximum 2000 characters.",
        privacyNote:
          "Your name and email are only used to read and reply to your message.",
        submit: "Send Message",
        submitting: "Sending...",
        successTitle: "Your message has been sent.",
        successDesc:
          "Thank you. Your message will be read directly by the site owner.",
        failTitle: "Message could not be sent.",
        failGeneric:
          "Message could not be sent. Check your connection and try again.",
        rateLimit: "Too many messages. Please try again in a few minutes.",
      },
    },
    social: {
      empty: "No professional links added yet.",
      openInNewTab: (label: string) => `Open ${label} in a new tab`,
    },
    footer: {
      backToProfile: "Back to profile",
      sendMessage: "Send a message",
      adminLogin: "Admin login",
      rights: (tahun: number, nama: string) =>
        `© ${tahun} ${nama}. All rights reserved.`,
    },
    notFound: {
      eyebrow: "Page not found",
      title: "The content you are looking for is unavailable.",
      description:
        "The address may be incorrect, or the project is no longer among the six most recent projects shown.",
      backHome: "Back to Home",
      seeProjects: "View Recent Projects",
    },
    meta: {
      portfolioSuffix: "Portfolio",
      fallbackDesc: (nama: string, headline: string) =>
        `Portfolio of ${nama}${headline ? `, ${headline}` : ""}.`,
    },
  },
} as const;

export type Kamus = (typeof kamus)[Locale];

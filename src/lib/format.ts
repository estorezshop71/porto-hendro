import type { Locale } from "@/lib/i18n";
import type {
  Pendidikan,
  Pengalaman,
  PesanKontak,
  Proyek,
} from "@/lib/site-data";

const namaBulanId = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const namaBulanEn = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function formatBulanTahun(
  value: string | null,
  locale: Locale = "id",
): string {
  if (!value) {
    return locale === "en" ? "Present" : "Sekarang";
  }

  const [tahun, bulan] = value.split("-");
  const indeksBulan = Number(bulan) - 1;
  const daftarBulan = locale === "en" ? namaBulanEn : namaBulanId;

  if (!tahun || Number.isNaN(indeksBulan) || !daftarBulan[indeksBulan]) {
    return value;
  }

  return `${daftarBulan[indeksBulan]} ${tahun}`;
}

export function formatRentangBulanTahun(
  mulai: string,
  selesai: string | null,
  locale: Locale = "id",
): string {
  return `${formatBulanTahun(mulai, locale)} - ${formatBulanTahun(selesai, locale)}`;
}

export function formatTanggal(
  value: string,
  locale: Locale = "id",
): string {
  const [tahun, bulan, hari] = value.split("-");
  const indeksBulan = Number(bulan) - 1;
  const daftarBulan = locale === "en" ? namaBulanEn : namaBulanId;

  if (!tahun || !hari || Number.isNaN(indeksBulan) || !daftarBulan[indeksBulan]) {
    return value;
  }

  if (locale === "en") {
    return `${daftarBulan[indeksBulan]} ${Number(hari)}, ${tahun}`;
  }

  return `${Number(hari)} ${daftarBulan[indeksBulan]} ${tahun}`;
}

export function formatTanggalWaktu(value: string): string {
  const tanggal = new Date(value);

  if (Number.isNaN(tanggal.getTime())) {
    return value;
  }

  const bagianTanggal = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(tanggal);

  const bagianWaktu = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  })
    .format(tanggal)
    .replace(":", ".");

  return `${bagianTanggal}, ${bagianWaktu}`;
}

export function formatUkuranFile(bytes: number): string {
  if (bytes <= 0) {
    return "Ukuran tidak tercatat";
  }

  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function buatSlug(judul: string): string {
  return judul
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

export function urutkanPendidikan(data: Pendidikan[]): Pendidikan[] {
  return [...data].sort((a, b) => {
    if (b.tahunMulai !== a.tahunMulai) {
      return b.tahunMulai - a.tahunMulai;
    }
    return (b.tahunSelesai ?? 0) - (a.tahunSelesai ?? 0);
  });
}

export function urutkanPengalaman(data: Pengalaman[]): Pengalaman[] {
  return [...data].sort((a, b) =>
    b.tanggalMulai.localeCompare(a.tanggalMulai),
  );
}

export function urutkanProyek(data: Proyek[]): Proyek[] {
  return [...data].sort((a, b) =>
    b.tanggalProyek.localeCompare(a.tanggalProyek),
  );
}

export function ambilProyekTerbaru(data: Proyek[], batas = 6): Proyek[] {
  return urutkanProyek(data).slice(0, batas);
}

export function cariProyekPublik(data: Proyek[], slug: string): Proyek | null {
  return ambilProyekTerbaru(data).find((proyek) => proyek.slug === slug) ?? null;
}

export function urutkanPesan(data: PesanKontak[]): PesanKontak[] {
  return [...data].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
}

export function tahunBerjalan(): number {
  return new Date().getFullYear();
}

export function opsiTahun(): string[] {
  const tahunSekarang = tahunBerjalan();
  const hasil: string[] = [];

  for (let tahun = tahunSekarang; tahun >= 1950; tahun -= 1) {
    hasil.push(String(tahun));
  }

  return hasil;
}

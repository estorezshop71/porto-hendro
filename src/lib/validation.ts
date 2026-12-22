import { z } from "zod";

import { jenjangOptions, platformKeys } from "@/lib/site-data";
import { tahunBerjalan } from "@/lib/format";

export const IMAGE_ERROR =
  "Gambar harus berformat JPG, PNG, atau WEBP dengan ukuran maksimal 2 MB.";
export const CV_ERROR =
  "Hanya file PDF yang bisa diunggah. Ukuran maksimal 5 MB.";

const tahunSchema = z
  .string()
  .regex(/^\d{4}$/, "Tahun harus berupa empat digit")
  .refine((value) => {
    const tahun = Number(value);
    return tahun >= 1950 && tahun <= tahunBerjalan();
  }, `Tahun harus berada di antara 1950 dan ${tahunBerjalan()}`);

const tautanHttpsSchema = z
  .string()
  .trim()
  .max(255, "Tautan maksimal 255 karakter")
  .refine(
    (value) => value === "" || value.startsWith("https://"),
    "Tautan harus diawali https://",
  );

export const pendidikanFormSchema = z
  .object({
    institusi: z
      .string()
      .trim()
      .min(1, "Institusi wajib diisi")
      .max(120, "Institusi maksimal 120 karakter"),
    jenjang: z.enum(jenjangOptions, { message: "Jenjang wajib dipilih" }),
    jurusan: z
      .string()
      .trim()
      .max(120, "Jurusan maksimal 120 karakter")
      .optional()
      .or(z.literal("")),
    jurusanEn: z
      .string()
      .trim()
      .max(120, "Jurusan (English) maksimal 120 karakter")
      .optional()
      .or(z.literal("")),
    tahunMulai: tahunSchema,
    tahunSelesai: z
      .string()
      .optional()
      .refine(
        (value) => !value || /^\d{4}$/.test(value),
        "Tahun selesai tidak valid",
      )
      .refine((value) => {
        if (!value) {
          return true;
        }
        const tahun = Number(value);
        return tahun >= 1950 && tahun <= tahunBerjalan();
      }, `Tahun selesai harus berada di antara 1950 dan ${tahunBerjalan()}`),
  })
  .superRefine((data, ctx) => {
    if (
      data.tahunSelesai &&
      Number(data.tahunSelesai) < Number(data.tahunMulai)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["tahunSelesai"],
        message: "Tahun selesai tidak boleh lebih kecil dari tahun mulai",
      });
    }
  });

export const pengalamanFormSchema = z
  .object({
    jabatan: z
      .string()
      .trim()
      .min(1, "Jabatan wajib diisi")
      .max(120, "Jabatan maksimal 120 karakter"),
    jabatanEn: z
      .string()
      .trim()
      .max(120, "Jabatan (English) maksimal 120 karakter")
      .optional()
      .or(z.literal("")),
    perusahaan: z
      .string()
      .trim()
      .min(1, "Perusahaan wajib diisi")
      .max(120, "Perusahaan maksimal 120 karakter"),
    tanggalMulai: z
      .string()
      .regex(/^\d{4}-\d{2}$/, "Tanggal mulai wajib diisi"),
    tanggalSelesai: z
      .string()
      .optional()
      .refine(
        (value) => !value || /^\d{4}-\d{2}$/.test(value),
        "Tanggal selesai tidak valid",
      ),
    deskripsi: z
      .string()
      .trim()
      .max(1000, "Deskripsi maksimal 1000 karakter")
      .optional()
      .or(z.literal("")),
    deskripsiEn: z
      .string()
      .trim()
      .max(1000, "Deskripsi (English) maksimal 1000 karakter")
      .optional()
      .or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    if (data.tanggalSelesai && data.tanggalSelesai < data.tanggalMulai) {
      ctx.addIssue({
        code: "custom",
        path: ["tanggalSelesai"],
        message: "Tanggal selesai tidak boleh lebih awal dari tanggal mulai",
      });
    }
  });

export const proyekFormSchema = z.object({
  judul: z
    .string()
    .trim()
    .min(1, "Judul wajib diisi")
    .max(100, "Judul maksimal 100 karakter"),
  judulEn: z
    .string()
    .trim()
    .max(100, "Judul (English) maksimal 100 karakter")
    .optional()
    .or(z.literal("")),
  ringkasan: z
    .string()
    .trim()
    .min(1, "Ringkasan wajib diisi")
    .max(160, "Ringkasan maksimal 160 karakter"),
  ringkasanEn: z
    .string()
    .trim()
    .max(160, "Ringkasan (English) maksimal 160 karakter")
    .optional()
    .or(z.literal("")),
  deskripsi: z
    .string()
    .trim()
    .min(1, "Deskripsi lengkap wajib diisi")
    .max(5000, "Deskripsi maksimal 5000 karakter"),
  deskripsiEn: z
    .string()
    .trim()
    .max(5000, "Deskripsi (English) maksimal 5000 karakter")
    .optional()
    .or(z.literal("")),
  tanggalProyek: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Tanggal proyek wajib diisi"),
  tautanProyek: z
    .string()
    .trim()
    .max(255, "Tautan maksimal 255 karakter")
    .refine(
      (value) =>
        value === "" ||
        value.startsWith("https://") ||
        value.startsWith("http://"),
      "Tautan harus diawali https:// atau http://",
    ),
});

const tautanFields = platformKeys.reduce(
  (akumulasi, platform) => ({
    ...akumulasi,
    [platform]: tautanHttpsSchema,
  }),
  {} as Record<(typeof platformKeys)[number], typeof tautanHttpsSchema>,
);

export const profilFormSchema = z.object({
  nama: z
    .string()
    .trim()
    .min(1, "Nama wajib diisi")
    .max(100, "Nama maksimal 100 karakter"),
  headline: z
    .string()
    .trim()
    .min(1, "Headline wajib diisi")
    .max(120, "Headline maksimal 120 karakter"),
  headlineEn: z
    .string()
    .trim()
    .max(120, "Headline (English) maksimal 120 karakter")
    .optional()
    .or(z.literal("")),
  bio: z
    .string()
    .trim()
    .max(500, "Bio maksimal 500 karakter")
    .optional()
    .or(z.literal("")),
  bioEn: z
    .string()
    .trim()
    .max(500, "Bio (English) maksimal 500 karakter")
    .optional()
    .or(z.literal("")),
  tautan: z.object(tautanFields),
});

export const kontakFormSchema = z.object({
  nama: z
    .string()
    .trim()
    .min(1, "Nama wajib diisi")
    .max(100, "Nama maksimal 100 karakter"),
  email: z
    .string()
    .trim()
    .min(1, "Email wajib diisi")
    .max(150, "Email maksimal 150 karakter")
    .email("Format email belum valid"),
  pesan: z
    .string()
    .trim()
    .min(10, "Pesan minimal 10 karakter")
    .max(2000, "Pesan maksimal 2000 karakter"),
  website: z.string().optional(),
});

export const masukFormSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email wajib diisi")
    .email("Format email belum valid"),
  kataSandi: z.string().min(8, "Kata sandi minimal 8 karakter"),
});

export const gantiSandiFormSchema = z
  .object({
    kataSandiLama: z.string().min(1, "Kata sandi saat ini wajib diisi"),
    kataSandiBaru: z
      .string()
      .min(8, "Kata sandi baru minimal 8 karakter")
      .max(128, "Kata sandi baru maksimal 128 karakter"),
    konfirmasiSandi: z.string().min(1, "Konfirmasi kata sandi wajib diisi"),
  })
  .superRefine((data, ctx) => {
    if (data.kataSandiBaru !== data.konfirmasiSandi) {
      ctx.addIssue({
        code: "custom",
        path: ["konfirmasiSandi"],
        message: "Konfirmasi kata sandi tidak cocok",
      });
    }

    if (
      data.kataSandiLama &&
      data.kataSandiBaru &&
      data.kataSandiBaru === data.kataSandiLama
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["kataSandiBaru"],
        message: "Kata sandi baru harus berbeda dari kata sandi saat ini",
      });
    }
  });

export type PendidikanFormValues = z.infer<typeof pendidikanFormSchema>;
export type PengalamanFormValues = z.infer<typeof pengalamanFormSchema>;
export type ProyekFormValues = z.infer<typeof proyekFormSchema>;
export type ProfilFormValues = z.infer<typeof profilFormSchema>;
export type KontakFormValues = z.infer<typeof kontakFormSchema>;
export type MasukFormValues = z.infer<typeof masukFormSchema>;
export type GantiSandiFormValues = z.infer<typeof gantiSandiFormSchema>;

const formatGambar = ["image/jpeg", "image/png", "image/webp"];
const batasGambar = 2 * 1024 * 1024;
const batasCv = 5 * 1024 * 1024;

export function validasiGambar(file: File): string | null {
  if (!formatGambar.includes(file.type) || file.size > batasGambar) {
    return IMAGE_ERROR;
  }

  return null;
}

export function validasiCv(file: File): string | null {
  if (file.type !== "application/pdf" || file.size > batasCv) {
    return CV_ERROR;
  }

  return null;
}

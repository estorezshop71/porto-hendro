import { desc, eq } from "drizzle-orm";

import { db } from "@/db";
import {
  cv,
  pendidikan,
  pengalaman,
  pesanKontak,
  profil,
  proyek,
  tautanSosial,
} from "@/db/schema";
import type {
  CvFile,
  Pendidikan,
  Pengalaman,
  PesanKontak,
  Profil,
  Proyek,
  TautanSosial,
} from "@/lib/site-data";
import { platformKeys } from "@/lib/site-data";

type BarisProfil = typeof profil.$inferSelect;
type BarisCv = typeof cv.$inferSelect;
type BarisPendidikan = typeof pendidikan.$inferSelect;
type BarisPengalaman = typeof pengalaman.$inferSelect;
type BarisProyek = typeof proyek.$inferSelect;
type BarisPesan = typeof pesanKontak.$inferSelect;

function keProfil(
  baris: BarisProfil,
  tautan: Array<typeof tautanSosial.$inferSelect>,
): Profil {
  const peta = new Map(tautan.map((item) => [item.platform, item.url]));
  const tautanProfil = Object.fromEntries(
    platformKeys.map((platform) => [platform, peta.get(platform) ?? ""]),
  ) as TautanSosial;

  return {
    nama: baris.nama,
    headline: baris.headline,
    headlineEn: baris.headlineEn,
    bio: baris.bio ?? "",
    bioEn: baris.bioEn,
    fotoUrl: baris.fotoUrl,
    tautan: tautanProfil,
  };
}

function keCv(baris: BarisCv): CvFile {
  return {
    fileUrl: baris.fileUrl,
    namaFile: baris.namaFile,
    ukuranByte: baris.ukuranByte,
    updatedAt: baris.updatedAt.toISOString(),
  };
}

function kePendidikan(baris: BarisPendidikan): Pendidikan {
  return {
    id: baris.id,
    institusi: baris.institusi,
    jenjang: baris.jenjang,
    jurusan: baris.jurusan,
    jurusanEn: baris.jurusanEn,
    tahunMulai: baris.tahunMulai,
    tahunSelesai: baris.tahunSelesai,
  };
}

function kePengalaman(baris: BarisPengalaman): Pengalaman {
  return {
    id: baris.id,
    jabatan: baris.jabatan,
    jabatanEn: baris.jabatanEn,
    perusahaan: baris.perusahaan,
    tanggalMulai: baris.tanggalMulai.slice(0, 7),
    tanggalSelesai: baris.tanggalSelesai
      ? baris.tanggalSelesai.slice(0, 7)
      : null,
    deskripsi: baris.deskripsi,
    deskripsiEn: baris.deskripsiEn,
  };
}

function keProyek(baris: BarisProyek): Proyek {
  return {
    id: baris.id,
    judul: baris.judul,
    judulEn: baris.judulEn,
    slug: baris.slug,
    ringkasan: baris.ringkasan,
    ringkasanEn: baris.ringkasanEn,
    deskripsi: baris.deskripsi,
    deskripsiEn: baris.deskripsiEn,
    gambarUrl: baris.gambarUrl,
    tanggalProyek: baris.tanggalProyek,
    tautanProyek: baris.tautanProyek,
  };
}

function kePesan(baris: BarisPesan): PesanKontak {
  return {
    id: baris.id,
    nama: baris.nama,
    email: baris.email,
    pesan: baris.pesan,
    createdAt: baris.createdAt.toISOString(),
  };
}

export async function getProfil(): Promise<Profil | null> {
  const [baris] = await db.select().from(profil).where(eq(profil.id, 1)).limit(1);

  if (!baris) {
    return null;
  }

  const tautan = await db.select().from(tautanSosial).orderBy(tautanSosial.id);

  return keProfil(baris, tautan);
}

export async function getCv(): Promise<CvFile | null> {
  const [baris] = await db.select().from(cv).where(eq(cv.id, 1)).limit(1);

  return baris ? keCv(baris) : null;
}

export async function getPendidikan(): Promise<Pendidikan[]> {
  const baris = await db
    .select()
    .from(pendidikan)
    .orderBy(desc(pendidikan.tahunMulai), desc(pendidikan.tahunSelesai));

  return baris.map(kePendidikan);
}

export async function getPengalaman(): Promise<Pengalaman[]> {
  const baris = await db
    .select()
    .from(pengalaman)
    .orderBy(desc(pengalaman.tanggalMulai));

  return baris.map(kePengalaman);
}

export async function getProyek(): Promise<Proyek[]> {
  const baris = await db
    .select()
    .from(proyek)
    .orderBy(desc(proyek.tanggalProyek), desc(proyek.id));

  return baris.map(keProyek);
}

export async function getPesan(): Promise<PesanKontak[]> {
  const baris = await db
    .select()
    .from(pesanKontak)
    .orderBy(desc(pesanKontak.createdAt), desc(pesanKontak.id));

  return baris.map(kePesan);
}

export async function getProyekById(id: number): Promise<Proyek | null> {
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  const [baris] = await db.select().from(proyek).where(eq(proyek.id, id)).limit(1);

  return baris ? keProyek(baris) : null;
}

export async function getProyekPublik(slug: string): Promise<Proyek | null> {
  const baris = await db
    .select()
    .from(proyek)
    .orderBy(desc(proyek.tanggalProyek), desc(proyek.id))
    .limit(6);

  return baris.map(keProyek).find((item) => item.slug === slug) ?? null;
}

export type DataBeranda = {
  profil: Profil | null;
  cv: CvFile | null;
  pendidikan: Pendidikan[];
  pengalaman: Pengalaman[];
  proyek: Proyek[];
};

export async function getDataBeranda(): Promise<DataBeranda> {
  const [profilData, cvData, pendidikanData, pengalamanData, proyekData] =
    await Promise.all([
      getProfil(),
      getCv(),
      getPendidikan(),
      getPengalaman(),
      getProyek(),
    ]);

  return {
    profil: profilData,
    cv: cvData,
    pendidikan: pendidikanData,
    pengalaman: pengalamanData,
    proyek: proyekData,
  };
}

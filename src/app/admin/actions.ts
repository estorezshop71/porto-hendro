"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";

import { db } from "@/db";
import {
  cv,
  pendidikan,
  pengalaman,
  profil,
  proyek,
  tautanSosial,
} from "@/db/schema";
import { getProfil } from "@/db/queries";
import { wajibAdmin } from "@/lib/auth-server";
import { hapusBerkas, unggahBerkas } from "@/lib/storage";
import { resolveTeksInggris } from "@/lib/translate";
import { buatSlug } from "@/lib/format";
import type { HasilAksi } from "@/lib/action-result";
import {
  pendidikanFormSchema,
  pengalamanFormSchema,
  profilFormSchema,
  proyekFormSchema,
  type PendidikanFormValues,
  type PengalamanFormValues,
  type ProfilFormValues,
  type ProyekFormValues,
} from "@/lib/validation";
import { platformKeys } from "@/lib/site-data";

function pesanValidasi(hasil: {
  success: false;
  error: { issues: Array<{ message: string }> };
}): string {
  return hasil.error.issues[0]?.message ?? "Data belum valid.";
}

function galatDatabase(error: unknown): HasilAksi {
  console.error("Mutasi admin gagal:", error);
  return {
    ok: false,
    message: "Perubahan belum tersimpan. Periksa koneksi lalu coba lagi.",
  };
}

function pesanBerkas(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return "Berkas belum bisa diunggah. Coba lagi.";
}

function segarkanPublik() {
  revalidatePath("/", "layout");
  revalidatePath("/proyek/[slug]", "page");
}

async function slugUnik(judul: string, id?: number): Promise<string> {
  const dasar = buatSlug(judul) || "proyek";
  const baris = await db
    .select({ id: proyek.id, slug: proyek.slug })
    .from(proyek);
  const dipakai = new Set(
    baris.filter((item) => item.id !== id).map((item) => item.slug),
  );

  let kandidat = dasar;
  let nomor = 2;

  while (dipakai.has(kandidat)) {
    kandidat = `${dasar}-${nomor}`.slice(0, 120);
    nomor += 1;
  }

  return kandidat;
}

export async function simpanProfilAction(input: {
  values: ProfilFormValues;
  foto: File | null;
}): Promise<HasilAksi & { fotoUrl?: string | null }> {
  await wajibAdmin();

  const hasil = profilFormSchema.safeParse(input.values);
  if (!hasil.success) {
    return { ok: false, message: pesanValidasi(hasil) };
  }

  const profilLama = input.foto ? await getProfil().catch(() => null) : null;
  let fotoUrl: string | null = null;

  if (input.foto) {
    try {
      fotoUrl = await unggahBerkas(input.foto, "profil");
    } catch (error) {
      return { ok: false, message: pesanBerkas(error) };
    }
  }

  const data = hasil.data;
  const bioId = data.bio?.trim() ? data.bio.trim() : null;
  const [headlineEn, bioEn] = await Promise.all([
    resolveTeksInggris(data.headline, data.headlineEn, 120),
    resolveTeksInggris(bioId, data.bioEn, 500),
  ]);

  try {
    await db.transaction(async (tx) => {
      const nilai = {
        nama: data.nama,
        headline: data.headline,
        headlineEn,
        bio: bioId,
        bioEn,
        updatedAt: new Date(),
        ...(fotoUrl ? { fotoUrl } : {}),
      };

      await tx
        .insert(profil)
        .values({ id: 1, ...nilai })
        .onConflictDoUpdate({ target: profil.id, set: nilai });

      for (const platform of platformKeys) {
        const url = data.tautan[platform]?.trim() ?? "";

        if (url) {
          await tx
            .insert(tautanSosial)
            .values({ platform, url })
            .onConflictDoUpdate({
              target: tautanSosial.platform,
              set: { url },
            });
        } else {
          await tx
            .delete(tautanSosial)
            .where(eq(tautanSosial.platform, platform));
        }
      }
    });

    if (fotoUrl && profilLama?.fotoUrl && profilLama.fotoUrl !== fotoUrl) {
      await hapusBerkas(profilLama.fotoUrl);
    }
  } catch (error) {
    if (fotoUrl) {
      await hapusBerkas(fotoUrl);
    }
    return galatDatabase(error);
  }

  segarkanPublik();
  const profilTerbaru = await getProfil();

  return {
    ok: true,
    message: "Perubahan tersimpan.",
    fotoUrl: profilTerbaru?.fotoUrl ?? fotoUrl,
  };
}

export async function tambahPendidikanAction(
  values: PendidikanFormValues,
): Promise<HasilAksi> {
  await wajibAdmin();

  const hasil = pendidikanFormSchema.safeParse(values);
  if (!hasil.success) {
    return { ok: false, message: pesanValidasi(hasil) };
  }

  const jurusanId = hasil.data.jurusan?.trim()
    ? hasil.data.jurusan.trim()
    : null;
  const jurusanEn = await resolveTeksInggris(
    jurusanId,
    hasil.data.jurusanEn,
    120,
  );

  try {
    await db.insert(pendidikan).values({
      institusi: hasil.data.institusi,
      jenjang: hasil.data.jenjang,
      jurusan: jurusanId,
      jurusanEn,
      tahunMulai: Number(hasil.data.tahunMulai),
      tahunSelesai: hasil.data.tahunSelesai
        ? Number(hasil.data.tahunSelesai)
        : null,
    });
  } catch (error) {
    return galatDatabase(error);
  }

  segarkanPublik();
  return { ok: true, message: "Data pendidikan ditambahkan." };
}

export async function ubahPendidikanAction(
  id: number,
  values: PendidikanFormValues,
): Promise<HasilAksi> {
  await wajibAdmin();

  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Data pendidikan tidak ditemukan." };
  }

  const hasil = pendidikanFormSchema.safeParse(values);
  if (!hasil.success) {
    return { ok: false, message: pesanValidasi(hasil) };
  }

  const jurusanId = hasil.data.jurusan?.trim()
    ? hasil.data.jurusan.trim()
    : null;
  const jurusanEn = await resolveTeksInggris(
    jurusanId,
    hasil.data.jurusanEn,
    120,
  );

  try {
    const diubah = await db
      .update(pendidikan)
      .set({
        institusi: hasil.data.institusi,
        jenjang: hasil.data.jenjang,
        jurusan: jurusanId,
        jurusanEn,
        tahunMulai: Number(hasil.data.tahunMulai),
        tahunSelesai: hasil.data.tahunSelesai
          ? Number(hasil.data.tahunSelesai)
          : null,
      })
      .where(eq(pendidikan.id, id))
      .returning({ id: pendidikan.id });

    if (diubah.length === 0) {
      return { ok: false, message: "Data pendidikan tidak ditemukan." };
    }
  } catch (error) {
    return galatDatabase(error);
  }

  segarkanPublik();
  return { ok: true, message: "Data pendidikan diperbarui." };
}

export async function hapusPendidikanAction(id: number): Promise<HasilAksi> {
  await wajibAdmin();

  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Data pendidikan tidak ditemukan." };
  }

  try {
    const dihapus = await db
      .delete(pendidikan)
      .where(eq(pendidikan.id, id))
      .returning({ id: pendidikan.id });

    if (dihapus.length === 0) {
      return { ok: false, message: "Data pendidikan tidak ditemukan." };
    }
  } catch (error) {
    return galatDatabase(error);
  }

  segarkanPublik();
  return { ok: true, message: "Data pendidikan dihapus." };
}

export async function tambahPengalamanAction(
  values: PengalamanFormValues,
): Promise<HasilAksi> {
  await wajibAdmin();

  const hasil = pengalamanFormSchema.safeParse(values);
  if (!hasil.success) {
    return { ok: false, message: pesanValidasi(hasil) };
  }

  const deskripsiId = hasil.data.deskripsi?.trim()
    ? hasil.data.deskripsi.trim()
    : null;
  const [jabatanEn, deskripsiEn] = await Promise.all([
    resolveTeksInggris(hasil.data.jabatan, hasil.data.jabatanEn, 120),
    resolveTeksInggris(deskripsiId, hasil.data.deskripsiEn, 1000),
  ]);

  try {
    await db.insert(pengalaman).values({
      jabatan: hasil.data.jabatan,
      jabatanEn,
      perusahaan: hasil.data.perusahaan,
      tanggalMulai: `${hasil.data.tanggalMulai}-01`,
      tanggalSelesai: hasil.data.tanggalSelesai
        ? `${hasil.data.tanggalSelesai}-01`
        : null,
      deskripsi: deskripsiId,
      deskripsiEn,
    });
  } catch (error) {
    return galatDatabase(error);
  }

  segarkanPublik();
  return { ok: true, message: "Data pengalaman ditambahkan." };
}

export async function ubahPengalamanAction(
  id: number,
  values: PengalamanFormValues,
): Promise<HasilAksi> {
  await wajibAdmin();

  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Data pengalaman tidak ditemukan." };
  }

  const hasil = pengalamanFormSchema.safeParse(values);
  if (!hasil.success) {
    return { ok: false, message: pesanValidasi(hasil) };
  }

  const deskripsiId = hasil.data.deskripsi?.trim()
    ? hasil.data.deskripsi.trim()
    : null;
  const [jabatanEn, deskripsiEn] = await Promise.all([
    resolveTeksInggris(hasil.data.jabatan, hasil.data.jabatanEn, 120),
    resolveTeksInggris(deskripsiId, hasil.data.deskripsiEn, 1000),
  ]);

  try {
    const diubah = await db
      .update(pengalaman)
      .set({
        jabatan: hasil.data.jabatan,
        jabatanEn,
        perusahaan: hasil.data.perusahaan,
        tanggalMulai: `${hasil.data.tanggalMulai}-01`,
        tanggalSelesai: hasil.data.tanggalSelesai
          ? `${hasil.data.tanggalSelesai}-01`
          : null,
        deskripsi: deskripsiId,
        deskripsiEn,
      })
      .where(eq(pengalaman.id, id))
      .returning({ id: pengalaman.id });

    if (diubah.length === 0) {
      return { ok: false, message: "Data pengalaman tidak ditemukan." };
    }
  } catch (error) {
    return galatDatabase(error);
  }

  segarkanPublik();
  return { ok: true, message: "Data pengalaman diperbarui." };
}

export async function hapusPengalamanAction(id: number): Promise<HasilAksi> {
  await wajibAdmin();

  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Data pengalaman tidak ditemukan." };
  }

  try {
    const dihapus = await db
      .delete(pengalaman)
      .where(eq(pengalaman.id, id))
      .returning({ id: pengalaman.id });

    if (dihapus.length === 0) {
      return { ok: false, message: "Data pengalaman tidak ditemukan." };
    }
  } catch (error) {
    return galatDatabase(error);
  }

  segarkanPublik();
  return { ok: true, message: "Data pengalaman dihapus." };
}

export async function simpanProyekAction(input: {
  id?: number;
  values: ProyekFormValues;
  gambar: File | null;
}): Promise<HasilAksi & { id?: number }> {
  await wajibAdmin();

  const hasil = proyekFormSchema.safeParse(input.values);
  if (!hasil.success) {
    return { ok: false, message: pesanValidasi(hasil) };
  }

  const sedangUbah = typeof input.id === "number";

  if (sedangUbah && (!Number.isInteger(input.id) || input.id! <= 0)) {
    return { ok: false, message: "Proyek tidak ditemukan." };
  }

  let proyekLama: typeof proyek.$inferSelect | undefined;

  if (sedangUbah) {
    const [baris] = await db
      .select()
      .from(proyek)
      .where(eq(proyek.id, input.id!))
      .limit(1);
    proyekLama = baris;

    if (!proyekLama) {
      return { ok: false, message: "Proyek tidak ditemukan." };
    }
  }

  if (!sedangUbah && !input.gambar) {
    return { ok: false, message: "Gambar sampul wajib diunggah." };
  }

  let gambarUrl = proyekLama?.gambarUrl ?? null;

  if (input.gambar) {
    try {
      gambarUrl = await unggahBerkas(input.gambar, "proyek");
    } catch (error) {
      return { ok: false, message: pesanBerkas(error) };
    }
  }

  if (!gambarUrl) {
    return { ok: false, message: "Gambar sampul wajib diunggah." };
  }

  const [slug, judulEn, ringkasanEn, deskripsiEn] = await Promise.all([
    slugUnik(hasil.data.judul, input.id),
    resolveTeksInggris(hasil.data.judul, hasil.data.judulEn, 100),
    resolveTeksInggris(hasil.data.ringkasan, hasil.data.ringkasanEn, 160),
    resolveTeksInggris(hasil.data.deskripsi, hasil.data.deskripsiEn, 5000),
  ]);
  const tautan = hasil.data.tautanProyek?.trim()
    ? hasil.data.tautanProyek.trim()
    : null;

  try {
    if (sedangUbah) {
      await db
        .update(proyek)
        .set({
          judul: hasil.data.judul,
          judulEn,
          slug,
          ringkasan: hasil.data.ringkasan,
          ringkasanEn,
          deskripsi: hasil.data.deskripsi,
          deskripsiEn,
          gambarUrl,
          tanggalProyek: hasil.data.tanggalProyek,
          tautanProyek: tautan,
          updatedAt: new Date(),
        })
        .where(eq(proyek.id, input.id!));

      if (input.gambar && proyekLama?.gambarUrl) {
        await hapusBerkas(proyekLama.gambarUrl);
      }
    } else {
      const [baru] = await db
        .insert(proyek)
        .values({
          judul: hasil.data.judul,
          judulEn,
          slug,
          ringkasan: hasil.data.ringkasan,
          ringkasanEn,
          deskripsi: hasil.data.deskripsi,
          deskripsiEn,
          gambarUrl,
          tanggalProyek: hasil.data.tanggalProyek,
          tautanProyek: tautan,
        })
        .returning({ id: proyek.id });

      if (!baru) {
        return { ok: false, message: "Proyek belum tersimpan. Coba lagi." };
      }

      segarkanPublik();
      return { ok: true, message: "Proyek ditambahkan.", id: baru.id };
    }
  } catch (error) {
    if (input.gambar && gambarUrl) {
      await hapusBerkas(gambarUrl);
    }
    return galatDatabase(error);
  }

  segarkanPublik();
  return { ok: true, message: "Proyek diperbarui.", id: input.id };
}

export async function hapusProyekAction(id: number): Promise<HasilAksi> {
  await wajibAdmin();

  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Proyek tidak ditemukan." };
  }

  try {
    const [dihapus] = await db
      .delete(proyek)
      .where(eq(proyek.id, id))
      .returning({ id: proyek.id, gambarUrl: proyek.gambarUrl });

    if (!dihapus) {
      return { ok: false, message: "Proyek tidak ditemukan." };
    }

    await hapusBerkas(dihapus.gambarUrl);
  } catch (error) {
    return galatDatabase(error);
  }

  segarkanPublik();
  return { ok: true, message: "Proyek dihapus dari daftar." };
}

export async function simpanCvAction(file: File): Promise<HasilAksi> {
  await wajibAdmin();

  const [cvLama] = await db.select().from(cv).where(eq(cv.id, 1)).limit(1);
  let fileUrl: string;

  try {
    fileUrl = await unggahBerkas(file, "cv");
  } catch (error) {
    return { ok: false, message: pesanBerkas(error) };
  }

  try {
    const namaFileBersih =
      file.name
        .replace(/[^a-zA-Z0-9._-]+/g, "_")
        .replace(/^_+|_+$/g, "")
        .slice(0, 255) || "CV.pdf";

    const nilai = {
      fileUrl,
      namaFile: namaFileBersih,
      ukuranByte: file.size,
      updatedAt: new Date(),
    };

    await db
      .insert(cv)
      .values({ id: 1, ...nilai })
      .onConflictDoUpdate({ target: cv.id, set: nilai });

    if (cvLama?.fileUrl && cvLama.fileUrl !== fileUrl) {
      await hapusBerkas(cvLama.fileUrl);
    }
  } catch (error) {
    await hapusBerkas(fileUrl);
    return galatDatabase(error);
  }

  segarkanPublik();
  return { ok: true, message: "CV berhasil diperbarui." };
}

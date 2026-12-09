import "server-only";

import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { del, put } from "@vercel/blob";

import { CV_ERROR, IMAGE_ERROR } from "@/lib/validation";

export type FolderUnggah = "profil" | "proyek" | "cv";

const formatGambar = ["image/jpeg", "image/png", "image/webp"];
const ekstensiGambar: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
const batasUkuran: Record<FolderUnggah, number> = {
  profil: 2 * 1024 * 1024,
  proyek: 2 * 1024 * 1024,
  cv: 5 * 1024 * 1024,
};

type BlobAuthOptions = {
  token?: string;
  storeId?: string;
};

function cariEnvSuffix(suffix: string): string | undefined {
  for (const [kunci, nilai] of Object.entries(process.env)) {
    if (kunci.endsWith(suffix) && nilai?.trim()) {
      return nilai.trim();
    }
  }
  return undefined;
}

function opsiVercelBlob(): BlobAuthOptions | null {
  const token =
    process.env.BLOB_READ_WRITE_TOKEN?.trim() ||
    cariEnvSuffix("_READ_WRITE_TOKEN");

  if (token) {
    return { token };
  }

  const storeId =
    process.env.BLOB_STORE_ID?.trim() || cariEnvSuffix("_STORE_ID");

  if (storeId && (process.env.VERCEL_OIDC_TOKEN?.trim() || process.env.VERCEL)) {
    return { storeId };
  }

  return null;
}

function validasiBerkas(file: File, folder: FolderUnggah): void {
  if (folder === "cv") {
    if (file.type !== "application/pdf" || file.size > batasUkuran.cv) {
      throw new Error(CV_ERROR);
    }
    return;
  }

  if (!formatGambar.includes(file.type) || file.size > batasUkuran[folder]) {
    throw new Error(IMAGE_ERROR);
  }
}

function ekstensiBerkas(file: File, folder: FolderUnggah): string {
  if (folder === "cv") {
    return "pdf";
  }

  return ekstensiGambar[file.type] ?? "bin";
}

function adalahUrlVercelBlob(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" &&
      parsed.hostname.endsWith(".blob.vercel-storage.com")
    );
  } catch {
    return false;
  }
}

export async function unggahBerkas(
  file: File,
  folder: FolderUnggah,
): Promise<string> {
  validasiBerkas(file, folder);

  const kunci = `${folder}/${Date.now()}-${randomUUID()}.${ekstensiBerkas(
    file,
    folder,
  )}`;
  const isi = Buffer.from(await file.arrayBuffer());
  const opsiBlob = opsiVercelBlob();

  if (opsiBlob) {
    try {
      const blob = await put(kunci, isi, {
        access: "public",
        contentType: file.type || "application/octet-stream",
        addRandomSuffix: false,
        ...opsiBlob,
      });

      return blob.url;
    } catch (error) {
      console.error("Vercel Blob upload error:", error);
      throw new Error(
        "File gagal diunggah ke Vercel Blob. Periksa koneksi store Blob di proyek Vercel.",
      );
    }
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "Penyimpanan file belum terhubung ke Vercel Blob. Hubungkan Blob Store di tab Storage Vercel lalu Redeploy.",
    );
  }

  const tujuan = path.join(process.cwd(), "public", "uploads", kunci);
  await mkdir(path.dirname(tujuan), { recursive: true });
  await writeFile(tujuan, isi);

  return `/uploads/${kunci}`;
}

export async function hapusBerkas(
  url: string | null | undefined,
): Promise<void> {
  if (!url) {
    return;
  }

  try {
    const opsiBlob = opsiVercelBlob();
    if (opsiBlob && adalahUrlVercelBlob(url)) {
      await del(url, opsiBlob);
      return;
    }

    if (url.startsWith("/uploads/")) {
      const akarUploads = path.resolve(process.cwd(), "public", "uploads");
      const tujuan = path.resolve(process.cwd(), "public", url.slice(1));

      if (tujuan.startsWith(`${akarUploads}${path.sep}`)) {
        await unlink(tujuan);
      }
    }
  } catch {
    // Penghapusan file lama bersifat best effort dan tidak menggagalkan mutasi data.
  }
}

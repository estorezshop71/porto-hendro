import "dotenv/config";

import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { and, count, eq, isNull } from "drizzle-orm";

import { db } from "./index";
import * as schema from "./schema";
import {
  cvDummy,
  pendidikanDummy,
  pengalamanDummy,
  profilDummy,
  proyekDummy,
} from "../lib/site-data";

const emailAdminEnv = process.env.ADMIN_EMAIL;
const sandiAdminEnv = process.env.ADMIN_PASSWORD;

if (!emailAdminEnv || !sandiAdminEnv) {
  throw new Error("ADMIN_EMAIL dan ADMIN_PASSWORD wajib diisi untuk seed.");
}

const emailAdmin: string = emailAdminEnv;
const sandiAdmin: string = sandiAdminEnv;

const seedAuth = betterAuth({
  appName: "Portofolio Hendro Wahyudi",
  baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
  secret: process.env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  emailAndPassword: {
    enabled: true,
    disableSignUp: false,
    minPasswordLength: 8,
    maxPasswordLength: 128,
  },
});

async function seedAdmin() {
  const [sudahAda] = await db
    .select({ id: schema.user.id })
    .from(schema.user)
    .where(eq(schema.user.email, emailAdmin))
    .limit(1);

  if (sudahAda) {
    console.log(`Akun admin ${emailAdmin} sudah ada, seed akun dilewati.`);
    return;
  }

  await seedAuth.api.signUpEmail({
    body: {
      email: emailAdmin,
      password: sandiAdmin,
      name: profilDummy.nama,
    },
  });

  console.log(`Akun admin dibuat: ${emailAdmin}`);
}

async function seedKonten() {
  await db
    .insert(schema.profil)
    .values({
      id: 1,
      nama: profilDummy.nama,
      headline: profilDummy.headline,
      headlineEn: profilDummy.headlineEn ?? null,
      bio: profilDummy.bio,
      bioEn: profilDummy.bioEn ?? null,
      fotoUrl: profilDummy.fotoUrl,
    })
    .onConflictDoNothing();

  await db
    .update(schema.profil)
    .set({ headlineEn: profilDummy.headlineEn ?? null })
    .where(and(eq(schema.profil.id, 1), isNull(schema.profil.headlineEn)));

  await db
    .update(schema.profil)
    .set({ bioEn: profilDummy.bioEn ?? null })
    .where(and(eq(schema.profil.id, 1), isNull(schema.profil.bioEn)));

  const tautan = Object.entries(profilDummy.tautan)
    .filter(([, url]) => url.trim().length > 0)
    .map(([platform, url]) => ({
      platform: platform as (typeof schema.platformEnum.enumValues)[number],
      url,
    }));

  if (tautan.length > 0) {
    await db
      .insert(schema.tautanSosial)
      .values(tautan)
      .onConflictDoNothing();
  }

  const [jumlahPendidikan] = await db
    .select({ total: count() })
    .from(schema.pendidikan);

  if (Number(jumlahPendidikan?.total ?? 0) === 0) {
    await db.insert(schema.pendidikan).values(
      pendidikanDummy.map((item) => ({
        institusi: item.institusi,
        jenjang: item.jenjang,
        jurusan: item.jurusan,
        jurusanEn: item.jurusanEn ?? null,
        tahunMulai: item.tahunMulai,
        tahunSelesai: item.tahunSelesai,
      })),
    );
  } else {
    for (const item of pendidikanDummy) {
      if (item.jurusanEn) {
        await db
          .update(schema.pendidikan)
          .set({ jurusanEn: item.jurusanEn })
          .where(
            and(
              eq(schema.pendidikan.institusi, item.institusi),
              isNull(schema.pendidikan.jurusanEn),
            ),
          );
      }
    }
  }

  const [jumlahPengalaman] = await db
    .select({ total: count() })
    .from(schema.pengalaman);

  if (Number(jumlahPengalaman?.total ?? 0) === 0) {
    await db.insert(schema.pengalaman).values(
      pengalamanDummy.map((item) => ({
        jabatan: item.jabatan,
        jabatanEn: item.jabatanEn ?? null,
        perusahaan: item.perusahaan,
        tanggalMulai: `${item.tanggalMulai}-01`,
        tanggalSelesai: item.tanggalSelesai
          ? `${item.tanggalSelesai}-01`
          : null,
        deskripsi: item.deskripsi,
        deskripsiEn: item.deskripsiEn ?? null,
      })),
    );
  } else {
    for (const item of pengalamanDummy) {
      if (item.deskripsiEn) {
        await db
          .update(schema.pengalaman)
          .set({
            jabatanEn: item.jabatanEn ?? item.jabatan,
            deskripsiEn: item.deskripsiEn,
          })
          .where(
            and(
              eq(schema.pengalaman.perusahaan, item.perusahaan),
              eq(schema.pengalaman.jabatan, item.jabatan),
              isNull(schema.pengalaman.deskripsiEn),
            ),
          );
      }
    }
  }

  const [jumlahProyek] = await db
    .select({ total: count() })
    .from(schema.proyek);

  if (Number(jumlahProyek?.total ?? 0) === 0) {
    await db.insert(schema.proyek).values(
      proyekDummy.map((item) => ({
        judul: item.judul,
        judulEn: item.judulEn ?? null,
        slug: item.slug,
        ringkasan: item.ringkasan,
        ringkasanEn: item.ringkasanEn ?? null,
        deskripsi: item.deskripsi,
        deskripsiEn: item.deskripsiEn ?? null,
        gambarUrl: item.gambarUrl ?? "",
        tanggalProyek: item.tanggalProyek,
        tautanProyek: item.tautanProyek,
      })),
    );
  } else {
    for (const item of proyekDummy) {
      await db
        .update(schema.proyek)
        .set({
          judulEn: item.judulEn ?? item.judul,
          ringkasanEn: item.ringkasanEn ?? null,
          deskripsiEn: item.deskripsiEn ?? null,
        })
        .where(
          and(
            eq(schema.proyek.slug, item.slug),
            isNull(schema.proyek.ringkasanEn),
          ),
        );
    }
  }

  const [jumlahCv] = await db.select({ total: count() }).from(schema.cv);

  if (Number(jumlahCv?.total ?? 0) === 0) {
    await db.insert(schema.cv).values({
      id: 1,
      fileUrl: cvDummy.fileUrl,
      namaFile: cvDummy.namaFile,
      ukuranByte: cvDummy.ukuranByte,
      updatedAt: new Date(cvDummy.updatedAt),
    });
  }

  console.log("Konten awal (profil, pendidikan, pengalaman, proyek, CV) siap.");
}

async function main() {
  await seedAdmin();
  await seedKonten();
  console.log("Seed selesai.");
  process.exit(0);
}

main().catch((error) => {
  console.error("Seed gagal:", error);
  process.exit(1);
});

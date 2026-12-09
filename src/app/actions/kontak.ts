"use server";

import { and, eq, gte, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";

import { db } from "@/db";
import { pesanKontak } from "@/db/schema";
import type { HasilAksi } from "@/lib/action-result";
import { kamus } from "@/lib/i18n";
import { bersihkanHtml, hashIp, ipKlien } from "@/lib/kontak";
import { getLocale } from "@/lib/locale";
import { kontakFormSchema, type KontakFormValues } from "@/lib/validation";

const BATAS_PESAN = 5;
const JENDELA_MENIT = 10;

export async function kirimPesanAction(
  values: KontakFormValues,
): Promise<HasilAksi> {
  const locale = await getLocale();
  const tf = kamus[locale].contact.form;
  const hasil = kontakFormSchema.safeParse(values);

  if (!hasil.success) {
    return {
      ok: false,
      message:
        locale === "en"
          ? "Please check your form entries and try again."
          : (hasil.error.issues[0]?.message ?? "Data belum valid."),
    };
  }

  if (hasil.data.website?.trim()) {
    return { ok: true, message: tf.successTitle };
  }

  const pesanBersih = bersihkanHtml(hasil.data.pesan);

  if (pesanBersih.length < 10) {
    return {
      ok: false,
      message:
        locale === "en"
          ? "Message must be at least 10 characters."
          : "Pesan minimal 10 karakter.",
    };
  }

  try {
    const ipHash = hashIp(await ipKlien());
    const batasWaktu = new Date(
      Date.now() - JENDELA_MENIT * 60 * 1000,
    );

    const [jumlah] = await db
      .select({ total: sql<number>`count(*)` })
      .from(pesanKontak)
      .where(
        and(
          eq(pesanKontak.ipHash, ipHash),
          gte(pesanKontak.createdAt, batasWaktu),
        ),
      );

    if (Number(jumlah?.total ?? 0) >= BATAS_PESAN) {
      return {
        ok: false,
        message: tf.rateLimit,
      };
    }

    await db.insert(pesanKontak).values({
      nama: hasil.data.nama,
      email: hasil.data.email,
      pesan: pesanBersih,
      ipHash,
    });
  } catch (error) {
    console.error("Pesan kontak gagal disimpan:", error);
    return {
      ok: false,
      message: tf.failGeneric,
    };
  }

  revalidatePath("/admin/pesan");
  return { ok: true, message: tf.successTitle };
}

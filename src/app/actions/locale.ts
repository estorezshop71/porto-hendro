"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

import { LOCALE_COOKIE, normalizeLocale, type Locale } from "@/lib/i18n";

export async function setLocaleAction(locale: Locale): Promise<void> {
  const valid = normalizeLocale(locale);
  const cookieStore = await cookies();

  cookieStore.set(LOCALE_COOKIE, valid, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

  revalidatePath("/", "layout");
  revalidatePath("/proyek/[slug]", "page");
}

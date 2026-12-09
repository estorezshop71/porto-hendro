import "server-only";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

export async function getSesiAdmin() {
  return auth.api.getSession({
    headers: await headers(),
  });
}

export async function wajibAdmin() {
  const sesi = await getSesiAdmin();

  if (!sesi) {
    redirect("/masuk");
  }

  return sesi;
}

import "server-only";

import { createHash } from "node:crypto";
import { headers } from "next/headers";

export async function ipKlien(): Promise<string> {
  const header = await headers();
  const diteruskan = header.get("x-forwarded-for");
  const ip =
    diteruskan?.split(",")[0]?.trim() ||
    header.get("x-real-ip")?.trim() ||
    "lokal";

  return ip;
}

export function hashIp(ip: string): string {
  const garam = process.env.CONTACT_IP_SALT;

  if (!garam) {
    throw new Error("CONTACT_IP_SALT belum diisi di variabel lingkungan.");
  }

  return createHash("sha256").update(`${garam}:${ip}`).digest("hex");
}

const entitas: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&#x27;": "'",
  "&nbsp;": " ",
};

export function bersihkanHtml(teks: string): string {
  return teks
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]*>/g, "")
    .replace(/&(amp|lt|gt|quot|#39|#x27|nbsp);/gi, (kode) => {
      return entitas[kode.toLowerCase()] ?? kode;
    })
    .trim();
}

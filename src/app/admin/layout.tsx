import type { Metadata } from "next";

import { AdminShell } from "@/components/admin/admin-shell";
import { getProfil } from "@/db/queries";
import { wajibAdmin } from "@/lib/auth-server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Panel Admin",
    template: "%s | Panel Admin",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sesi = await wajibAdmin();
  let nama = sesi.user.name;

  try {
    const profil = await getProfil();
    if (profil) {
      nama = profil.nama;
    }
  } catch {
    // Nama dari sesi tetap dipakai bila data profil belum bisa dibaca.
  }

  return <AdminShell nama={nama}>{children}</AdminShell>;
}

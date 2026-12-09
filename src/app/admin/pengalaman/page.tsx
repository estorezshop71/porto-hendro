import type { Metadata } from "next";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ExperienceManager } from "@/components/admin/experience-manager";
import { getPengalaman } from "@/db/queries";

export const metadata: Metadata = {
  title: "Pengalaman",
};

export default async function AdminExperiencePage() {
  const data = await getPengalaman();

  return (
    <>
      <AdminPageHeader
        title="Pengalaman Kerja"
        description="Tambah, ubah, dan hapus pengalaman kerja yang tampil di beranda."
      />
      <ExperienceManager data={data} />
    </>
  );
}

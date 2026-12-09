import type { Metadata } from "next";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { EducationManager } from "@/components/admin/education-manager";
import { getPendidikan } from "@/db/queries";

export const metadata: Metadata = {
  title: "Pendidikan",
};

export default async function AdminEducationPage() {
  const data = await getPendidikan();

  return (
    <>
      <AdminPageHeader
        title="Pendidikan"
        description="Tambah, ubah, dan hapus riwayat pendidikan yang tampil di beranda."
      />
      <EducationManager data={data} />
    </>
  );
}

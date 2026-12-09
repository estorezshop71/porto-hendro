import type { Metadata } from "next";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ProjectManager } from "@/components/admin/project-manager";
import { getProyek } from "@/db/queries";

export const metadata: Metadata = {
  title: "Proyek",
};

export default async function AdminProjectsPage() {
  const data = await getProyek();

  return (
    <>
      <AdminPageHeader
        title="Proyek"
        description="Kelola daftar proyek. Hingga enam proyek terbaru tampil di beranda dan memiliki halaman detail publik."
      />
      <ProjectManager data={data} />
    </>
  );
}

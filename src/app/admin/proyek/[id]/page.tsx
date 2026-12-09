import type { Metadata } from "next";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ProjectForm } from "@/components/admin/project-form";
import { getProyekById } from "@/db/queries";

export const metadata: Metadata = {
  title: "Ubah Proyek",
};

type EditProjectPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditProjectPage({ params }: EditProjectPageProps) {
  const { id } = await params;
  const idProyek = Number(id);
  const proyek = Number.isInteger(idProyek) ? await getProyekById(idProyek) : null;

  return (
    <>
      <AdminPageHeader
        title="Ubah Proyek"
        description="Perbarui informasi proyek. Perubahan akan tampil di daftar admin dan halaman publik."
      />
      <ProjectForm mode="ubah" awal={proyek} />
    </>
  );
}

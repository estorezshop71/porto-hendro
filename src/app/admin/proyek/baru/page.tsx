import type { Metadata } from "next";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ProjectForm } from "@/components/admin/project-form";

export const metadata: Metadata = {
  title: "Tambah Proyek",
};

export default function NewProjectPage() {
  return (
    <>
      <AdminPageHeader
        title="Tambah Proyek"
        description="Isi informasi proyek dan unggah gambar sampul. Setelah disimpan, proyek masuk ke daftar dan beranda sesuai tanggalnya."
      />
      <ProjectForm mode="baru" />
    </>
  );
}

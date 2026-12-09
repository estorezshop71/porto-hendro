import type { Metadata } from "next";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { CvManager } from "@/components/admin/cv-manager";
import { getCv } from "@/db/queries";

export const metadata: Metadata = {
  title: "CV",
};

export default async function AdminCvPage() {
  const cv = await getCv();

  return (
    <>
      <AdminPageHeader
        title="CV"
        description="Unggah atau ganti file PDF CV. File aktif dipakai oleh tombol unduh di beranda."
      />
      <CvManager cv={cv} />
    </>
  );
}

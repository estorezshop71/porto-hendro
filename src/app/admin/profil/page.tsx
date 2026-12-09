import type { Metadata } from "next";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ProfileForm } from "@/components/admin/profile-form";
import { getProfil } from "@/db/queries";
import { profilKosong } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Profil & Tautan",
};

export default async function AdminProfilePage() {
  const profil = (await getProfil()) ?? profilKosong;

  return (
    <>
      <AdminPageHeader
        title="Profil & Tautan"
        description="Kelola nama, headline, bio, foto, dan tautan profesional yang tampil di situs publik."
      />
      <ProfileForm profil={profil} />
    </>
  );
}

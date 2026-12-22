import type { Metadata } from "next";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { PasswordForm } from "@/components/admin/password-form";
import { ProfileForm } from "@/components/admin/profile-form";
import { getProfil } from "@/db/queries";
import { wajibAdmin } from "@/lib/auth-server";
import { profilKosong } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Profil & Tautan",
};

export default async function AdminProfilePage() {
  const [sesi, profilData] = await Promise.all([wajibAdmin(), getProfil()]);
  const profil = profilData ?? profilKosong;

  return (
    <>
      <AdminPageHeader
        title="Profil & Tautan"
        description="Kelola nama, headline, bio, foto, tautan profesional, serta keamanan kata sandi akun admin."
      />
      <div className="space-y-8">
        <ProfileForm profil={profil} />
        <PasswordForm email={sesi.user.email} />
      </div>
    </>
  );
}

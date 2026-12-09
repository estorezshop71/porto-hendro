import type { Metadata } from "next";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { MessagesList } from "@/components/admin/messages-list";
import { getPesan } from "@/db/queries";

export const metadata: Metadata = {
  title: "Pesan Masuk",
};

export default async function AdminMessagesPage() {
  const pesan = await getPesan();

  return (
    <>
      <AdminPageHeader
        title="Pesan Masuk"
        description="Pesan dari formulir kontak di beranda, diurutkan dari yang terbaru."
      />
      <MessagesList data={pesan} />
    </>
  );
}

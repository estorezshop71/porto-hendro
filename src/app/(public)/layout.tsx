import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getCv, getProfil } from "@/db/queries";
import { kamus } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { profilKosong, type CvFile, type Profil } from "@/lib/site-data";

export default async function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const t = kamus[locale];
  let profil: Profil = profilKosong;
  let cv: CvFile | null = null;

  try {
    const [profilData, cvData] = await Promise.all([getProfil(), getCv()]);
    profil = profilData ?? profilKosong;
    cv = cvData;
  } catch (error) {
    console.error("Gagal memuat profil atau CV untuk layout publik:", error);
  }

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        {t.skipToMain}
      </a>
      <SiteHeader profil={profil} cv={cv} locale={locale} />
      <main id="konten" className="flex-1">
        {children}
      </main>
      <SiteFooter profil={profil} locale={locale} />
    </div>
  );
}

import type { Metadata } from "next";

import { ContactSection } from "@/components/sections/contact-section";
import { CvSection } from "@/components/sections/cv-section";
import { EducationSection } from "@/components/sections/education-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ProfileSection } from "@/components/sections/profile-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import {
  getCv,
  getPendidikan,
  getPengalaman,
  getProfil,
  getProyek,
} from "@/db/queries";
import { kamus, pickLocalized } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { profilKosong } from "@/lib/site-data";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = kamus[locale];

  try {
    const profil = (await getProfil()) ?? profilKosong;
    const headline = pickLocalized(locale, profil.headline, profil.headlineEn);
    const bio = pickLocalized(locale, profil.bio, profil.bioEn);
    const judul = headline
      ? `${profil.nama} | ${headline}`
      : `${profil.nama} | ${t.meta.portfolioSuffix}`;
    const deskripsi = bio || t.meta.fallbackDesc(profil.nama, headline);

    return {
      title: {
        absolute: judul,
      },
      description: deskripsi,
      alternates: {
        canonical: "/",
      },
      openGraph: {
        title: judul,
        description: deskripsi,
        type: "website",
        locale: locale === "en" ? "en_US" : "id_ID",
        url: "/",
        images: profil.fotoUrl
          ? [{ url: profil.fotoUrl, alt: t.profile.photoAlt(profil.nama) }]
          : undefined,
      },
    };
  } catch {
    return {
      title: t.meta.portfolioSuffix,
      alternates: {
        canonical: "/",
      },
    };
  }
}

export default async function HomePage() {
  const locale = await getLocale();
  const [
    profilHasil,
    cvHasil,
    pendidikanHasil,
    pengalamanHasil,
    proyekHasil,
  ] = await Promise.allSettled([
    getProfil(),
    getCv(),
    getPendidikan(),
    getPengalaman(),
    getProyek(),
  ]);

  const profilError = profilHasil.status === "rejected";
  const cvError = cvHasil.status === "rejected";
  const pendidikanError = pendidikanHasil.status === "rejected";
  const pengalamanError = pengalamanHasil.status === "rejected";
  const proyekError = proyekHasil.status === "rejected";

  const profil =
    profilHasil.status === "fulfilled" && profilHasil.value
      ? profilHasil.value
      : profilKosong;
  const cv = cvHasil.status === "fulfilled" ? cvHasil.value : null;
  const pendidikan =
    pendidikanHasil.status === "fulfilled" ? pendidikanHasil.value : [];
  const pengalaman =
    pengalamanHasil.status === "fulfilled" ? pengalamanHasil.value : [];
  const proyek = proyekHasil.status === "fulfilled" ? proyekHasil.value : [];

  return (
    <>
      <ProfileSection
        profil={profil}
        cv={cv}
        locale={locale}
        error={profilError}
      />
      <EducationSection
        data={pendidikan}
        locale={locale}
        error={pendidikanError}
      />
      <ExperienceSection
        data={pengalaman}
        locale={locale}
        error={pengalamanError}
      />
      <ProjectsSection data={proyek} locale={locale} error={proyekError} />
      <CvSection cv={cv} locale={locale} error={cvError} />
      <ContactSection locale={locale} />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, ExternalLink } from "lucide-react";

import { ContentPlaceholder } from "@/components/content-placeholder";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProfil, getProyekPublik } from "@/db/queries";
import { formatTanggal } from "@/lib/format";
import { kamus, pickLocalized } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { profilKosong } from "@/lib/site-data";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const t = kamus[locale];
  const [proyek, profil] = await Promise.all([
    getProyekPublik(slug),
    getProfil().catch(() => null),
  ]);
  const namaPemilik = profil?.nama ?? profilKosong.nama;

  if (!proyek) {
    return {
      title: t.projects.notFoundMeta,
      robots: { index: false, follow: false },
    };
  }

  const judul = pickLocalized(locale, proyek.judul, proyek.judulEn);
  const ringkasan = pickLocalized(locale, proyek.ringkasan, proyek.ringkasanEn);

  return {
    title: {
      absolute: `${judul} | ${namaPemilik}`,
    },
    description: ringkasan,
    alternates: {
      canonical: `/proyek/${proyek.slug}`,
    },
    openGraph: {
      title: `${judul} | ${namaPemilik}`,
      description: ringkasan,
      type: "article",
      locale: locale === "en" ? "en_US" : "id_ID",
      url: `/proyek/${proyek.slug}`,
      images: proyek.gambarUrl
        ? [{ url: proyek.gambarUrl, alt: t.projects.coverAlt(judul) }]
        : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const t = kamus[locale];
  const proyek = await getProyekPublik(slug);

  if (!proyek) {
    notFound();
  }

  const judul = pickLocalized(locale, proyek.judul, proyek.judulEn);
  const ringkasan = pickLocalized(locale, proyek.ringkasan, proyek.ringkasanEn);
  const deskripsi = pickLocalized(locale, proyek.deskripsi, proyek.deskripsiEn);

  const paragraf = deskripsi
    .split(/\n{2,}/)
    .map((item) => item.trim())
    .filter(Boolean);

  return (
    <article>
      <div className="page-container py-10 lg:py-14">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <li>
              <Link
                href="/"
                className="rounded-md outline-none transition-colors hover:text-brand-900 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {t.projects.breadcrumbHome}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href="/#proyek"
                className="rounded-md outline-none transition-colors hover:text-brand-900 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {t.projects.breadcrumbProjects}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="max-w-[60vw] truncate font-medium text-foreground">
              {judul}
            </li>
          </ol>
        </nav>

        <header className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">
              <CalendarDays className="mr-1 size-3.5" aria-hidden="true" />
              {formatTanggal(proyek.tanggalProyek, locale)}
            </Badge>
            <Badge>{t.projects.detailBadge}</Badge>
          </div>
          <h1 className="text-display mt-5 text-foreground">{judul}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {ringkasan}
          </p>
        </header>
      </div>

      <div className="page-container pb-16 lg:pb-20">
        <ContentPlaceholder
          src={proyek.gambarUrl}
          alt={t.projects.coverAlt(judul)}
          label={t.projects.coverPlaceholder}
          className="aspect-[16/9] w-full rounded-lg border border-border"
          priority
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {t.projects.aboutHeading}
            </h2>
            <div className="mt-4 space-y-4">
              {paragraf.map((teks, indeks) => (
                <p
                  key={`${proyek.id}-${indeks}`}
                  className="prose-copy text-base leading-relaxed text-muted-foreground"
                >
                  {teks}
                </p>
              ))}
            </div>
          </div>

          <aside className="h-fit rounded-lg border border-border bg-card p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-foreground">
              {t.projects.summaryHeading}
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-start justify-between gap-4 border-b border-border pb-3">
                <dt className="text-muted-foreground">{t.projects.dateLabel}</dt>
                <dd className="text-right font-medium text-foreground">
                  {formatTanggal(proyek.tanggalProyek, locale)}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-muted-foreground">{t.projects.linkLabel}</dt>
                <dd className="text-right font-medium text-foreground">
                  {proyek.tautanProyek
                    ? t.projects.linkAvailable
                    : t.projects.linkUnavailable}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-2">
              {proyek.tautanProyek ? (
                <Button asChild>
                  <a
                    href={proyek.tautanProyek}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink aria-hidden="true" />
                    {t.projects.visitProject}
                  </a>
                </Button>
              ) : null}
              <Button asChild variant="outline">
                <Link href="/">
                  <ArrowLeft aria-hidden="true" />
                  {t.projects.backToHome}
                </Link>
              </Button>
            </div>
          </aside>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <Link
            href="/#proyek"
            className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-brand-800 transition-colors outline-none hover:text-brand-900 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <ArrowUpRight className="size-4" aria-hidden="true" />
            {t.projects.seeMore}
          </Link>
        </div>
      </div>
    </article>
  );
}

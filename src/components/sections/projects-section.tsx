import Link from "next/link";
import { ArrowRight, FolderKanban } from "lucide-react";

import { ContentPlaceholder } from "@/components/content-placeholder";
import { SectionHeading } from "@/components/section-heading";
import { EmptyState } from "@/components/states/empty-state";
import { ErrorState } from "@/components/states/error-state";
import { Badge } from "@/components/ui/badge";
import { ambilProyekTerbaru, formatTanggal } from "@/lib/format";
import { kamus, pickLocalized, type Locale } from "@/lib/i18n";
import type { Proyek } from "@/lib/site-data";

type ProjectsSectionProps = {
  data: Proyek[];
  locale: Locale;
  error?: boolean;
};

type ProjectCardProps = {
  proyek: Proyek;
  locale: Locale;
};

function ProjectCard({ proyek, locale }: ProjectCardProps) {
  const t = kamus[locale];
  const judul = pickLocalized(locale, proyek.judul, proyek.judulEn);
  const ringkasan = pickLocalized(locale, proyek.ringkasan, proyek.ringkasanEn);

  return (
    <Link
      href={`/proyek/${proyek.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-colors outline-none hover:border-brand-300 hover:bg-brand-50/30 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <ContentPlaceholder
        src={proyek.gambarUrl}
        alt={t.projects.coverAlt(judul)}
        label={t.projects.coverPlaceholder}
        className="aspect-[16/9] w-full border-b border-border"
      />

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">
            {formatTanggal(proyek.tanggalProyek, locale)}
          </Badge>
        </div>

        <h3 className="mt-4 text-card-title font-semibold text-foreground transition-colors group-hover:text-brand-900">
          {judul}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {ringkasan}
        </p>

        <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium text-brand-800">
          {t.projects.viewProject}
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

export function ProjectsSection({
  data,
  locale,
  error = false,
}: ProjectsSectionProps) {
  const t = kamus[locale];
  const daftar = ambilProyekTerbaru(data, 6);

  return (
    <section id="proyek" className="border-b border-border">
      <div className="page-container py-16 lg:py-20">
        <SectionHeading
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          description={t.projects.description}
        />

        {error ? (
          <ErrorState
            title={t.projects.errorTitle}
            description={t.projects.errorDesc}
          />
        ) : daftar.length === 0 ? (
          <EmptyState
            icon={FolderKanban}
            title={t.projects.emptyTitle}
            description={t.projects.emptyDesc}
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {daftar.map((proyek) => (
              <ProjectCard key={proyek.id} proyek={proyek} locale={locale} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

import { BriefcaseBusiness } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { EmptyState } from "@/components/states/empty-state";
import { ErrorState } from "@/components/states/error-state";
import { Badge } from "@/components/ui/badge";
import { formatRentangBulanTahun, urutkanPengalaman } from "@/lib/format";
import {
  kamus,
  pickLocalized,
  pickLocalizedOptional,
  type Locale,
} from "@/lib/i18n";
import type { Pengalaman } from "@/lib/site-data";

type ExperienceSectionProps = {
  data: Pengalaman[];
  locale: Locale;
  error?: boolean;
};

export function ExperienceSection({
  data,
  locale,
  error = false,
}: ExperienceSectionProps) {
  const t = kamus[locale];
  const daftar = urutkanPengalaman(data);

  return (
    <section
      id="pengalaman"
      className="border-b border-border bg-brand-50/60"
    >
      <div className="page-container py-16 lg:py-20">
        <SectionHeading
          eyebrow={t.experience.eyebrow}
          title={t.experience.title}
          description={t.experience.description}
        />

        {error ? (
          <ErrorState
            title={t.experience.errorTitle}
            description={t.experience.errorDesc}
          />
        ) : daftar.length === 0 ? (
          <EmptyState
            icon={BriefcaseBusiness}
            title={t.experience.emptyTitle}
            description={t.experience.emptyDesc}
          />
        ) : (
          <ol className="relative space-y-5 border-l border-brand-200 pl-6 sm:pl-8">
            {daftar.map((item) => {
              const jabatan = pickLocalized(
                locale,
                item.jabatan,
                item.jabatanEn,
              );
              const deskripsi = pickLocalizedOptional(
                locale,
                item.deskripsi,
                item.deskripsiEn,
              );

              return (
                <li key={item.id} className="relative">
                  <span
                    className="absolute -left-[30px] top-7 size-3 rounded-full border-2 border-brand-800 bg-card sm:-left-[38px]"
                    aria-hidden="true"
                  />
                  <article className="rounded-lg border border-border bg-card p-6 shadow-sm">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="text-card-title text-foreground">
                        {jabatan}
                      </h3>
                      <Badge variant="outline" className="w-fit shrink-0">
                        {formatRentangBulanTahun(
                          item.tanggalMulai,
                          item.tanggalSelesai,
                          locale,
                        )}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm font-medium text-brand-800">
                      {item.perusahaan}
                    </p>
                    {deskripsi ? (
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {deskripsi}
                      </p>
                    ) : (
                      <p className="mt-3 text-sm text-muted-foreground">
                        {t.experience.descMissing}
                      </p>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}

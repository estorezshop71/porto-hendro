import { GraduationCap } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { EmptyState } from "@/components/states/empty-state";
import { ErrorState } from "@/components/states/error-state";
import { Badge } from "@/components/ui/badge";
import { urutkanPendidikan } from "@/lib/format";
import {
  kamus,
  labelJenjang,
  pickLocalizedOptional,
  type Locale,
} from "@/lib/i18n";
import type { Pendidikan } from "@/lib/site-data";

type EducationSectionProps = {
  data: Pendidikan[];
  locale: Locale;
  error?: boolean;
};

export function EducationSection({
  data,
  locale,
  error = false,
}: EducationSectionProps) {
  const t = kamus[locale];
  const daftar = urutkanPendidikan(data);

  return (
    <section id="pendidikan" className="border-b border-border bg-card">
      <div className="page-container py-16 lg:py-20">
        <SectionHeading
          eyebrow={t.education.eyebrow}
          title={t.education.title}
          description={t.education.description}
        />

        {error ? (
          <ErrorState
            title={t.education.errorTitle}
            description={t.education.errorDesc}
          />
        ) : daftar.length === 0 ? (
          <EmptyState
            icon={GraduationCap}
            title={t.education.emptyTitle}
            description={t.education.emptyDesc}
          />
        ) : (
          <ol className="space-y-4">
            {daftar.map((item) => {
              const jurusan = pickLocalizedOptional(
                locale,
                item.jurusan,
                item.jurusanEn,
              );

              return (
                <li
                  key={item.id}
                  className="grid gap-4 rounded-lg border border-border bg-card p-6 shadow-sm sm:grid-cols-[180px_1fr] sm:items-start"
                >
                  <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-start">
                    <Badge>{labelJenjang(item.jenjang, locale)}</Badge>
                    <p className="text-sm font-medium text-brand-800">
                      {item.tahunMulai} -{" "}
                      {item.tahunSelesai ?? t.education.present}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-card-title text-foreground">
                      {item.institusi}
                    </h3>
                    {jurusan ? (
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {jurusan}
                      </p>
                    ) : (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {t.education.majorMissing}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}

import { Download, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatTanggal, formatUkuranFile } from "@/lib/format";
import { kamus, type Locale } from "@/lib/i18n";
import type { CvFile } from "@/lib/site-data";

type CvSectionProps = {
  cv: CvFile | null;
  locale: Locale;
  error?: boolean;
};

export function CvSection({ cv, locale, error = false }: CvSectionProps) {
  const t = kamus[locale];

  return (
    <section id="unduh-cv" className="border-b border-border">
      <div className="page-container py-14 lg:py-16">
        <div className="rounded-lg border border-brand-200 bg-brand-50 p-6 lg:p-9">
          {error ? (
            <div role="alert" className="rounded-md border border-red-200 bg-red-50 p-4">
              <p className="text-sm font-semibold text-destructive">
                {t.cv.errorTitle}
              </p>
              <p className="mt-1 text-sm text-red-800">{t.cv.errorDesc}</p>
            </div>
          ) : (
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-md border border-brand-200 bg-card text-brand-800">
                  <FileText className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-800">
                    {t.cv.eyebrow}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold tracking-tight text-foreground">
                    {t.cv.title}
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {t.cv.description}
                  </p>
                  {cv ? (
                    <p className="mt-3 text-xs text-muted-foreground">
                      {t.cv.updatedMeta(
                        cv.namaFile,
                        formatUkuranFile(cv.ukuranByte),
                        formatTanggal(cv.updatedAt.slice(0, 10), locale),
                      )}
                    </p>
                  ) : (
                    <p className="mt-3 text-xs text-muted-foreground">
                      {t.cv.unavailableDesc}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-start gap-2 lg:items-end">
                {cv ? (
                  <Button asChild size="lg">
                    <a href={cv.fileUrl} download={cv.namaFile}>
                      <Download aria-hidden="true" />
                      {t.cv.downloadButton}
                    </a>
                  </Button>
                ) : (
                  <Button size="lg" disabled>
                    {t.cv.unavailableButton}
                  </Button>
                )}
                <p className="text-xs text-muted-foreground">{t.cv.maxSize}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

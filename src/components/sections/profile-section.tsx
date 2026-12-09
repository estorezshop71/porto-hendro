import Link from "next/link";
import { ArrowRight, Download, MessageCircle } from "lucide-react";

import { ContentPlaceholder } from "@/components/content-placeholder";
import { SocialLinks } from "@/components/social-links";
import { ErrorState } from "@/components/states/error-state";
import { Button } from "@/components/ui/button";
import { formatTanggal, formatUkuranFile } from "@/lib/format";
import { kamus, pickLocalized, type Locale } from "@/lib/i18n";
import type { CvFile, Profil } from "@/lib/site-data";

type ProfileSectionProps = {
  profil: Profil;
  cv: CvFile | null;
  locale: Locale;
  error?: boolean;
};

export function ProfileSection({
  profil,
  cv,
  locale,
  error = false,
}: ProfileSectionProps) {
  const t = kamus[locale];
  const headline = pickLocalized(locale, profil.headline, profil.headlineEn);
  const bio = pickLocalized(locale, profil.bio, profil.bioEn);

  if (error) {
    return (
      <section id="profil" className="border-b border-border">
        <div className="page-container py-16">
          <ErrorState
            title={t.profile.errorTitle}
            description={t.profile.errorDesc}
          />
        </div>
      </section>
    );
  }

  return (
    <section id="profil" className="relative overflow-hidden border-b border-border">
      <div
        className="absolute inset-y-0 right-0 hidden w-[36%] border-l border-brand-100 bg-brand-50/70 lg:block"
        aria-hidden="true"
      />

      <div className="page-container relative py-14 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          <div>
            <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-800">
              <span className="h-px w-6 bg-brand-800" aria-hidden="true" />
              {t.profile.eyebrow}
            </p>

            <h1 className="text-display text-foreground">{profil.nama}</h1>

            <p className="mt-5 max-w-2xl text-xl font-medium leading-snug text-brand-800 lg:text-2xl">
              {headline}
            </p>

            {bio ? (
              <p className="prose-copy mt-5 text-muted-foreground">
                {bio}
              </p>
            ) : null}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
              <Button asChild size="lg" variant="outline">
                <Link href="#kontak">
                  <MessageCircle aria-hidden="true" />
                  {t.profile.contactMe}
                </Link>
              </Button>
            </div>

            {cv ? (
              <p className="mt-3 text-xs text-muted-foreground">
                {t.profile.cvUpdated(
                  formatUkuranFile(cv.ukuranByte),
                  formatTanggal(cv.updatedAt.slice(0, 10), locale),
                )}
              </p>
            ) : (
              <p className="mt-3 text-xs text-muted-foreground">
                {t.profile.cvMissingHint}
              </p>
            )}

            <div className="mt-8 border-t border-border pt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {t.profile.socialTitle}
              </p>
              <SocialLinks tautan={profil.tautan} locale={locale} />
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm lg:mx-0">
            <div className="rounded-lg border border-brand-100 bg-card p-3 shadow-sm">
              <ContentPlaceholder
                src={profil.fotoUrl}
                alt={t.profile.photoAlt(profil.nama)}
                label={t.profile.photoPlaceholder}
                className="aspect-[4/5] w-full rounded-md"
                priority
              />
              <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-4">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {profil.nama}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t.profile.roleLabel}
                  </p>
                </div>
                <span
                  className="h-6 w-1.5 rounded-full bg-primary"
                  aria-hidden="true"
                />
              </div>
            </div>
            <Link
              href="#proyek"
              className="mt-4 inline-flex w-full items-center justify-between rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground shadow-sm transition-colors outline-none hover:border-brand-300 hover:bg-brand-50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {t.profile.viewProjects}
              <ArrowRight className="size-4 text-brand-800" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

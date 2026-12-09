import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SocialLinks } from "@/components/social-links";
import { kamus, pickLocalized, type Locale } from "@/lib/i18n";
import type { Profil } from "@/lib/site-data";

type SiteFooterProps = {
  profil: Profil;
  locale: Locale;
};

export function SiteFooter({ profil, locale }: SiteFooterProps) {
  const t = kamus[locale];
  const headline = pickLocalized(locale, profil.headline, profil.headlineEn);

  return (
    <footer className="bg-brand-900 text-white">
      <div className="page-container py-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr] md:items-start">
          <div className="max-w-xl">
            <p className="text-lg font-semibold tracking-tight">
              {profil.nama}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-brand-100">
              {headline}
            </p>
            <SocialLinks
              tautan={profil.tautan}
              locale={locale}
              tone="dark"
              className="mt-6"
            />
          </div>

          <div className="flex flex-col gap-3 md:items-end">
            <Link
              href="/#profil"
              className="inline-flex items-center gap-1 rounded-md text-sm font-medium text-brand-100 transition-colors outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-brand-100 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-900"
            >
              {t.footer.backToProfile}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/#kontak"
              className="inline-flex items-center gap-1 rounded-md text-sm font-medium text-brand-100 transition-colors outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-brand-100 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-900"
            >
              {t.footer.sendMessage}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/masuk"
              className="inline-flex items-center gap-1 rounded-md text-sm font-medium text-brand-200 transition-colors outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-brand-100 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-900"
            >
              {t.footer.adminLogin}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6">
          <p className="text-sm text-brand-200">
            {t.footer.rights(new Date().getFullYear(), profil.nama)}
          </p>
        </div>
      </div>
    </footer>
  );
}

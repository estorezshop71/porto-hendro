"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu } from "lucide-react";

import { LanguageSwitcher } from "@/components/language-switcher";
import { SocialLinks } from "@/components/social-links";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { kamus, type Locale } from "@/lib/i18n";
import type { CvFile, Profil } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const navigasiIds = [
  { key: "pendidikan", href: "#pendidikan", id: "pendidikan" },
  { key: "pengalaman", href: "#pengalaman", id: "pengalaman" },
  { key: "proyek", href: "#proyek", id: "proyek" },
  { key: "kontak", href: "#kontak", id: "kontak" },
] as const;

type SiteHeaderProps = {
  profil: Profil;
  cv: CvFile | null;
  locale: Locale;
};

export function SiteHeader({ profil, cv, locale }: SiteHeaderProps) {
  const t = kamus[locale];
  const pathname = usePathname();
  const [aktif, setAktif] = React.useState<string>("");
  const [menuTerbuka, setMenuTerbuka] = React.useState(false);

  React.useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const elemen = navigasiIds
      .map((item) => document.getElementById(item.id))
      .filter((item): item is HTMLElement => Boolean(item));

    if (elemen.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entri) => {
        const terlihat = entri
          .filter((entriItem) => entriItem.isIntersecting)
          .sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio,
          )[0];

        if (terlihat) {
          setAktif(terlihat.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5, 0.75],
      },
    );

    elemen.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [pathname]);

  const hrefNavigasi = (href: string) =>
    pathname === "/" ? href : `/${href}`;

  const aktifTampil = pathname === "/" ? aktif : "";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="page-container flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span
            className="h-6 w-1.5 shrink-0 rounded-full bg-primary transition-colors group-hover:bg-brand-900"
            aria-hidden="true"
          />
          <span className="whitespace-nowrap text-base font-semibold tracking-tight text-foreground">
            {profil.nama}
          </span>
        </Link>

        <nav
          aria-label={t.nav.mainLabel}
          className="hidden items-center gap-1 lg:flex"
        >
          {navigasiIds.map((item) => {
            const aktifItem = aktifTampil === item.id;
            return (
              <Link
                key={item.href}
                href={hrefNavigasi(item.href)}
                aria-current={aktifItem ? "location" : undefined}
                className={cn(
                  "rounded-md border-b-2 border-transparent px-3 py-2 text-sm font-medium transition-colors outline-none hover:bg-brand-50 hover:text-brand-900 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  aktifItem
                    ? "border-brand-800 text-brand-800"
                    : "text-muted-foreground",
                )}
              >
                {t.nav[item.key]}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <LanguageSwitcher locale={locale} label={t.nav.langLabel} />
          {cv ? (
            <Button asChild>
              <a href={cv.fileUrl} download={cv.namaFile}>
                <Download aria-hidden="true" />
                {t.cv.downloadButton}
              </a>
            </Button>
          ) : (
            <Button disabled>{t.cv.unavailableButton}</Button>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <LanguageSwitcher locale={locale} label={t.nav.langLabel} />
          <Sheet open={menuTerbuka} onOpenChange={setMenuTerbuka}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label={t.nav.openMenu}
              >
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85%] sm:max-w-sm">
              <SheetHeader>
                <SheetTitle>{profil.nama}</SheetTitle>
                <SheetDescription>{t.nav.menuDesc}</SheetDescription>
              </SheetHeader>

              <nav
                aria-label={t.nav.mobileLabel}
                className="flex flex-col gap-1 px-4"
              >
                {navigasiIds.map((item) => (
                  <Link
                    key={item.href}
                    href={hrefNavigasi(item.href)}
                    onClick={() => setMenuTerbuka(false)}
                    className={cn(
                      "rounded-md px-3 py-3 text-base font-medium transition-colors outline-none hover:bg-brand-50 hover:text-brand-900 focus-visible:ring-2 focus-visible:ring-ring",
                      aktifTampil === item.id
                        ? "bg-brand-50 text-brand-800"
                        : "text-foreground",
                    )}
                  >
                    {t.nav[item.key]}
                  </Link>
                ))}
              </nav>

              <div className="mt-2 px-4">
                {cv ? (
                  <Button asChild className="w-full">
                    <a
                      href={cv.fileUrl}
                      download={cv.namaFile}
                      onClick={() => setMenuTerbuka(false)}
                    >
                      <Download aria-hidden="true" />
                      {t.cv.downloadButton}
                    </a>
                  </Button>
                ) : (
                  <Button disabled className="w-full">
                    {t.cv.unavailableButton}
                  </Button>
                )}
              </div>

              <div className="mt-auto border-t border-border p-4">
                <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {t.nav.socialTitle}
                </p>
                <SocialLinks tautan={profil.tautan} locale={locale} />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

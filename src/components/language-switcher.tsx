"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Globe } from "lucide-react";

import { setLocaleAction } from "@/app/actions/locale";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  locale: Locale;
  label: string;
  className?: string;
};

export function LanguageSwitcher({
  locale,
  label,
  className,
}: LanguageSwitcherProps) {
  const router = useRouter();
  const [pending, startTransition] = React.useTransition();

  React.useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  function pilihBahasa(target: Locale) {
    if (target === locale || pending) {
      return;
    }

    startTransition(async () => {
      await setLocaleAction(target);
      router.refresh();
    });
  }

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-md border border-border bg-card p-0.5 text-xs font-semibold shadow-xs",
        className,
      )}
    >
      <span
        className="hidden items-center px-1.5 text-muted-foreground sm:inline-flex"
        aria-hidden="true"
      >
        <Globe className="size-3.5" />
      </span>
      <button
        type="button"
        onClick={() => pilihBahasa("id")}
        disabled={pending}
        aria-pressed={locale === "id"}
        className={cn(
          "cursor-pointer rounded-sm px-2 py-1 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:cursor-wait",
          locale === "id"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:bg-brand-50 hover:text-brand-900",
        )}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => pilihBahasa("en")}
        disabled={pending}
        aria-pressed={locale === "en"}
        className={cn(
          "cursor-pointer rounded-sm px-2 py-1 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:cursor-wait",
          locale === "en"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:bg-brand-50 hover:text-brand-900",
        )}
      >
        EN
      </button>
    </div>
  );
}

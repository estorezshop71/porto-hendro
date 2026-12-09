import {
  Camera,
  Code2,
  ContactRound,
  Globe,
  Palette,
  PenTool,
} from "lucide-react";

import { kamus, type Locale } from "@/lib/i18n";
import { platformLabels, type TautanSosial } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const ikonPlatform = {
  linkedin: ContactRound,
  github: Code2,
  instagram: Camera,
  behance: Palette,
  dribbble: PenTool,
  website: Globe,
} as const;

type SocialLinksProps = {
  tautan: TautanSosial;
  locale?: Locale;
  tone?: "light" | "dark";
  className?: string;
};

export function SocialLinks({
  tautan,
  locale = "id",
  tone = "light",
  className,
}: SocialLinksProps) {
  const t = kamus[locale];
  const daftar = (Object.keys(ikonPlatform) as Array<keyof typeof ikonPlatform>)
    .map((platform) => ({
      platform,
      url: tautan[platform],
      label: platformLabels[platform],
      Icon: ikonPlatform[platform],
    }))
    .filter((item) => item.url.trim().length > 0);

  if (daftar.length === 0) {
    return (
      <p
        className={cn(
          "text-sm",
          tone === "dark" ? "text-brand-200" : "text-muted-foreground",
          className,
        )}
      >
        {t.social.empty}
      </p>
    );
  }

  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {daftar.map(({ platform, url, label, Icon }) => (
        <li key={platform}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.social.openInNewTab(label)}
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-md transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
              tone === "dark"
                ? "border border-white/15 text-brand-100 hover:bg-white/10 hover:text-white focus-visible:ring-brand-100 focus-visible:ring-offset-brand-900"
                : "border border-border bg-card text-muted-foreground hover:border-brand-300 hover:bg-brand-50 hover:text-brand-900 focus-visible:ring-ring focus-visible:ring-offset-background",
            )}
          >
            <Icon className="size-5" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

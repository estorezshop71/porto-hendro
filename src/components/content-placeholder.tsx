import Image from "next/image";
import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type ContentPlaceholderProps = {
  label: string;
  src?: string | null;
  alt?: string;
  className?: string;
  iconClassName?: string;
  priority?: boolean;
  unoptimized?: boolean;
  showLabel?: boolean;
};

export function ContentPlaceholder({
  label,
  src,
  alt = "",
  className,
  iconClassName,
  priority = false,
  unoptimized = false,
  showLabel = true,
}: ContentPlaceholderProps) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden bg-brand-50", className)}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          unoptimized={unoptimized}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex flex-col items-center justify-center gap-2 bg-brand-50 px-4 text-center",
        className,
      )}
    >
      <span className="flex size-11 items-center justify-center rounded-full border border-brand-200 bg-card text-brand-700">
        <ImageIcon
          className={cn("size-5", iconClassName)}
          aria-hidden="true"
        />
      </span>
      {showLabel ? (
        <span className="text-xs font-medium text-brand-800">{label}</span>
      ) : null}
    </div>
  );
}

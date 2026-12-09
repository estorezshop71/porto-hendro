import { AlertTriangle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ErrorStateProps = {
  title?: string;
  description?: string;
  className?: string;
};

export function ErrorState({
  title = "Data belum bisa dimuat.",
  description = "Terjadi kendala saat mengambil data. Muat ulang halaman untuk mencoba lagi.",
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-start gap-4 rounded-lg border border-red-200 bg-red-50 px-6 py-5 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <AlertTriangle
          className="mt-0.5 size-5 shrink-0 text-destructive"
          aria-hidden="true"
        />
        <div>
          <p className="text-sm font-semibold text-destructive">{title}</p>
          <p className="mt-1 text-sm leading-relaxed text-red-800">
            {description}
          </p>
        </div>
      </div>
      <Button asChild variant="outline" size="sm">
        <a href=".">Muat ulang halaman</a>
      </Button>
    </div>
  );
}

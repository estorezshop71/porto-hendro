import Link from "next/link";
import { ArrowLeft, FileQuestion } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg rounded-lg border border-border bg-card p-8 text-center shadow-sm">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-brand-50 text-brand-800">
          <FileQuestion className="size-6" aria-hidden="true" />
        </span>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-800">
          Halaman tidak ditemukan
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
          Konten yang Anda cari tidak tersedia.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Alamat mungkin salah, atau proyek sudah tidak termasuk dalam enam
          proyek terbaru yang ditampilkan.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
          <Button asChild>
            <Link href="/">
              <ArrowLeft aria-hidden="true" />
              Kembali ke Beranda
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/#proyek">Lihat Proyek Terbaru</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

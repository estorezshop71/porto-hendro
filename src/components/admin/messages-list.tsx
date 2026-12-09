"use client";

import { Mail, MessageSquare, UserRound } from "lucide-react";

import { EmptyState } from "@/components/states/empty-state";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatTanggalWaktu, urutkanPesan } from "@/lib/format";
import type { PesanKontak } from "@/lib/site-data";

type MessagesListProps = {
  data: PesanKontak[];
};

export function MessagesList({ data }: MessagesListProps) {
  const daftar = urutkanPesan(data);

  if (daftar.length === 0) {
    return (
      <EmptyState
        icon={MessageSquare}
        title="Belum ada pesan masuk."
        description="Pesan dari formulir kontak di beranda akan muncul di sini, diurutkan dari yang terbaru."
      />
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        {daftar.length} pesan, diurutkan dari yang terbaru.
      </p>

      {daftar.map((item, indeks) => (
        <Card key={item.id}>
          <CardContent className="p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-800">
                  <UserRound className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">
                      {item.nama}
                    </p>
                    {indeks === 0 ? (
                      <Badge variant="success">Terbaru</Badge>
                    ) : null}
                  </div>
                  <a
                    href={`mailto:${item.email}`}
                    className="mt-1 inline-flex items-center gap-1.5 rounded-md text-sm text-brand-800 transition-colors outline-none hover:text-brand-900 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <Mail className="size-3.5" aria-hidden="true" />
                    {item.email}
                  </a>
                </div>
              </div>
              <p className="shrink-0 text-xs text-muted-foreground">
                {formatTanggalWaktu(item.createdAt)}
              </p>
            </div>

            <p className="mt-4 whitespace-pre-line rounded-md border border-border bg-background p-4 text-sm leading-relaxed text-foreground">
              {item.pesan}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

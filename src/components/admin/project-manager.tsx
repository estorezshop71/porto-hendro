"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  FolderKanban,
  Loader2,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";

import { hapusProyekAction } from "@/app/admin/actions";
import { ContentPlaceholder } from "@/components/content-placeholder";
import { EmptyState } from "@/components/states/empty-state";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatTanggal, urutkanProyek } from "@/lib/format";
import type { Proyek } from "@/lib/site-data";

type ProjectManagerProps = {
  data: Proyek[];
};

export function ProjectManager({ data }: ProjectManagerProps) {
  const router = useRouter();
  const [dataHapus, setDataHapus] = React.useState<Proyek | null>(null);
  const [sedangHapus, setSedangHapus] = React.useState(false);
  const [pesan, setPesan] = React.useState<string | null>(null);
  const [galat, setGalat] = React.useState<string | null>(null);

  const daftar = urutkanProyek(data);

  async function konfirmasiHapus() {
    if (!dataHapus) {
      return;
    }

    setSedangHapus(true);
    setGalat(null);

    try {
      const hasil = await hapusProyekAction(dataHapus.id);

      if (!hasil.ok) {
        setGalat(hasil.message);
        setDataHapus(null);
        return;
      }

      setPesan(hasil.message ?? "Proyek dihapus dari daftar.");
      setDataHapus(null);
      router.refresh();
    } catch {
      setGalat("Proyek gagal dihapus. Periksa koneksi lalu coba lagi.");
      setDataHapus(null);
    } finally {
      setSedangHapus(false);
    }
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Daftar Proyek</CardTitle>
            <CardDescription>
              Diurutkan dari tanggal proyek terbaru. Enam proyek pertama tampil
              di beranda.
            </CardDescription>
          </div>
          <Button asChild className="w-fit">
            <Link href="/admin/proyek/baru">
              <Plus aria-hidden="true" />
              Tambah Proyek
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <Alert variant="info" className="mb-5">
            <AlertTitle>Batas showcase beranda</AlertTitle>
            <p className="text-sm leading-relaxed">
              Beranda menampilkan maksimal 6 proyek dengan tanggal paling baru.
              Proyek pada urutan ketujuh dan seterusnya tidak tampil, dan
              halaman detailnya tidak bisa dibuka pengunjung.
            </p>
          </Alert>

          {galat ? (
            <Alert variant="destructive" className="mb-5">
              <AlertTitle>Operasi gagal.</AlertTitle>
              <AlertDescription>{galat}</AlertDescription>
            </Alert>
          ) : null}

          {pesan ? (
            <Alert variant="success" className="mb-5">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5" aria-hidden="true" />
                <div className="flex-1">
                  <AlertTitle>{pesan}</AlertTitle>
                </div>
                <button
                  type="button"
                  onClick={() => setPesan(null)}
                  aria-label="Tutup pemberitahuan"
                  className="rounded-md px-1 text-xs font-semibold text-success transition-colors hover:bg-green-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Tutup
                </button>
              </div>
            </Alert>
          ) : null}

          {daftar.length === 0 ? (
            <EmptyState
              icon={FolderKanban}
              title="Belum ada data proyek."
              description="Tambahkan proyek pertama untuk mengisi bagian Proyek Terbaru di beranda."
              action={
                <Button asChild>
                  <Link href="/admin/proyek/baru">
                    <Plus aria-hidden="true" />
                    Tambah Proyek
                  </Link>
                </Button>
              }
            />
          ) : (
            <>
              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Proyek</TableHead>
                      <TableHead>Tanggal</TableHead>
                      <TableHead>Showcase</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {daftar.map((item, indeks) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <ContentPlaceholder
                              src={item.gambarUrl}
                              alt={`Gambar sampul ${item.judul}`}
                              label="Gambar"
                              showLabel={false}
                              className="size-14 shrink-0 rounded-md border border-border"
                              iconClassName="size-4"
                              unoptimized={item.gambarUrl?.startsWith("data:")}
                            />
                            <div className="min-w-0">
                              <p className="max-w-[320px] truncate font-medium text-foreground">
                                {item.judul}
                              </p>
                              <p className="mt-0.5 max-w-[320px] truncate text-xs text-muted-foreground">
                                /proyek/{item.slug}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="whitespace-nowrap">
                          {formatTanggal(item.tanggalProyek)}
                        </TableCell>
                        <TableCell>
                          {indeks < 6 ? (
                            <Badge variant="success">Tampil</Badge>
                          ) : (
                            <Badge variant="outline">Tidak tampil</Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex justify-end gap-1">
                            <Button
                              asChild
                              variant="ghost"
                              size="icon-sm"
                              aria-label={`Ubah proyek ${item.judul}`}
                            >
                              <Link href={`/admin/proyek/${item.id}`}>
                                <Pencil aria-hidden="true" />
                              </Link>
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => setDataHapus(item)}
                              aria-label={`Hapus proyek ${item.judul}`}
                              className="hover:bg-red-50 hover:text-destructive"
                            >
                              <Trash2 aria-hidden="true" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="space-y-3 md:hidden">
                {daftar.map((item, indeks) => (
                  <article
                    key={item.id}
                    className="rounded-lg border border-border bg-card p-4"
                  >
                    <div className="flex gap-3">
                      <ContentPlaceholder
                        src={item.gambarUrl}
                        alt={`Gambar sampul ${item.judul}`}
                        label="Gambar"
                        showLabel={false}
                        className="size-16 shrink-0 rounded-md border border-border"
                        iconClassName="size-4"
                        unoptimized={item.gambarUrl?.startsWith("data:")}
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-foreground">
                          {item.judul}
                        </h3>
                        <p className="mt-0.5 truncate text-xs text-muted-foreground">
                          /proyek/{item.slug}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <Badge variant="outline">
                            {formatTanggal(item.tanggalProyek)}
                          </Badge>
                          {indeks < 6 ? (
                            <Badge variant="success">Tampil</Badge>
                          ) : (
                            <Badge variant="outline">Tidak tampil</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2 border-t border-border pt-3">
                      <Button asChild variant="outline" size="sm">
                        <Link href={`/admin/proyek/${item.id}`}>
                          <Pencil aria-hidden="true" />
                          Ubah
                        </Link>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setDataHapus(item)}
                        className="text-destructive hover:bg-red-50"
                      >
                        <Trash2 aria-hidden="true" />
                        Hapus
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <Dialog
        open={Boolean(dataHapus)}
        onOpenChange={(terbuka) => {
          if (!terbuka) {
            setDataHapus(null);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hapus proyek?</DialogTitle>
            <DialogDescription>
              {dataHapus
                ? `${dataHapus.judul} akan dihapus permanen dari daftar dan beranda. Tindakan ini tidak bisa dibatalkan.`
                : ""}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDataHapus(null)}
              disabled={sedangHapus}
            >
              Batal
            </Button>
            <Button
              variant="destructive"
              onClick={konfirmasiHapus}
              disabled={sedangHapus}
            >
              {sedangHapus ? (
                <>
                  <Loader2 className="animate-spin" aria-hidden="true" />
                  Menghapus...
                </>
              ) : (
                <>
                  <Trash2 aria-hidden="true" />
                  Hapus
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

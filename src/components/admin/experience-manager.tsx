"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import {
  BriefcaseBusiness,
  CheckCircle2,
  Loader2,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";

import {
  hapusPengalamanAction,
  tambahPengalamanAction,
  ubahPengalamanAction,
} from "@/app/admin/actions";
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
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { HasilAksi } from "@/lib/action-result";
import {
  formatRentangBulanTahun,
  urutkanPengalaman,
} from "@/lib/format";
import type { Pengalaman } from "@/lib/site-data";
import {
  pengalamanFormSchema,
  type PengalamanFormValues,
} from "@/lib/validation";

const bulanSekarang = new Date().toISOString().slice(0, 7);

type FormPengalamanProps = {
  awal: Pengalaman | null;
  onSimpan: (values: PengalamanFormValues) => Promise<HasilAksi>;
  onBatal: () => void;
};

function FormPengalaman({
  awal,
  onSimpan,
  onBatal,
}: FormPengalamanProps) {
  const [galat, setGalat] = React.useState<string | null>(null);
  const form = useForm<PengalamanFormValues>({
    resolver: zodResolver(pengalamanFormSchema),
    defaultValues: {
      jabatan: awal?.jabatan ?? "",
      jabatanEn: awal?.jabatanEn ?? "",
      perusahaan: awal?.perusahaan ?? "",
      tanggalMulai: awal?.tanggalMulai ?? "",
      tanggalSelesai: awal?.tanggalSelesai ?? "",
      deskripsi: awal?.deskripsi ?? "",
      deskripsiEn: awal?.deskripsiEn ?? "",
    },
    mode: "onTouched",
  });

  const deskripsi =
    useWatch({ control: form.control, name: "deskripsi" }) ?? "";
  const deskripsiEn =
    useWatch({ control: form.control, name: "deskripsiEn" }) ?? "";

  async function onSubmit(values: PengalamanFormValues) {
    setGalat(null);

    try {
      const hasil = await onSimpan(values);
      if (!hasil.ok) {
        setGalat(hasil.message);
      }
    } catch {
      setGalat("Perubahan belum tersimpan. Periksa koneksi lalu coba lagi.");
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
        {galat ? (
          <Alert variant="destructive">
            <AlertTitle>Gagal menyimpan.</AlertTitle>
            <AlertDescription>{galat}</AlertDescription>
          </Alert>
        ) : null}
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="jabatan"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Jabatan</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Contoh: IT Specialist"
                    autoComplete="organization-title"
                    {...field}
                  />
                </FormControl>
                <FormDescription>Maksimal 120 karakter.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="perusahaan"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Perusahaan</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Nama perusahaan"
                    autoComplete="organization"
                    {...field}
                  />
                </FormControl>
                <FormDescription>Maksimal 120 karakter.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="tanggalMulai"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Bulan dan tahun mulai</FormLabel>
                <FormControl>
                  <Input
                    type="month"
                    max={bulanSekarang}
                    className="appearance-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="tanggalSelesai"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Bulan dan tahun selesai</FormLabel>
                <FormControl>
                  <Input
                    type="month"
                    max={bulanSekarang}
                    className="appearance-none"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  Kosongkan jika masih bekerja di sana.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="deskripsi"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Deskripsi singkat (ID)</FormLabel>
              <FormControl>
                <Textarea
                  rows={4}
                  placeholder="Tugas dan hasil utama pada peran ini."
                  {...field}
                />
              </FormControl>
              <div className="flex items-start justify-between gap-4">
                <FormDescription>
                  Opsional, maksimal 1000 karakter.
                </FormDescription>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {deskripsi.length}/1000
                </span>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="space-y-4 rounded-md border border-border bg-background p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-800">
            Versi English (Opsional — otomatis diterjemahkan jika kosong)
          </p>

          <FormField
            control={form.control}
            name="jabatanEn"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Job Title / Jabatan (English)</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Kosongkan jika sama dengan Bahasa Indonesia"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="deskripsiEn"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description (English)</FormLabel>
                <FormControl>
                  <Textarea
                    rows={4}
                    placeholder="Key responsibilities and outcomes in English."
                    {...field}
                  />
                </FormControl>
                <div className="flex items-start justify-between gap-4">
                  <FormDescription>
                    Opsional, maksimal 1000 karakter.
                  </FormDescription>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {deskripsiEn.length}/1000
                  </span>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onBatal}>
            Batal
          </Button>
          <Button type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? (
              <>
                <Loader2 className="animate-spin" aria-hidden="true" />
                Menyimpan...
              </>
            ) : (
              "Simpan"
            )}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}

type ExperienceManagerProps = {
  data: Pengalaman[];
};

export function ExperienceManager({ data }: ExperienceManagerProps) {
  const router = useRouter();
  const [dialogTerbuka, setDialogTerbuka] = React.useState(false);
  const [dataUbah, setDataUbah] = React.useState<Pengalaman | null>(null);
  const [dataHapus, setDataHapus] = React.useState<Pengalaman | null>(null);
  const [sedangHapus, setSedangHapus] = React.useState(false);
  const [pesan, setPesan] = React.useState<string | null>(null);
  const [galat, setGalat] = React.useState<string | null>(null);

  const daftar = urutkanPengalaman(data);

  function bukaTambah() {
    setGalat(null);
    setDataUbah(null);
    setDialogTerbuka(true);
  }

  function bukaUbah(item: Pengalaman) {
    setGalat(null);
    setDataUbah(item);
    setDialogTerbuka(true);
  }

  async function simpan(values: PengalamanFormValues): Promise<HasilAksi> {
    const hasil = dataUbah
      ? await ubahPengalamanAction(dataUbah.id, values)
      : await tambahPengalamanAction(values);

    if (hasil.ok) {
      setPesan(
        hasil.message ??
          (dataUbah
            ? "Data pengalaman diperbarui."
            : "Data pengalaman ditambahkan."),
      );
      setGalat(null);
      setDialogTerbuka(false);
      router.refresh();
    }

    return hasil;
  }

  async function konfirmasiHapus() {
    if (!dataHapus) {
      return;
    }

    setSedangHapus(true);
    setGalat(null);

    try {
      const hasil = await hapusPengalamanAction(dataHapus.id);

      if (!hasil.ok) {
        setGalat(hasil.message);
        setDataHapus(null);
        return;
      }

      setPesan(hasil.message ?? "Data pengalaman dihapus.");
      setDataHapus(null);
      router.refresh();
    } catch {
      setGalat(
        "Data pengalaman gagal dihapus. Periksa koneksi lalu coba lagi.",
      );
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
            <CardTitle>Daftar Pengalaman Kerja</CardTitle>
            <CardDescription>
              Diurutkan dari tanggal mulai terbaru. Data tampil di beranda.
            </CardDescription>
          </div>
          <Button onClick={bukaTambah} className="w-fit">
            <Plus aria-hidden="true" />
            Tambah Pengalaman
          </Button>
        </CardHeader>
        <CardContent>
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
              icon={BriefcaseBusiness}
              title="Belum ada data pengalaman kerja."
              description="Tambahkan jabatan, perusahaan, dan periode kerja untuk mulai menampilkan pengalaman di beranda."
            />
          ) : (
            <>
              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Jabatan</TableHead>
                      <TableHead>Perusahaan</TableHead>
                      <TableHead>Periode</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {daftar.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium text-foreground">
                          {item.jabatan}
                        </TableCell>
                        <TableCell>{item.perusahaan}</TableCell>
                        <TableCell className="whitespace-nowrap">
                          <Badge variant="outline">
                            {formatRentangBulanTahun(
                              item.tanggalMulai,
                              item.tanggalSelesai,
                            )}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => bukaUbah(item)}
                              aria-label={`Ubah pengalaman ${item.jabatan}`}
                            >
                              <Pencil aria-hidden="true" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => setDataHapus(item)}
                              aria-label={`Hapus pengalaman ${item.jabatan}`}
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
                {daftar.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-lg border border-border bg-card p-4"
                  >
                    <h3 className="font-semibold text-foreground">
                      {item.jabatan}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {item.perusahaan}
                    </p>
                    <p className="mt-3 text-sm font-medium text-brand-800">
                      {formatRentangBulanTahun(
                        item.tanggalMulai,
                        item.tanggalSelesai,
                      )}
                    </p>
                    <div className="mt-3 flex gap-2 border-t border-border pt-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => bukaUbah(item)}
                      >
                        <Pencil aria-hidden="true" />
                        Ubah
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

      <Dialog open={dialogTerbuka} onOpenChange={setDialogTerbuka}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>
              {dataUbah ? "Ubah pengalaman kerja" : "Tambah pengalaman kerja"}
            </DialogTitle>
            <DialogDescription>
              Isi jabatan, perusahaan, dan periode kerja. Kosongkan tanggal
              selesai jika masih berlangsung.
            </DialogDescription>
          </DialogHeader>
          <FormPengalaman
            key={dataUbah?.id ?? "baru"}
            awal={dataUbah}
            onSimpan={simpan}
            onBatal={() => setDialogTerbuka(false)}
          />
        </DialogContent>
      </Dialog>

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
            <DialogTitle>Hapus data pengalaman?</DialogTitle>
            <DialogDescription>
              {dataHapus
                ? `${dataHapus.jabatan} di ${dataHapus.perusahaan} akan dihapus permanen dari daftar dan beranda. Tindakan ini tidak bisa dibatalkan.`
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

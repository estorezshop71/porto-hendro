"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  CheckCircle2,
  GraduationCap,
  Loader2,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";

import {
  hapusPendidikanAction,
  tambahPendidikanAction,
  ubahPendidikanAction,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { HasilAksi } from "@/lib/action-result";
import { opsiTahun, tahunBerjalan, urutkanPendidikan } from "@/lib/format";
import { jenjangOptions, type Pendidikan } from "@/lib/site-data";
import {
  pendidikanFormSchema,
  type PendidikanFormValues,
} from "@/lib/validation";

type FormPendidikanProps = {
  awal: Pendidikan | null;
  onSimpan: (values: PendidikanFormValues) => Promise<HasilAksi>;
  onBatal: () => void;
};

function FormPendidikan({ awal, onSimpan, onBatal }: FormPendidikanProps) {
  const tahun = React.useMemo(() => opsiTahun(), []);
  const [galat, setGalat] = React.useState<string | null>(null);
  const form = useForm<PendidikanFormValues>({
    resolver: zodResolver(pendidikanFormSchema),
    defaultValues: {
      institusi: awal?.institusi ?? "",
      jenjang: awal?.jenjang ?? "D4/S1",
      jurusan: awal?.jurusan ?? "",
      jurusanEn: awal?.jurusanEn ?? "",
      tahunMulai: awal ? String(awal.tahunMulai) : String(tahunBerjalan()),
      tahunSelesai: awal?.tahunSelesai ? String(awal.tahunSelesai) : "",
    },
    mode: "onTouched",
  });

  async function onSubmit(values: PendidikanFormValues) {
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
        <FormField
          control={form.control}
          name="institusi"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Institusi</FormLabel>
              <FormControl>
                <Input
                  placeholder="Nama universitas atau sekolah"
                  autoComplete="organization"
                  {...field}
                />
              </FormControl>
              <FormDescription>Maksimal 120 karakter.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="jenjang"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Jenjang</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih jenjang" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {jenjangOptions.map((jenjang) => (
                      <SelectItem key={jenjang} value={jenjang}>
                        {jenjang}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="jurusan"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Jurusan (ID)</FormLabel>
                <FormControl>
                  <Input placeholder="Opsional" {...field} />
                </FormControl>
                <FormDescription>Maksimal 120 karakter.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="jurusanEn"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Major / Jurusan (English, opsional)</FormLabel>
              <FormControl>
                <Input
                  placeholder="Kosongkan untuk terjemahan otomatis saat disimpan"
                  {...field}
                />
              </FormControl>
              <FormDescription>Maksimal 120 karakter.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="tahunMulai"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tahun mulai</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih tahun" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="max-h-72">
                    {tahun.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="tahunSelesai"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tahun selesai</FormLabel>
                <Select
                  value={field.value ? field.value : "kosong"}
                  onValueChange={(nilai) =>
                    field.onChange(nilai === "kosong" ? "" : nilai)
                  }
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Masih berlangsung" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="max-h-72">
                    <SelectItem value="kosong">Masih berlangsung</SelectItem>
                    {tahun.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormDescription>
                  Kosongkan jika masih berlangsung.
                </FormDescription>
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

type EducationManagerProps = {
  data: Pendidikan[];
};

export function EducationManager({ data }: EducationManagerProps) {
  const router = useRouter();
  const [dialogTerbuka, setDialogTerbuka] = React.useState(false);
  const [dataUbah, setDataUbah] = React.useState<Pendidikan | null>(null);
  const [dataHapus, setDataHapus] = React.useState<Pendidikan | null>(null);
  const [sedangHapus, setSedangHapus] = React.useState(false);
  const [pesan, setPesan] = React.useState<string | null>(null);
  const [galat, setGalat] = React.useState<string | null>(null);

  const daftar = urutkanPendidikan(data);

  function bukaTambah() {
    setGalat(null);
    setDataUbah(null);
    setDialogTerbuka(true);
  }

  function bukaUbah(item: Pendidikan) {
    setGalat(null);
    setDataUbah(item);
    setDialogTerbuka(true);
  }

  async function simpan(values: PendidikanFormValues): Promise<HasilAksi> {
    const hasil = dataUbah
      ? await ubahPendidikanAction(dataUbah.id, values)
      : await tambahPendidikanAction(values);

    if (hasil.ok) {
      setPesan(
        hasil.message ??
          (dataUbah
            ? "Data pendidikan diperbarui."
            : "Data pendidikan ditambahkan."),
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
      const hasil = await hapusPendidikanAction(dataHapus.id);

      if (!hasil.ok) {
        setGalat(hasil.message);
        setDataHapus(null);
        return;
      }

      setPesan(hasil.message ?? "Data pendidikan dihapus.");
      setDataHapus(null);
      router.refresh();
    } catch {
      setGalat("Data pendidikan gagal dihapus. Periksa koneksi lalu coba lagi.");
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
            <CardTitle>Daftar Pendidikan</CardTitle>
            <CardDescription>
              Diurutkan dari tahun mulai terbaru. Data tampil di beranda.
            </CardDescription>
          </div>
          <Button onClick={bukaTambah} className="w-fit">
            <Plus aria-hidden="true" />
            Tambah Pendidikan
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
              icon={GraduationCap}
              title="Belum ada data pendidikan."
              description="Tambahkan institusi, jenjang, dan tahun untuk mulai menampilkan riwayat pendidikan di beranda."
            />
          ) : (
            <>
              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Institusi</TableHead>
                      <TableHead>Jenjang</TableHead>
                      <TableHead>Tahun</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {daftar.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <p className="font-medium text-foreground">
                            {item.institusi}
                          </p>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {item.jurusan ?? "Jurusan belum diisi"}
                          </p>
                        </TableCell>
                        <TableCell>
                          <Badge>{item.jenjang}</Badge>
                        </TableCell>
                        <TableCell className="whitespace-nowrap">
                          {item.tahunMulai} - {item.tahunSelesai ?? "Sekarang"}
                        </TableCell>
                        <TableCell>
                          <div className="flex justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => bukaUbah(item)}
                              aria-label={`Ubah pendidikan ${item.institusi}`}
                            >
                              <Pencil aria-hidden="true" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => setDataHapus(item)}
                              aria-label={`Hapus pendidikan ${item.institusi}`}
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
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {item.institusi}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {item.jurusan ?? "Jurusan belum diisi"}
                        </p>
                      </div>
                      <Badge>{item.jenjang}</Badge>
                    </div>
                    <p className="mt-3 text-sm font-medium text-brand-800">
                      {item.tahunMulai} - {item.tahunSelesai ?? "Sekarang"}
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
              {dataUbah ? "Ubah pendidikan" : "Tambah pendidikan"}
            </DialogTitle>
            <DialogDescription>
              Isi data pendidikan dengan tahun mulai dan tahun selesai yang
              sesuai.
            </DialogDescription>
          </DialogHeader>
          <FormPendidikan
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
            <DialogTitle>Hapus data pendidikan?</DialogTitle>
            <DialogDescription>
              {dataHapus
                ? `${dataHapus.institusi} akan dihapus permanen dari daftar dan beranda. Tindakan ini tidak bisa dibatalkan.`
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

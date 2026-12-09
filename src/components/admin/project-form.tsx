"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import {
  AlertTriangle,
  ArrowLeft,
  ImageIcon,
  Loader2,
  Save,
} from "lucide-react";

import { simpanProyekAction } from "@/app/admin/actions";
import { ContentPlaceholder } from "@/components/content-placeholder";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { bacaFileSebagaiDataUrl } from "@/lib/file";
import { buatSlug } from "@/lib/format";
import type { Proyek } from "@/lib/site-data";
import { proyekFormSchema, validasiGambar, type ProyekFormValues } from "@/lib/validation";

type ProjectFormProps = {
  mode: "baru" | "ubah";
  awal?: Proyek | null;
};

export function ProjectForm({ mode, awal = null }: ProjectFormProps) {
  const router = useRouter();

  const [gambarBaru, setGambarBaru] = React.useState<File | null>(null);
  const [gambarPreview, setGambarPreview] = React.useState<string | null>(
    awal?.gambarUrl ?? null,
  );
  const [gambarError, setGambarError] = React.useState<string | null>(null);
  const [galat, setGalat] = React.useState<string | null>(null);

  const form = useForm<ProyekFormValues>({
    resolver: zodResolver(proyekFormSchema),
    defaultValues: {
      judul: awal?.judul ?? "",
      judulEn: awal?.judulEn ?? "",
      ringkasan: awal?.ringkasan ?? "",
      ringkasanEn: awal?.ringkasanEn ?? "",
      deskripsi: awal?.deskripsi ?? "",
      deskripsiEn: awal?.deskripsiEn ?? "",
      tanggalProyek:
        awal?.tanggalProyek ?? new Date().toISOString().slice(0, 10),
      tautanProyek: awal?.tautanProyek ?? "",
    },
    mode: "onTouched",
  });

  const judul = useWatch({ control: form.control, name: "judul" }) ?? "";
  const ringkasan =
    useWatch({ control: form.control, name: "ringkasan" }) ?? "";
  const deskripsi =
    useWatch({ control: form.control, name: "deskripsi" }) ?? "";
  const judulEn = useWatch({ control: form.control, name: "judulEn" }) ?? "";
  const ringkasanEn =
    useWatch({ control: form.control, name: "ringkasanEn" }) ?? "";
  const deskripsiEn =
    useWatch({ control: form.control, name: "deskripsiEn" }) ?? "";
  const slugPratinjau = buatSlug(judul) || "judul-proyek";

  function pilihGambar(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const pesan = validasiGambar(file);

    if (pesan) {
      setGambarError(pesan);
      setGambarBaru(null);
      event.target.value = "";
      return;
    }

    setGambarError(null);
    setGambarBaru(file);

    bacaFileSebagaiDataUrl(file)
      .then((dataUrl) => setGambarPreview(dataUrl))
      .catch(() =>
        setGambarError("Gambar tidak bisa dibaca. Pilih file lain."),
      );
  }

  async function onSubmit(values: ProyekFormValues) {
    setGalat(null);

    if (mode === "baru" && !gambarBaru) {
      setGambarError("Gambar sampul wajib diunggah.");
      return;
    }

    if (gambarBaru) {
      const pesan = validasiGambar(gambarBaru);
      if (pesan) {
        setGambarError(pesan);
        return;
      }
    }

    try {
      const formData = new FormData();
      formData.append(
        "payload",
        JSON.stringify({
          id: mode === "ubah" && awal ? awal.id : undefined,
          values,
        }),
      );
      if (gambarBaru) {
        formData.append("gambar", gambarBaru);
      }

      const hasil = await simpanProyekAction(formData);

      if (!hasil.ok) {
        setGalat(hasil.message);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      router.push("/admin/proyek");
      router.refresh();
    } catch {
      setGalat("Proyek belum tersimpan. Periksa koneksi lalu coba lagi.");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  if (mode === "ubah" && !awal) {
    return (
      <Card>
        <CardContent className="pt-6">
          <Alert variant="destructive">
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5" aria-hidden="true" />
              <div>
                <AlertTitle>Proyek tidak ditemukan.</AlertTitle>
                <AlertDescription>
                  Data proyek dengan nomor tersebut tidak ada di daftar. Kembali
                  ke daftar proyek untuk memilih proyek lain.
                </AlertDescription>
              </div>
            </div>
          </Alert>
          <Button asChild variant="outline" className="mt-5">
            <Link href="/admin/proyek">
              <ArrowLeft aria-hidden="true" />
              Kembali ke Daftar Proyek
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <div className="space-y-6">
          {galat ? (
            <Alert variant="destructive">
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5" aria-hidden="true" />
                <div>
                  <AlertTitle>Proyek belum tersimpan.</AlertTitle>
                  <AlertDescription>{galat}</AlertDescription>
                </div>
              </div>
            </Alert>
          ) : null}

          <Card>
            <CardHeader>
              <CardTitle>Informasi Proyek</CardTitle>
              <CardDescription>
                Judul, ringkasan, deskripsi, tanggal, dan tautan proyek.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <FormField
                control={form.control}
                name="judul"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Judul</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Contoh: Modernisasi Jaringan Kantor"
                        {...field}
                      />
                    </FormControl>
                    <div className="flex items-start justify-between gap-4">
                      <FormDescription>Maksimal 100 karakter.</FormDescription>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {judul.length}/100
                      </span>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="rounded-md border border-border bg-background px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Pratinjau slug
                </p>
                <p className="mt-1 break-all text-sm font-medium text-brand-800">
                  /proyek/{slugPratinjau}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Slug dibuat otomatis dari judul. Jika sudah dipakai, sistem
                  menambahkan angka di belakangnya.
                </p>
              </div>

              <FormField
                control={form.control}
                name="ringkasan"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ringkasan</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={3}
                        placeholder="Ringkasan singkat proyek untuk kartu di beranda."
                        {...field}
                      />
                    </FormControl>
                    <div className="flex items-start justify-between gap-4">
                      <FormDescription>
                        Maksimal 160 karakter.
                      </FormDescription>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {ringkasan.length}/160
                      </span>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="deskripsi"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Deskripsi lengkap</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={10}
                        placeholder="Tuliskan latar belakang, pekerjaan yang dilakukan, dan hasil proyek. Pisahkan paragraf dengan baris kosong."
                        {...field}
                      />
                    </FormControl>
                    <div className="flex items-start justify-between gap-4">
                      <FormDescription>
                        Maksimal 5000 karakter. Pisahkan paragraf dengan baris
                        kosong.
                      </FormDescription>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {deskripsi.length}/5000
                      </span>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="tanggalProyek"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tanggal proyek</FormLabel>
                      <FormControl>
                        <Input type="date" className="appearance-none" {...field} />
                      </FormControl>
                      <FormDescription>
                        Menentukan urutan proyek di beranda.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="tautanProyek"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tautan proyek</FormLabel>
                      <FormControl>
                        <Input
                          type="url"
                          inputMode="url"
                          placeholder="https://contoh.com/proyek"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Opsional. Wajib diawali https:// atau http://.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Versi English (Opsional)</CardTitle>
              <CardDescription>
                Dipakai saat pengunjung memilih bahasa EN. Jika dikosongkan,
                sistem otomatis menerjemahkan dari Bahasa Indonesia saat
                disimpan (dan tetap bisa diedit manual kapan saja).
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <FormField
                control={form.control}
                name="judulEn"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title / Judul (English)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Kosongkan jika sama dengan judul Bahasa Indonesia"
                        {...field}
                      />
                    </FormControl>
                    <div className="flex items-start justify-between gap-4">
                      <FormDescription>Maksimal 100 karakter.</FormDescription>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {judulEn.length}/100
                      </span>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="ringkasanEn"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Summary / Ringkasan (English)</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={3}
                        placeholder="Short project summary for the homepage card in English."
                        {...field}
                      />
                    </FormControl>
                    <div className="flex items-start justify-between gap-4">
                      <FormDescription>Maksimal 160 karakter.</FormDescription>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {ringkasanEn.length}/160
                      </span>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="deskripsiEn"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Description / Deskripsi (English)</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={8}
                        placeholder="Background, work completed, and outcomes in English. Separate paragraphs with blank lines."
                        {...field}
                      />
                    </FormControl>
                    <div className="flex items-start justify-between gap-4">
                      <FormDescription>
                        Maksimal 5000 karakter. Pisahkan paragraf dengan baris
                        kosong.
                      </FormDescription>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {deskripsiEn.length}/5000
                      </span>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Gambar Sampul</CardTitle>
              <CardDescription>
                Gambar tampil di kartu proyek dan halaman detail.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5 sm:grid-cols-[240px_1fr] sm:items-start">
              <ContentPlaceholder
                src={gambarPreview}
                alt="Pratinjau gambar sampul proyek"
                label="Gambar belum diunggah"
                className="aspect-[16/9] w-full rounded-md border border-border"
                unoptimized
              />

              <div>
                <Label htmlFor="gambar-proyek">Berkas gambar</Label>
                <Input
                  id="gambar-proyek"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={pilihGambar}
                  className="mt-2 cursor-pointer file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-brand-100 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-brand-900 hover:file:bg-brand-200"
                />
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Format JPG, PNG, atau WEBP. Ukuran maksimal 2 MB.
                </p>
                {gambarBaru ? (
                  <p className="mt-2 flex items-center gap-2 text-xs font-medium text-foreground">
                    <ImageIcon className="size-3.5" aria-hidden="true" />
                    Dipilih: {gambarBaru.name}
                  </p>
                ) : null}
                {gambarError ? (
                  <Alert variant="destructive" className="mt-3">
                    <AlertTitle>Gambar tidak bisa dipakai.</AlertTitle>
                    <AlertDescription>{gambarError}</AlertDescription>
                  </Alert>
                ) : null}
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <Button asChild variant="outline">
              <Link href="/admin/proyek">
                <ArrowLeft aria-hidden="true" />
                Batal
              </Link>
            </Button>
            <Button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="sm:min-w-44"
            >
              {form.formState.isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" aria-hidden="true" />
                  Menyimpan...
                </>
              ) : (
                <>
                  <Save aria-hidden="true" />
                  Simpan Proyek
                </>
              )}
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
}

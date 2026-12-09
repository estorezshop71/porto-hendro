"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import {
  Camera,
  CheckCircle2,
  Code2,
  ContactRound,
  Globe,
  Loader2,
  Palette,
  PenTool,
  Save,
} from "lucide-react";

import { simpanProfilAction } from "@/app/admin/actions";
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
import { platformKeys, platformLabels, type Profil } from "@/lib/site-data";
import { bacaFileSebagaiDataUrl } from "@/lib/file";
import {
  profilFormSchema,
  validasiGambar,
  type ProfilFormValues,
} from "@/lib/validation";

const ikonPlatform = {
  linkedin: ContactRound,
  github: Code2,
  instagram: Camera,
  behance: Palette,
  dribbble: PenTool,
  website: Globe,
} as const;

const placeholderPlatform = {
  linkedin: "https://www.linkedin.com/in/nama-anda",
  github: "https://github.com/nama-anda",
  instagram: "https://www.instagram.com/nama-anda",
  behance: "https://www.behance.net/nama-anda",
  dribbble: "https://dribbble.com/nama-anda",
  website: "https://situs-anda.com",
} as const;

type ProfileFormProps = {
  profil: Profil;
};

export function ProfileForm({ profil }: ProfileFormProps) {
  const router = useRouter();
  const [kunciInputFoto, setKunciInputFoto] = React.useState(0);
  const [fotoBaru, setFotoBaru] = React.useState<File | null>(null);
  const [fotoPreview, setFotoPreview] = React.useState<string | null>(
    profil.fotoUrl,
  );
  const [fotoError, setFotoError] = React.useState<string | null>(null);
  const [sukses, setSukses] = React.useState<string | null>(null);
  const [galat, setGalat] = React.useState<string | null>(null);

  const form = useForm<ProfilFormValues>({
    resolver: zodResolver(profilFormSchema),
    defaultValues: {
      nama: profil.nama,
      headline: profil.headline,
      headlineEn: profil.headlineEn ?? "",
      bio: profil.bio,
      bioEn: profil.bioEn ?? "",
      tautan: profil.tautan,
    },
    mode: "onTouched",
  });

  const bio = useWatch({ control: form.control, name: "bio" }) ?? "";
  const bioEn = useWatch({ control: form.control, name: "bioEn" }) ?? "";

  function pilihFoto(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const pesan = validasiGambar(file);

    if (pesan) {
      setFotoError(pesan);
      setFotoBaru(null);
      event.target.value = "";
      return;
    }

    setFotoError(null);
    setFotoBaru(file);

    bacaFileSebagaiDataUrl(file)
      .then((dataUrl) => setFotoPreview(dataUrl))
      .catch(() => setFotoError("Foto tidak bisa dibaca. Pilih file lain."));
  }

  async function onSubmit(values: ProfilFormValues) {
    setSukses(null);
    setGalat(null);

    if (fotoBaru) {
      const pesan = validasiGambar(fotoBaru);
      if (pesan) {
        setFotoError(pesan);
        return;
      }
    }

    try {
      const formData = new FormData();
      formData.append("payload", JSON.stringify(values));
      if (fotoBaru) {
        formData.append("foto", fotoBaru);
      }

      const hasil = await simpanProfilAction(formData);

      if (!hasil.ok) {
        setGalat(hasil.message);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (hasil.fotoUrl !== undefined) {
        setFotoPreview(hasil.fotoUrl);
      }

      setFotoBaru(null);
      setKunciInputFoto((nilai) => nilai + 1);
      setSukses(hasil.message ?? "Perubahan tersimpan.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      router.refresh();
    } catch {
      setGalat("Perubahan belum tersimpan. Periksa koneksi lalu coba lagi.");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <div className="space-y-6">
          {sukses ? (
            <Alert variant="success">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5" aria-hidden="true" />
                <div>
                  <AlertTitle>{sukses}</AlertTitle>
                  <AlertDescription>
                    Data profil dan tautan diperbarui di database dan situs
                    publik.
                  </AlertDescription>
                </div>
              </div>
            </Alert>
          ) : null}

          {galat ? (
            <Alert variant="destructive">
              <AlertTitle>Perubahan belum tersimpan.</AlertTitle>
              <AlertDescription>{galat}</AlertDescription>
            </Alert>
          ) : null}

          <Card>
            <CardHeader>
              <CardTitle>Identitas</CardTitle>
              <CardDescription>
                Nama, headline, dan bio yang tampil di beranda serta judul
                halaman.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="nama"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nama</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Nama lengkap"
                          autoComplete="name"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>Maksimal 100 karakter.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="headline"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Headline</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Peran atau fokus profesional"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>Maksimal 120 karakter.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="bio"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bio (Bahasa Indonesia)</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={5}
                        placeholder="Ringkasan singkat tentang pengalaman dan fokus kerja."
                        {...field}
                      />
                    </FormControl>
                    <div className="flex items-start justify-between gap-4">
                      <FormDescription>
                        Opsional, maksimal 500 karakter.
                      </FormDescription>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {bio.length}/500
                      </span>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-5 rounded-md border border-border bg-background p-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand-800">
                    Versi English (Opsional)
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Dipakai saat pengunjung memilih bahasa EN. Jika dikosongkan,
                    sistem otomatis menerjemahkan dari Bahasa Indonesia saat
                    disimpan.
                  </p>
                </div>

                <FormField
                  control={form.control}
                  name="headlineEn"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Headline (English)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Professional role or focus in English"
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
                  name="bioEn"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Bio (English)</FormLabel>
                      <FormControl>
                        <Textarea
                          rows={4}
                          placeholder="Short summary of your experience and focus in English."
                          {...field}
                        />
                      </FormControl>
                      <div className="flex items-start justify-between gap-4">
                        <FormDescription>
                          Opsional, maksimal 500 karakter.
                        </FormDescription>
                        <span className="shrink-0 text-xs text-muted-foreground">
                          {bioEn.length}/500
                        </span>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid gap-5 border-t border-border pt-5 sm:grid-cols-[180px_1fr] sm:items-start">
                <ContentPlaceholder
                  src={fotoPreview}
                  alt={`Foto profil ${profil.nama}`}
                  label="Foto belum diunggah"
                  className="aspect-[4/5] w-full max-w-[180px] rounded-md border border-border"
                  unoptimized
                />

                <div>
                  <Label htmlFor="foto-profil">Foto profil</Label>
                  <Input
                    key={kunciInputFoto}
                    id="foto-profil"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={pilihFoto}
                    className="mt-2 cursor-pointer file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-brand-100 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-brand-900 hover:file:bg-brand-200"
                  />
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    Format JPG, PNG, atau WEBP. Ukuran maksimal 2 MB. Foto
                    opsional.
                  </p>
                  {fotoBaru ? (
                    <p className="mt-2 text-xs font-medium text-foreground">
                      Dipilih: {fotoBaru.name}
                    </p>
                  ) : null}
                  {fotoError ? (
                    <Alert variant="destructive" className="mt-3">
                      <AlertTitle>Foto tidak bisa dipakai.</AlertTitle>
                      <AlertDescription>{fotoError}</AlertDescription>
                    </Alert>
                  ) : null}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tautan Profesional</CardTitle>
              <CardDescription>
                Isi tautan yang ingin ditampilkan di beranda dan footer. Setiap
                platform hanya boleh satu tautan dan wajib diawali https://.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-5 sm:grid-cols-2">
                {platformKeys.map((platform) => {
                  const Icon = ikonPlatform[platform];

                  return (
                    <FormField
                      key={platform}
                      control={form.control}
                      name={`tautan.${platform}`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Icon
                              className="size-4 text-brand-800"
                              aria-hidden="true"
                            />
                            {platformLabels[platform]}
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="url"
                              inputMode="url"
                              placeholder={placeholderPlatform[platform]}
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            Kosongkan jika belum ada.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-muted-foreground">
              Perubahan disimpan setelah tombol ditekan.
            </p>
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
                  Simpan Perubahan
                </>
              )}
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
}

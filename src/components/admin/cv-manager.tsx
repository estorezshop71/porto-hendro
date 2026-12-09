"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Download,
  FileText,
  FileUp,
  Loader2,
} from "lucide-react";

import { simpanCvAction } from "@/app/admin/actions";
import { EmptyState } from "@/components/states/empty-state";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatTanggalWaktu, formatUkuranFile } from "@/lib/format";
import type { CvFile } from "@/lib/site-data";
import { validasiCv } from "@/lib/validation";

type CvManagerProps = {
  cv: CvFile | null;
};

export function CvManager({ cv }: CvManagerProps) {
  const router = useRouter();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [file, setFile] = React.useState<File | null>(null);
  const [galat, setGalat] = React.useState<string | null>(null);
  const [sukses, setSukses] = React.useState<string | null>(null);
  const [memproses, setMemproses] = React.useState(false);

  function pilihFile(event: React.ChangeEvent<HTMLInputElement>) {
    const berkas = event.target.files?.[0];

    if (!berkas) {
      return;
    }

    const pesan = validasiCv(berkas);

    if (pesan) {
      setGalat(pesan);
      setFile(null);
      event.target.value = "";
      return;
    }

    setGalat(null);
    setFile(berkas);
    setSukses(null);
  }

  async function unggah() {
    if (!file) {
      setGalat("Pilih file PDF terlebih dahulu.");
      return;
    }

    const pesan = validasiCv(file);
    if (pesan) {
      setGalat(pesan);
      return;
    }

    setMemproses(true);
    setGalat(null);
    setSukses(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const hasil = await simpanCvAction(formData);

      if (!hasil.ok) {
        setGalat(hasil.message);
        return;
      }

      setSukses(
        hasil.message ?? (cv ? "CV berhasil diperbarui." : "CV berhasil diunggah."),
      );
      setFile(null);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
      router.refresh();
    } catch {
      setGalat("CV belum tersimpan. Periksa koneksi lalu coba lagi.");
    } finally {
      setMemproses(false);
    }
  }

  return (
    <div className="space-y-6">
      {sukses ? (
        <Alert variant="success">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5" aria-hidden="true" />
            <div>
              <AlertTitle>{sukses}</AlertTitle>
              <AlertDescription>
                File CV aktif diperbarui. Tombol unduh di beranda memakai file
                ini pada pemuatan berikutnya.
              </AlertDescription>
            </div>
          </div>
        </Alert>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>CV Aktif</CardTitle>
          <CardDescription>
            Hanya ada satu CV aktif. Mengunggah file baru menggantikan file
            sebelumnya.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {cv ? (
            <div className="flex flex-col gap-4 rounded-lg border border-border bg-background p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-md border border-brand-200 bg-brand-50 text-brand-800">
                  <FileText className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="break-all text-sm font-semibold text-foreground">
                    {cv.namaFile}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatUkuranFile(cv.ukuranByte)} · Diunggah{" "}
                    {formatTanggalWaktu(cv.updatedAt)}
                  </p>
                </div>
              </div>
              <Button asChild variant="outline" className="w-fit shrink-0">
                <a href={cv.fileUrl} download={cv.namaFile}>
                  <Download aria-hidden="true" />
                  Unduh
                </a>
              </Button>
            </div>
          ) : (
            <EmptyState
              icon={FileText}
              title="CV belum diunggah."
              description="Unggah file PDF CV agar tombol unduh di beranda aktif."
            />
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{cv ? "Ganti CV" : "Unggah CV"}</CardTitle>
          <CardDescription>
            Pilih file PDF dengan ukuran maksimal 5 MB.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="file-cv">File CV</Label>
            <Input
              ref={inputRef}
              id="file-cv"
              type="file"
              accept="application/pdf"
              onChange={pilihFile}
              className="mt-2 cursor-pointer file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-brand-100 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-brand-900 hover:file:bg-brand-200"
            />
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Hanya file PDF. Ukuran maksimal 5 MB.
            </p>
            {file ? (
              <p className="mt-2 text-xs font-medium text-foreground">
                Dipilih: {file.name} ({formatUkuranFile(file.size)})
              </p>
            ) : null}
          </div>

          {galat ? (
            <Alert variant="destructive">
              <AlertTitle>CV tidak bisa diunggah.</AlertTitle>
              <AlertDescription>{galat}</AlertDescription>
            </Alert>
          ) : null}

          <div className="flex justify-end border-t border-border pt-4">
            <Button
              type="button"
              onClick={unggah}
              disabled={memproses || !file}
            >
              {memproses ? (
                <>
                  <Loader2 className="animate-spin" aria-hidden="true" />
                  Mengunggah...
                </>
              ) : (
                <>
                  <FileUp aria-hidden="true" />
                  {cv ? "Ganti CV" : "Unggah CV"}
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  ShieldCheck,
} from "lucide-react";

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
import { authClient } from "@/lib/auth-client";
import {
  gantiSandiFormSchema,
  type GantiSandiFormValues,
} from "@/lib/validation";

type PasswordFormProps = {
  email: string;
};

export function PasswordForm({ email }: PasswordFormProps) {
  const [sukses, setSukses] = React.useState<string | null>(null);
  const [galat, setGalat] = React.useState<string | null>(null);
  const [tampilLama, setTampilLama] = React.useState(false);
  const [tampilBaru, setTampilBaru] = React.useState(false);
  const [tampilKonfirmasi, setTampilKonfirmasi] = React.useState(false);

  const form = useForm<GantiSandiFormValues>({
    resolver: zodResolver(gantiSandiFormSchema),
    defaultValues: {
      kataSandiLama: "",
      kataSandiBaru: "",
      konfirmasiSandi: "",
    },
    mode: "onTouched",
  });

  async function onSubmit(values: GantiSandiFormValues) {
    setSukses(null);
    setGalat(null);

    try {
      const { error } = await authClient.changePassword({
        currentPassword: values.kataSandiLama,
        newPassword: values.kataSandiBaru,
        revokeOtherSessions: true,
      });

      if (error) {
        if (error.status === 429) {
          setGalat(
            "Terlalu banyak percobaan mengganti kata sandi. Coba lagi dalam 15 menit.",
          );
        } else if (
          error.code === "INVALID_PASSWORD" ||
          error.message?.toLowerCase().includes("invalid password")
        ) {
          setGalat("Kata sandi saat ini salah.");
        } else {
          setGalat(
            "Kata sandi gagal diperbarui. Periksa kembali isian Anda lalu coba lagi.",
          );
        }
        return;
      }

      form.reset();
      setSukses(
        "Kata sandi berhasil diperbarui. Sesi aktif di perangkat lain telah dikeluarkan.",
      );
    } catch {
      setGalat("Gagal terhubung ke server. Periksa koneksi lalu coba lagi.");
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <ShieldCheck
            className="size-5 text-brand-800"
            aria-hidden="true"
          />
          <CardTitle>Keamanan Akun & Ganti Kata Sandi</CardTitle>
        </div>
        <CardDescription>
          Perbarui kata sandi akun admin (
          <span className="font-medium text-foreground">{email}</span>).
          Mengganti kata sandi akan mengeluarkan sesi login pada perangkat lain.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            noValidate
            className="space-y-5"
          >
            {sukses ? (
              <Alert variant="success">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5" aria-hidden="true" />
                  <div>
                    <AlertTitle>Kata sandi diperbarui.</AlertTitle>
                    <AlertDescription>{sukses}</AlertDescription>
                  </div>
                </div>
              </Alert>
            ) : null}

            {galat ? (
              <Alert variant="destructive">
                <div className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5" aria-hidden="true" />
                  <div>
                    <AlertTitle>Gagal mengganti kata sandi.</AlertTitle>
                    <AlertDescription>{galat}</AlertDescription>
                  </div>
                </div>
              </Alert>
            ) : null}

            <FormField
              control={form.control}
              name="kataSandiLama"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kata sandi saat ini</FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        type={tampilLama ? "text" : "password"}
                        placeholder="Masukkan kata sandi saat ini"
                        autoComplete="current-password"
                        className="pr-11"
                        {...field}
                      />
                    </FormControl>
                    <button
                      type="button"
                      onClick={() => setTampilLama((nilai) => !nilai)}
                      aria-label={
                        tampilLama
                          ? "Sembunyikan kata sandi saat ini"
                          : "Tampilkan kata sandi saat ini"
                      }
                      className="absolute right-1 top-1 inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-brand-50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {tampilLama ? (
                        <EyeOff className="size-4" aria-hidden="true" />
                      ) : (
                        <Eye className="size-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="kataSandiBaru"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Kata sandi baru</FormLabel>
                    <div className="relative">
                      <FormControl>
                        <Input
                          type={tampilBaru ? "text" : "password"}
                          placeholder="Minimal 8 karakter"
                          autoComplete="new-password"
                          className="pr-11"
                          {...field}
                        />
                      </FormControl>
                      <button
                        type="button"
                        onClick={() => setTampilBaru((nilai) => !nilai)}
                        aria-label={
                          tampilBaru
                            ? "Sembunyikan kata sandi baru"
                            : "Tampilkan kata sandi baru"
                        }
                        className="absolute right-1 top-1 inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-brand-50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {tampilBaru ? (
                          <EyeOff className="size-4" aria-hidden="true" />
                        ) : (
                          <Eye className="size-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    <FormDescription>
                      Minimal 8 karakter, maksimal 128 karakter.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="konfirmasiSandi"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Konfirmasi kata sandi baru</FormLabel>
                    <div className="relative">
                      <FormControl>
                        <Input
                          type={tampilKonfirmasi ? "text" : "password"}
                          placeholder="Ulangi kata sandi baru"
                          autoComplete="new-password"
                          className="pr-11"
                          {...field}
                        />
                      </FormControl>
                      <button
                        type="button"
                        onClick={() => setTampilKonfirmasi((nilai) => !nilai)}
                        aria-label={
                          tampilKonfirmasi
                            ? "Sembunyikan konfirmasi kata sandi"
                            : "Tampilkan konfirmasi kata sandi"
                        }
                        className="absolute right-1 top-1 inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-brand-50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {tampilKonfirmasi ? (
                          <EyeOff className="size-4" aria-hidden="true" />
                        ) : (
                          <Eye className="size-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    <FormDescription>
                      Harus sama persis dengan kata sandi baru.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end border-t border-border pt-4">
              <Button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="sm:min-w-48"
              >
                {form.formState.isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" aria-hidden="true" />
                    Memperbarui...
                  </>
                ) : (
                  <>
                    <KeyRound aria-hidden="true" />
                    Ganti Kata Sandi
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

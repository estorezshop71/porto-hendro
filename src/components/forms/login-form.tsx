"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AlertCircle, Eye, EyeOff, Loader2, LogIn } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { masukFormSchema, type MasukFormValues } from "@/lib/validation";

export function LoginForm() {
  const router = useRouter();
  const [galat, setGalat] = React.useState<string | null>(null);
  const [tampilSandi, setTampilSandi] = React.useState(false);

  const form = useForm<MasukFormValues>({
    resolver: zodResolver(masukFormSchema),
    defaultValues: {
      email: "",
      kataSandi: "",
    },
    mode: "onTouched",
  });

  async function onSubmit(values: MasukFormValues) {
    setGalat(null);

    try {
      const { error } = await authClient.signIn.email({
        email: values.email,
        password: values.kataSandi,
      });

      if (error) {
        if (error.status === 429) {
          setGalat(
            "Terlalu banyak percobaan masuk. Coba lagi dalam 15 menit.",
          );
        } else {
          setGalat("Email atau kata sandi salah.");
        }
        return;
      }

      router.push("/admin/profil");
      router.refresh();
    } catch {
      setGalat("Gagal terhubung ke server. Periksa koneksi lalu coba lagi.");
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        className="space-y-5"
      >
        {galat ? (
          <Alert variant="destructive">
            <div className="flex items-start gap-2">
              <AlertCircle className="mt-0.5" aria-hidden="true" />
              <div>
                <AlertTitle>{galat}</AlertTitle>
                <AlertDescription>
                  Periksa kembali isian Anda lalu coba lagi.
                </AlertDescription>
              </div>
            </div>
          </Alert>
        ) : null}

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="email@contoh.com"
                  autoComplete="email"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="kataSandi"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Kata sandi</FormLabel>
              <div className="relative">
                <FormControl>
                  <Input
                    type={tampilSandi ? "text" : "password"}
                    placeholder="Masukkan kata sandi"
                    autoComplete="current-password"
                    className="pr-11"
                    {...field}
                  />
                </FormControl>
                <button
                  type="button"
                  onClick={() => setTampilSandi((nilai) => !nilai)}
                  aria-label={
                    tampilSandi ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
                  }
                  className="absolute right-1 top-1 inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-brand-50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {tampilSandi ? (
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

        <Button
          type="submit"
          className="w-full"
          size="lg"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? (
            <>
              <Loader2 className="animate-spin" aria-hidden="true" />
              Memeriksa...
            </>
          ) : (
            <>
              <LogIn aria-hidden="true" />
              Masuk
            </>
          )}
        </Button>
      </form>
    </Form>
  );
}

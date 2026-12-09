import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import { LoginForm } from "@/components/forms/login-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getSesiAdmin } from "@/lib/auth-server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Masuk Admin",
  description: "Halaman masuk untuk pemilik situs.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function LoginPage() {
  const sesi = await getSesiAdmin();

  if (sesi) {
    redirect("/admin/profil");
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-50 px-4 py-10">
      <div className="w-full max-w-md">
        <h1 className="sr-only">Masuk ke panel admin</h1>
        <div className="mb-6 flex items-center justify-center gap-2">
          <span
            className="h-6 w-1.5 rounded-full bg-primary"
            aria-hidden="true"
          />
          <p className="text-base font-semibold tracking-tight text-foreground">
            Hendro Wahyudi
          </p>
        </div>

        <Card>
          <CardHeader className="items-center text-center">
            <span className="mb-2 flex size-11 items-center justify-center rounded-full bg-brand-100 text-brand-800">
              <ShieldCheck className="size-5" aria-hidden="true" />
            </span>
            <CardTitle className="text-2xl">Masuk ke panel admin</CardTitle>
            <CardDescription>
              Gunakan email dan kata sandi akun admin. Halaman ini hanya untuk
              pemilik situs.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>

        <div className="mt-5 flex flex-col items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-brand-800 transition-colors outline-none hover:text-brand-900 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Kembali ke beranda
          </Link>
          <p className="max-w-sm text-center text-xs leading-relaxed text-muted-foreground">
            Tidak ada pendaftaran akun. Akun admin dibuat satu kali oleh pemilik
            situs.
          </p>
        </div>
      </div>
    </div>
  );
}

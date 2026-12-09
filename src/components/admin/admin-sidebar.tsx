"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import * as React from "react";
import {
  BriefcaseBusiness,
  ExternalLink,
  FileText,
  FolderKanban,
  GraduationCap,
  Loader2,
  LogOut,
  MessageSquare,
  UserRound,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const menu = [
  {
    label: "Profil & Tautan",
    href: "/admin/profil",
    Icon: UserRound,
  },
  {
    label: "Pendidikan",
    href: "/admin/pendidikan",
    Icon: GraduationCap,
  },
  {
    label: "Pengalaman",
    href: "/admin/pengalaman",
    Icon: BriefcaseBusiness,
  },
  {
    label: "Proyek",
    href: "/admin/proyek",
    Icon: FolderKanban,
  },
  {
    label: "CV",
    href: "/admin/cv",
    Icon: FileText,
  },
  {
    label: "Pesan Masuk",
    href: "/admin/pesan",
    Icon: MessageSquare,
  },
];

type AdminSidebarProps = {
  nama: string;
  onNavigate?: () => void;
};

export function AdminSidebar({ nama, onNavigate }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [sedangKeluar, setSedangKeluar] = React.useState(false);

  async function keluar() {
    setSedangKeluar(true);

    try {
      await authClient.signOut();
    } finally {
      router.push("/masuk");
      router.refresh();
      setSedangKeluar(false);
    }
  }

  return (
    <div className="flex h-full flex-col bg-card">
      <div className="border-b border-border px-5 py-5">
        <Link
          href="/admin/profil"
          onClick={onNavigate}
          className="flex items-center gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <span
            className="h-6 w-1.5 rounded-full bg-primary"
            aria-hidden="true"
          />
          <span className="truncate text-base font-semibold tracking-tight text-foreground">
            {nama}
          </span>
        </Link>
        <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
          Panel Admin
        </p>
      </div>

      <nav aria-label="Navigasi admin" className="flex-1 space-y-1 p-3">
        {menu.map(({ label, href, Icon }) => {
          const aktif =
            pathname === href ||
            (href !== "/admin" && pathname.startsWith(`${href}/`));

          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              aria-current={aktif ? "page" : undefined}
              className={cn(
                "relative flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                aktif
                  ? "bg-brand-50 text-brand-900 before:absolute before:inset-y-1.5 before:left-0 before:w-0.5 before:rounded-full before:bg-brand-800"
                  : "text-muted-foreground hover:bg-brand-50/70 hover:text-foreground",
              )}
            >
              <Icon
                className={cn(
                  "size-4 shrink-0",
                  aktif ? "text-brand-800" : "text-muted-foreground",
                )}
                aria-hidden="true"
              />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-3 border-t border-border p-3">
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors outline-none hover:bg-brand-50 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <ExternalLink className="size-4" aria-hidden="true" />
          Lihat situs publik
        </Link>

        <div className="flex items-center gap-3 rounded-md border border-border bg-background px-3 py-2.5">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-800">
            <UserRound className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">
              {nama}
            </p>
            <p className="text-xs text-muted-foreground">Akun admin</p>
          </div>
        </div>

        <button
          type="button"
          onClick={keluar}
          disabled={sedangKeluar}
          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium text-muted-foreground transition-colors outline-none hover:bg-red-50 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60"
        >
          {sedangKeluar ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <LogOut className="size-4" aria-hidden="true" />
          )}
          {sedangKeluar ? "Keluar..." : "Keluar"}
        </button>
      </div>
    </div>
  );
}

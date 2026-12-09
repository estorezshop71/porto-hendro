"use client";

import * as React from "react";
import Link from "next/link";
import { Home, Menu } from "lucide-react";

import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function AdminShell({
  nama,
  children,
}: {
  nama: string;
  children: React.ReactNode;
}) {
  const [menuTerbuka, setMenuTerbuka] = React.useState(false);

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen border-r border-border lg:block">
        <AdminSidebar nama={nama} />
      </aside>

      <div className="min-w-0">
        <div className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/85 lg:hidden">
          <Sheet open={menuTerbuka} onOpenChange={setMenuTerbuka}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Buka menu admin"
              >
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[85%] p-0 sm:max-w-xs">
              <SheetHeader className="sr-only">
                <SheetTitle>Menu admin</SheetTitle>
                <SheetDescription>
                  Navigasi halaman panel admin.
                </SheetDescription>
              </SheetHeader>
              <AdminSidebar
                nama={nama}
                onNavigate={() => setMenuTerbuka(false)}
              />
            </SheetContent>
          </Sheet>

          <p className="text-sm font-semibold text-foreground">Panel Admin</p>

          <Button asChild variant="ghost" size="icon">
            <Link href="/" aria-label="Lihat situs publik">
              <Home aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <main>
          <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 lg:p-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

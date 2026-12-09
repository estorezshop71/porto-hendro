import { CheckCircle2 } from "lucide-react";

import { ContactForm } from "@/components/forms/contact-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { kamus, type Locale } from "@/lib/i18n";

type ContactSectionProps = {
  locale: Locale;
  error?: boolean;
};

export function ContactSection({
  locale,
  error = false,
}: ContactSectionProps) {
  const t = kamus[locale];

  return (
    <section id="kontak" className="bg-card">
      <div className="page-container py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-800">
              <span className="h-px w-6 bg-brand-800" aria-hidden="true" />
              {t.contact.eyebrow}
            </p>
            <h2 className="text-section text-foreground">{t.contact.title}</h2>
            <p className="prose-copy mt-4 text-muted-foreground">
              {t.contact.description}
            </p>

            <ul className="mt-6 space-y-3">
              {t.contact.topics.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-brand-700"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed text-foreground">{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 rounded-md border border-border bg-background px-4 py-3 text-xs leading-relaxed text-muted-foreground">
              {t.contact.note}
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>{t.contact.cardTitle}</CardTitle>
              <CardDescription>{t.contact.cardDesc}</CardDescription>
            </CardHeader>
            <CardContent>
              {error ? (
                <div
                  role="alert"
                  className="rounded-md border border-red-200 bg-red-50 p-4"
                >
                  <p className="text-sm font-semibold text-destructive">
                    {t.contact.errorTitle}
                  </p>
                  <p className="mt-1 text-sm text-red-800">
                    {t.contact.errorDesc}
                  </p>
                </div>
              ) : (
                <ContactForm locale={locale} />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

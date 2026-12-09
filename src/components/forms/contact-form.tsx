"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { CheckCircle2, Loader2, Send } from "lucide-react";

import { kirimPesanAction } from "@/app/actions/kontak";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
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
import { Textarea } from "@/components/ui/textarea";
import { kamus, type Locale } from "@/lib/i18n";
import {
  kontakFormSchema,
  type KontakFormValues,
} from "@/lib/validation";

type ContactFormProps = {
  locale?: Locale;
};

export function ContactForm({ locale = "id" }: ContactFormProps) {
  const t = kamus[locale].contact.form;
  const [sukses, setSukses] = React.useState(false);
  const [galat, setGalat] = React.useState<string | null>(null);

  const form = useForm<KontakFormValues>({
    resolver: zodResolver(kontakFormSchema),
    defaultValues: {
      nama: "",
      email: "",
      pesan: "",
      website: "",
    },
    mode: "onTouched",
  });

  const pesan = useWatch({ control: form.control, name: "pesan" }) ?? "";

  async function onSubmit(values: KontakFormValues) {
    setGalat(null);
    setSukses(false);

    try {
      const hasil = await kirimPesanAction(values);

      if (!hasil.ok) {
        setGalat(hasil.message);
        return;
      }

      setSukses(true);
      form.reset();
    } catch {
      setGalat(t.failGeneric);
    }
  }

  return (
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
                <AlertTitle>{t.successTitle}</AlertTitle>
                <AlertDescription>{t.successDesc}</AlertDescription>
              </div>
            </div>
          </Alert>
        ) : null}

        {galat ? (
          <Alert variant="destructive">
            <AlertTitle>{t.failTitle}</AlertTitle>
            <AlertDescription>{galat}</AlertDescription>
          </Alert>
        ) : null}

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="nama"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t.nameLabel}</FormLabel>
                <FormControl>
                  <Input
                    placeholder={t.namePlaceholder}
                    autoComplete="name"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t.emailLabel}</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder={t.emailPlaceholder}
                    autoComplete="email"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="pesan"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t.messageLabel}</FormLabel>
              <FormControl>
                <Textarea
                  rows={6}
                  placeholder={t.messagePlaceholder}
                  {...field}
                />
              </FormControl>
              <div className="flex items-start justify-between gap-4">
                <FormDescription>{t.messageHint}</FormDescription>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {pesan.length}/2000
                </span>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
          <FormField
            control={form.control}
            name="website"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Website</FormLabel>
                <FormControl>
                  <Input
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    {...field}
                  />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-muted-foreground">
            {t.privacyNote}
          </p>
          <Button
            type="submit"
            size="lg"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? (
              <>
                <Loader2 className="animate-spin" aria-hidden="true" />
                {t.submitting}
              </>
            ) : (
              <>
                <Send aria-hidden="true" />
                {t.submit}
              </>
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}

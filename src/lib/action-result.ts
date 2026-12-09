export type HasilAksi =
  | { ok: true; message?: string }
  | { ok: false; message: string };

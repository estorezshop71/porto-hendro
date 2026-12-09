import "server-only";

const BATAS_CHUNK = 450;

function potongTeks(teks: string, maks: number): string {
  const bersih = teks.trim();
  if (bersih.length <= maks) {
    return bersih;
  }

  const dipotong = bersih.slice(0, maks);
  const batasSpasi = dipotong.lastIndexOf(" ");

  if (batasSpasi > maks * 0.75) {
    return dipotong.slice(0, batasSpasi).trim();
  }

  return dipotong.trim();
}

function pecahChunk(teks: string, batas = BATAS_CHUNK): string[] {
  if (teks.length <= batas) {
    return [teks];
  }

  const hasil: string[] = [];
  let sisa = teks;

  while (sisa.length > batas) {
    let potong = sisa.lastIndexOf(". ", batas);
    if (potong < batas * 0.5) {
      potong = sisa.lastIndexOf(" ", batas);
    }
    if (potong <= 0) {
      potong = batas;
    } else {
      potong += 1;
    }

    hasil.push(sisa.slice(0, potong).trim());
    sisa = sisa.slice(potong).trim();
  }

  if (sisa.length > 0) {
    hasil.push(sisa);
  }

  return hasil;
}

async function terjemahkanViaMyMemory(teks: string): Promise<string | null> {
  if (teks.length > 500) {
    return null;
  }

  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(teks)}&langpair=id|en`;
  const respons = await fetch(url, {
    method: "GET",
    signal: AbortSignal.timeout(6000),
    cache: "no-store",
  });

  if (!respons.ok) {
    return null;
  }

  const data = (await respons.json()) as {
    responseStatus?: number | string;
    responseData?: { translatedText?: string };
  };

  if (Number(data.responseStatus) !== 200) {
    return null;
  }

  const hasil = data.responseData?.translatedText?.trim();
  if (!hasil || hasil.toUpperCase().startsWith("MYMEMORY WARNING:")) {
    return null;
  }

  return hasil;
}

async function terjemahkanViaGoogle(teks: string): Promise<string | null> {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=id&tl=en&dt=t&q=${encodeURIComponent(teks)}`;
  const respons = await fetch(url, {
    method: "GET",
    signal: AbortSignal.timeout(5000),
    cache: "no-store",
  });

  if (!respons.ok) {
    return null;
  }

  const data: unknown = await respons.json();
  if (!Array.isArray(data) || !Array.isArray(data[0])) {
    return null;
  }

  const bagian = (data[0] as unknown[])
    .map((item) =>
      Array.isArray(item) && typeof item[0] === "string" ? item[0] : "",
    )
    .join("")
    .trim();

  return bagian || null;
}

async function terjemahkanChunk(teks: string): Promise<string | null> {
  try {
    const hasil = await terjemahkanViaMyMemory(teks);
    if (hasil) {
      return hasil;
    }
  } catch {
    // Lanjut ke cadangan bila layanan utama tidak dapat dijangkau.
  }

  try {
    return await terjemahkanViaGoogle(teks);
  } catch {
    return null;
  }
}

export async function terjemahkanKeInggris(
  teks: string | null | undefined,
  batasKarakter?: number,
): Promise<string | null> {
  const bersih = teks?.trim();
  if (!bersih) {
    return null;
  }

  const paragraf = bersih.split(/\n{2,}/);
  const hasilParagraf: string[] = [];

  for (const isi of paragraf) {
    const trimmed = isi.trim();
    if (!trimmed) {
      continue;
    }

    const chunks = pecahChunk(trimmed);
    const terjemahanChunks: string[] = [];

    for (const chunk of chunks) {
      const hasil = await terjemahkanChunk(chunk);
      if (!hasil) {
        return null;
      }
      terjemahanChunks.push(hasil);
    }

    hasilParagraf.push(terjemahanChunks.join(" "));
  }

  const gabungan = hasilParagraf.join("\n\n").trim();
  if (!gabungan) {
    return null;
  }

  return batasKarakter ? potongTeks(gabungan, batasKarakter) : gabungan;
}

export async function resolveTeksInggris(
  teksId: string | null | undefined,
  teksEnManual: string | null | undefined,
  batasKarakter?: number,
): Promise<string | null> {
  const manual = teksEnManual?.trim();
  if (manual) {
    return batasKarakter ? potongTeks(manual, batasKarakter) : manual;
  }

  return terjemahkanKeInggris(teksId, batasKarakter);
}

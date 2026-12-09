import {
  bigint,
  boolean,
  date,
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const jenjangEnum = pgEnum("jenjang", [
  "SMA/SMK",
  "D3",
  "D4/S1",
  "S2",
  "S3",
  "Lainnya",
]);

export const platformEnum = pgEnum("platform", [
  "linkedin",
  "github",
  "instagram",
  "behance",
  "dribbble",
  "website",
]);

// Tabel autentikasi Better Auth.
export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at", {
    withTimezone: true,
  }),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at", {
    withTimezone: true,
  }),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Dibuat karena rate limit Better Auth memakai storage database.
export const rateLimit = pgTable("rate_limit", {
  id: text("id").primaryKey(),
  key: text("key").notNull().unique(),
  count: integer("count").notNull(),
  lastRequest: bigint("last_request", { mode: "number" }).notNull(),
});

// Baris tunggal. Nilai id selalu 1 dan diatur oleh aplikasi.
export const profil = pgTable("profil", {
  id: integer("id").primaryKey().default(1),
  nama: varchar("nama", { length: 100 }).notNull(),
  headline: varchar("headline", { length: 120 }).notNull(),
  headlineEn: varchar("headline_en", { length: 120 }),
  bio: varchar("bio", { length: 500 }),
  bioEn: varchar("bio_en", { length: 500 }),
  fotoUrl: text("foto_url"),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const tautanSosial = pgTable("tautan_sosial", {
  id: serial("id").primaryKey(),
  platform: platformEnum("platform").notNull().unique(),
  url: varchar("url", { length: 255 }).notNull(),
});

export const pendidikan = pgTable("pendidikan", {
  id: serial("id").primaryKey(),
  institusi: varchar("institusi", { length: 120 }).notNull(),
  jenjang: jenjangEnum("jenjang").notNull(),
  jurusan: varchar("jurusan", { length: 120 }),
  jurusanEn: varchar("jurusan_en", { length: 120 }),
  tahunMulai: integer("tahun_mulai").notNull(),
  tahunSelesai: integer("tahun_selesai"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const pengalaman = pgTable("pengalaman", {
  id: serial("id").primaryKey(),
  jabatan: varchar("jabatan", { length: 120 }).notNull(),
  jabatanEn: varchar("jabatan_en", { length: 120 }),
  perusahaan: varchar("perusahaan", { length: 120 }).notNull(),
  tanggalMulai: date("tanggal_mulai").notNull(),
  tanggalSelesai: date("tanggal_selesai"),
  deskripsi: varchar("deskripsi", { length: 1000 }),
  deskripsiEn: varchar("deskripsi_en", { length: 1000 }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const proyek = pgTable("proyek", {
  id: serial("id").primaryKey(),
  judul: varchar("judul", { length: 100 }).notNull(),
  judulEn: varchar("judul_en", { length: 100 }),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  ringkasan: varchar("ringkasan", { length: 160 }).notNull(),
  ringkasanEn: varchar("ringkasan_en", { length: 160 }),
  deskripsi: varchar("deskripsi", { length: 5000 }).notNull(),
  deskripsiEn: varchar("deskripsi_en", { length: 5000 }),
  gambarUrl: text("gambar_url").notNull(),
  tanggalProyek: date("tanggal_proyek").notNull(),
  tautanProyek: text("tautan_proyek"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Baris tunggal. Nilai id selalu 1. Baris belum ada berarti CV belum tersedia.
export const cv = pgTable("cv", {
  id: integer("id").primaryKey().default(1),
  fileUrl: text("file_url").notNull(),
  namaFile: varchar("nama_file", { length: 255 }).notNull(),
  ukuranByte: integer("ukuran_byte").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const pesanKontak = pgTable("pesan_kontak", {
  id: serial("id").primaryKey(),
  nama: varchar("nama", { length: 100 }).notNull(),
  email: varchar("email", { length: 150 }).notNull(),
  pesan: varchar("pesan", { length: 2000 }).notNull(),
  ipHash: varchar("ip_hash", { length: 64 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

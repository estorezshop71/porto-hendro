CREATE TYPE "public"."jenjang" AS ENUM('SMA/SMK', 'D3', 'D4/S1', 'S2', 'S3', 'Lainnya');--> statement-breakpoint
CREATE TYPE "public"."platform" AS ENUM('linkedin', 'github', 'instagram', 'behance', 'dribbble', 'website');--> statement-breakpoint
CREATE TABLE "account" (
	"id" text PRIMARY KEY NOT NULL,
	"account_id" text NOT NULL,
	"provider_id" text NOT NULL,
	"user_id" text NOT NULL,
	"access_token" text,
	"refresh_token" text,
	"id_token" text,
	"access_token_expires_at" timestamp with time zone,
	"refresh_token_expires_at" timestamp with time zone,
	"scope" text,
	"password" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "cv" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"file_url" text NOT NULL,
	"nama_file" varchar(255) NOT NULL,
	"ukuran_byte" integer NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "pendidikan" (
	"id" serial PRIMARY KEY NOT NULL,
	"institusi" varchar(120) NOT NULL,
	"jenjang" "jenjang" NOT NULL,
	"jurusan" varchar(120),
	"tahun_mulai" integer NOT NULL,
	"tahun_selesai" integer,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "pengalaman" (
	"id" serial PRIMARY KEY NOT NULL,
	"jabatan" varchar(120) NOT NULL,
	"perusahaan" varchar(120) NOT NULL,
	"tanggal_mulai" date NOT NULL,
	"tanggal_selesai" date,
	"deskripsi" varchar(1000),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "pesan_kontak" (
	"id" serial PRIMARY KEY NOT NULL,
	"nama" varchar(100) NOT NULL,
	"email" varchar(150) NOT NULL,
	"pesan" varchar(2000) NOT NULL,
	"ip_hash" varchar(64) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "profil" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"nama" varchar(100) NOT NULL,
	"headline" varchar(120) NOT NULL,
	"bio" varchar(500),
	"foto_url" text,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "proyek" (
	"id" serial PRIMARY KEY NOT NULL,
	"judul" varchar(100) NOT NULL,
	"slug" varchar(120) NOT NULL,
	"ringkasan" varchar(160) NOT NULL,
	"deskripsi" varchar(5000) NOT NULL,
	"gambar_url" text NOT NULL,
	"tanggal_proyek" date NOT NULL,
	"tautan_proyek" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "proyek_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "rate_limit" (
	"id" text PRIMARY KEY NOT NULL,
	"key" text NOT NULL,
	"count" integer NOT NULL,
	"last_request" bigint NOT NULL,
	CONSTRAINT "rate_limit_key_unique" UNIQUE("key")
);
--> statement-breakpoint
CREATE TABLE "session" (
	"id" text PRIMARY KEY NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"token" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"ip_address" text,
	"user_agent" text,
	"user_id" text NOT NULL,
	CONSTRAINT "session_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE "tautan_sosial" (
	"id" serial PRIMARY KEY NOT NULL,
	"platform" "platform" NOT NULL,
	"url" varchar(255) NOT NULL,
	CONSTRAINT "tautan_sosial_platform_unique" UNIQUE("platform")
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"email_verified" boolean DEFAULT false NOT NULL,
	"image" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "user_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "verification" (
	"id" text PRIMARY KEY NOT NULL,
	"identifier" text NOT NULL,
	"value" text NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "account" ADD CONSTRAINT "account_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session" ADD CONSTRAINT "session_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;
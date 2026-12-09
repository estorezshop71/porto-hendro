ALTER TABLE "pendidikan" ADD COLUMN "jurusan_en" varchar(120);--> statement-breakpoint
ALTER TABLE "pengalaman" ADD COLUMN "jabatan_en" varchar(120);--> statement-breakpoint
ALTER TABLE "pengalaman" ADD COLUMN "deskripsi_en" varchar(1000);--> statement-breakpoint
ALTER TABLE "profil" ADD COLUMN "headline_en" varchar(120);--> statement-breakpoint
ALTER TABLE "profil" ADD COLUMN "bio_en" varchar(500);--> statement-breakpoint
ALTER TABLE "proyek" ADD COLUMN "judul_en" varchar(100);--> statement-breakpoint
ALTER TABLE "proyek" ADD COLUMN "ringkasan_en" varchar(160);--> statement-breakpoint
ALTER TABLE "proyek" ADD COLUMN "deskripsi_en" varchar(5000);
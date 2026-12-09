# Portofolio Personal

---

## 1. Ringkasan & Tujuan Aplikasi
- **Nama Aplikasi**: Portofolio Personal
- **Penjelasan Singkat**: Website personal branding satu halaman utama yang menampilkan riwayat pendidikan, pengalaman kerja, proyek terbaru, dan tombol unduh CV. Pemilik mengelola seluruh isi lewat panel admin yang dilindungi login.
- **Masalah yang Diselesaikan**: Calon klien dan perekrut sulit menemukan ringkasan latar belakang, karya, dan CV pemilik dalam satu tempat. Pemilik juga butuh cara mengubah isi situs sendiri tanpa menyentuh kode.
- **Pengguna Aplikasi**:
  - Pemilik (Admin): satu orang yang login ke panel admin untuk mengisi dan memperbarui profil, pendidikan, pengalaman, proyek, CV, dan membaca pesan kontak.
  - Pengunjung Publik (tanpa login): perekrut, calon klien, atau rekan yang ingin melihat profil, membuka detail proyek, mengunduh CV, dan mengirim pesan.
- **Target Keberhasilan**:
  - Pengunjung dapat mengunduh CV dalam 2 klik dari halaman beranda (asumsi).
  - Pemilik dapat memperbarui satu data pengalaman kerja dalam kurang dari 3 menit (asumsi).
  - Skor performa Lighthouse minimal 90 di halaman beranda pada perangkat mobile (asumsi).

---

## 2. Batasan Pembuatan Sistem (Versi Awal MVP)
### Yang Dikerjakan:
- Riwayat pendidikan: pemilik menambah, mengubah, dan menghapus data pendidikan, lalu daftarnya tampil di beranda.
- Pengalaman kerja: pemilik menambah, mengubah, dan menghapus data pengalaman kerja, lalu daftarnya tampil di beranda.
- Showcase karya atau proyek terbaru: beranda menampilkan proyek terbaru dengan batas jumlah tertentu (6 proyek).
- Halaman detail untuk setiap proyek: setiap proyek punya halaman sendiri yang berisi informasi lengkap.
- Tombol download CV: pemilik mengunggah file PDF CV, lalu pengunjung dapat mengunduhnya dari beranda.
- Formulir kontak: pengunjung mengirim pesan, dan pesan tersimpan untuk dibaca pemilik di panel admin.
- Tautan media sosial dan profil profesional: pemilik mengisi nama, headline, bio, foto, dan tautan profil profesional yang tampil di beranda dan footer.
- Login admin dan panel kelola konten: hanya untuk pemilik agar bisa mengubah isi situs. Login ini satu-satunya fitur login dan tidak ada registrasi pengguna.
- Alasan Login Admin dan panel kelola konten masuk cakupan: butir 1 sampai 7 hanya bisa diubah pemilik setelah situs tayang, sesuai jawaban user "Panel admin dengan login".

### Yang Tidak Dikerjakan di Versi Awal:
- Semua fitur di luar daftar Yang Dikerjakan.
- Pendaftaran akun pengunjung atau login pengunjung.

### Asumsi & Pertanyaan Terbuka:
- **Asumsi**:
  - Showcase hanya menampilkan 6 proyek dengan tanggal proyek paling baru. Proyek lain tidak tampil di beranda dan halaman detailnya tidak bisa dibuka.
  - Pemilik hanya satu orang. Akun admin dibuat satu kali dari pengaturan awal, tidak ada akun admin tambahan dari panel.
  - Jenjang pendidikan yang bisa dipilih: SMA/SMK, D3, D4/S1, S2, S3, dan Lainnya.
  - Batas ukuran file: foto dan gambar proyek maksimal 2 MB, CV PDF maksimal 5 MB.
  - Pesan dari formulir kontak hanya bisa dibaca di panel admin dan tidak dikirim ke email pemilik.
  - Tautan media sosial yang bisa diisi: LinkedIn, GitHub, Instagram, Behance, Dribbble, dan Website. Setiap platform hanya boleh satu tautan.
  - Nama "Rizky Ramadhani" dan semua data contoh di dokumen ini hanya contoh. Pemilik mengganti dengan datanya sendiri.
- **Pertanyaan Terbuka**:
  - Bunny Stream disebut di tech stack, tetapi cakupan tidak memuat fitur video. Apakah ada video yang perlu ditampilkan? Jika tidak, Bunny dipakai hanya sebagai penyimpanan dan CDN untuk gambar dan file PDF.
  - Standard Eduwebmu Design menyebut warna primer biru, tetapi warna brand #92400E ditetapkan sebagai warna primer. Dokumen ini memakai #92400E dan tidak memakai biru sebagai warna primer. Sebutkan jika ingin biru dipakai sebagai warna primer.

---

## 3. Daftar Halaman & Struktur Menu
### A. Area Publik (Tanpa Login)
- `/` (Beranda): satu halaman panjang dengan bagian Profil (nama, headline, bio, foto, tautan profesional), Pendidikan, Pengalaman Kerja, Proyek Terbaru (maksimal 6), Unduh CV, dan Kontak (formulir kontak).
- `/proyek/[slug]` (Detail Proyek): judul, tanggal, gambar sampul, ringkasan, deskripsi lengkap, dan tautan proyek jika diisi.

### B. Area Admin (Wajib Login)
- `/masuk` (Login Admin): formulir email dan kata sandi.
- `/admin` : mengarahkan otomatis ke `/admin/profil`.
- `/admin/profil` (Profil & Tautan): mengisi nama, headline, bio, foto, dan tautan media sosial serta profil profesional.
- `/admin/pendidikan` (Daftar Pendidikan): daftar, tombol tambah, ubah, dan hapus data pendidikan.
- `/admin/pengalaman` (Daftar Pengalaman Kerja): daftar, tombol tambah, ubah, dan hapus data pengalaman kerja.
- `/admin/proyek` (Daftar Proyek): daftar proyek dari yang terbaru, tombol tambah, ubah, dan hapus.
- `/admin/proyek/baru` (Tambah Proyek): formulir tambah proyek.
- `/admin/proyek/[id]` (Ubah Proyek): formulir ubah proyek.
- `/admin/cv` (Kelola CV): unggah atau ganti file PDF CV dan melihat nama file serta tanggal unggah terakhir.
- `/admin/pesan` (Pesan Masuk): daftar pesan dari formulir kontak, dari yang terbaru.

---

## 4. Pedoman UI/UX & Design System
- **Skema Warna**:
  - Primer (brand): #92400E (Cokelat Kopi), dipakai untuk tombol utama, link aktif, aksen penting, dan cincin fokus input.
  - Skala turunan cokelat: 50 #FBF5EF, 100 #F5E7D9, 200 #EBCDB3, 300 #DDAE86, 400 #C8855A, 500 #B3643A, 600 #A65425, 700 #9A4718, 800 #92400E (primer), 900 #6B2D0A.
  - Teks di atas latar #92400E wajib #FFFFFF (kontras sekitar 7:1, memenuhi WCAG AA).
  - Hover tombol utama memakai 900 (#6B2D0A). Latar lembut dan badge memakai 50 dan 100. Status aktif di navigasi memakai 800.
  - Netral hangat: latar halaman #FDFBF9, permukaan kartu #FFFFFF, teks utama #1C1917, teks sekunder #57534E, garis pemisah #E7E0D8.
  - Status fungsional: sukses #15803D, peringatan #A16207, error #B91C1C. Warna ini hanya untuk status, bukan dekorasi.
  - Tidak memakai biru bawaan framework.
- **Tipografi**: Satu keluarga font, Inter, untuk heading dan body. H1 desktop 48px dan mobile 36px. H2 32px. H3 20px. Body 16px dengan line-height 1.6 dan lebar baris maksimal sekitar 70 karakter.
- **Aturan Komponen**:
  - Radius tombol dan input 8px. Radius kartu 12px.
  - Kartu memakai bayangan halus `shadow-sm`. Tombol tanpa bayangan.
  - Hover hanya pada elemen yang bisa diklik (tombol, link, kartu proyek).
  - Setiap komponen interaktif punya state hover, focus terlihat (cincin 2px warna 800), active, disabled, loading, empty, dan error.
  - Komponen memakai shadcn/ui dengan token warna di atas, bukan tema bawaan.
- **Nuansa & Vibe**: Portofolio profesional yang hangat dan rapi, dengan kesan kertas CV yang bersih, aksen cokelat kopi di tombol dan garis penanda, serta ruang kosong yang lapang.
- **Gambar & Aset**:
  - Foto profil dan gambar proyek diunggah pemilik lewat panel admin dan disimpan di Bunny CDN.
  - Jika foto belum diunggah, tampilkan placeholder netral bertuliskan "Foto belum diunggah" dengan ikon Lucide `ImageIcon`. Tidak memakai inisial atau foto stok.
  - Setiap gambar konten memakai alt bermakna, misalnya judul proyek atau "Foto profil [nama]".
  - Ikon memakai Lucide (bawaan shadcn/ui).
- **Larangan UI**:
  - Jangan memakai gradien ungu-biru, gradien teks, atau glow neon. Isi solid warna #92400E adalah gaya utama.
  - Jangan menambah warna aksen kedua. Gunakan skala cokelat dan warna status saja.
  - Jangan membuat ukuran judul dan body yang nyaris sama. Pakai lompatan ukuran tegas seperti di atas.
  - Jangan menyusun proyek sebagai tiga kartu identik berjajar. Proyek pertama dibuat lebih besar (grid asimetris: 1 besar dan 2 kecil).
  - Jangan memakai emoji atau ikon sparkle sebagai ikon atau penanda.
  - Jangan membuat terminal, editor, atau dashboard palsu dari div sebagai ilustrasi.
  - Jangan memaksakan animasi. Setiap animasi punya fallback `prefers-reduced-motion` yang tampil statis.
  - Jangan hanya mendesain kondisi data lengkap. Setiap daftar wajib punya tampilan kosong dan tampilan error.

---

## 5. Pembagian Hak Akses Pengguna
| Menu / Halaman | Publik (Tanpa Login) | Admin (Login) |
| :--- | :---: | :---: |
| Beranda (`/`) | Ya | Ya |
| Detail Proyek (`/proyek/[slug]`) | Ya | Ya |
| Unduh CV | Ya | Ya |
| Kirim Formulir Kontak | Ya | Ya |
| Halaman Login (`/masuk`) | Ya | Ya |
| Kelola Profil & Tautan (`/admin/profil`) | Tidak | Ya |
| Kelola Pendidikan (`/admin/pendidikan`) | Tidak | Ya |
| Kelola Pengalaman Kerja (`/admin/pengalaman`) | Tidak | Ya |
| Kelola Proyek (`/admin/proyek`) | Tidak | Ya |
| Kelola CV (`/admin/cv`) | Tidak | Ya |
| Baca Pesan Masuk (`/admin/pesan`) | Tidak | Ya |

Aplikasi ini bersifat Public Web dengan login hanya untuk admin. Seluruh pengunjung memiliki akses publik penuh ke beranda, detail proyek, unduh CV, dan formulir kontak tanpa login. Tidak ada registrasi pengguna.

---

## 6. Alur Kerja dan Fitur Utama

### A. Riwayat Pendidikan
- **Cara Kerja**:
  - Pengunjung melihat daftar pendidikan di bagian Pendidikan pada beranda, diurutkan dari tahun mulai terbaru.
  - Pemilik login, membuka `/admin/pendidikan`, lalu menambah, mengubah, atau menghapus data.
  - Setiap data berisi institusi, jenjang, jurusan (opsional), tahun mulai, dan tahun selesai (opsional, kosong berarti masih berlangsung).
- **Aturan Sistem**:
  - Institusi dan jenjang wajib diisi. Institusi maksimal 120 karakter. Jurusan maksimal 120 karakter.
  - Tahun mulai wajib, bilangan bulat antara 1950 s.d. tahun berjalan.
  - Tahun selesai boleh kosong. Jika diisi, nilainya harus lebih besar atau sama dengan tahun mulai.
  - Penghapusan data meminta konfirmasi dialog sebelum data dihapus permanen.
- **Kriteria Penerimaan**:
  - Saat pemilik menyimpan data pendidikan dengan tahun selesai lebih kecil dari tahun mulai, maka formulir menampilkan pesan error "Tahun selesai tidak boleh lebih kecil dari tahun mulai" dan data tidak tersimpan.
  - Saat data pendidikan disimpan dengan tahun selesai kosong, maka di beranda tertulis "Sekarang" pada posisi tahun selesai.
  - Saat pemilik menghapus data dan mengonfirmasi, maka data hilang dari daftar admin dan dari beranda.
  - Saat belum ada data pendidikan, maka beranda menampilkan teks "Belum ada riwayat pendidikan yang ditampilkan."

### B. Pengalaman Kerja
- **Cara Kerja**:
  - Pengunjung melihat daftar pengalaman kerja di bagian Pengalaman pada beranda, diurutkan dari tanggal mulai terbaru.
  - Pemilik login, membuka `/admin/pengalaman`, lalu menambah, mengubah, atau menghapus data.
  - Setiap data berisi jabatan, perusahaan, bulan dan tahun mulai, bulan dan tahun selesai (opsional), dan deskripsi singkat (opsional).
- **Aturan Sistem**:
  - Jabatan dan perusahaan wajib diisi, masing-masing maksimal 120 karakter.
  - Tanggal mulai wajib. Tanggal selesai boleh kosong, dan jika diisi harus sama atau setelah tanggal mulai.
  - Deskripsi maksimal 1000 karakter dan boleh kosong.
  - Format tampilan bulan memakai nama bulan Indonesia, misalnya "Januari 2021".
- **Kriteria Penerimaan**:
  - Saat pemilik mengisi tanggal selesai lebih awal dari tanggal mulai, maka formulir menampilkan pesan error dan data tidak tersimpan.
  - Saat data pengalaman kosong bagian tanggal selesai, maka beranda menampilkan "Sekarang" pada posisi tanggal selesai.
  - Saat pemilik menghapus data dan mengonfirmasi, maka data hilang dari beranda pada muat ulang berikutnya.
  - Saat belum ada data pengalaman, maka beranda menampilkan teks "Belum ada pengalaman kerja yang ditampilkan."

### C. Showcase Proyek Terbaru
- **Cara Kerja**:
  - Pemilik login, membuka `/admin/proyek`, lalu menambah proyek dari `/admin/proyek/baru`.
  - Beranda menampilkan maksimal 6 proyek dengan tanggal proyek paling baru.
  - Proyek pertama dalam daftar tampil lebih besar, lima proyek lain tampil lebih kecil di bawahnya.
  - Setiap kartu proyek menampilkan gambar sampul, judul, dan ringkasan, serta tautan ke `/proyek/[slug]`.
- **Aturan Sistem**:
  - Batas tampil showcase adalah 6 proyek. Proyek ke-7 dan seterusnya tidak tampil di beranda dan halaman detailnya menampilkan halaman tidak ditemukan.
  - Gambar sampul wajib diunggah dengan format JPG, PNG, atau WEBP, maksimal 2 MB.
  - Judul wajib, maksimal 100 karakter. Ringkasan wajib, maksimal 160 karakter.
  - Tanggal proyek wajib diisi dan menjadi dasar pengurutan.
- **Kriteria Penerimaan**:
  - Saat ada 8 proyek tersimpan, maka beranda menampilkan tepat 6 proyek dengan tanggal proyek paling baru.
  - Saat pemilik mengunggah gambar berformat GIF atau ukuran di atas 2 MB, maka formulir menampilkan pesan error dan gambar tidak tersimpan.
  - Saat belum ada proyek tersimpan, maka bagian proyek di beranda menampilkan teks "Belum ada proyek yang ditampilkan."

### D. Halaman Detail Proyek
- **Cara Kerja**:
  - Pengunjung menekan kartu proyek di beranda, lalu membuka `/proyek/[slug]`.
  - Halaman menampilkan judul, tanggal proyek, gambar sampul, ringkasan, deskripsi lengkap, dan tautan proyek jika diisi.
  - Tombol "Kembali ke Beranda" membawa pengunjung ke `/`.
- **Aturan Sistem**:
  - Slug dibuat otomatis dari judul dalam huruf kecil dan tanda hubung. Jika slug sudah ada, sistem menambahkan angka di belakangnya.
  - Deskripsi lengkap wajib diisi, maksimal 5000 karakter, berupa teks biasa dengan pemisah paragraf.
  - Tautan proyek boleh kosong. Jika diisi, wajib berawalan https:// atau http://.
- **Kriteria Penerimaan**:
  - Saat pengunjung membuka slug proyek yang ada dan termasuk 6 terbaru, maka halaman menampilkan seluruh data proyek tersebut.
  - Saat pengunjung membuka slug yang tidak ada atau proyek di luar batas 6 terbaru, maka halaman menampilkan halaman tidak ditemukan.
  - Saat tautan proyek kosong, maka tombol "Kunjungi Proyek" tidak ditampilkan.

### E. Tombol Download CV
- **Cara Kerja**:
  - Pemilik login, membuka `/admin/cv`, lalu mengunggah file PDF CV.
  - Beranda menampilkan tombol "Unduh CV (PDF)" di bagian atas dan di bagian Profil.
  - Pengunjung menekan tombol, lalu file PDF terunduh.
  - Unggahan baru menggantikan CV lama. Hanya ada satu CV aktif.
- **Aturan Sistem**:
  - File wajib berformat PDF dan maksimal 5 MB.
  - Nama file yang disimpan mengikuti nama file asli dari pemilik, dibersihkan dari karakter khusus.
  - Jika belum ada CV, tombol tampil dalam keadaan nonaktif dengan teks "CV belum tersedia".
- **Kriteria Penerimaan**:
  - Saat pemilik mengunggah file berformat DOCX, maka sistem menolak dan menampilkan pesan "Hanya file PDF yang bisa diunggah".
  - Saat pemilik mengunggah CV baru, maka tombol unduh di beranda mengarah ke file baru pada muat ulang berikutnya.
  - Saat belum ada CV, maka tombol unduh tampil nonaktif dengan teks "CV belum tersedia".

### F. Formulir Kontak
- **Cara Kerja**:
  - Pengunjung mengisi nama, email, dan pesan pada bagian Kontak di beranda.
  - Pengunjung menekan "Kirim Pesan". Sistem memeriksa isian, menyimpan pesan, lalu menampilkan pesan sukses.
  - Pemilik membaca pesan di `/admin/pesan`, diurutkan dari yang terbaru.
- **Aturan Sistem**:
  - Nama wajib, maksimal 100 karakter. Email wajib dengan format email yang valid, maksimal 150 karakter. Pesan wajib, 10 s.d. 2000 karakter.
  - Kolom tersembunyi (honeypot) harus kosong. Jika terisi, pesan dianggap spam dan tidak disimpan, tetapi pengunjung tetap melihat pesan sukses.
  - Satu alamat IP maksimal 5 pesan dalam 10 menit. Jika melebihi batas, sistem menampilkan "Terlalu banyak pesan. Coba lagi beberapa menit lagi."
- **Kriteria Penerimaan**:
  - Saat pengunjung mengirim formulir dengan email tidak valid, maka pesan error muncul di bawah kolom email dan pesan tidak tersimpan.
  - Saat pengunjung berhasil mengirim pesan, maka muncul pesan "Pesan Anda sudah terkirim." dan pesan tampil di `/admin/pesan`.
  - Saat satu alamat IP mengirim pesan keenam dalam 10 menit, maka sistem menolak pesan dan menampilkan pesan batas kirim.

### G. Tautan Media Sosial & Profil Profesional
- **Cara Kerja**:
  - Pemilik login, membuka `/admin/profil`, lalu mengisi nama, headline, bio, foto, dan tautan.
  - Beranda menampilkan nama, headline, bio, foto, dan ikon tautan di bagian Profil serta di footer.
  - Pengunjung menekan ikon tautan untuk membuka profil di tab baru.
- **Aturan Sistem**:
  - Nama wajib, maksimal 100 karakter. Headline wajib, maksimal 120 karakter. Bio opsional, maksimal 500 karakter.
  - Foto opsional, format JPG, PNG, atau WEBP, maksimal 2 MB.
  - Setiap platform (LinkedIn, GitHub, Instagram, Behance, Dribbble, Website) hanya boleh satu tautan. Tautan wajib berawalan https://.
  - Tautan yang kosong tidak ditampilkan.
- **Kriteria Penerimaan**:
  - Saat pemilik mengisi tautan GitHub tanpa https://, maka formulir menampilkan pesan error dan data tidak tersimpan.
  - Saat pemilik mengosongkan tautan Instagram lalu menyimpan, maka ikon Instagram tidak tampil di beranda dan footer.
  - Saat pemilik mengisi nama dan headline, maka judul halaman beranda memakai nama dan headline tersebut pada muat ulang berikutnya.

### H. Login Admin & Panel Kelola Konten
- **Cara Kerja**:
  - Pemilik membuka `/masuk`, mengisi email dan kata sandi, lalu menekan "Masuk".
  - Jika berhasil, pemilik diarahkan ke `/admin/profil`. Jika gagal, sistem menampilkan pesan error umum.
  - Menu "Keluar" di sidebar mengakhiri sesi dan mengarahkan ke `/masuk`.
  - Akun admin dibuat satu kali melalui perintah seed dari variabel lingkungan. Tidak ada halaman daftar akun.
- **Aturan Sistem**:
  - Semua halaman `/admin/*` dan seluruh aksi ubah data hanya bisa dijalankan jika sesi admin valid.
  - Login gagal lebih dari 5 kali dalam 15 menit membuat akun terkunci sementara selama 15 menit.
  - Pesan error login selalu sama, "Email atau kata sandi salah", tanpa menunjukkan mana yang salah.
- **Kriteria Penerimaan**:
  - Saat pengunjung membuka `/admin/proyek` tanpa login, maka sistem mengarahkan ke `/masuk`.
  - Saat pemilik memasukkan kata sandi salah, maka muncul "Email atau kata sandi salah" dan halaman tetap di `/masuk`.
  - Saat pemilik menekan "Keluar", maka sesi berakhir dan membuka `/admin/profil` kembali mengarahkan ke `/masuk`.

---

## 7. Alur Navigasi & Arsitektur Layout

### Arsitektur Layout (Persisten)
- **Layout Publik**: Header sticky berisi nama pemilik di kiri, navigasi anchor (Pendidikan, Pengalaman, Proyek, Kontak) di tengah atau kanan, dan tombol "Unduh CV (PDF)" di kanan. Pada mobile, navigasi menjadi menu tombol. Footer berisi nama pemilik, ikon tautan profesional, dan teks hak cipta dengan tahun berjalan.
- **Layout Admin**: Sidebar kiri berisi menu Profil & Tautan, Pendidikan, Pengalaman, Proyek, CV, Pesan Masuk, dan Keluar. Area konten kanan berisi judul halaman dan formulir atau daftar. Pada mobile, sidebar tampil sebagai panel yang bisa dibuka dan ditutup.
- **Halaman Login**: Tanpa header dan sidebar, hanya kartu formulir di tengah layar.

### Bagan Alur (Flowchart)
```mermaid
flowchart TD
    A[Pengunjung] --> B[Beranda]
    B --> C[Lihat Proyek Terbaru]
    C --> D[Detail Proyek]
    B --> E[Unduh CV PDF]
    B --> F[Kirim Formulir Kontak]
    G[Pemilik] --> H[Halaman Masuk]
    H --> I[Panel Admin]
    I --> J[Kelola Profil, Pendidikan, Pengalaman, Proyek, CV, Pesan]
```

---

## 8. Kebutuhan Non-Fungsional (SEO, Keamanan, & Performa)
- **SEO**:
  - Beranda: title dan meta description memakai nama dan headline pemilik, misalnya title "Rizky Ramadhani | UI/UX Designer" dan description dari bio singkat.
  - Detail proyek: title memakai judul proyek dan nama pemilik, misalnya "Redesain Website Toko Kopi Lentera | Rizky Ramadhani". Meta description memakai ringkasan proyek.
  - Open Graph untuk beranda dan detail proyek, dengan gambar sampul sebagai gambar bagikan.
  - Halaman admin dan halaman login diberi `noindex`.
- **Keamanan**:
  - Validasi semua input di sisi server dengan skema yang sama dengan sisi browser.
  - Pemeriksaan sesi admin dilakukan di server pada setiap halaman admin dan setiap aksi ubah data.
  - Unggahan file diperiksa jenis dan ukurannya di server, bukan hanya di browser.
  - Isi pesan kontak dibersihkan dari markup HTML sebelum ditampilkan di panel admin.
  - Kredensial Bunny dan kunci sesi hanya ada di variabel lingkungan server.
- **Larangan Keamanan Palsu**:
  - Jangan memeriksa hak akses hanya di browser. Pemeriksaan sesi wajib di server dan di setiap aksi tulis.
  - Jangan menaruh kunci rahasia (Bunny access key, BETTER_AUTH_SECRET, DATABASE_URL) di kode frontend atau repo. Gunakan variabel lingkungan dan `.env` masuk `.gitignore`.
  - Jangan membuka pendaftaran akun. Akun admin hanya dibuat dari perintah seed.
  - Jangan menyimpan kata sandi dalam teks biasa atau hash cepat. Gunakan hash bawaan Better Auth (scrypt atau bcrypt).
  - Jangan membuka formulir kontak tanpa batas. Terapkan rate limit dan batas panjang input.
  - Jangan menulis klaim "anti-spam sempurna" atau "tidak bisa dibobol". Perlindungan yang ada hanya honeypot dan batas kirim per IP.
- **Aksesibilitas**:
  - Kontras teks minimal WCAG AA (4.5:1 untuk teks normal). Teks putih di atas #92400E sudah memenuhi.
  - Setiap input punya label yang terhubung. Pesan error terhubung ke input dengan `aria-describedby`.
  - Navigasi keyboard dengan fokus terlihat (cincin 2px warna 800) di semua tombol dan link.
  - Alt text bermakna untuk setiap gambar konten dan foto profil.
- **Performa**:
  - Gambar memakai komponen gambar Next.js dengan lebar dan tinggi eksplisit, format WEBP atau AVIF, dan lazy loading di luar area awal.
  - Data publik di beranda dan detail proyek memakai cache dan dibersihkan (revalidate) setiap kali pemilik menyimpan perubahan.
  - Formulir dan dialog konfirmasi dimuat hanya di halaman yang memakainya.
- **Risiko & Perlindungan Data**:
  - Pesan kontak berisi nama dan email pengunjung. Data ini hanya tampil di panel admin yang dilindungi login.
  - Alamat IP tidak disimpan mentah. Sistem menyimpan hash IP dengan garam dari variabel lingkungan untuk keperluan batas kirim.
  - CV dan foto tersimpan di CDN publik. Ini sesuai pilihan user karena CV memang ditujukan untuk diunduh publik. Risiko yang tersisa: file yang sudah diunduh tidak bisa ditarik kembali, dan pemilik harus memastikan isi CV aman untuk dibagikan.

---

## 9. Panduan Bahasa, Copywriting, & Data Dummy
- **Gaya Bahasa**: Profesional, hangat, dan lugas. Memakai kata "saya" untuk teks profil pemilik dan "Anda" untuk teks ke pengunjung. Tidak memakai bahasa promosi berlebihan.
- **Larangan Copywriting**:
  - Jangan memakai kata pengisi seperti "Revolusioner", "Seamless", "Unlock", "Elevate", atau "Tingkatkan produktivitas Anda". Gunakan kata kerja konkret dan hasil spesifik.
  - Jangan memakai em-dash atau en-dash di teks UI. Gunakan tanda hubung biasa, koma, titik dua, atau kalimat baru.
  - Jangan memakai Lorem Ipsum, nama generik seperti "John Doe", atau avatar inisial.
  - Jangan menulis angka statistik karangan seperti "10k+ klien" atau "99% puas". Tampilkan hanya data nyata yang diisi pemilik.
  - Jangan menulis testimoni karangan atau logo "Dipercaya oleh" tanpa kerja sama nyata.
  - Jangan memakai kata "Selamat datang" atau "Halo, pengunjung" di judul beranda.
- **Contoh Teks Kunci**:
  - Judul beranda (dari data profil): "Rizky Ramadhani" dengan headline "UI/UX Designer untuk produk digital yang sederhana dipakai".
  - Tombol utama: "Unduh CV (PDF)".
  - Tombol proyek: "Lihat Proyek".
  - Tombol formulir: "Kirim Pesan".
  - Pesan kosong pendidikan: "Belum ada riwayat pendidikan yang ditampilkan."
  - Pesan kosong proyek: "Belum ada proyek yang ditampilkan."
  - Pesan error gambar: "Gambar harus berformat JPG, PNG, atau WEBP dengan ukuran maksimal 2 MB."
  - Pesan error CV: "Hanya file PDF yang bisa diunggah. Ukuran maksimal 5 MB."
  - Pesan sukses kontak: "Pesan Anda sudah terkirim."
  - Pesan error kontak: "Pesan belum terkirim. Periksa koneksi lalu coba lagi."
  - Pesan error login: "Email atau kata sandi salah."
- **Instruksi Data Dummy**: JANGAN PERNAH MENGGUNAKAN "Lorem Ipsum". Selalu gunakan data dummy berbahasa Indonesia yang relevan dengan konteks aplikasi.
  - Profil: nama "Rizky Ramadhani", headline "UI/UX Designer untuk produk digital yang sederhana dipakai", bio contoh dua kalimat tentang pengalaman tiga tahun di bidang produk digital.
  - Pendidikan: "Universitas Brawijaya", jenjang "D4/S1", jurusan "Desain Komunikasi Visual", tahun 2016 s.d. 2020.
  - Pengalaman: jabatan "UI/UX Designer", perusahaan "CV Kreasi Nusantara", Januari 2021 s.d. Desember 2023.
  - Proyek: judul "Redesain Website Toko Kopi Lentera", tanggal Maret 2024, ringkasan "Redesain katalog dan pemesanan daring untuk toko kopi lokal di Malang."

---

## 10. Fondasi Teknis (Untuk Tim Pengembang / Programmer & AI)
- **Bahasa & Framework**: Next.js App Router (versi stabil terbaru) dengan TypeScript. Server Actions untuk operasi tulis data dan Server Components untuk membaca data. Pilihan stack ini sesuai Standard Eduwebmu Stack dari user.
- **Tampilan Antarmuka (UI)**: Tailwind CSS dengan token warna dari Bab 4 dan shadcn/ui. Ikon dari Lucide React. Komponen yang dipakai: Button, Input, Textarea, Label, Form, Table, Dialog (konfirmasi hapus), Select (jenjang), Sheet (sidebar mobile), dan Alert (pesan error).
- **Autentikasi**: Better Auth dengan metode email dan kata sandi. Pendaftaran dimatikan (`disableSignUp: true`). Akun admin dibuat dengan skrip seed. Sesi memakai cookie httpOnly. Rate limit login bawaan Better Auth dibuat sesuai Bab 6.H.
- **Database**: PostgreSQL dengan Drizzle ORM. Koneksi memakai driver `postgres` (postgres.js).

### Keputusan Teknis
- Validasi memakai Zod dengan skema bersama untuk browser dan server. Alasan: aturan di Bab 6 hanya ditulis sekali dan dipakai dua sisi.
- Penyimpanan file memakai Bunny Storage (upload lewat HTTP API dari server) dan dikirim lewat Bunny CDN (pull zone). Alasan: sesuai pilihan user dan gratis dalam kebutuhan kecil.
- Bunny Stream tidak dipakai untuk fitur apa pun karena cakupan tidak memuat video. Lihat Bab 2 Pertanyaan Terbuka.
- Upload gambar dan CV dibuat sebagai satu fungsi helper di server dengan pemeriksaan MIME type dan ukuran. Alasan: menghindari dua salinan logika.
- Batas kirim formulir memakai hitungan baris di tabel `pesan_kontak` berdasarkan `ip_hash` dalam 10 menit terakhir. Alasan: aplikasi berjalan di serverless, sehingga penyimpanan di memori tidak andal.
- Honeypot memakai kolom tersembunyi bernama `website`. Alasan: perlindungan sederhana tanpa layanan pihak ketiga.
- Hash IP memakai SHA-256 dengan garam dari `CONTACT_IP_SALT`. Alasan: IP tidak disimpan mentah.
- Gambar memakai komponen Next.js dengan `remotePatterns` untuk host CDN Bunny. Alasan: optimasi gambar bawaan.
- Font memakai Inter lewat `next/font`. Alasan: satu keluarga font, tanpa permintaan jaringan tambahan.
- Hosting aplikasi di Vercel paket gratis dan database PostgreSQL terkelola paket gratis (contoh Neon). Alasan: cukup untuk trafik portofolio pribadi (asumsi).
- Setelah mutasi data, cache beranda dan detail proyek dibersihkan dengan `revalidatePath`. Alasan: data publik selalu sesuai terbaru tanpa rebuild.

### Struktur Skema Database Nyata
```typescript
// src/db/schema.ts
import {
  pgTable,
  pgEnum,
  serial,
  integer,
  varchar,
  text,
  boolean,
  date,
  timestamp,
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

// Tabel user, session, account, dan verification dibuat oleh Better Auth CLI.
// Jalankan generate Better Auth sesuai dokumentasi resmi, lalu sertakan hasilnya di schema.
export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Baris tunggal. Nilai id selalu 1 dan diatur oleh aplikasi.
export const profil = pgTable("profil", {
  id: integer("id").primaryKey().default(1),
  nama: varchar("nama", { length: 100 }).notNull(),
  headline: varchar("headline", { length: 120 }).notNull(),
  bio: varchar("bio", { length: 500 }),
  fotoUrl: text("foto_url"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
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
  tahunMulai: integer("tahun_mulai").notNull(),
  tahunSelesai: integer("tahun_selesai"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const pengalaman = pgTable("pengalaman", {
  id: serial("id").primaryKey(),
  jabatan: varchar("jabatan", { length: 120 }).notNull(),
  perusahaan: varchar("perusahaan", { length: 120 }).notNull(),
  tanggalMulai: date("tanggal_mulai").notNull(),
  tanggalSelesai: date("tanggal_selesai"),
  deskripsi: varchar("deskripsi", { length: 1000 }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const proyek = pgTable("proyek", {
  id: serial("id").primaryKey(),
  judul: varchar("judul", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  ringkasan: varchar("ringkasan", { length: 160 }).notNull(),
  deskripsi: varchar("deskripsi", { length: 5000 }).notNull(),
  gambarUrl: text("gambar_url").notNull(),
  tanggalProyek: date("tanggal_proyek").notNull(),
  tautanProyek: text("tautan_proyek"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Baris tunggal. Nilai id selalu 1. Baris belum ada berarti CV belum tersedia.
export const cv = pgTable("cv", {
  id: integer("id").primaryKey().default(1),
  fileUrl: text("file_url").notNull(),
  namaFile: varchar("nama_file", { length: 255 }).notNull(),
  ukuranByte: integer("ukuran_byte").notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const pesanKontak = pgTable("pesan_kontak", {
  id: serial("id").primaryKey(),
  nama: varchar("nama", { length: 100 }).notNull(),
  email: varchar("email", { length: 150 }).notNull(),
  pesan: varchar("pesan", { length: 2000 }).notNull(),
  ipHash: varchar("ip_hash", { length: 64 }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
```

### Variabel Lingkungan (`.env.example`)
```env
# Database
DATABASE_URL=

# Better Auth
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000

# Situs
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Akun admin awal (hanya dipakai skrip seed, boleh dihapus setelah seed)
ADMIN_EMAIL=
ADMIN_PASSWORD=

# Bunny Storage dan CDN
BUNNY_STORAGE_ZONE=
BUNNY_STORAGE_ACCESS_KEY=
BUNNY_STORAGE_ENDPOINT=storage.bunnycdn.com
BUNNY_CDN_URL=

# Garam untuk hash IP pada batas kirim formulir kontak
CONTACT_IP_SALT=
```

### Panduan README
- Isi satu kalimat tentang apa aplikasinya, yaitu website portofolio pribadi dengan panel admin.
- Isi screenshot asli dari beranda, detail proyek, dan panel admin yang sudah berjalan.
- Isi fitur utama sesuai daftar Bab 2 Yang Dikerjakan, tanpa tambahan.
- Isi cara menjalankan lokal dalam 3 s.d. 5 langkah: instal dependensi, isi `.env` dari `.env.example`, jalankan migrasi, jalankan seed admin, lalu jalankan server pengembangan.
- Isi daftar variabel lingkungan dari `.env.example` beserta fungsinya, tanpa nilai rahasia.
- Isi cara deploy ke Vercel dan cara mengatur variabel lingkungan di sana.
- Larangan: jangan memakai emoji di judul atau daftar, deretan badge, kalimat "Built with love", atau klaim "production-ready". Jangan mencantumkan fitur, perintah, atau screenshot yang tidak ada di proyek.

---

## 11. Tahapan Pengerjaan & Daftar Tugas

### Tahap 1: Fondasi Proyek, UI/UX, & Semua Halaman (Dummy Data)
*Tujuan: Membangun seluruh antarmuka visual secara lengkap dan responsif menggunakan data dummy sebelum menyentuh database.*
- [ ] **Task 1.1 (Foundations & Design System)**: Setup proyek Next.js App Router dengan TypeScript, Tailwind CSS, dan shadcn/ui. Tambahkan token warna cokelat #92400E beserta skala 50 s.d. 900 dan warna netral dari Bab 4, font Inter lewat `next/font`, serta komponen dasar Button, Input, Textarea, Label, Form, Table, Dialog, Select, Sheet, dan Alert.
- [ ] **Task 1.2 (Layout & Navigasi)**: Buat Layout Publik (header sticky dengan navigasi anchor Pendidikan, Pengalaman, Proyek, Kontak dan tombol "Unduh CV (PDF)", serta footer dengan ikon tautan dan hak cipta) dan Layout Admin (sidebar dengan menu Profil & Tautan, Pendidikan, Pengalaman, Proyek, CV, Pesan Masuk, Keluar; versi mobile memakai Sheet). Pastikan tombol, link, dan input memiliki state hover, focus, disabled, dan error.
- [ ] **Task 1.3 (Beranda `/`)**: Buat halaman beranda dengan bagian Profil (nama, headline, bio, foto placeholder, ikon tautan), Pendidikan (daftar dummy), Pengalaman Kerja (daftar dummy), Proyek Terbaru (6 kartu dummy dengan proyek pertama lebih besar), Unduh CV, dan Kontak (formulir dummy tanpa pengiriman). Sertakan tampilan kosong dan error untuk setiap bagian.
- [ ] **Task 1.4 (Detail Proyek `/proyek/[slug]`)**: Buat halaman detail dengan judul, tanggal, gambar sampul, ringkasan, deskripsi, tombol "Kunjungi Proyek" (tampil bila tautan ada), dan tombol "Kembali ke Beranda". Gunakan data dummy satu proyek.
- [ ] **Task 1.5 (Halaman Login `/masuk`)**: Buat formulir email dan kata sandi dengan label, pesan error, dan state loading. Belum ada logika autentikasi.
- [ ] **Task 1.6 (Halaman Admin Profil `/admin/profil`)**: Buat formulir nama, headline, bio, unggah foto (tampilan saja), dan input untuk enam platform tautan dengan validasi tampilan.
- [ ] **Task 1.7 (Halaman Admin Pendidikan `/admin/pendidikan` dan Pengalaman `/admin/pengalaman`)**: Buat daftar dummy dengan tabel, tombol tambah, dialog formulir tambah dan ubah, serta dialog konfirmasi hapus.
- [ ] **Task 1.8 (Halaman Admin Proyek `/admin/proyek`, `/admin/proyek/baru`, `/admin/proyek/[id]`)**: Buat daftar proyek dummy, formulir tambah dan ubah dengan kolom judul, ringkasan, deskripsi, gambar sampul (tampilan), tanggal proyek, tautan proyek, serta dialog konfirmasi hapus.
- [ ] **Task 1.9 (Halaman Admin CV `/admin/cv` dan Pesan `/admin/pesan`)**: Buat halaman unggah CV dengan tampilan nama file dan tanggal unggah dummy, serta daftar pesan dummy dari yang terbaru.
- [ ] **Task 1.10 (Responsif & State)**: Periksa semua halaman di Tahap 1 pada lebar mobile, tablet, dan desktop. Pastikan tidak ada teks Lorem Ipsum, em-dash, atau placeholder "Sedang dalam pengembangan".

### Tahap 2: Database, Autentikasi, & Logika Fitur
*Tujuan: Menghidupkan seluruh fitur dengan PostgreSQL, Drizzle ORM, dan Better Auth. Data dari Tahap 1 diganti dengan data dari database.*
- [ ] **Task 2.1 (Skema & Koneksi Database)**: Buat `src/db/schema.ts` sesuai Bab 10 (tabel profil, tautan_sosial, pendidikan, pengalaman, proyek, cv, pesan_kontak, dan enum jenjang serta platform). Buat koneksi ke `DATABASE_URL`, konfigurasi Drizzle, dan jalankan migrasi pertama.
- [ ] **Task 2.2 (Helper Unggah Bunny)**: Buat satu fungsi helper server untuk mengunggah file ke Bunny Storage memakai `BUNNY_STORAGE_ZONE`, `BUNNY_STORAGE_ACCESS_KEY`, dan `BUNNY_STORAGE_ENDPOINT`. Helper memeriksa MIME type dan ukuran sesuai Bab 6, lalu mengembalikan URL dari `BUNNY_CDN_URL`.
- [ ] **Task 2.3 (Better Auth & Akun Admin)**: Pasang Better Auth dengan metode email dan kata sandi, `disableSignUp: true`, dan rate limit login sesuai Bab 6.H. Buat skrip seed admin dari `ADMIN_EMAIL` dan `ADMIN_PASSWORD`. Pasang pemeriksaan sesi di server untuk semua `/admin/*`, lalu hubungkan `/masuk` dan tombol "Keluar".
- [ ] **Task 2.4 (Profil & Tautan Sosial)**: Hubungkan `/admin/profil` ke tabel profil dan tautan_sosial dengan validasi Bab 6.G. Simpan foto lewat helper Task 2.2. Tampilkan data di bagian Profil beranda dan footer.
- [ ] **Task 2.5 (Pendidikan)**: Hubungkan `/admin/pendidikan` ke tabel pendidikan dengan operasi tambah, ubah, dan hapus. Terapkan validasi tahun dan urutan tampil dari Bab 6.A. Tampilkan daftar di beranda.
- [ ] **Task 2.6 (Pengalaman Kerja)**: Hubungkan `/admin/pengalaman` ke tabel pengalaman dengan operasi tambah, ubah, dan hapus. Terapkan validasi tanggal dan format bulan Indonesia dari Bab 6.B. Tampilkan daftar di beranda.
- [ ] **Task 2.7 (Proyek & Slug)**: Hubungkan `/admin/proyek`, `/admin/proyek/baru`, dan `/admin/proyek/[id]` ke tabel proyek. Buat slug otomatis dengan penanganan slug ganda. Terapkan validasi dari Bab 6.C dan 6.D, termasuk unggah gambar sampul lewat helper Task 2.2.
- [ ] **Task 2.8 (Showcase & Detail Publik)**: Ambil data proyek di beranda dengan batas 6 terbaru berdasarkan `tanggal_proyek`. Buat `/proyek/[slug]` yang mengembalikan halaman tidak ditemukan untuk slug di luar 6 terbaru. Pasang metadata SEO dan Open Graph sesuai Bab 8. Tambahkan revalidasi cache setelah setiap mutasi.
- [ ] **Task 2.9 (Unduh CV)**: Hubungkan `/admin/cv` ke tabel cv dengan unggah PDF lewat helper Task 2.2, yang menggantikan CV lama. Tombol unduh di beranda mengarah ke `file_url`, dan tampil nonaktif jika baris cv belum ada.
- [ ] **Task 2.10 (Formulir Kontak & Pesan Masuk)**: Hubungkan formulir kontak di beranda ke Server Action yang memvalidasi input, memeriksa honeypot `website`, menghitung `ip_hash` dalam 10 menit terakhir, lalu menyimpan ke tabel pesan_kontak. Hubungkan `/admin/pesan` untuk menampilkan daftar pesan dari yang terbaru.

### Tahap 3: Integrasi CDN, Uji, & Deploy
*Tujuan: Memastikan integrasi Bunny berjalan dari unggah sampai tampil di publik, menguji seluruh alur, lalu merilis aplikasi.*
- [ ] **Task 3.1 (Integrasi Bunny CDN)**: Hubungkan pull zone Bunny ke `BUNNY_CDN_URL`, isi `remotePatterns` pada konfigurasi gambar Next.js dengan host CDN tersebut, lalu uji unggah gambar proyek, foto profil, dan CV dari panel admin sampai tampil atau dapat diunduh di halaman publik.
- [ ] **Task 3.2 (Uji Alur & Perbaikan)**: Uji setiap fitur di Bab 2 Yang Dikerjakan satu per satu: riwayat pendidikan, pengalaman kerja, showcase 6 proyek, detail proyek, unduh CV, formulir kontak termasuk batas kirim, tautan profil, dan login admin termasuk pengunci sementara. Perbaiki error dan tampilan responsif.
- [ ] **Task 3.3 (Bersih-bersih Kode)**: Hapus TODO, kode mati, console.log debug, data dummy dari Tahap 1, dan mock yang tidak dipakai. Pastikan tidak ada kunci rahasia di kode. Jalankan lint dan typecheck. Pastikan tidak ada tipe `any` tanpa pengecekan.
- [ ] **Task 3.4 (README)**: Tulis README.md sesuai Panduan README di Bab 10: apa aplikasinya, screenshot asli, fitur utama, cara menjalankan lokal, daftar variabel lingkungan, dan cara deploy.
- [ ] **Task 3.5 (Build & Deploy)**: Jalankan build production, jalankan migrasi dan seed admin di database produksi, atur variabel lingkungan di Vercel, lalu deploy dan periksa beranda, detail proyek, unduh CV, formulir kontak, dan login admin di URL produksi.

---

## 12. Master Starter Prompt (Siap Coding untuk AI Agent)
*Salin prompt di bawah ini ke AI coding assistant (Claude Code atau Cursor) untuk memulai pengerjaan:*
```markdown
Halo! Kamu berperan sebagai Senior Fullstack Architect dan Lead Developer.
Saya ingin membangun aplikasi "Portofolio Personal" berdasarkan dokumen PRD ini.

Silakan baca file @PRD.md

ATURAN EKSEKUSI (WAJIB DIPATUHI):
1. Mode eksekusi kita adalah BERTAHAP PER FASE. Kerjakan SATU FASE PENUH dalam satu putaran kerja, misalnya seluruh Tahap 1 (Task 1.1 sampai 1.10) sampai selesai, baru berhenti.
2. Setelah satu fase selesai, laporkan ringkasan hasilnya: file apa saja yang dibuat, halaman apa saja yang sudah berjalan, dan hal apa yang masih perlu dicek saya. Lalu BERHENTI dan TUNGGU instruksi konfirmasi saya sebelum memulai fase berikutnya.
3. Jangan membuat halaman placeholder atau tulisan "Sedang dalam pengembangan". Setiap halaman di Bab 3 harus lengkap dengan data dummy di Tahap 1 dan fungsi nyata di Tahap 2 dan 3.
4. Patuhi Tech Stack (Next.js App Router, Better Auth, PostgreSQL + Drizzle ORM, Bunny Storage dan CDN, Tailwind CSS, shadcn/ui), skema database di Bab 10, Pedoman UI/UX (Bab 4) dengan warna primer #92400E dan teks putih di atasnya, Keamanan dan Larangan Keamanan Palsu (Bab 8), Panduan Copywriting (Bab 9), serta Larangan Kode dan Panduan README (Bab 10).
5. Jangan menambah fitur di luar Bab 2 "Yang Dikerjakan". Jangan membuat pendaftaran pengguna atau login pengunjung.

Jika kamu sudah membaca dan memahami PRD, berikan ringkasan singkat pemahamanmu, lalu tanyakan kesiapan saya untuk mulai mengerjakan Fase 1 (Tahap 1: UI/UX dan Semua Halaman dengan Data Dummy).
```

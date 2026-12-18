# 05 — Database, Authentication, Role Management & Progress System

## 1. Filosofi Akses: *Landing Page Publik* + *Auth-Required* untuk Belajar (Tanpa Guest Mode)
Untuk memberikan pengalaman pertama yang ramah sekaligus memastikan setiap pengguna memiliki catatan progres, nilai kuis, kode tersimpan, dan **Daily Streak** yang utuh:
- **Halaman Pertama (`/`) adalah Public Landing Page:** Memperkenalkan LearnPy Lab dan peta 8 fase kurikulum secara menarik, dengan tombol menuju halaman terpisah **`/login`** dan **`/register`** (bukan langsung menimpa `/` dengan form login).
- **Tidak Ada Guest Mode di Area Belajar:** Seluruh halaman aplikasi (`/dashboard`, `/roadmap`, `/learn/[slug]`, `/playground`, `/profile`, `/admin/users`) **wajib login terlebih dahulu**. Pengguna yang belum masuk otomatis diarahkan ke `/login`.
- **Redirect Otomatis Setelah Login:**
  - `role === "admin"` → `/admin/users` (juga bebas mengakses `/dashboard`).
  - `role === "user"` → `/dashboard`.
- **Registrasi Ringan Tanpa Email:** Pengguna mendaftar di `/register` hanya menggunakan **`username`**, **`display_name`**, dan **`password`** (tanpa verifikasi email). Lupa password ditangani di halaman terpisah **`/recover`** via **Recovery Code**. Semua progres langsung tersimpan ke database **PostgreSQL / Neon**.

---

## 2. Role & User Management (`admin` & `user`)

Aplikasi memiliki **2 Role** yang dikelola secara ketat di sisi server:

### A. Role `admin` (Hanya 1 Akun, Dibuat via Seeder)
- Akun admin **tidak dapat didaftarkan lewat halaman Register**.
- Hanya ada **1 akun admin** yang dibuat melalui script **Database Seeder** (`npm run db:seed`) dengan kredensial default:
  - **Username:** `admin`
  - **Display Name:** `Administrator`
  - **Password Default:** `Admin123!` *(wajib disimpan dalam bentuk hash `bcryptjs` di database)*
  - **Role:** `admin`
- **Hak Akses Khusus Admin (Admin User Management Panel):**
  1. **Daftar Pengguna:** Melihat seluruh user yang terdaftar (`username`, `display_name`, `role`, status `Active/Inactive`, `total_xp`, `last_active_date`, `created_at`) dengan fitur pencarian & filter status.
  2. **Toggle Active / Inactive:** Mengaktifkan atau menonaktifkan akun user. Akun dengan status `Inactive` (`is_active = false`) langsung ditolak saat mencoba login dan sesinya tidak berlaku. *(Akun `admin` sendiri tidak boleh dinonaktifkan oleh dirinya sendiri).*
  3. **Admin Reset Password:** Mereset password user yang lupa password (dan kehilangan recovery code). Admin menginputkan password baru (atau generate password sementara) untuk user tersebut agar user bisa login kembali.

### B. Role `user` (Pendaftaran Mandiri)
- Registrasi hanya meminta **3 input**:
  1. `username` (unik, huruf kecil/angka/underscore, tanpa spasi)
  2. `display_name` (nama tampilan bebas)
  3. `password` (minimal 6–8 karakter)
- **Hardcoded Role:** Di API registrasi backend, field `role` **selalu di-hardcode `"user"`** (mengabaikan field role apa pun dari request client).
- Akun baru otomatis berstatus `is_active = true`.

---

## 3. Alur Registrasi & Lupa Password (*Recovery Code*)
Karena aplikasi berjalan 100% gratis tanpa server SMTP/email, fitur lupa password ditangani menggunakan **Recovery Code**:

### A. Saat Registrasi Berhasil
1. Backend membuat akun dengan role `"user"` dan menghasilkan **Recovery Code** acak yang mudah dibaca (contoh format: `LPY-XXXX-XXXX-XXXX`).
2. Recovery Code disimpan ke database dalam bentuk **hash** (`recovery_code_hash`) agar tetap aman jika database bocor.
3. Frontend menampilkan modal/layar khusus **"Simpan Recovery Code Kamu"** tepat setelah registrasi selesai:
   - Menampilkan Recovery Code secara jelas dengan tombol **Copy (Salin)**.
   - Menampilkan peringatan tegas bahwa kode ini **hanya ditampilkan satu kali** dan wajib disimpan untuk mereset password jika suatu saat lupa.
   - Checkbox konfirmasi *"Saya sudah menyalin dan menyimpan Recovery Code ini"* sebelum menutup modal dan masuk ke aplikasi.

### B. Alur Lupa Password (*Forgot Password*)
1. Pengguna membuka tab/halaman **Lupa Password**.
2. Pengguna mengisi: `username`, `recovery_code`, dan `password_baru`.
3. Backend memverifikasi:
   - Username ditemukan & status akun `is_active = true`.
   - `recovery_code` cocok dengan `recovery_code_hash` di database.
4. Jika valid:
   - `password_hash` diperbarui dengan password baru.
   - Sistem menghasilkan **Recovery Code baru** (rotasi kode agar kode lama tidak bisa dipakai ulang) dan menampilkannya kembali satu kali kepada pengguna untuk disalin.
5. **Fallback jika Recovery Code juga hilang:** Pengguna cukup menghubungi **Admin**, lalu Admin mereset password pengguna tersebut dari **Admin User Management Panel**.

---

## 4. Autentikasi (100% Free & Open-Source)
- Menggunakan session cookie HTTP-only bertanda tangan HMAC (atau Better Auth / Auth.js) dengan hashing password & recovery code via `bcryptjs`, langsung terhubung ke Neon PostgreSQL via Drizzle ORM.
- Payload sesi menyimpan `userId`, `username`, `displayName`, dan `role`.
- Middleware/API memeriksa `is_active` untuk memastikan user yang dinonaktifkan admin langsung terblokir, serta memeriksa `role === "admin"` untuk seluruh endpoint `/api/admin/*`.

---

## 5. Skema Database (Neon PostgreSQL + Drizzle ORM)
Dirancang ramping agar tetap jauh di bawah batas *free tier* Neon (0.5 GB storage, compute serverless):

### Tabel Utama
1. **`users`**
   - `id` (UUID, PK)
   - `username` (text, unique, not null)
   - `display_name` (text, not null)
   - `password_hash` (text, not null)
   - `recovery_code_hash` (text, nullable — terisi untuk user)
   - `role` (text, default `"user"`, not null — nilai: `"admin"` | `"user"`)
   - `is_active` (boolean, default `true`, not null)
   - `preferred_theme` (`"light"` | `"dark"`, default `"light"`)
   - `total_xp` (integer, default `0`)
   - `streak_intensity` (text, default `"regular"` — nilai: `"casual"` | `"regular"` | `"focused"` | `"intense"`)
   - `daily_xp_goal` (integer, default `60` — mengikuti pilihan intensitas: `30` / `60` / `120` / `200`)
   - `today_xp` (integer, default `0` — reset otomatis saat berganti tanggal)
   - `current_streak` (integer, default `0`)
   - `longest_streak` (integer, default `0`)
   - `last_active_date` (date)
   - `last_streak_date` (date — tanggal terakhir target harian terpenuhi)
   - `created_at` (timestamp)
   - `updated_at` (timestamp)

2. **`lesson_progress`**
   - `id` (UUID, PK)
   - `user_id` (FK → `users.id`, cascade delete)
   - `phase_id` (text, misal `phase-0`)
   - `lesson_slug` (text, misal `0-1-instruksi-berurutan`)
   - `material_read` (boolean, default `false` — menandai Tahap 1 Baca Materi selesai)
   - `quiz_passed` (boolean, default `false` — menandai Tahap 2 Kuis Pilihan Ganda lulus)
   - `quiz_score` (integer, default `0` — skor kuis terbaik dalam persen)
   - `status` (`not_started` | `reading` | `quiz` | `practicing` | `completed`)
   - `hints_used` (integer, default `0`)
   - `completed_at` (timestamp, nullable)
   - *Unique Index:* `(user_id, lesson_slug)`

3. **`saved_workspaces`**
   - `id` (UUID, PK)
   - `user_id` (FK → `users.id`, cascade delete)
   - `lesson_slug` (text, atau `sandbox-<id>` untuk Free Playground)
   - `workspace_type` (`blockly_xml` | `flowchart_json` | `python_code`)
   - `content` (text)
   - `updated_at` (timestamp)

4. **`user_badges`**
   - `id` (UUID, PK)
   - `user_id` (FK → `users.id`, cascade delete)
   - `badge_code` (text)
   - `earned_at` (timestamp)

5. **`user_notes`** *(Opsional — Catatan Pribadi)*
   - `id` (UUID, PK)
   - `user_id` (FK → `users.id`, cascade delete)
   - `lesson_slug` (text)
   - `note_markdown` (text)
   - `updated_at` (timestamp)

---

## 6. Strategi Sinkronisasi Hemat Resource
- **Debounced Auto-Save:** Perubahan kode/blok disimpan langsung ke `localStorage` setiap 1 detik, namun hanya dikirim ke API Neon DB saat user menekan **Run**, menyelesaikan misi, atau setelah jeda mengetik 5 detik (*debounce*) untuk menghemat *compute hours* Neon Free Tier.
- **Konten Kurikulum Statis:** Materi pelajaran, soal, dan *test case* disimpan sebagai file terstruktur di dalam codebase (bukan di database), sehingga pemuatan materi instan (CDN Vercel) dan tidak membebani koneksi database.

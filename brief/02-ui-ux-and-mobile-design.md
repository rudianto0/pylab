# 02 — UI/UX, Color System & Mobile-Responsive Design

Mengadopsi prinsip **Ergonomic Focus UI ("Nordic Calm")** yang bersih, ramah di mata untuk sesi baca & coding 30–60 menit, terverifikasi kontras **WCAG 2.1 AA/AAA**, dengan struktur navigasi terpisah yang jelas antara **Landing Page**, **Halaman Auth**, **Dashboard Bento**, dan **Focus Mode Lab**.

---

## 1. Sistem Desain & Komposisi Warna (*Nordic Calm — Light Mode Default*)

### A. Prinsip Ergonomi Visual (Aturan 70-20-10)
- **Anti-Glare & Anti-Halation:** Kanvas utama memakai **Cool Alabaster (`#F4F6F9`)** yang sejuk (bukan putih menyilaukan penuh) dan teks utama **Deep Slate (`#1E293B`)** (bukan hitam murni `#000000`) agar mata tidak cepat lelah saat membaca materi panjang maupun kode Python.
- **Harmoni Analogous Cool Slate-Blue:** Seluruh warna utama (`brand`, `sky`, `ai`) berada dalam satu keluarga spektrum biru-slate yang tenang.
- **Single Reward Accent:** Aksen hangat **Muted Honey Amber (`#C27803`)** hanya dipakai terbatas pada elemen *reward* kecil (Daily Streak, XP pill, Badge Fase) — tidak pernah sebagai blok latar besar.
- **Color-Blind Safe:** Status benar (`success`) dan salah (`coral`) selalu dipasangkan dengan ikon eksplisit (`CheckCircle2` / `XCircle`) dan label teks.
- **Tombol Soft-Lift Tactile:** Menggunakan `rounded-xl`, border tipis presisi, *hover lift* halus, dan `active:scale-[0.98]` (bukan tombol 3D plastik berat).

### B. Palet Warna Light Mode (Default — Terverifikasi WCAG 2.1)

| Token | Nama Warna | Kode Hex (Utama / Hover / Tint) | Kontras WCAG | Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| **`brand`** | **Nordic Cobalt** | `#3B5BDB` / `#364FC7` / `#EDF2FF` | **5.67:1 (AA+)** | Aksi utama, tombol Lanjut/Run/Cek, tab aktif, progress bar, node selesai. |
| **`sky`** | **Calm Slate Blue** | `#2B6CB0` / `#2C5282` / `#EBF4FF` | **5.42:1 (AA+)** | Mode blok/visual, tombol sekunder, kartu info & analogi. |
| **`ai`** | **Muted Slate Indigo** | `#4C51BF` / `#434190` / `#EEF0FF` | **6.49:1 (AA+)** | Identitas khusus modul AI, Machine Learning, & Deep Learning Lab. |
| **`gold`** | **Muted Honey Amber** | `#C27803` / `#9A5B04` (teks) / `#FEF7E6` | **5.08:1 (AA)** | Khusus reward kecil: Daily Streak, XP pill, lencana fase, rekor streak. |
| **`success`** | **Calm Forest Sage** | `#1E7E5A` / `#166547` / `#ECFDF5` | **5.02:1 (AA)** | Jawaban kuis benar, test case lulus, status user aktif di `/admin` (+ ikon ✓). |
| **`coral`** | **Soft Terracotta Rose** | `#C53030` / `#9B2C2C` / `#FFF5F5` | **5.47:1 (AA+)** | Jawaban kuis salah, error Python ramah, nonaktifkan user (+ ikon ✕). |
| **`ink` / `muted`** | **Deep Slate / Cool Slate** | `#1E293B` / `#526075` | **14.63:1 (AAA)** | Teks utama dan teks sekunder di atas `#FFFFFF` & `#F4F6F9`. |
| **`locked`** | **Mist Slate** | `#E2E8F0` (teks `#94A3B8`) | — | Fase/modul/tahap terkunci (ikon gembok 🔒) & state *disabled*. |
| **`canvas` / `surface`** | **Cool Alabaster / Crisp White** | `#F4F6F9` / `#FFFFFF` (border `#E2E8F0`) | — | Latar halaman rendah-silau dan permukaan kartu modular bersih. |

### C. Mode Gelap Opsional (*Night Study Toggle* di `localStorage`)
Tersedia toggle **Terang / Gelap** di Navbar & halaman Profil untuk belajar di ruangan redup:
- `canvas`: `#0F141E` | `surface`: `#171E2C` | `border`: `#263043`
- `ink`: `#E2E8F0` (AAA 13.54:1) | `muted`: `#94A3B8` (AA+ 6.51:1)
- `brand` (Dark): `#748FFC` (teks `#0F141E`, 6.21:1)
- `gold` / `success` / `coral` (Dark): `#F59E0B` / `#34D399` / `#F87171` (untuk teks/ikon/border tipis di atas tint `bg-*/15`).

### D. Tipografi & Ergonomi Bacaan Panjang
- **Heading & Angka Skor:** `Plus Jakarta Sans` (SemiBold / Bold).
- **Body & Materi Bacaan (Tahap 1):** `Inter` ukuran **`16px`–`17px`**, *line-height* lega **`1.6` (`leading-[1.6]`)**, dan batas lebar paragraf **`max-w-[65ch]`** agar nyaman dibaca seperti buku/artikel modern.
- **Kode Python, Output & Recovery Code:** `JetBrains Mono` (`ui-monospace`).

---

## 2. Arsitektur Halaman & Route Groups

Halaman pertama (`/`) **bukan** langsung form login/register, melainkan **Public Landing Page** yang memperkenalkan aplikasi dengan ramah. Seluruh halaman belajar tetap terproteksi (*tanpa Guest Mode*):

### A. Public Landing Page (`/`)
- Halaman pembuka bersih di atas kanvas Cool Alabaster (`#F4F6F9`):
  - **Navbar Publik:** Logo LearnPy Lab + tombol **"Masuk"** (`/login`) & **"Daftar Gratis"** (`/register`).
  - **Hero Section:** Penjelasan singkat LearnPy Lab, 3 pilar (*Baca Materi → Kuis → Praktik Visual & Python*), pratinjau visual blok/AI, serta tombol CTA **"Mulai Belajar Sekarang"** (`/register`) dan **"Sudah Punya Akun"** (`/login`).
  - **Pratinjau 8 Fase Kurikulum:** Kartu Bento ringkas dari Fase 0 (Logika Non-IT) hingga Fase 7 (Deep Learning).
  - *(Jika pengguna sudah login dan membuka `/`, dapat langsung diarahkan ke `/dashboard` atau menampilkan tombol "Buka Dashboard").*

### B. Halaman Autentikasi Terpisah — Route Group `(auth)`
Tampil sebagai halaman tersendiri yang bersih (kartu putih `#FFFFFF` ber-border `#E2E8F0` di tengah kanvas `#F4F6F9`, lengkap dengan logo & link kembali ke `/`):
1. **`/login`:** Form `username` + `password`, link ke `/register` dan `/recover`.
2. **`/register`:** Form `display_name` + `username` + `password` (role di-hardcode `"user"`). Setelah submit berhasil, menampilkan **Modal Wajib Simpan Recovery Code** (`LPY-XXXX-XXXX-XXXX`, tombol Copy + checkbox konfirmasi) sebelum masuk ke `/dashboard`.
3. **`/recover`:** Form lupa password mandiri (`username` + `recovery_code` + `password_baru`) → merotasi dan menampilkan Recovery Code baru sekali tampil.

### C. Area Aplikasi Utama (Terproteksi) — Route Group `(app)` dengan `AppShell`
1. **`/dashboard` (Dashboard Utama — Konsep *Bento Journey*):**
   - **Hero Focus Card ("Lanjutkan Belajar"):** Sapaan personal (`Halo, <display_name>`), ring progres **Daily Goal + Daily Streak** (aksen Muted Honey Amber `#C27803`), info Fase & Lab Rank aktif, dan 1 tombol utama **"Lanjutkan Modul"** (`#3B5BDB`).
   - **Kartu Daily Goal & Pengatur Intensitas Streak:** Menampilkan progres `today_xp / daily_xp_goal`, rekor streak terpanjang, dan tombol cepat ubah intensitas (*Santai 30 XP* / *Reguler 60 XP* / *Serius 120 XP* / *Intensif 200 XP*).
   - **Bento Phase/Unit Cards:** Setiap Fase tampil sebagai kartu modular putih rapi:
     - *Header Kartu:* Badge nomor fase (`FASE 00`), judul, deskripsi singkat, dan progress bar tipis (`h-1.5 rounded-full bg-[#EDF2FF]` dengan isi `#3B5BDB`).
     - *Body Kartu (Grid 2×2 Desktop / 2 kolom kompak Mobile):* Mini-card modul dengan indikator status 3 tahap (Baca / Kuis / Praktik) dan status visual jelas (Selesai ✓ Calm Forest Sage / Aktif Nordic Cobalt / Terkunci Mist Slate).
     - *Footer Kartu (Boss Challenge Bar):* Strip khusus yang menyala lembut (`#EDF2FF` / border `#3B5BDB`) saat modul sebelumnya selesai.
2. **`/roadmap`:** Peta Skill Tree lengkap 8 Fase (dengan opsi *Skip / Buka Fase*).
3. **`/playground`:** Sandbox Bebas untuk bereksperimen Blok atau Python/NumPy/Pandas/Sklearn.
4. **`/profile`:** Profil pengguna, ubah Display Name / ganti password mandiri, pengaturan intensitas Daily Streak, daftar Badge, dan toggle **Night Study (Dark Mode)**.

### D. Focus Mode — Route Group `(focus)` (Menyembunyikan Sidebar/Bottom Nav)
- **`/learn/[slug]` — 3-Stage Lesson Stepper:**
  - **Header Fokus Bersih:** Tombol keluar `×` ke `/dashboard`, progress bar tipis (`#3B5BDB`), dan indikator 3 tahap (**`1. Baca Materi` → `2. Kuis Pilihan Ganda` → `3. Lab Praktik`**).
  - **Tahap 1 — Baca Materi:** Artikel ergonomis (`16–17px`, `leading-[1.6]`, `max-w-[65ch]`) berisi konsep, contoh kode, analogi, dan rangkuman poin kunci.
  - **Tahap 2 — Kuis Pilihan Ganda (Card-Stage UI):** Kartu pilihan jawaban putih bersih ber-border `1.5px` (`#E2E8F0`) dengan badge huruf `A / B / C / D`, border menyala Nordic Cobalt (`#3B5BDB`) + tint `#EDF2FF` saat dipilih, serta **Feedback Drawer** (Calm Forest Sage / Soft Terracotta Rose + ikon eksplisit & pembahasan).
  - **Tahap 3 — Lab Praktik Interaktif:** 3-panel desktop / Mobile Tabbed Cockpit (Blok, Flowchart, Code Puzzle, Bug Hunter, Visualizer, Python/ML/DL).

### E. Panel Khusus Admin — Route Group `(admin)`
- **`/admin/users`:** Hanya untuk `role === 'admin'`. Kartu metrik ringkas (Total User, Aktif, Nonaktif), pencarian `username`/`display_name`, filter status, tabel rapi di Desktop / kartu ringkas di Mobile, toggle **Active / Inactive**, serta modal **Reset Password Darurat**.

---

## 3. Navigasi Responsif Desktop & Mobile

### A. Desktop (`>= 768px`)
- **Left Rail Sidebar** bersih (`bg-white`, border kanan `#E2E8F0`) berisi Logo LearnPy Lab + menu utama (**Dashboard**, **Roadmap**, **Sandbox**, **Profil**, + **Admin Panel** khusus `role === 'admin'`) dengan indikator aktif berupa **Soft Cobalt Pill** (`bg-[#EDF2FF] text-[#3B5BDB] font-semibold`).
- Area konten utama `max-width: 1180px` di atas kanvas Cool Alabaster (`#F4F6F9`).
- Di dalam **Tahap 3 Lab Praktik (`/learn/[slug]`)**, Sidebar disembunyikan (*Focus Mode*) sehingga layar penuh dipakai oleh **3-Panel Modular Cockpit** (Panel Kiri: Misi & Hint 3-Tingkat | Panel Tengah: Blok/Editor | Panel Kanan: Visual Stage & Output).

### B. Mobile Browser (`< 768px`)
- **Top Header 2 Baris** di atas latar `rgba(244, 246, 249, 0.92)` (`backdrop-blur-md`, border bawah `#E2E8F0`):
  - Baris 1: Logo LearnPy Lab + tombol tema/keluar.
  - Baris 2: Pill ringkas **Daily Streak**, **Daily XP**, dan **Rank**.
- **Floating Bottom Navigation Bar:** Bar mengambang lembut (`rounded-2xl`, `bg-white/95 backdrop-blur-md`, *soft shadow*, border `#E2E8F0`) menampung tab utama (**Dashboard**, **Roadmap**, **Sandbox**, **Profil**, + **Admin** jika admin). Tab aktif ditandai pill tint `#EDF2FF` + ikon/teks `#3B5BDB`.
- **Workspace Praktik Mobile (Tahap 3 di `/learn/[slug]`):** Menggunakan **Mobile Tabbed Cockpit** (`Misi` | `Lab` | `Hasil`), target sentuh minimal `44x44px`, tombol *Tap-to-Add* di Blockly, serta **Quick Symbol Bar** (`Tab`, `:`, `( )`, `[ ]`, `{ }`, `""`, `=`, `_`, `#`) di bawah Python Editor.

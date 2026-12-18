# 07 — Gamification & Friendly Indonesian Error Translator

## 1. Gamifikasi Ringan (Memotivasi Tanpa Kekanak-kanakan)
Karena targetnya mencakup orang dewasa awam sekaligus pemula, gamifikasi dirancang bernuansa **Lab Riset Futuristik** (*achievement-driven*, bukan kartun berlebihan):

- **Skill Tree / Lab Map:** Setiap Fase digambarkan sebagai modul laboratorium yang saling terhubung. Menyelesaikan 1 modul menyalakan jalur energi ke modul berikutnya.
- **XP & Lab Rank:**
  - Menyelesaikan materi & misi menghasilkan XP.
  - Peringkat bertahap sesuai progres kurikulum:
    1. *Logic Initiate* (Fase 0)
    2. *Algorithm Architect* (Fase 1)
    3. *Python Builder* (Fase 2)
    4. *Problem Solver* (Fase 3)
    5. *AI Mathematician* (Fase 4)
    6. *Data Explorer* (Fase 5)
    7. *ML Engineer* (Fase 6)
    8. *Deep Learning Pioneer* (Fase 7)
- **Boss Challenge di Akhir Setiap Fase:** Proyek mini integratif yang menggabungkan seluruh konsep di fase tersebut. Menyelesaikan Boss Challenge membuka **Badge Fase**.
- **Customizable Daily Streak (Pengaturan Intensitas Harian):**
  - Setiap pengguna memiliki pencatatan progres harian & **Daily Streak** yang tersimpan di akunnya di database.
  - Pengguna dapat **mengatur sendiri seberapa intens target Daily Streak-nya** kapan saja sesuai kesibukan:
    - **Santai (*Casual*):** 30 XP / hari (~5–10 menit, 1 modul ringan).
    - **Reguler (*Steady* — Default):** 60 XP / hari (~15–20 menit).
    - **Serius (*Focused*):** 120 XP / hari (~30 menit).
    - **Intensif (*Intense*):** 200 XP / hari (~45–60 menit).
  - **Cara Kerja:** Setiap modul/tantangan yang diselesaikan menambah progres XP harian (`today_xp`). Saat `today_xp >= daily_xp_goal`, **Daily Streak hari itu otomatis tercapai (+1)** dan mencatat rekor `longest_streak`.
  - Dilengkapi fitur *Streak Freeze* otomatis 1x per minggu agar pengguna awam tidak stres jika berhalangan 1 hari.
- **Sistem Hint 3 Tingkat (Anti-Frustrasi):**
  - *Level 1 (Arah Berpikir):* Mengingatkan konsep tanpa membocorkan kode.
  - *Level 2 (Struktur):* Memberi kerangka logika atau blok apa saja yang dibutuhkan.
  - *Level 3 (Contoh Serupa):* Menampilkan contoh kecil yang mirip agar user tetap menyusun solusinya sendiri.

---

## 2. Friendly Indonesian Python Error Translator
Salah satu pemicu utama pemula menyerah adalah *traceback* Python yang panjang dan berbahasa Inggris. LearnPy Lab wajib memiliki modul **Error Parser & Translator** di sisi frontend yang mencegat `stderr` dari Pyodide dan mengubahnya menjadi panduan ramah:

### Contoh Pemetaan Error

| Error Asli Python | Pesan Ramah di LearnPy Lab (Bahasa Indonesia) |
| :--- | :--- |
| `SyntaxError: expected ':'` | **"Lupa tanda titik dua (`:`)"** — Di baris ke-X, Python mengharapkan tanda `:` di akhir perintah `if`, `for`, `while`, atau `def`. |
| `IndentationError: expected an indented block` | **"Spasi menjorok belum rapi"** — Baris ke-X perlu digeser ke kanan (tekan `Tab` atau 4 spasi) karena berada di dalam blok `if`/`for`/`def`. |
| `NameError: name 'x' is not defined` | **"Variabel `'x'` belum dikenal"** — Pastikan kamu sudah membuat variabel `x` sebelum memakainya, dan cek apakah ada salah ketik huruf besar/kecil. |
| `TypeError: can only concatenate str (not "int") to str` | **"Tipe data tidak cocok"** — Kamu mencoba menggabungkan teks (`str`) dengan angka (`int`). Ubah angkanya dulu dengan `str(...)` atau gunakan f-string `f"{angka}"`. |
| `IndexError: list index out of range` | **"Urutan list melewati batas"** — Ingat, indeks di Python mulai dari `0`. Jika list berisi 3 item, indeks terakhir adalah `2`, bukan `3`. |
| `ZeroDivisionError: division by zero` | **"Pembagian dengan nol"** — Di baris ke-X ada perhitungan yang membagi angka dengan `0`. Cek kembali nilai pembaginya. |
| `ValueError: shapes (3,2) and (4,2) not aligned` *(NumPy)* | **"Ukuran matriks tidak cocok untuk dikalikan"** — Jumlah kolom matriks pertama (`2`) harus sama dengan jumlah baris matriks kedua (`4`). Coba cek `.shape` atau gunakan `.T` (transpose). |
| `Timeout (Infinite Loop)` | **"Perulangan tidak berhenti"** — Sepertinya kondisi `while` kamu selalu bernilai `True`. Pastikan ada variabel yang berubah agar perulangan bisa berhenti. |

### Tampilan Error di UI
- Baris kode yang bermasalah langsung disorot warna lembut (`Rose`) di editor.
- Menampilkan **Penjelasan Bahasa Indonesia** di bagian atas, sementara **Error Asli Python** tetap bisa dibuka lewat tombol kecil *"Lihat detail error asli"* agar pengguna lama-kelamaan terbiasa membaca error standar industri.

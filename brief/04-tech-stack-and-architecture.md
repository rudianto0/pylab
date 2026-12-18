# 04 — Tech Stack & System Architecture (100% Free & Open-Source)

## 1. Prinsip Arsitektur
- **100% Free & Open-Source:** Seluruh library, runtime, database, autentikasi, dan hosting menggunakan paket open-source serta *free tier* permanen (**Vercel Hobby** + **Neon Free Tier**). Tidak ada ketergantungan API berbayar.
- **Client-Side Compute (Zero Server Execution Cost):** Seluruh eksekusi Python, evaluasi *test case*, NumPy, Pandas, dan Scikit-Learn dijalankan di browser pengguna menggunakan **Pyodide (WebAssembly)** di dalam *Web Worker*. Server Vercel hanya menangani routing, UI, dan simpan/ambil progres dari Neon DB.
- **Mobile-Ready Performance:** Aset berat (Pyodide & paket ilmiah) dimuat secara *lazy* sesuai fase yang sedang dibuka agar halaman awal tetap super cepat di HP.

---

## 2. Daftar Tech Stack Lengkap

| Layer | Teknologi | Lisensi | Peran |
| :--- | :--- | :--- | :--- |
| **Framework Fullstack** | Next.js (App Router) + React + TypeScript | MIT | Routing, SSR/SSG materi kurikulum, API routes ringan. |
| **Styling & Komponen** | Tailwind CSS + shadcn/ui + Lucide Icons | MIT | Sistem desain *futuristic lab*, responsif desktop & mobile. |
| **Animasi UI** | Framer Motion | MIT | Transisi panel, animasi visualisasi memori & gamifikasi. |
| **Block Logic Editor** | Google Blockly | Apache 2.0 | Penyusunan blok logika & generator kode Python real-time. |
| **Flowchart & Node Graph** | React Flow (`@xyflow/react`) | MIT | Flowchart Builder & visualisasi arsitektur Neural Network. |
| **Python Code Editor** | CodeMirror 6 (`@codemirror/lang-python`) | MIT | Editor kode ringan, cepat di mobile, dukungan highlight & lint. |
| **Python & ML Runtime** | Pyodide (WebAssembly) via Web Worker | MPL 2.0 | Menjalankan Python 3.11+, `numpy`, `pandas`, `scikit-learn`, `scipy`, `matplotlib` di browser. |
| **Visualisasi Grafik** | Recharts / Plotly.js (lite) + HTML5 Canvas | MIT | Plot data EDA, regresi, decision boundary, loss curve, animasi sorting. |
| **State Management** | Zustand | MIT | Manajemen state workspace, eksekusi kode, sesi user, & cache sementara sebelum sinkronisasi ke DB. |
| **Database** | Neon PostgreSQL (Free Tier) | Open-source Postgres | Menyimpan akun, progres, XP, catatan belajar, & kode tersimpan. |
| **ORM** | Drizzle ORM (`@neondatabase/serverless`) | Apache 2.0 | Query cepat, type-safe, optimal untuk serverless Vercel. |
| **Autentikasi & RBAC** | Custom HMAC Session Cookie + `bcryptjs` (Drizzle + Neon) | MIT | Login `username` + `password`, 2 role (`admin` via seeder & `user`), lupa password via **Recovery Code** tanpa layanan email berbayar. |
| **Konten Kurikulum** | MDX / Structured JSON/TS Modules | Open | Materi tersimpan di repo (statis, cepat, mudah di-versioning di Git). |
| **Hosting** | Vercel (Hobby / Free Tier) | Free Tier | Hosting frontend & API serverless. |

---

## 3. Arsitektur Sistem & Alur Eksekusi

```mermaid
flowchart LR
    U["Browser (Desktop / Mobile)"] --> AUTH["Auth Gate (Wajib Login/Register)"]
    AUTH --> UI["Next.js UI (1. Baca -> 2. Kuis -> 3. Lab)"]
    UI --> B["Blockly / React Flow / CodeMirror"]
    UI --> W["Pyodide Web Worker (WASM)"]
    W -->|"Python / NumPy / Pandas / Sklearn"| V["Visual Stage & Test Runner"]
    UI -->|"Auth & Progress Sync"| API["Next.js API Routes (Vercel)"]
    API --> DB["PostgreSQL / Neon (Drizzle ORM)"]
```

### Detail Penting Eksekusi Pyodide (Web Worker)
1. **Isolasi UI:** Pyodide wajib dijalankan di **Web Worker** terpisah agar saat pengguna tidak sengaja membuat *infinite loop* (`while True:`), browser tidak *freeze*.
2. **Timeout Guard:** Jika eksekusi melebihi batas waktu (misal 5 detik untuk latihan dasar, 15 detik untuk latihan ML), Worker otomatis di-terminate dan di-restart dengan pesan ramah: *"Kode kamu sepertinya terjebak perulangan tanpa henti (infinite loop)."*
3. **Lazy Package Loading:**
   - **Fase 0 – 4:** Hanya memuat Python inti (sangat cepat & hemat kuota internet mobile).
   - **Fase 5:** Otomatis memuat `numpy` & `pandas` (plus `matplotlib` jika dibutuhkan).
   - **Fase 6 – 7:** Otomatis memuat `scikit-learn` & `scipy`.
   - Memanfaatkan *browser cache* agar pemuatan ulang di kunjungan berikutnya instan.
4. **Eksekusi Step-by-Step (Tracer):** Menggunakan `sys.settrace` di Python untuk merekam snapshot baris aktif dan isi variabel lokal (`locals()`) pada setiap langkah, lalu mengirim array snapshot tersebut ke UI agar pengguna bisa menekan `Step Forward` / `Step Back` dengan mulus!

---

## 4. Strategi Khusus Deep Learning (Fase 7) Tanpa Biaya Server
Karena framework seperti PyTorch penuh terlalu berat untuk WebAssembly di browser:
1. **Interactive Neural Network Engine (TypeScript/Canvas):** Simulasi *forward pass*, *backpropagation*, *weight update*, dan *decision boundary* 2D berjalan 60 FPS langsung di browser (terinspirasi konsep TensorFlow Playground tetapi terintegrasi dalam kurikulum terstruktur).
2. **Deep Learning from Scratch (NumPy di Pyodide):** Pengguna menulis sendiri layer linear, aktivasi ReLU/Sigmoid, *loss function*, dan *backpropagation* menggunakan NumPy di browser — ini membangun pemahaman fundamental yang jauh lebih kuat.
3. **Transisi PyTorch + Export ke Google Colab:** Pada modul pengenalan PyTorch (CNN, RNN, Transformer) dan Capstone akhir, editor dilengkapi panduan sintaks PyTorch, *static checker*, dan tombol **"Unduh / Buka di Google Colab (.ipynb)"** agar pengguna dapat melatih model nyata menggunakan GPU gratis milik Google Colab.

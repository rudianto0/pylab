# 08 — Development Roadmap & MVP Plan

Agar pengembangan **LearnPy Lab** terarah, cepat bisa dicoba oleh pemilik proyek dan orang terdekat, dan tidak terjebak *over-engineering* di awal, pengerjaan dibagi menjadi **4 Milestone Bertahap**:

---

## Milestone 1 — MVP Core & Fondasi Lab (Fase 0 – Fase 2)
**Target:** Aplikasi sudah bisa dibuka di Desktop & Mobile Browser, di-deploy gratis ke Vercel, dan langsung bisa dipakai belajar logika hingga Python dasar.
- Setup proyek: Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, **Light Mode (default)** dengan toggle Dark Mode.
- **Auth-Required Gate (Tanpa Guest Mode):** Semua halaman belajar mewajibkan login/register (`username`, `display_name`, `password` + **Recovery Code**).
- **3-Stage Lesson Stepper** pada setiap modul: **1. Materi Bacaan → 2. Kuis Pilihan Ganda → 3. Lab Praktik**.
- Tata letak **3-Panel Desktop** & **Mobile Tabbed Cockpit** (termasuk *Quick Symbol Bar* untuk mobile).
- Integrasi **Google Blockly** dengan *Dual-View Sync* (Blok ↔ Live Python) + Visual Stage dasar (Drone Grid & Memory Locker).
- Integrasi **CodeMirror 6** + **Pyodide Web Worker** (dengan timeout guard & *Friendly Indonesian Error Translator*).
- Implementasi mode **Code Puzzle (Parsons Problem)** dan **Bug Hunter**.
- Konten lengkap **Fase 0, Fase 1, dan Fase 2** (masing-masing dilengkapi bacaan, kuis pilihan ganda, dan praktik).

## Milestone 2 — Database Sync, Flowchart & DSA Visualizer (Fase 3 – Fase 4)
**Target:** Sinkronisasi lintas perangkat (laptop ↔ HP) aktif, dan pengalaman visual algoritma + matematika AI mulai berjalan.
- Setup **Neon PostgreSQL + Drizzle ORM + Seeder Admin** (`admin` / `Admin123!`).
- Sistem autentikasi `username`, `display_name`, `password` (role hardcoded `"user"`), tampilan **Recovery Code** pasca-register, alur **Lupa Password** via Recovery Code, dan migrasi otomatis progres *Guest Mode* saat login.
- **Admin User Management Panel (`/admin/users`)** untuk toggle *Active/Inactive* dan *Reset Password* user (responsif desktop & mobile).
- Integrasi **React Flow** untuk *Flowchart Builder* (memperkaya Fase 1) & *Tree/Graph Visualizer* (Fase 3).
- Fitur **Step-by-Step Memory & Call Stack Tracer** (`sys.settrace`).
- Interactive Visualizer: *Sorting Arena*, *Complexity Race*, *Vector/Matrix Transformer*, dan *Gradient Descent Hill Simulator*.
- Konten lengkap **Fase 3 dan Fase 4**.

## Milestone 3 — Data Science & Machine Learning Sandbox (Fase 5 – Fase 6)
**Target:** Pengguna dapat mengolah data nyata dan melatih model Machine Learning secara interaktif langsung di browser.
- Lazy-loading paket Pyodide: `numpy`, `pandas`, `scikit-learn`, `scipy`.
- Integrasi grafik interaktif (Recharts / Plotly.js / Canvas) untuk EDA, *Outlier Playground*, dan kurva *Overfitting*.
- Pembangunan **Interactive ML Decision Boundary Lab** (klik titik data, ganti algoritma & hyperparameter secara langsung) dan *K-Means Step-by-Step*.
- Konten lengkap **Fase 5 dan Fase 6**.

## Milestone 4 — Deep Learning Visual Lab, Capstone & Polish (Fase 7)
**Target:** Kurikulum utuh sampai Deep Learning selesai, lengkap dengan simulasi Neural Network dan ekspor Google Colab.
- Pembangunan **Visual Neural Network Lab** (Canvas/React Flow + engine forward/backprop 60 FPS di browser).
- *Interactive Convolution Filter Lab* (CNN) & *Attention Heatmap Explorer* (Transformer).
- Generator ekspor file **`.ipynb` (Google Colab)** untuk modul PyTorch & Capstone.
- Konten lengkap **Fase 7**, *Free Playground Sandbox*, catatan pribadi (*user notes*), serta audit performa & UX menyeluruh di perangkat Mobile.

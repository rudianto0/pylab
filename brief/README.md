# LearnPy Lab — Project Brief Index

Dokumentasi perancangan lengkap untuk **LearnPy Lab**, sebuah web app laboratorium interaktif (*futuristic coding playground*) untuk belajar **Logika, Algoritma, Python, Machine Learning, hingga Deep Learning** dari nol—dirancang khusus agar menyenangkan untuk pemula/non-IT, kompatibel di **Desktop & Mobile Browser**, dan dibangun dengan **100% Free & Open-Source Tech Stack** (Vercel + Neon PostgreSQL + Pyodide).

---

## Daftar Dokumen Spesifikasi

### A. Produk, Desain & Pengalaman Belajar
1. [01-product-vision-and-goals.md](./01-product-vision-and-goals.md) — Visi produk, target pengguna, pedagogi wajib 3 tahap (**Materi Bacaan → Kuis Pilihan Ganda → Lab Praktik**), dan tujuan akhir.
2. [02-ui-ux-and-mobile-design.md](./02-ui-ux-and-mobile-design.md) — Sistem desain **Nordic Calm (Ergonomic Focus UI, Light Mode default WCAG 2.1 + Night Study Dark Mode)**, Public Landing Page (`/`), halaman Auth terpisah (`/login`, `/register`, `/recover`), **Dashboard Bento** (`/dashboard`), Left Rail Sidebar & Floating Bottom Nav, serta Focus Mode 3-Stage Lesson Stepper.
3. [03-interactive-learning-modes.md](./03-interactive-learning-modes.md) — Spesifikasi 7 mode praktik interaktif (Tahap 3 setelah Baca Materi & Kuis Pilihan Ganda).
4. [07-gamification-and-error-translator.md](./07-gamification-and-error-translator.md) — Sistem gamifikasi ringan (Skill Tree, XP, Customizable Daily Streak, Boss Challenge, Hint 3 Tingkat) dan *Friendly Indonesian Python Error Translator*.

### B. Arsitektur Teknis, Database & Rencana Pengerjaan
5. [04-tech-stack-and-architecture.md](./04-tech-stack-and-architecture.md) — Tech stack 100% gratis & open-source (Next.js, Tailwind, Blockly, React Flow, CodeMirror 6, Pyodide Web Worker, Drizzle, Neon/Postgres, Vercel) + strategi Deep Learning tanpa biaya server.
6. [05-database-auth-and-progress.md](./05-database-auth-and-progress.md) — **Wajib Login/Register (Tanpa Guest Mode)** dengan `username`/`display_name`/`password` + **Recovery Code**, 2 role (`admin` via seeder & `user`), **Admin User Management**, tracking tahap (`read` → `quiz` → `practice`), dan skema PostgreSQL/Neon.
7. [08-development-roadmap-and-mvp.md](./08-development-roadmap-and-mvp.md) — Rencana pengembangan bertahap dari Milestone 1 (MVP) hingga Milestone 4 (Deep Learning & Capstone).

### C. Kurikulum Lengkap (8 Fase: Non-IT → ML & Deep Learning)
8. [06-curriculum-overview.md](./06-curriculum-overview.md) — Peta jalan utuh 8 fase dan aturan transisi dari visual blok ke kode penuh.
   - [Fase 0 — Berpikir Komputasional & Logika Dasar](./curriculum/phase-0-computational-thinking.md)
   - [Fase 1 — Algoritma Dasar & Flowchart](./curriculum/phase-1-algorithms-and-flowchart.md)
   - [Fase 2 — Fundamental Python Kuat](./curriculum/phase-2-python-fundamentals.md)
   - [Fase 3 — Struktur Data, Algoritma & Problem Solving](./curriculum/phase-3-dsa-and-problem-solving.md)
   - [Fase 4 — Python Lanjut & Matematika Visual untuk AI](./curriculum/phase-4-advanced-python-and-ai-math.md)
   - [Fase 5 — Data Science & Scientific Python (NumPy, Pandas, EDA)](./curriculum/phase-5-data-science-python.md)
   - [Fase 6 — Machine Learning Fundamental](./curriculum/phase-6-machine-learning.md)
   - [Fase 7 — Deep Learning Fundamental hingga Arsitektur Modern & Capstone](./curriculum/phase-7-deep-learning-and-capstone.md)

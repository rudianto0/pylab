# 01 — Product Vision & Goals: LearnPy Lab

## 1. Identitas Produk
- **Nama Aplikasi:** LearnPy Lab
- **Tagline:** *Laboratorium Interaktif Belajar Logika, Algoritma, Python, hingga AI — Mulai dari Nol.*
- **Bentuk Produk:** Web App responsif (Desktop & Mobile Browser) yang berjalan 100% gratis di sisi pengguna (*zero-setup*, tanpa install Python).

## 2. Latar Belakang & Masalah yang Diselesaikan
Banyak pemula dan pengguna non-IT menyerah saat belajar pemrograman karena:
1. **Kaget Sintaks (*Syntax Shock*):** Baru mulai belajar sudah berhadapan dengan editor teks kosong dan pesan error berbahasa Inggris yang membingungkan.
2. **Belajar Terlalu Pasif:** Hanya membaca teori panjang, menyalin sintaks, lalu mengerjakan kuis pilihan ganda yang membosankan.
3. **Lompatan Materi Terlalu Jauh:** Ingin belajar *Machine Learning* dan *Deep Learning*, tetapi fondasi logika, algoritma, Python, dan intuisi matematikanya belum terbentuk.
4. **Hambatan Setup:** Kesulitan menginstall Python, virtual environment, atau library data science di perangkat masing-masing.

## 3. Target Pengguna
- **Pengguna Utama:** Pemilik proyek sendiri dan orang-orang terdekat (keluarga, teman, kenalan) dengan latar belakang mayoritas **awam / non-IT** maupun pemula yang ingin memahami pemrograman secara serius dari dasar hingga AI.
- **Karakteristik Pengguna:**
  - Belum tentu memahami istilah teknis seperti *variable*, *boolean*, *array*, atau *gradient*.
  - Mengakses dari berbagai perangkat: laptop/PC maupun **browser HP (mobile)**.
  - Membutuhkan alur belajar yang jelas, bertahap, menyenangkan, dan tidak mengintimidasi.

## 4. Prinsip Pedagogi (Alur Wajib 3 Tahap per Materi)
Agar pengguna benar-benar memiliki fondasi pengetahuan (tidak langsung kebingungan saat praktik), **setiap modul/materi** di LearnPy Lab wajib mengikuti alur **3 Tahap Berurutan (*Read → Quiz → Practice*)**:
1. **Tahap 1 — Materi Bacaan (*Learn & Read*):** Bahan bacaan terstruktur berbahasa Indonesia yang ramah non-IT — mencakup penjelasan konsep, analogi dunia nyata, contoh konkret, ilustrasi/diagram, dan rangkuman poin kunci.
2. **Tahap 2 — Kuis Pemahaman (*Multiple-Choice Quiz*):** Soal pilihan ganda interaktif untuk memastikan pengguna memahami konsep dari bacaan sebelum menyentuh lab praktik, dilengkapi penjelasan/pembahasan instan untuk setiap jawaban.
3. **Tahap 3 — Lab Praktik Interaktif (*Hands-On Practice*):** Setelah lulus kuis, pengguna masuk ke praktik nyata sesuai levelnya (menyusun blok logika, flowchart, *code puzzle*, *bug hunter*, visualizer algoritma/AI, atau menulis kode Python/ML/DL) dengan *instant feedback* dan petunjuk bertahap.

## 5. Tujuan Akhir (*End Goal*)
Setelah menyelesaikan seluruh roadmap (Fase 0 sampai Fase 7), pengguna mampu:
- Berpikir sistematis dan algoritmik untuk memecahkan masalah.
- Menguasai fundamental Python, struktur data, dan algoritma dengan solid.
- Memahami intuisi matematika di balik AI secara visual.
- Mengolah data dengan NumPy & Pandas serta membangun model *Machine Learning* dengan Scikit-Learn.
- Memahami cara kerja *Deep Learning* dari nol (termasuk membangun Neural Network sederhana dengan NumPy) hingga siap menggunakan PyTorch & Google Colab.

## 6. Ruang Lingkup & Non-Goals
**Termasuk (In-Scope):**
- **Public Landing Page (`/`)** yang ramah dan informatif (tidak langsung melempar pengunjung ke form login), diikuti halaman autentikasi terpisah (`/login`, `/register`, `/recover`) dan **Dashboard Bento** (`/dashboard`).
- Pengalaman belajar mandiri yang terstruktur: **Materi Bacaan → Kuis Pilihan Ganda → Lab Praktik Interaktif**.
- **Wajib Akun untuk Belajar (Tanpa Guest Mode):** Semua pengguna wajib register/login menggunakan `username`, `display_name`, dan `password` + **Recovery Code** untuk lupa password (tanpa email), agar seluruh progres dan daily streak tersimpan aman di database.
- **Manajemen User (2 Role: `admin` & `user`):** Akun tunggal `admin` (via seeder) untuk mengelola status *Active/Inactive* pengguna dan membantu *Reset Password*.
- Eksekusi Python & ML langsung di browser (WebAssembly / Pyodide).

**Tidak Termasuk (Non-Goals untuk versi awal):**
- Fitur manajemen sekolah/LMS kompleks (Dashboard Guru, sistem nilai kelas, absensi).
- Fitur sosial media, forum diskusi, atau *leaderboard* publik.
- Ketergantungan pada API berbayar atau layanan cloud berbayar.

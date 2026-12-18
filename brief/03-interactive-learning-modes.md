# 03 — Interactive Learning Modes Specification

Setiap modul di LearnPy Lab diawali dengan **Tahap 1: Materi Bacaan Terstruktur** (bahan bacaan, analogi, contoh, rangkuman) dan **Tahap 2: Kuis Pilihan Ganda** (uji pemahaman dengan pembahasan instan). Setelah pengguna memahami konsep dan lulus kuis, barulah mereka masuk ke **Tahap 3: Lab Praktik Interaktif** yang menggunakan **7 Mode Belajar Interaktif** berikut secara progresif dari Fase 0 hingga Fase 7.

---

## Mode 1: Logic Block Playground *(Fase 0 – Fase 2)*
- **Tujuan:** Melatih logika berurutan, percabangan, perulangan, dan fungsi tanpa terganggu error sintaks.
- **Cara Kerja:**
  - Pengguna menyusun blok warna-warni (berbasis **Google Blockly** yang dikustomisasi tema futuristik).
  - Setiap jenis blok memiliki warna & bentuk konektor khusus (misal: kondisi Boolean berbentuk heksagon sehingga tidak bisa dipasang di slot angka).
  - Terhubung langsung ke **Visual Stage** (misal: menggerakkan drone/robot di grid lab, menyalakan sirkuit gerbang logika, atau menyortir paket).
- **Fitur Kunci — Dual-View Sync:** Di samping (desktop) atau tab toggle (mobile), kode Python yang setara dengan susunan blok muncul *real-time*. Saat blok disorot, baris Python yang sesuai ikut menyala.

## Mode 2: Flowchart Builder & Simulator *(Fase 1)*
- **Tujuan:** Membiasakan pengguna merancang alur algoritma sebelum menulis kode.
- **Cara Kerja:**
  - Menggunakan **React Flow** untuk merangkai node standar: `Start/End` (oval), `Input/Output` (jajar genjang), `Process` (persegi panjang), dan `Decision` (belah ketupat dengan cabang `Ya`/`Tidak`).
  - Saat tombol **Simulasi** ditekan, "pulsa cahaya" bergerak mengikuti alur panah sesuai nilai input uji coba, sehingga pengguna langsung paham mengapa sebuah kondisi masuk ke cabang tertentu atau terjadi *infinite loop*.

## Mode 3: Trace & Memory Visualizer *(Fase 1 – Fase 3)*
- **Tujuan:** Menghilangkan "kotak hitam" di pikiran pemula tentang apa yang sebenarnya terjadi di dalam memori komputer.
- **Cara Kerja:**
  - Menjalankan kode/blok **langkah demi langkah (`Step Forward` / `Step Back`)**.
  - Menampilkan **Panel Memori Visual**: setiap variabel tampil sebagai kotak berlabel dengan tipe data dan nilainya; `list` tampil sebagai rak berindeks (`0, 1, 2...`); `dict` tampil sebagai pasangan kunci-nilai; fungsi rekursif menampilkan tumpukan **Call Stack**.
  - Disertai mini-challenge **"Tebak Langkah Berikutnya"** sebelum tombol step ditekan.

## Mode 4: Code Puzzle / Parsons Problem *(Fase 2 – Fase 3)*
- **Tujuan:** Jembatan paling efektif dari blok visual ke penulisan kode Python asli (dan sangat nyaman dimainkan di layar **mobile**!).
- **Cara Kerja:**
  - Pengguna diberi potongan baris kode Python yang sudah benar secara sintaks, tetapi urutannya acak dan indentasinya belum diatur.
  - Pengguna cukup menggeser (drag/tap) urutan baris dan menggeser kiri/kanan untuk mengatur indentasi Python.
  - Beberapa level menyertakan 1–2 baris "pengecoh" (*distractor*) untuk melatih ketelitian logika.

## Mode 5: Bug Hunter *(Fase 1 – Fase 6)*
- **Tujuan:** Melatih kemampuan *debugging* sejak dini karena di dunia nyata programmer lebih sering membaca & memperbaiki kode.
- **Cara Kerja:**
  - Diberikan blok atau kode Python yang hampir benar namun mengandung 1–3 bug (kesalahan logika, *off-by-one error*, tipe data keliru, atau *data leakage* di ML).
  - Pengguna menjalankan *test cases*, melihat tes mana yang gagal dan kenapa, lalu memperbaiki bagian yang salah.

## Mode 6: Interactive Algorithm & Math Visualizer *(Fase 3 – Fase 6)*
- **Tujuan:** Membuat struktur data, algoritma, matematika AI, dan Machine Learning menjadi konkret dan bisa dieksperimenkan.
- **Sub-Visualizer yang Dibangun:**
  - **Sorting & Searching Lab:** Bar vertikal animasi dengan highlight perbandingan & pertukaran (*swap*), lengkap dengan penghitung jumlah langkah.
  - **Graph & Tree Lab:** Klik node untuk melihat traversal BFS/DFS menyebar lapis demi lapis.
  - **Linear Algebra & Gradient Descent Lab:** Slider untuk mengubah vektor/matriks pada grid 2D, dan animasi titik yang menuruni kurva *loss* berdasarkan *learning rate* (pengguna bisa melihat sendiri efek *learning rate* terlalu kecil vs terlalu besar!).
  - **ML Decision Boundary Lab:** Kanvas 2D di mana pengguna bisa **klik langsung untuk menaruh titik data kelas A/B**, memilih algoritma (KNN, Logistic Regression, Decision Tree, SVM), menggeser hyperparameter (misal nilai `K` atau kedalaman tree), dan melihat garis pemisah berubah secara langsung.

## Mode 7: Real Python Sandbox & Visual Neural Network Lab *(Fase 2 – Fase 7)*
- **Tujuan:** Memberikan pengalaman coding nyata seperti engineer & AI practitioner.
- **Cara Kerja:**
  - Editor **CodeMirror 6** dengan eksekusi penuh di **Pyodide** (mendukung `numpy`, `pandas`, `scikit-learn`, `matplotlib`).
  - **Visual Neural Network Lab (Fase 7):** Diagram jaringan neuron interaktif (Input → Hidden Layers → Output) di mana ketebalan dan warna garis mewakili bobot (*weight*), pengguna bisa mengubah jumlah layer/neuron, memilih fungsi aktivasi (`ReLU`, `Sigmoid`), menekan `Train`, lalu melihat kurva *Loss* turun dan *decision boundary* melengkung secara *real-time*.
  - **Colab Exporter:** Untuk latihan PyTorch skala lanjut di akhir Fase 7, tersedia tombol **"Ekspor ke Google Colab (.ipynb)"** agar pengguna bisa lanjut menjalankan kode di GPU gratis.

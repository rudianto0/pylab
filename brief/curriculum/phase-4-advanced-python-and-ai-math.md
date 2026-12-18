# Curriculum — Fase 4: Python Lanjut & Matematika Visual untuk AI

- **Target:** Menjembatani programmer Python dasar menuju ekosistem Data Science, Machine Learning, dan Deep Learning tanpa membuat pengguna non-IT takut dengan matematika.
- **Mode Utama:** Full Python Editor + Interactive Math Visualizer (Slider & Grafik 2D/3D) + Pyodide.
- **Tujuan Akhir Fase:** Menguasai fitur Python lanjutan (terutama OOP yang menjadi fondasi `scikit-learn` dan `PyTorch`) serta memahami **intuisi visual** Aljabar Linear, Statistika/Probabilitas, dan Kalkulus Optimasi (*Gradient Descent*).

---

## Bagian A — Python Lanjut (Kunci Memahami Library AI)

### Modul 4.1 — Pemrograman Berorientasi Objek (OOP) untuk AI
- **Analogi:** `Class` = cetakan/blueprint model AI; `Object` = model yang sudah dilatih; `Method` = tombol aksi seperti `.fit()` dan `.predict()`.
- **Materi:** `class`, `__init__`, `self`, atribut & method, *Encapsulation*, *Inheritance* (pewarisan — persis seperti `nn.Module` di PyTorch!), dan *Dunder methods* (`__len__`, `__getitem__`, `__call__`).
- **Lab Interaktif:** *Build Your Own Mini-Estimator* — membuat class Python sendiri yang memiliki method `.fit(data)` dan `.predict(x)` agar langsung akrab dengan pola kerja Scikit-Learn & PyTorch.

### Modul 4.2 — Gaya *Pythonic*: Comprehension, Lambda, Generator & Decorator
- **Materi:** List/Dict comprehension, `zip()`, `enumerate()`, `lambda`, `map`/`filter`, konsep *Generator* (`yield` — penting untuk *DataLoader* / batching dataset besar agar RAM tidak penuh), dan pengenalan *Decorator* (`@`).
- **Lab Interaktif:** *Batch Data Generator Lab* — menulis generator Python yang memecah 1.000 data menjadi potongan mini-batch berukuran 32 secara hemat memori.

---

## Bagian B — Matematika Visual untuk AI (Ramah Non-IT)

### Modul 4.3 — Vektor, Matriks & *Dot Product* secara Visual
- **Analogi:** Vektor = panah arah & daftar fitur (misal `[luas_rumah, jumlah_kamar]`); Matriks = tabel data atau mesin pengubah ruang; *Dot Product* = ukuran seberapa searah/mirip dua vektor.
- **Materi:** Penjumlahan vektor, perkalian skalar, *dot product*, perkalian matriks (aturan dimensi/shape), dan *transpose*.
- **Lab Interaktif:** *Vector & Matrix Transformer* — menggeser slider angka pada matriks 2x2 dan melihat grid 2D berputar/meregang secara langsung, serta mencoba kemiripan kosinus (*cosine similarity*) antar profil pengguna.

### Modul 4.4 — Statistika & Probabilitas untuk Data
- **Analogi:** Memahami "cerita" di balik sekumpulan angka sebelum menyuruh komputer belajar darinya.
- **Materi:** Mean vs Median (efek *outlier*), Varians & Standar Deviasi (sebaran data), Korelasi vs Kausalitas, Distribusi Normal (*Bell Curve*), dan intuisi Probabilitas Bersyarat (*Conditional Probability* / Bayes dasar).
- **Lab Interaktif:** *Outlier & Distribution Playground* — menarik satu titik data ekstrem pada grafik dan melihat bagaimana *Mean* langsung bergeser drastis sementara *Median* tetap stabil.

### Modul 4.5 — Intuisi Kalkulus & *Gradient Descent* (Jantung Pelatihan AI)
- **Analogi:** Berada di puncak gunung berkabut gelap gulita dan ingin mencari titik lembah terendah dengan merasakan kemiringan tanah di bawah kaki (*turunan / gradien*), lalu melangkah turun sedikit demi sedikit (*learning rate*).
- **Materi:** Apa itu fungsi *Loss* (ukuran kesalahan), arti turunan (*slope/gradient*), rumus pembaruan parameter $w_{\text{baru}} = w_{\text{lama}} - \eta \cdot \text{gradien}$, dan *Chain Rule* secara intuitif (dasar *Backpropagation*).
- **Lab Interaktif:** *Gradient Descent Hill Simulator* — memilih titik awal dan menggeser slider **Learning Rate ($\eta$)** lalu menekan `Step`:
  - $\eta$ terlalu kecil → jalan sangat lambat.
  - $\eta$ pas → mulus menuju dasar lembah.
  - $\eta$ terlalu besar → melompat-lompat liar (*diverge*).

---

## Boss Challenge Fase 4: *From-Scratch Gradient Descent Optimizer Class*
- **Tantangan:** Menggabungkan OOP Python dan intuisi kalkulus untuk menulis class `SimpleOptimizer` dalam Python murni yang mencari titik minimum sebuah fungsi kuadratik dan memplot jejak langkahnya di grafik.
- **Reward:** Badge **AI Mathematician** + membuka Fase 5.

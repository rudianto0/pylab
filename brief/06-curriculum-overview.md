# 06 — Curriculum Overview & Roadmap (Non-IT → ML & Deep Learning)

## 1. Filosofi Desain Kurikulum
Kurikulum **LearnPy Lab** dirancang khusus agar seseorang yang **sama sekali belum pernah coding (non-IT)** dapat berkembang secara sistematis hingga memahami dan membangun sistem **Machine Learning & Deep Learning**.

Kunci keberhasilannya adalah **tidak ada lompatan konsep**:
- Logika dibangun dulu sebelum sintaks (Fase 0–1).
- Fundamental Python & Algoritma dikuatkan sebelum menyentuh library AI (Fase 2–3).
- Matematika AI diajarkan secara **visual & intuitif** bersamaan dengan Python lanjutan (Fase 4).
- Data Science, Machine Learning, hingga Deep Learning dibangun dari pemahaman prinsip kerja (*from scratch*) sebelum memakai library modern (Fase 5–7).

---

## 2. Peta Jalan 8 Fase

| Fase | Judul | Mode Belajar Utama | Fokus & Hasil Akhir | Detail Brief |
| :--- | :--- | :--- | :--- | :--- |
| **Fase 0** | Berpikir Komputasional & Logika | 100% Blok Visual & Simulasi | Cara berpikir terstruktur, urutan, pola, logika Boolean & gerbang logika. | [phase-0](./curriculum/phase-0-computational-thinking.md) |
| **Fase 1** | Algoritma Dasar & Flowchart | Blok + Flowchart + Live Python Preview | Variabel, percabangan, perulangan, tracing memori, pola algoritma inti. | [phase-1](./curriculum/phase-1-algorithms-and-flowchart.md) |
| **Fase 2** | Fundamental Python Kuat | Hybrid (Blok ↔ Kode) → Code Puzzle → Python | Sintaks Python, struktur data bawaan, fungsi, error handling, modularisasi. | [phase-2](./curriculum/phase-2-python-fundamentals.md) |
| **Fase 3** | Struktur Data, Algoritma & Problem Solving | Full Python + Algorithm Visualizer | Big-O, Searching, Sorting, Stack/Queue, Rekursi, Tree/Graph, Greedy & DP dasar. | [phase-3](./curriculum/phase-3-dsa-and-problem-solving.md) |
| **Fase 4** | Python Lanjut & Matematika Visual untuk AI | Pythonic Lab + Interactive Math Visualizer | OOP, Comprehension, Generator + Vektor/Matriks, Statistika, Probabilitas, & Gradient Descent visual. | [phase-4](./curriculum/phase-4-advanced-python-and-ai-math.md) |
| **Fase 5** | Data Science & Scientific Python | Pyodide Lab (NumPy, Pandas, Grafik) | Komputasi vektor NumPy, olah & bersihkan data Pandas, EDA visual. | [phase-5](./curriculum/phase-5-data-science-python.md) |
| **Fase 6** | Machine Learning Fundamental | Interactive ML Sandbox + Scikit-Learn | Regresi, Klasifikasi, Clustering, Evaluasi, Overfitting, Feature Engineering & Pipeline. | [phase-6](./curriculum/phase-6-machine-learning.md) |
| **Fase 7** | Deep Learning Fundamental & Capstone | Visual NN Lab + NumPy-from-Scratch + PyTorch/Colab | Neuron, MLP, Backpropagation dari nol, Optimizer, CNN, RNN, Attention/Transformer, & Proyek Akhir. | [phase-7](./curriculum/phase-7-deep-learning-and-capstone.md) |

---

## 3. Struktur Wajib 3 Tahap per Modul & Aturan Transisi
- **Alur Wajib Setiap Modul (*Read → Quiz → Practice*):**
  1. **Materi Bacaan:** Setiap modul wajib memiliki bahan bacaan komprehensif (penjelasan konsep, analogi, contoh, dan rangkuman poin kunci) sebelum pengguna masuk ke latihan.
  2. **Kuis Pilihan Ganda:** Soal pilihan ganda interaktif dengan pembahasan untuk menguji pemahaman bacaan (harus lulus agar Tahap Praktik terbuka).
  3. **Lab Praktik Interaktif:** Praktik langsung sesuai mode fase (Blok, Flowchart, Code Puzzle, Bug Hunter, Visualizer, Python/ML/DL).
- **Progresif Terbuka Fleksibel:** Secara default, pengguna diarahkan mengikuti urutan Fase 0 → Fase 7 agar fondasi kuat. Namun, tersedia tombol **"Skip / Uji Penempatan"** di tiap fase bagi pengguna yang sudah punya dasar tertentu agar tidak merasa terkekang.
- **Gradual Release of Scaffolding:**
  - Fase 0: **100% Visual/Blok** (nol ketik kode).
  - Fase 1: **80% Blok/Flowchart, 20% Preview Python** (hanya melihat & memahami).
  - Fase 2: **40% Blok/Code Puzzle, 60% Ketik Python**.
  - Fase 3–7: **Full Python + Visual Lab Interaktif**.

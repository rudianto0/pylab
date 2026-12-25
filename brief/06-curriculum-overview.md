# 06 — Curriculum Overview & Roadmap (Non-IT → Practical ML & Deep Learning)

## 1. Filosofi Desain Kurikulum (Strict & Zero-Blocker)
Kurikulum **LearnPy Lab** dirancang ulang agar pemula **non-IT** berkembang secara bertahap hingga mampu memahami, melatih, mendiagnosis, dan membangun sistem **Machine Learning & Deep Learning** tanpa *cliff-edge* (lompatan konsep) dan tanpa *illusion of competence*.

Prinsip inti yang ditegakkan:
1. **Proporsi Terbalik Diperbaiki:** Matematika AI, Data Wrangling/EDA, Machine Learning, dan Deep Learning mendapat porsi modul paling banyak — bukan paling sedikit.
2. **Tidak Ada Kunci Jawaban di `starterCode`:** Setiap modul praktik menggunakan `# TODO` terpandu, *Code Puzzle*, atau *Bug Hunter*. Learner wajib berpikir dan menulis logika sebelum lolos `testCases`.
3. **Logika & Tracing Dulu Sebelum Library:** Fundamental Python, *aliasing vs copy*, `try/except`, dan pola `.fit()/.predict()` dibangun sebelum masuk ke `numpy`, `pandas`, `scikit-learn`, dan `PyTorch`.
4. **Applied DSA untuk AI (Bukan Competitive Programming):** Fase 3 difokuskan pada Big-O intuitif, hash lookup (`dict`/`set`), rekursi + Call Stack, dan Tree/DAG/Graph (jembatan ke Decision Tree & Computational Graph).
5. **Real-World ML/DL Reality:** Wajib mencakup *Data Leakage*, *Feature Scaling*, *Precision/Recall/F1/ROC-AUC*, *Class Imbalance*, *GBDT/Boosting*, *Cross-Validation & Pipeline*, *Overfit-1-Batch debugging*, *PyTorch Training Loop*, *Transfer Learning*, dan *Self-Attention lengkap (`Q, K, V`)*.

---

## 2. Peta Jalan 9 Fase (Fase 0 → Fase 8)

| Fase | Judul | Mode Belajar Utama | Fokus & Hasil Akhir |
| :--- | :--- | :--- | :--- |
| **Fase 0** | Berpikir Komputasional & Logika | Blok Visual & Simulasi Sirkuit | Sequence, pola berulang, operator perbandingan, dan logika Boolean (`AND`/`OR`/`NOT`). |
| **Fase 1** | Algoritma Dasar & Flowchart | Flowchart + Memory Trace + Hybrid Python | Variabel, aritmetika (`//`, `%`), percabangan, `for`, `while` (+ infinite loop), `nested loop` & akumulator. |
| **Fase 2** | Fundamental Python & Debugging | Code Puzzle + Bug Hunter + Python | String & slicing, List/Tuple & *aliasing vs copy*, Dict/Set, Fungsi & Scope, `try/except`, File/JSON. |
| **Fase 3** | Applied Problem Solving (Jembatan AI) | Python + Sorting & Graph Visualizer | Big-O intuitif, Binary Search & Hash Lookup, Rekursi & Call Stack + Memoization, Tree/DAG & BFS/DFS. |
| **Fase 4** | Python untuk AI & Matematika Visual | Pythonic Lab + Math Visualizer | OOP `.fit()/.predict()`, Comprehension & Generator (`yield`), Vektor/Matriks & *shape*, Statistika & Outlier, Probabilitas & Bayes, Turunan/Chain Rule & Gradient Descent. |
| **Fase 5** | Data Wrangling & EDA Nyata | Pyodide Lab (NumPy & Pandas) | NumPy `shape`/`axis`/`broadcasting`/`@`, Pandas CSV/`.loc`/cleaning/`groupby`/`merge`/encoding, dan EDA visual. |
| **Fase 6** | Machine Learning Fundamental & Praktis | Interactive ML Sandbox + Scikit-Learn | Data split & Data Leakage, Linear Regression *from scratch* & metrik (MAE/MSE/RMSE/R²), Bias-Variance & Regularisasi L1/L2, Logistic Regression & Sigmoid, Feature Scaling & KNN, Confusion Matrix/Precision/Recall/F1/ROC-AUC/Threshold, Decision Tree/Random Forest/GBDT, K-Means & PCA, Pipeline & Cross-Validation. |
| **Fase 7** | Deep Learning Fundamentals (NumPy → PyTorch) | Visual NN Lab + NumPy + PyTorch Guide | Perceptron/XOR & Aktivasi (ReLU/Sigmoid/Tanh/Softmax), Loss (BCE/CE) & Chain Rule Backprop, MiniNeuralNet *from scratch*, Optimizer & Regularisasi DL (SGD/Momentum/Adam, Dropout, BatchNorm, Early Stopping), Debugging DL, dan Transisi PyTorch (`nn.Module`, `DataLoader`, Training Loop). |
| **Fase 8** | Arsitektur Modern & Capstone Industri | Visual Lab + NumPy + Colab Export (PyTorch) | CNN lengkap (channel, stride, padding, pooling & Transfer Learning), NLP Sekuensial (Tokenization, Embedding, RNN/LSTM), Self-Attention lengkap (`Q, K, V`, masking, Multi-Head), Workflow Notebook/Colab & Ekspor PyTorch Capstone. |

---

## 3. Struktur Wajib 3 Tahap per Modul (*Read → Quiz → Practice*)
1. **Materi Bacaan:** Ringkasan konsep, penjelasan bertahap dengan contoh kode nyata, dan poin kunci (*key takeaways*).
2. **Kuis Analitis (min. 2–3 soal):** Menguji pemahaman alasan (*mengapa*), prediksi output, dan deteksi kesalahan umum — bukan sekadar hafalan definisi.
3. **Lab Praktik Interaktif:** Wajib mengisi `# TODO`, memperbaiki bug (*Bug Hunter*), menyusun *Code Puzzle*, atau mengarahkan simulasi visual sebelum `testCases` bernilai lulus.

---

## 4. Transisi & Scaffolding
- **Fase 0:** 100% visual/blok + simulasi sirkuit Boolean (tanpa sintaks berat).
- **Fase 1:** Transisi bertahap ke Python dengan *Memory Trace* dan *Flowchart Builder*.
- **Fase 2–3:** *Code Puzzle*, *Bug Hunter*, dan Python murni terstruktur.
- **Fase 4–8:** Full Python + Pyodide (`numpy`, `pandas`, `scikit-learn`) + Visual Sandbox interaktif + Ekspor Google Colab (`.ipynb`) berisi template **PyTorch nyata**.

# Curriculum — Fase 6: Machine Learning Fundamental

- **Target:** Memahami cara kerja algoritma Machine Learning dari intuisi, implementasi sederhana, hingga praktik profesional menggunakan `scikit-learn` di browser.
- **Mode Utama:** Interactive ML Sandbox (kanvas titik data + decision boundary) + Pyodide (`numpy` + `scikit-learn`) + Bug Hunter (deteksi *data leakage* & *overfitting*).
- **Tujuan Akhir Fase:** Mampu memilih algoritma ML yang tepat, melatih, mengevaluasi, mendiagnosis masalah model (*overfitting/underfitting*), dan membangun pipeline ML yang benar.

---

## Daftar Modul & Eksperimen Interaktif

### Modul 6.1 — Cara Mesin "Belajar": Supervised vs Unsupervised & Data Split
- **Analogi:** Belajar untuk ujian — `Train Set` adalah soal latihan, `Validation Set` adalah try-out, dan `Test Set` adalah ujian akhir yang soalnya tidak boleh bocor (*Data Leakage*).
- **Materi:** Perbedaan *Supervised* (Regresi & Klasifikasi) vs *Unsupervised* (Clustering & Reduksi Dimensi), `train_test_split`, dan bahaya mengevaluasi model pada data latihnya sendiri.
- **Lab Interaktif:** *Data Leakage Detective* — menemukan bug kebocoran data pada kode preprocessing dan melihat efeknya pada skor evaluasi.

### Modul 6.2 — Regresi Linear (*From Scratch* dengan NumPy → `scikit-learn`)
- **Analogi:** Menarik satu garis lurus paling pas di tengah sebaran titik data harga rumah vs luas tanah.
- **Materi:** Persamaan garis $\hat{y} = wx + b$, *Mean Squared Error* (MSE), mencari $w$ dan $b$ terbaik dengan Gradient Descent (NumPy), lalu membandingkannya dengan `LinearRegression` dari `scikit-learn`. Metrik evaluasi: MAE, MSE, RMSE, $R^2$.
- **Lab Interaktif:** *Fit the Line Manually vs AI* — pengguna menggeser slider kemiringan & intercept secara manual untuk mengecilkan MSE, lalu melihat Gradient Descent menemukannya otomatis.

### Modul 6.3 — *Bias-Variance Tradeoff*: Overfitting vs Underfitting & Regularisasi
- **Analogi:** Siswa yang tidak belajar (*Underfitting*), siswa yang menghafal jawaban try-out persis tanpa paham konsep (*Overfitting*), vs siswa yang paham pola (*Good Generalization*).
- **Materi:** *Polynomial Regression*, kurva error *train vs validation*, dan cara mencegah overfitting dengan Regularisasi (**Ridge / L2** dan **Lasso / L1**).
- **Lab Interaktif:** *Overfitting Slider Lab* — menggeser derajat polinomial (1 sampai 15) dan kekuatan regularisasi $\alpha$, lalu langsung melihat kurva mulai "meliuk-liuk berlebihan" mengikuti noise.

### Modul 6.4 — Klasifikasi Dasar: Logistic Regression & KNN
- **Materi:** Mengubah prediksi angka menjadi probabilitas (fungsi **Sigmoid**) pada *Logistic Regression*, konsep jarak tetangga terdekat pada **K-Nearest Neighbors (KNN)**, serta pentingnya *Feature Scaling* (`StandardScaler`).
- **Lab Interaktif:** *Click-to-Classify Boundary Lab* — pengguna mengklik kanvas untuk menaruh titik kelas Biru & Merah, mengganti nilai `K` (1, 3, 7, 15), dan langsung melihat *Decision Boundary* berubah.

### Modul 6.5 — Metrik Evaluasi Klasifikasi (Lebih dari Sekadar Akurasi!)
- **Analogi:** Tes deteksi penyakit langka (99% orang sehat) — model bodoh yang menebak "semua sehat" punya akurasi 99%, padahal berbahaya!
- **Materi:** *Confusion Matrix* (TP, FP, TN, FN), **Precision**, **Recall**, **F1-Score**, dan konsep *Decision Threshold* / ROC-AUC.
- **Lab Interaktif:** *Threshold Tradeoff Simulator* — menggeser ambang probabilitas (0.1 → 0.9) untuk kasus deteksi spam atau diagnosis medis dan melihat Precision & Recall saling tarik-menarik.

### Modul 6.6 — Model Berbasis Pohon: Decision Tree, Random Forest & Ensemble
- **Analogi:** Decision Tree = permainan tebak-tebakan "Ya/Tidak"; Random Forest = bertanya ke 100 juri berbeda lalu mengambil suara terbanyak (*voting*).
- **Materi:** Konsep *Gini/Entropy* secara intuitif, `max_depth`, *Bagging* (Random Forest), dan pengenalan *Boosting* (Gradient Boosting).
- **Lab Interaktif:** *Tree Depth Visualizer* — melihat bagaimana Decision Tree memotong area 2D menjadi kotak-kotak lurus, dan bagaimana Random Forest menghaluskan batas keputusan tersebut.

### Modul 6.7 — Unsupervised Learning: K-Means Clustering & PCA
- **Materi:** Mengelompokkan data tanpa label dengan **K-Means** (metode *Elbow* untuk memilih jumlah cluster), serta meringkas banyak fitur menjadi 2 dimensi dengan **PCA** agar mudah divisualisasikan.
- **Lab Interaktif:** *K-Means Step-by-Step* — menyaksikan titik pusat (*centroid*) berpindah langkah demi langkah sampai tiap kelompok data stabil.

### Modul 6.8 — Workflow ML Profesional: Pipeline & Cross-Validation
- **Materi:** Menggabungkan *imputation*, *scaling*, *encoding*, dan model ke dalam satu `sklearn.pipeline.Pipeline` agar bersih dan bebas *data leakage*, plus `K-Fold Cross-Validation` & `GridSearchCV`.

---

## Boss Challenge Fase 6: *End-to-End ML Classifier & Diagnostics*
- **Tantangan:** Membangun pipeline `scikit-learn` lengkap di browser (preprocessing → cross-validation → komparasi minimal 2 model, misal Logistic Regression vs Random Forest → tuning hyperparameter → evaluasi F1-score & Confusion Matrix) hingga mencapai target performa pada *hidden test set*.
- **Reward:** Badge **ML Engineer** + membuka Fase 7.

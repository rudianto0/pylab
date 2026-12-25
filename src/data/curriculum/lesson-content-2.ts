import type { LessonSupplementalContent } from "./lesson-content-1";

export const LESSON_CONTENT_PART_2: Record<string, LessonSupplementalContent> = {
  "4-1-oop-estimator-fit-predict": {
    readingMaterial: {
      summary:
        "OOP membungkus data (state) dan perilaku (method) dalam satu `class`. Hampir semua library ML/DL (Scikit-Learn & PyTorch) dibangun di atas pola ini.",
      sections: [
        {
          heading: "Konstruktor `__init__` & `self`",
          body: "`__init__` menyiapkan atribut awal saat objek dibuat. Parameter `self` memungkinkan setiap objek menyimpan parameternya sendiri secara independen.",
          codeExample: `class ModelKu:
    def __init__(self):
        self.mean = 0.0
    def fit(self, data):
        self.mean = sum(data) / len(data)
        return self`,
        },
      ],
      keyTakeaways: [
        "`.fit()` melatih model dan menyimpan parameter di `self.*`.",
        "`.predict()` memakai parameter yang sudah dipelajari.",
      ],
    },
    quiz: [
      {
        id: "q-41-1",
        question: "Method khusus yang otomatis berjalan saat objek dibuat dari `class` adalah...",
        options: ["__start__", "__init__", "__fit__"],
        correctIndex: 1,
        explanation: "`__init__` adalah konstruktor Python untuk menginisialisasi state objek.",
      },
      {
        id: "q-41-2",
        question: "Mengapa `self.mean` dipakai alih-alih variabel lokal `mean` di dalam `fit()`?",
        options: [
          "Agar nilainya tetap tersimpan di objek dan bisa dibaca oleh `predict()`",
          "Agar Python tidak bisa mengubah nilainya",
          "Hanya konvensi kosmetik",
        ],
        correctIndex: 0,
        explanation: "Variabel lokal hilang setelah `fit()` selesai; atribut `self.*` bertahan di objek.",
      },
    ],
  },
  "4-2-comprehension-dan-generator-batch": {
    readingMaterial: {
      summary:
        "List comprehension meringkas transformasi data, sedangkan Generator (`yield`) menghasilkan satu mini-batch per waktu tanpa memuat seluruh dataset ke RAM.",
      sections: [
        {
          heading: "Mengapa Generator Krusial di Deep Learning?",
          body: "Dataset gambar/teks sering berukuran puluhan GB — jauh lebih besar dari RAM. Dengan `yield`, model hanya memuat 1 batch (misal 32 sampel) di memori saat satu langkah training.",
          codeExample: `def buat_batch(data, ukuran):
    for i in range(0, len(data), ukuran):
        yield data[i:i + ukuran]`,
        },
      ],
      keyTakeaways: [
        "`yield` membuat fungsi menjadi generator yang hemat memori (lazy evaluation).",
        "Konsep ini identik dengan `DataLoader` di PyTorch.",
      ],
    },
    quiz: [
      {
        id: "q-42-1",
        question: "Keunggulan utama generator (`yield`) dibanding mengembalikan `list` penuh untuk 10 juta data adalah...",
        options: [
          "Jauh lebih hemat memori RAM karena memproses bertahap",
          "Otomatis menggunakan GPU",
          "Menghapus duplikat secara otomatis",
        ],
        correctIndex: 0,
        explanation: "Generator hanya menyimpan posisi saat ini, bukan seluruh 10 juta item sekaligus.",
      },
      {
        id: "q-42-2",
        question: "Apa hasil `[x**2 for x in [1, 2, 3, 4] if x % 2 == 0]`?",
        options: ["[1, 4, 9, 16]", "[4, 16]", "[2, 4]"],
        correctIndex: 1,
        explanation: "Hanya angka genap (2 dan 4) yang diambil lalu dikuadratkan.",
      },
    ],
  },
  "4-3-vektor-matriks-shape": {
    readingMaterial: {
      summary:
        "Data di AI direpresentasikan sebagai vektor/matriks. *Dot product* mengalikan elemen seposisi lalu menjumlahkannya — inilah inti perhitungan neuron buatan.",
      sections: [
        {
          heading: "Aturan Emas Perkalian Matriks",
          body: "Jika `A` berdimensi `(m, k)` dan `B` berdimensi `(k, n)`, maka `A @ B` valid dan menghasilkan dimensi `(m, n)`. Dimensi 'dalam' (`k`) wajib sama!",
        },
      ],
      keyTakeaways: [
        "Dot product menghasilkan 1 skalar ukuran kemiripan / kombinasi linear.",
        "Mayoritas bug awal di Deep Learning berasal dari ketidakcocokan `shape` matriks.",
      ],
    },
    quiz: [
      {
        id: "q-43-1",
        question: "Jika matriks `X` ber-shape `(32, 10)` dan `W` ber-shape `(10, 4)`, berapa shape `X @ W`?",
        options: ["(10, 10)", "(32, 4)", "(4, 32)"],
        correctIndex: 1,
        explanation: "Dimensi dalam (10) saling bertemu dan hilang, menyisakan dimensi luar `(32, 4)`.",
      },
      {
        id: "q-43-2",
        question: "Berapa hasil dot product `[2, 3] · [4, 5]`?",
        options: ["14", "23", "30"],
        correctIndex: 1,
        explanation: "`2*4 + 3*5 = 8 + 15 = 23`.",
      },
    ],
  },
  "4-4-statistika-probabilitas-ai": {
    readingMaterial: {
      summary:
        "Memahami distribusi data (mean vs median, varians) dan probabilitas bersyarat (Bayes) mencegah kita tertipu oleh outlier maupun angka akurasi palsu.",
      sections: [
        {
          heading: "Teorema Bayes & Base Rate Fallacy",
          body: "Meski akurasi tes medis 99%, jika penyakitnya sangat langka (prior 1%), mayoritas hasil 'Positif' tetap bisa berupa *False Positive*! Inilah mengapa memahami prior dan distribusi sangat penting di ML.",
        },
      ],
      keyTakeaways: [
        "Gunakan Median bila data memiliki outlier ekstrem.",
        "Varians mengukur seberapa jauh titik data menyebar dari rata-rata.",
        "Bayes: `P(A|B) = P(B|A) * P(A) / P(B)`.",
      ],
    },
    quiz: [
      {
        id: "q-44-1",
        question: "Jika ada satu outlier ekstrem (gaji 100x lipat lebih tinggi), ukuran pusat mana yang paling stabil?",
        options: ["Mean (rata-rata)", "Median (nilai tengah)", "Varians"],
        correctIndex: 1,
        explanation: "Median tidak tertarik secara drastis oleh nilai ekstrem.",
      },
      {
        id: "q-44-2",
        question: "Jika semua angka di dataset bernilai sama persis `[5, 5, 5, 5]`, berapakah variansnya?",
        options: ["5.0", "0.0", "1.0"],
        correctIndex: 1,
        explanation: "Tidak ada sebaran dari rata-rata sehingga varians adalah `0.0`.",
      },
    ],
  },
  "4-5-boss-gradient-descent-chain-rule": {
    readingMaterial: {
      summary:
        "Gradient Descent memperkecil fungsi Loss dengan melangkah berlawanan arah gradien (`w = w - lr * grad`). *Chain Rule* menghitung gradien untuk fungsi berlapis.",
      sections: [
        {
          heading: "Memilih Learning Rate (`lr`)",
          body: "Terlalu kecil → training sangat lambat. Terlalu besar → langkah melompat melewati lembah dan *diverge*. Nilai `lr` yang tepat membuat Loss turun mulus.",
          codeExample: `grad = 2 * (w - 3)
w = w - lr * grad`,
        },
      ],
      keyTakeaways: [
        "Gradien positif → kurangi `w`; gradien negatif → tambah `w`.",
        "Chain Rule adalah dasar matematis Backpropagation.",
      ],
    },
    quiz: [
      {
        id: "q-45-1",
        question: "Apa yang terjadi jika Learning Rate (`lr`) terlalu besar?",
        options: [
          "Langsung menemukan minimum global",
          "Bobot melompat-lompat liar dan gagal konvergen (diverge)",
          "Gradien berubah menjadi 0",
        ],
        correctIndex: 1,
        explanation: "Langkah yang terlalu panjang terus melampaui dasar kurva Loss.",
      },
      {
        id: "q-45-2",
        question: "Pada `L(w) = (w - 3)^2`, berapa nilai gradien tepat di titik minimum `w = 3`?",
        options: ["0", "3", "6"],
        correctIndex: 0,
        explanation: "`2 * (3 - 3) = 0` — di dasar lembah kemiringannya datar.",
      },
    ],
  },
  "5-1-numpy-array-shape-vectorization": {
    readingMaterial: {
      summary:
        "NumPy mempercepat komputasi Python hingga puluhan kali lipat berkat array bertipe seragam dan *vectorization* (operasi langsung di level C tanpa loop Python).",
      sections: [
        {
          heading: "Memahami `.shape` & Slicing 2D",
          body: "Pada array 2D, indeks pertama adalah **baris** dan indeks kedua adalah **kolom**. `matriks[:, 0]` berarti 'ambil semua baris pada kolom 0'.",
        },
      ],
      keyTakeaways: [
        "`.reshape(baris, kolom)` wajib memiliki total elemen yang sama.",
        "Selalu biasakan mengganti loop aritmetika dengan operasi vektor NumPy.",
      ],
    },
    quiz: [
      {
        id: "q-51-1",
        question: "Jika `m` memiliki shape `(2, 3)`, apa arti `m[:, 0]`?",
        options: [
          "Baris pertama saja",
          "Seluruh baris pada kolom pertama",
          "Elemen terakhir",
        ],
        correctIndex: 1,
        explanation: "Tanda `:` berarti semua baris, `0` berarti kolom indeks 0.",
      },
      {
        id: "q-51-2",
        question: "Apakah array 1D berisi 6 elemen bisa di-reshape menjadi `(2, 4)`?",
        options: ["Ya", "Tidak, akan ValueError karena 2×4 ≠ 6", "Ya dengan padding nol"],
        correctIndex: 1,
        explanation: "Total elemen sebelum dan sesudah reshape harus sama persis.",
      },
    ],
  },
  "5-2-numpy-broadcasting-axis-matmul": {
    readingMaterial: {
      summary:
        "`axis=0` meringkas menurun per kolom; `axis=1` meringkas mendatar per baris. Broadcasting menyelaraskan shape secara otomatis saat melakukan aritmetika.",
      sections: [
        {
          heading: "Broadcasting dalam Normalisasi Fitur",
          body: "Jika `X` ber-shape `(3, 2)` dan `mean_kolom` ber-shape `(2,)`, `X - mean_kolom` otomatis mengurangi setiap baris dengan rata-rata kolomnya tanpa loop.",
        },
      ],
      keyTakeaways: [
        "Gunakan `@` untuk perkalian matriks; `*` adalah perkalian elemen-demi-elemen.",
        "`axis=0` = per kolom; `axis=1` = per baris.",
      ],
    },
    quiz: [
      {
        id: "q-52-1",
        question: "Apa perbedaan utama `A * B` dan `A @ B` di NumPy?",
        options: [
          "`*` mengalikan elemen seposisi; `@` melakukan perkalian matriks",
          "Keduanya selalu identik",
          "`@` hanya untuk bilangan kompleks",
        ],
        correctIndex: 0,
        explanation: "Element-wise (`*`) vs Matrix Multiplication (`@`) memiliki aturan shape dan hasil berbeda.",
      },
      {
        id: "q-52-2",
        question: "Untuk matriks data `(100, 5)` (100 sampel, 5 fitur), `X.mean(axis=0)` menghasilkan shape apa?",
        options: ["(100,)", "(5,)", "(1,)"],
        correctIndex: 1,
        explanation: "`axis=0` meruntuhkan baris (100), menyisakan 5 nilai rata-rata fitur.",
      },
    ],
  },
  "5-3-pandas-eda-groupby-encoding": {
    readingMaterial: {
      summary:
        "EDA menggali pola lewat agregasi (`.groupby()`), sementara *One-Hot Encoding* (`pd.get_dummies`) mengubah kategori teks menjadi kolom numerik biner tanpa urutan palsu.",
      sections: [
        {
          heading: "Kenapa One-Hot Encoding?",
          body: "Jika kota di-kodekan `Jakarta=1, Bandung=2, Surabaya=3`, model linear bisa salah mengira `Surabaya = 3 × Jakarta`. One-Hot Encoding menghindari asumsi urutan palsu tersebut.",
        },
      ],
      keyTakeaways: [
        "`.groupby(kolom)[target].mean()` cepat mengungkap perbedaan antar segmen.",
        "Gunakan `dtype=int` pada `pd.get_dummies` agar hasilnya `0/1` bersih.",
      ],
    },
    quiz: [
      {
        id: "q-53-1",
        question: "Mengapa One-Hot Encoding lebih aman daripada angka 1/2/3 untuk fitur kategori nominal seperti nama kota?",
        options: [
          "Agar model tidak mengasumsikan urutan numerik palsu antar kota",
          "Agar jumlah kolom selalu berkurang",
          "Karena Pandas tidak mendukung angka 3",
        ],
        correctIndex: 0,
        explanation: "Kota tidak memiliki tingkatan matematis.",
      },
      {
        id: "q-53-2",
        question: "Perintah Pandas untuk menghitung rata-rata harga per kota adalah...",
        options: [
          "df.groupby('kota')['harga'].mean()",
          "df.mean('kota', 'harga')",
          "df.sort_values('kota')",
        ],
        correctIndex: 0,
        explanation: "`groupby` mengelompokkan baris berdasarkan kolom kategori lalu mengagregasi.",
      },
    ],
  },
  "5-4-boss-pandas-cleaning-pipeline": {
    readingMaterial: {
      summary:
        "Sebelum melatih model ML, bersihkan duplikat, tangani nilai kosong (`NaN`), lalu pisahkan matriks fitur `X` (2D) dan target `y` (1D).",
      sections: [
        {
          heading: "Mengapa Median Sering Dipilih untuk Imputasi?",
          body: "Pada kolom seperti harga rumah atau gaji yang condong (*skewed*) oleh outlier, median jauh lebih representatif dibanding mean.",
        },
      ],
      keyTakeaways: [
        "Selalu pakai `.copy()` setelah filter / `drop_duplicates()`.",
        "`scikit-learn` mewajibkan `X` berbentuk 2D `(n_sampel, n_fitur)`.",
      ],
    },
    quiz: [
      {
        id: "q-54-1",
        question: "Mengapa `df[['luas']]` (kurung siku ganda) dipakai saat membentuk `X`?",
        options: [
          "Agar tetap berbentuk 2D `(n, 1)` sesuai syarat scikit-learn",
          "Agar otomatis terurut",
          "Agar menghilangkan NaN",
        ],
        correctIndex: 0,
        explanation: "Satu pasang kurung `df['luas']` menghasilkan Series 1D, bukan DataFrame 2D.",
      },
      {
        id: "q-54-2",
        question: "Method untuk mengecek total sel kosong di seluruh DataFrame adalah...",
        options: ["df.isna().sum().sum()", "df.drop_duplicates()", "df.shape()"],
        correctIndex: 0,
        explanation: "`sum()` pertama per kolom, `sum()` kedua menjumlahkan seluruh kolom.",
      },
    ],
  },
  "6-1-data-split-dan-data-leakage": {
    readingMaterial: {
      summary:
        "*Data Leakage* terjadi saat informasi dari data uji bocor ke proses training (termasuk preprocessing seperti scaling & imputation). Akibatnya skor uji palsu tinggi, namun gagal saat produksi.",
      sections: [
        {
          heading: "Urutan Wajib Anti-Leakage",
          body: "1) `train_test_split` LEBIH DULU. 2) `scaler.fit_transform(X_train)`. 3) `scaler.transform(X_test)` (TANPA `fit`!). Untuk data deret waktu (*time series*), jangan pakai random split!",
          codeExample: `X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25)
sc = StandardScaler()
X_tr_s = sc.fit_transform(X_tr)
X_te_s = sc.transform(X_te)  # Tanpa fit!`,
        },
      ],
      keyTakeaways: [
        "Jangan pernah memanggil `.fit()` atau `.fit_transform()` pada `X_test`.",
        "Selalu split data sebelum preprocessing statistik (mean, std, median).",
      ],
    },
    quiz: [
      {
        id: "q-61-1",
        question: "Manakah praktik yang menyebabkan *Data Leakage*?",
        options: [
          "Memanggil `scaler.fit_transform(X)` pada seluruh data sebelum `train_test_split`",
          "Memanggil `scaler.transform(X_test)` setelah `fit` di `X_train`",
          "Menggunakan `random_state=42`",
        ],
        correctIndex: 0,
        explanation: "Statistik (mean/std) dari data uji ikut masuk ke proses training.",
      },
      {
        id: "q-61-2",
        question: "Pada data transaksi harian (time-series), mengapa random `train_test_split` berbahaya?",
        options: [
          "Model bisa belajar dari masa depan untuk memprediksi masa lalu",
          "Karena Python melarang random pada tanggal",
          "Karena akurasi selalu menjadi 0%",
        ],
        correctIndex: 0,
        explanation: "Data time-series harus di-split secara kronologis.",
      },
    ],
  },
  "6-2-regresi-linear-from-scratch-dan-metrik": {
    readingMaterial: {
      summary:
        "Regresi memprediksi nilai kontinu. Evaluasi memakai MSE (menghukum error besar), MAE/RMSE (satuan asli), dan $R^2$ (proporsi varians yang dijelaskan model).",
      sections: [
        {
          heading: "Memahami $R^2$",
          body: "$R^2 = 1.0$ berarti prediksi sempurna. $R^2 = 0.0$ berarti model sama buruknya dengan menebak nilai rata-rata. $R^2 < 0$ berarti lebih buruk dari tebakan rata-rata!",
        },
      ],
      keyTakeaways: [
        "MAE mudah diinterpretasikan bisnis; MSE/RMSE lebih sensitif pada error besar.",
        "Selalu evaluasi model di data uji yang terpisah.",
      ],
    },
    quiz: [
      {
        id: "q-62-1",
        question: "Metrik mana yang memberi penalti lebih besar pada kesalahan prediksi yang sangat jauh (outlier)?",
        options: ["MAE", "MSE", "Accuracy"],
        correctIndex: 1,
        explanation: "MSE mengkuadratkan selisih error sehingga kesalahan besar membengkak kuadratik.",
      },
      {
        id: "q-62-2",
        question: "Jika model regresi menghasilkan $R^2 = 0.0$, artinya...",
        options: [
          "Model sempurna tanpa error",
          "Performa model hanya setara menebak rata-rata target `y`",
          "Dataset kosong",
        ],
        correctIndex: 1,
        explanation: "$R^2 = 0$ menandakan model tidak menangkap pola tambahan dibanding baseline rata-rata.",
      },
    ],
  },
  "6-3-bias-variance-dan-regularisasi": {
    readingMaterial: {
      summary:
        "Underfitting terjadi saat model terlalu sederhana (*High Bias*); Overfitting terjadi saat model menghafal noise (*High Variance*). Regularisasi L2 (Ridge) menahan besar bobot.",
      sections: [
        {
          heading: "Efek Penalti L2 (`alpha`)",
          body: "Ridge menambahkan `alpha * sum(w^2)` ke fungsi Loss. Ketika dua fitur saling berkorelasi kuat, regresi biasa sering memberi bobot ekstrem (+100 dan -97); Ridge menyusutkannya menjadi stabil.",
        },
      ],
      keyTakeaways: [
        "Semakin besar `alpha`, semakin kuat regularisasi (bobot makin kecil).",
        "L1 (Lasso) cenderung men-nol-kan fitur tidak penting; L2 (Ridge) mengecilkan bobot secara halus.",
      ],
    },
    quiz: [
      {
        id: "q-63-1",
        question: "Skor train = 99%, skor test = 62%. Masalah apa yang terjadi?",
        options: ["Underfitting (High Bias)", "Overfitting (High Variance)", "Data terlalu kecil tidak berpengaruh"],
        correctIndex: 1,
        explanation: "Gap besar antara skor train yang tinggi dan test yang rendah adalah gejala klasik overfitting.",
      },
      {
        id: "q-63-2",
        question: "Apa efek memperbesar parameter `alpha` pada Ridge Regression?",
        options: [
          "Norma bobot model mengecil / lebih terkendali",
          "Model makin mudah menghafal noise",
          "Data uji berubah menjadi data latih",
        ],
        correctIndex: 0,
        explanation: "Penalti L2 yang lebih besar mendorong bobot mendekati nol.",
      },
    ],
  },
  "6-4-logistic-regression-dan-scaling": {
    readingMaterial: {
      summary:
        "Logistic Regression adalah algoritma klasifikasi linear yang memetakan skor `w·x + b` melalui fungsi **Sigmoid** menjadi probabilitas `[0, 1]`.",
      sections: [
        {
          heading: "Dari Probabilitas ke Keputusan Kelas",
          body: "Secara default, probabilitas `>= 0.5` diprediksi sebagai kelas 1. Namun ambang batas (*threshold*) ini dapat digeser sesuai biaya bisnis *False Positive* vs *False Negative*.",
        },
      ],
      keyTakeaways: [
        "`sigmoid(0) == 0.5`.",
        "`.predict_proba()` mengembalikan peluang tiap kelas, bukan hanya label 0/1.",
      ],
    },
    quiz: [
      {
        id: "q-64-1",
        question: "Berapakah rentang nilai output dari fungsi Sigmoid?",
        options: ["[-1, 1]", "[0, 1]", "[0, tak hingga]"],
        correctIndex: 1,
        explanation: "Sigmoid memetakan seluruh bilangan riil ke rentang probabilitas 0 sampai 1.",
      },
      {
        id: "q-64-2",
        question: "Berapa nilai `sigmoid(0)`?",
        options: ["0.0", "0.5", "1.0"],
        correctIndex: 1,
        explanation: "`1 / (1 + e^0) = 1 / 2 = 0.5`.",
      },
    ],
  },
  "6-5-metrik-klasifikasi-imbalanced": {
    readingMaterial: {
      summary:
        "Pada dataset tidak seimbang (fraud, penyakit langka), **Accuracy sangat menyesatkan**. Gunakan Confusion Matrix, **Precision**, **Recall**, dan **F1-Score**.",
      sections: [
        {
          heading: "Precision vs Recall",
          body: "**Precision** = dari semua yang ditebak positif, berapa yang benar? **Recall** = dari semua yang memang positif asli, berapa yang berhasil tertangkap? **F1** adalah rata-rata harmonis keduanya.",
        },
      ],
      keyTakeaways: [
        "Fraud / deteksi penyakit berbahaya → prioritaskan **Recall**.",
        "Filter email spam penting → prioritaskan **Precision**.",
      ],
    },
    quiz: [
      {
        id: "q-65-1",
        question: "Pada deteksi transaksi penipuan (1% fraud), model yang menebak 'Normal' untuk SEMUA transaksi memiliki...",
        options: [
          "Akurasi 99% dan Recall 0%",
          "Akurasi 0% dan Recall 99%",
          "F1-Score 1.0",
        ],
        correctIndex: 0,
        explanation: "99% data normal ditebak benar, namun 0 dari kasus fraud berhasil tertangkap.",
      },
      {
        id: "q-65-2",
        question: "Metrik mana yang merangkum keseimbangan antara Precision dan Recall?",
        options: ["F1-Score", "MSE", "R2"],
        correctIndex: 0,
        explanation: "F1-Score adalah *harmonic mean* dari Precision dan Recall.",
      },
    ],
  },
  "6-6-decision-tree-rf-dan-gbdt": {
    readingMaterial: {
      summary:
        "Decision Tree membagi ruang fitur secara bertingkat. Random Forest menggabungkan banyak pohon independen (Bagging), sementara Gradient Boosting melatih pohon berurutan untuk memperbaiki error sebelumnya.",
      sections: [
        {
          heading: "Kenyataan Industri: Data Tabular",
          body: "Pada dataset berbentuk tabel (SQL/CSV/Excel), keluarga GBDT (seperti XGBoost, LightGBM, dan `GradientBoostingClassifier`) sangat sering mengungguli Deep Learning dalam akurasi maupun kecepatan.",
        },
      ],
      keyTakeaways: [
        "Bagging (RF) terutama menurunkan *Variance* (overfitting).",
        "Boosting (GBDT) menurunkan *Bias* dan *Variance* lewat perbaikan iteratif.",
      ],
    },
    quiz: [
      {
        id: "q-66-1",
        question: "Perbedaan konseptual utama antara Random Forest dan Gradient Boosting adalah...",
        options: [
          "RF melatih pohon independen lalu voting; GBDT melatih pohon berurutan memperbaiki error sebelumnya",
          "RF hanya untuk regresi; GBDT hanya untuk gambar",
          "Tidak ada perbedaan sama sekali",
        ],
        correctIndex: 0,
        explanation: "Bagging bersifat paralel/independen, sedangkan Boosting bersifat sekuensial/korektif.",
      },
      {
        id: "q-66-2",
        question: "Apakah Decision Tree tunggal dengan kedalaman tak terbatas mudah mengalami overfitting?",
        options: ["Ya, sangat mudah menghafal noise", "Tidak pernah", "Hanya jika data bersih"],
        correctIndex: 0,
        explanation: "Membatasi `max_depth` atau memakai ensemble mencegah overfitting.",
      },
    ],
  },
  "6-7-boss-pipeline-cv-dan-kmeans": {
    readingMaterial: {
      summary:
        "`sklearn.pipeline.Pipeline` menyatukan preprocessing dan model sehingga `cross_val_score` selalu melakukan `fit` scaler terpisah di tiap *fold* — nol risiko Data Leakage!",
      sections: [
        {
          heading: "Mengapa 5-Fold Cross-Validation?",
          body: "Satu kali `train_test_split` bisa beruntung atau sial. K-Fold CV menguji model di `K` potongan validasi berbeda sehingga estimasi performa jauh lebih jujur dan stabil.",
        },
      ],
      keyTakeaways: [
        "Selalu bungkus preprocessing + estimator dalam `Pipeline`.",
        "Gunakan rata-rata & sebaran skor CV saat membandingkan model.",
      ],
    },
    quiz: [
      {
        id: "q-67-1",
        question: "Keuntungan terbesar memasang `StandardScaler` di dalam `Pipeline` saat Cross-Validation adalah...",
        options: [
          "Mencegah Data Leakage otomatis di setiap fold validasi",
          "Membuat model tidak butuh target `y`",
          "Menghapus semua fitur numerik",
        ],
        correctIndex: 0,
        explanation: "Pipeline memanggil `fit` scaler hanya pada fold training di tiap iterasi CV.",
      },
      {
        id: "q-67-2",
        question: "Berapa kali model dilatih dan dievaluasi pada 5-Fold Cross-Validation?",
        options: ["1 kali", "5 kali", "25 kali"],
        correctIndex: 1,
        explanation: "Setiap fold menjadi data validasi tepat 1 kali.",
      },
    ],
  },
  "7-1-neuron-xor-dan-aktivasi": {
    readingMaterial: {
      summary:
        "Fungsi aktivasi non-linear memungkinkan Neural Network mempelajari batas keputusan melengkung seperti XOR. `ReLU` dominan di hidden layer; `Softmax` dipakai untuk output multi-kelas.",
      sections: [
        {
          heading: "Trick Stabilitas Numerik Softmax",
          body: "Menghitung `np.exp(1000)` akan overflow menjadi `inf`. Solusi standar industri: kurangi vektor dengan `np.max(z)` sebelum eksponensial — hasil probabilitasnya tetap identik!",
        },
      ],
      keyTakeaways: [
        "Tanpa aktivasi non-linear, jaringan 100 layer tetap setara 1 layer linear.",
        "Jumlah seluruh output Softmax selalu `1.0`.",
      ],
    },
    quiz: [
      {
        id: "q-71-1",
        question: "Mengapa kita mengurangi `np.max(z)` sebelum menghitung `np.exp` pada Softmax?",
        options: [
          "Mencegah overflow numerik (`inf`/`NaN`) tanpa mengubah hasil probabilitas",
          "Agar jumlah probabilitas menjadi 0",
          "Untuk mengubah semua angka menjadi negatif",
        ],
        correctIndex: 0,
        explanation: "Sifat invarian translasi Softmax menjamin hasil identik namun jauh lebih stabil.",
      },
      {
        id: "q-71-2",
        question: "Berapa hasil `ReLU(-5.2)`?",
        options: ["-5.2", "0.0", "5.2"],
        correctIndex: 1,
        explanation: "`ReLU(x) = max(0, x)` mengubah semua nilai negatif menjadi 0.",
      },
    ],
  },
  "7-2-backprop-chain-rule-numpy": {
    readingMaterial: {
      summary:
        "Backpropagation menghitung seberapa besar kontribusi kesalahan tiap bobot menggunakan Chain Rule dari layer output mundur ke layer input.",
      sections: [
        {
          heading: "Binary Cross-Entropy + Sigmoid",
          body: "Kombinasi BCE loss dan aktivasi Sigmoid di layer output menyederhanakan gradien output menjadi `out - y`. Kita lalu menggunakan `W2.T` untuk menyalurkan gradien mundur ke hidden layer.",
        },
      ],
      keyTakeaways: [
        "Arah pembaruan selalu berlawanan tanda gradien (`-= lr * grad`).",
        "Dimensi gradien bobot (`dW`) harus selalu sama persis dengan dimensi bobotnya (`W`).",
      ],
    },
    quiz: [
      {
        id: "q-72-1",
        question: "Mengapa dalam update bobot kita memakai `-=` bukan `+=`?",
        options: [
          "Karena kita ingin bergerak turun berlawanan arah gradien untuk memperkecil Loss",
          "Karena Python tidak mendukung `+=` pada array NumPy",
          "Untuk memperbesar nilai Loss",
        ],
        correctIndex: 0,
        explanation: "Gradien menunjuk arah kenaikan curam; minus membawa kita ke lembah minimum.",
      },
      {
        id: "q-72-2",
        question: "Jika `W1` memiliki shape `(2, 4)`, berapa shape gradien `X.T @ d_h` yang memperbaruinya?",
        options: ["(4, 2)", "(2, 4)", "(1, 4)"],
        correctIndex: 1,
        explanation: "Gradien suatu matriks parameter harus selalu memiliki shape identik dengan matriks tersebut.",
      },
    ],
  },
  "7-3-optimizer-dropout-dan-stabilitas": {
    readingMaterial: {
      summary:
        "Training Deep Learning stabil bergantung pada optimizer adaptif (Momentum/AdamW), inisialisasi bobot yang tepat (He/Xavier), serta regularisasi seperti Dropout dan Early Stopping.",
      sections: [
        {
          heading: "Momentum vs SGD Biasa",
          body: "Momentum mengakumulasi rata-rata bergerak dari gradien masa lalu (`v = beta * v + grad`), meredam osilasi zig-zag dan mempercepat laju menuju minimum.",
        },
      ],
      keyTakeaways: [
        "AdamW menggabungkan ide Momentum + learning rate adaptif per parameter.",
        "Dropout aktif saat training dan otomatis **mati** saat evaluasi/inferensi (`model.eval()`).",
      ],
    },
    quiz: [
      {
        id: "q-73-1",
        question: "Apakah lapisan Dropout boleh tetap aktif saat melakukan prediksi pada data uji (`model.eval()`)?",
        options: [
          "Tidak, Dropout dimatikan saat evaluasi/inferensi",
          "Ya, agar prediksi selalu acak",
          "Hanya jika learning rate > 1",
        ],
        correctIndex: 0,
        explanation: "Saat inferensi kita ingin memakai seluruh kapasitas jaringan secara deterministik.",
      },
      {
        id: "q-73-2",
        question: "Apa peran Early Stopping?",
        options: [
          "Menghentikan training saat validation loss berhenti membaik untuk mencegah overfitting",
          "Menghapus hidden layer secara otomatis",
          "Menggandakan jumlah epoch",
        ],
        correctIndex: 0,
        explanation: "Early Stopping menyelamatkan checkpoint model terbaik sebelum mulai menghafal noise.",
      },
    ],
  },
  "7-4-boss-debug-dl-dan-pytorch-bridge": {
    readingMaterial: {
      summary:
        "Mendiagnosis kurva `train_loss` vs `val_loss` adalah keterampilan paling penting saat melatih jaringan saraf nyata di PyTorch.",
      sections: [
        {
          heading: "Tiga Aturan Emas Debugging DL",
          body: "1) Lakukan sanity check: **overfit 1 mini-batch kecil** sampai loss mendekati 0. 2) Jika muncul `NaN`, turunkan learning rate / cek normalisasi input / pakai gradient clipping. 3) Jika `train_loss` turun tapi `val_loss` menanjak, itu *overfitting*.",
        },
      ],
      keyTakeaways: [
        "Loss `NaN` biasanya menandakan learning rate terlalu besar atau `log(0)`.",
        "Di PyTorch, jangan lupa memanggil `optimizer.zero_grad()` di setiap iterasi!",
      ],
    },
    quiz: [
      {
        id: "q-74-1",
        question: "Jika `train_loss` turun mulus dari `1.0 → 0.1` tetapi `val_loss` malah naik `0.6 → 1.4`, apa diagnosisnya?",
        options: ["Overfitting", "Underfitting", "Dataset terlalu bersih"],
        correctIndex: 0,
        explanation: "Model makin pintar menghafal data latih namun makin buruk di data baru.",
      },
      {
        id: "q-74-2",
        question: "Tindakan pertama yang paling disarankan jika loss tiba-tiba menjadi `NaN` adalah...",
        options: [
          "Turunkan learning rate dan periksa data/pembagian nol",
          "Naikkan learning rate 10x lipat",
          "Tambah jumlah layer 5x lipat",
        ],
        correctIndex: 0,
        explanation: "Ledakan gradien (*exploding gradient*) atau input ekstrem adalah penyebab utama NaN.",
      },
    ],
  },
  "8-1-cnn-stride-padding-pooling": {
    readingMaterial: {
      summary:
        "CNN mempertahankan struktur spasial 2D gambar lewat filter konvolusi, padding, stride, dan pooling. Rumus output size membantu kita mencegah error dimensi layer.",
      sections: [
        {
          heading: "Transfer Learning: Realitas Industri",
          body: "Pada proyek visi komputer nyata, jarang ada tim yang melatih CNN dari bobot acak. Praktik standarnya adalah mengambil model pralatih (misal ResNet/ConvNeXt/ViT) lalu melakukan *fine-tuning* pada dataset kita.",
        },
      ],
      keyTakeaways: [
        "Rumus dimensi output konvolusi: `((H - K + 2*P) // S) + 1`.",
        "Gambar berwarna RGB memiliki 3 channel: shape `(C, H, W)` di PyTorch.",
      ],
    },
    quiz: [
      {
        id: "q-81-1",
        question: "Untuk input `H=32`, kernel `K=3`, padding `P=0`, stride `S=1`, berapa ukuran sisi output feature map?",
        options: ["32", "30", "29"],
        correctIndex: 1,
        explanation: "`((32 - 3 + 0) // 1) + 1 = 30`.",
      },
      {
        id: "q-81-2",
        question: "Mengapa *Transfer Learning* sangat populer untuk proyek klasifikasi gambar?",
        options: [
          "Model pralatih sudah menguasai fitur visual dasar (tepi, tekstur) sehingga butuh jauh lebih sedikit data & waktu latih",
          "Karena Transfer Learning tidak memerlukan label sama sekali",
          "Karena CNN tidak bisa berjalan di GPU",
        ],
        correctIndex: 0,
        explanation: "Menggunakan kembali representasi visual yang sudah terlatih menghemat biaya komputasi besar-besaran.",
      },
    ],
  },
  "8-2-nlp-tokenisasi-embedding-rnn": {
    readingMaterial: {
      summary:
        "Sebelum diproses model bahasa, teks dipecah menjadi token lalu diubah ke ID angka melalui kamus (`vocab`). Embedding mengubah ID menjadi vektor makna berdimensi tinggi.",
      sections: [
        {
          heading: "Mengapa RNN/LSTM Digantikan Transformer?",
          body: "RNN memproses kata secara berurutan satu demi satu — lambat diparalelkan di GPU dan rentan *vanishing gradient* sehingga sulit mengingat konteks jarak jauh. Transformer memproses seluruh token sekaligus secara paralel!",
        },
      ],
      keyTakeaways: [
        "Token tidak dikenal dipetakan ke `<UNK>` agar inferensi tidak crash.",
        "RNN/LSTM berurutan; Transformer paralel dengan Self-Attention.",
      ],
    },
    quiz: [
      {
        id: "q-82-1",
        question: "Apa fungsi token khusus `<UNK>` pada kamus vocabulary NLP?",
        options: [
          "Menangani kata baru yang tidak pernah muncul di kamus training",
          "Menandai akhir paragraf",
          "Menghapus tanda baca",
        ],
        correctIndex: 0,
        explanation: "Tanpa fallback `<UNK>`, kata asing akan memicu `KeyError` saat prediksi.",
      },
      {
        id: "q-82-2",
        question: "Keterbatasan utama arsitektur RNN dibanding Transformer adalah...",
        options: [
          "Sulit diparalelkan dan rentan melupakan konteks jauh pada kalimat panjang",
          "Tidak bisa menerima input angka",
          "Tidak memakai bobot",
        ],
        correctIndex: 0,
        explanation: "Ketergantungan langkah waktu sekuensial menghambat paralelisasi GPU.",
      },
    ],
  },
  "8-3-transformer-self-attention-qkv": {
    readingMaterial: {
      summary:
        "Self-Attention menghitung skor relevansi antar seluruh pasangan kata (`Q @ K.T / sqrt(d_k)`), menormalisasinya dengan `Softmax`, lalu merangkum informasi menggunakan matriks `V`.",
      sections: [
        {
          heading: "Mengapa Dibagi `sqrt(d_k)`?",
          body: "Ketika dimensi `d_k` besar, hasil `Q @ K.T` membesar sehingga Softmax menjadi jenuh (probabilitas ekstrem 0 atau 1) dan gradien mengecil. Pembagian `sqrt(d_k)` menjaga distribusi skor tetap sehat!",
        },
      ],
      keyTakeaways: [
        "Rumus lengkap: `Attention(Q, K, V) = softmax((Q @ K.T) / sqrt(d_k)) @ V`.",
        "Model LLM (seperti GPT) memakai *Causal Masking* agar token tidak mengintip kata di masa depan.",
      ],
    },
    quiz: [
      {
        id: "q-83-1",
        question: "Pada rumus Scaled Dot-Product Attention, mengapa `Q @ K.T` dibagi `sqrt(d_k)`?",
        options: [
          "Menjaga agar skor tidak terlalu besar sehingga gradien Softmax tidak lenyap",
          "Agar jumlah baris berubah menjadi 1",
          "Agar matriks V tidak perlu dipakai",
        ],
        correctIndex: 0,
        explanation: "Scaling mencegah Softmax saturasi pada dimensi tinggi.",
      },
      {
        id: "q-83-2",
        question: "Jika ada 3 token dan `V` ber-shape `(3, 2)`, berapa shape hasil akhir `context = attention_weights @ V`?",
        options: ["(3, 3)", "(3, 2)", "(2, 2)"],
        correctIndex: 1,
        explanation: "`(3, 3) @ (3, 2)` menghasilkan `(3, 2)` — satu vektor konteks per token.",
      },
    ],
  },
  "8-4-boss-capstone-pytorch-colab": {
    readingMaterial: {
      summary:
        "Selamat tiba di garis akhir! Di proyek nyata, selalu mulai dari **baseline sederhana** (Logistic Regression / GBDT) sebelum beralih ke Deep Learning. Gunakan tombol Ekspor Colab untuk melatih model PyTorch asli di GPU gratis.",
      sections: [
        {
          heading: "Checklist Sebelum Selesai Proyek AI",
          body: "1) Apakah ada data leakage? 2) Apakah metrik sesuai masalah bisnis (bukan asal accuracy)? 3) Apakah model kompleks benar-benar mengalahkan baseline sederhana pada data uji yang terpisah?",
        },
      ],
      keyTakeaways: [
        "Selalu bandingkan model kompleks melawan baseline sederhana pada *test set* yang sama.",
        "Ekspor notebook `.ipynb` menyediakan kode PyTorch (`nn.Module`, `AdamW`, training loop) siap jalan di Google Colab.",
      ],
    },
    quiz: [
      {
        id: "q-84-1",
        question: "Mengapa engineer AI profesional selalu membuat *baseline* sederhana terlebih dahulu?",
        options: [
          "Sebagai tolok ukur nyata apakah model kompleks benar-benar memberi peningkatan",
          "Karena model sederhana selalu memiliki akurasi 100%",
          "Karena PyTorch mewajibkan LogisticRegression",
        ],
        correctIndex: 0,
        explanation: "Tanpa baseline, kita tidak bisa membuktikan bahwa tambahan kompleksitas sepadan.",
      },
      {
        id: "q-84-2",
        question: "Saat melatih model PyTorch di GPU gratis Google Colab, perintah apa yang wajib dipanggil sebelum `loss.backward()` di tiap batch?",
        options: ["optimizer.zero_grad()", "model.eval()", "torch.save()"],
        correctIndex: 0,
        explanation: "PyTorch mengakumulasi gradien secara default; `zero_grad()` membersihkannya di tiap iterasi.",
      },
    ],
  },
};

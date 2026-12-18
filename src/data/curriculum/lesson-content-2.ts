import type { LessonSupplementalContent } from "./lesson-content-1";

export const LESSON_CONTENT_PART_2: Record<string, LessonSupplementalContent> = {
  "4-1-oop-dan-generator": {
    readingMaterial: {
      summary:
        "Object-Oriented Programming (OOP) membungkus data dan fungsi ke dalam satu cetakan `class`. Pola inilah yang digunakan oleh Scikit-Learn dan PyTorch.",
      sections: [
        {
          heading: "Class, Object, dan Method `.fit()` / `.predict()`",
          body: "Di Python, `class` adalah blueprint, `__init__` menyiapkan kondisi awal, dan `self` merujuk ke objek itu sendiri. Hampir semua model AI memiliki method `.fit()` untuk belajar dan `.predict()` untuk menebak.",
          codeExample: `class ModelKu:
    def __init__(self):
        self.mean = 0
    def fit(self, data):
        self.mean = sum(data) / len(data)`,
        },
      ],
      keyTakeaways: [
        "`__init__` otomatis dipanggil saat objek baru dibuat dari sebuah `class`.",
        "Pola `.fit()` dan `.predict()` adalah standar di ekosistem Machine Learning Python.",
      ],
    },
    quiz: [
      {
        id: "q-41-1",
        question: "Method khusus apa yang otomatis berjalan saat sebuah objek baru dibuat dari `class` Python?",
        options: ["__start__", "__init__", "__predict__"],
        correctIndex: 1,
        explanation: "`__init__` adalah konstruktor Python untuk menginisialisasi atribut objek.",
      },
    ],
  },
  "4-2-vektor-matriks-gradient-descent": {
    readingMaterial: {
      summary:
        "Gradient Descent adalah algoritma optimasi utama yang membuat AI bisa 'belajar' dengan cara memperkecil nilai kesalahan (Loss) langkah demi langkah.",
      sections: [
        {
          heading: "Memahami Gradien & Learning Rate (η)",
          body: "Gradien menunjukkan arah kemiringan kurva kesalahan. Kita melangkah ke arah berlawanan dari gradien sebesar `lr * gradien`. Jika Learning Rate terlalu besar, parameter bisa melompat liar melewati lembah.",
          codeExample: `grad = 2 * (w - 3)
w = w - lr * grad`,
        },
      ],
      keyTakeaways: [
        "Gradient Descent memperbarui bobot `w` berlawanan arah kemiringan kurva Loss.",
        "Learning Rate (`lr`) mengatur seberapa besar langkah pembaruan di setiap iterasi.",
      ],
    },
    quiz: [
      {
        id: "q-42-1",
        question: "Apa yang terjadi jika nilai Learning Rate (`lr`) pada Gradient Descent terlalu besar?",
        options: [
          "Model langsung akurat 100%",
          "Langkah pembaruan melompat-lompat liar dan gagal mencapai titik terendah (diverge)",
          "Program otomatis berhenti",
        ],
        correctIndex: 1,
        explanation: "Learning rate yang terlalu besar membuat pembaruan bobot melewati titik minimum.",
      },
    ],
  },
  "5-1-numpy-vektor-matriks": {
    readingMaterial: {
      summary:
        "NumPy adalah tulang punggung komputasi ilmiah di Python. Array NumPy jauh lebih cepat daripada List biasa karena operasi dilakukan secara vektor (serentak).",
      sections: [
        {
          heading: "Shape, Axis, dan Vectorization",
          body: "Array 2D memiliki `.shape` berbentuk `(baris, kolom)`. Pada fungsi agregasi seperti `.mean(axis=0)`, `axis=0` menghitung menurun per kolom, sedangkan `axis=1` menghitung mendatar per baris.",
          codeExample: `import numpy as np
a = np.array([[10, 20], [30, 40]])
print(a.shape)        # (2, 2)
print(a.mean(axis=0)) # [20., 30.]`,
        },
      ],
      keyTakeaways: [
        "Vectorization memungkinkan operasi matematika pada seluruh array tanpa `for` loop.",
        "`axis=0` bekerja per kolom (vertikal); `axis=1` bekerja per baris (horizontal).",
      ],
    },
    quiz: [
      {
        id: "q-51-1",
        question: "Jika `m = np.array([[1, 2, 3], [4, 5, 6]])`, apa hasil dari `m.shape`?",
        options: ["(3, 2)", "(2, 3)", "(6,)"],
        correctIndex: 1,
        explanation: "Matriks `m` memiliki 2 baris dan 3 kolom, sehingga shape-nya `(2, 3)`.",
      },
    ],
  },
  "5-2-pandas-data-cleaning": {
    readingMaterial: {
      summary:
        "Data dunia nyata jarang bersih—sering ada baris duplikat atau nilai kosong (NaN). Pandas membantu membersihkan data sebelum masuk ke model ML.",
      sections: [
        {
          heading: "Menangani Duplikat & Nilai Kosong",
          body: "Gunakan `.drop_duplicates()` untuk membuang baris kembar, `.isna().sum()` untuk mengecek jumlah nilai kosong, dan `.fillna(nilai)` untuk mengisi sel kosong (misalnya dengan nilai rata-rata kolom).",
        },
      ],
      keyTakeaways: [
        "Kualitas data menentukan kualitas model AI (*Garbage In, Garbage Out*).",
        "`fillna()` mengisi nilai `NaN` agar model ML tidak error saat training.",
      ],
    },
    quiz: [
      {
        id: "q-52-1",
        question: "Method Pandas apa yang digunakan untuk mengisi nilai kosong (`NaN`) dengan nilai tertentu?",
        options: [".dropna()", ".fillna()", ".drop_duplicates()"],
        correctIndex: 1,
        explanation: "`.fillna()` mengisi sel kosong, sedangkan `.dropna()` menghapus barisnya.",
      },
    ],
  },
  "6-1-regresi-linear-sklearn": {
    readingMaterial: {
      summary:
        "Supervised Learning belajar dari contoh data berlabel (fitur `X` dan target `y`). Regresi Linear memprediksi nilai angka kontinu.",
      sections: [
        {
          heading: "Alur Kerja Scikit-Learn",
          body: "Di `scikit-learn`, input fitur `X` selalu berbentuk matriks 2D `(jumlah_sampel, jumlah_fitur)`, sedangkan target `y` berbentuk 1D. Kita memanggil `model.fit(X, y)` lalu `model.predict(X_baru)`.",
        },
      ],
      keyTakeaways: [
        "Regresi memprediksi nilai angka kontinu (contoh: harga rumah, suhu).",
        "Input `X` pada Scikit-Learn wajib berbentuk array 2D.",
      ],
    },
    quiz: [
      {
        id: "q-61-1",
        question: "Manakah kasus yang termasuk masalah Regresi (bukan Klasifikasi)?",
        options: [
          "Menentukan apakah email itu Spam atau Bukan",
          "Memprediksi harga jual rumah dalam juta rupiah",
          "Mengelompokkan foto kucing vs anjing",
        ],
        correctIndex: 1,
        explanation: "Harga rumah berupa angka kontinu sehingga termasuk Regresi.",
      },
    ],
  },
  "6-2-decision-boundary-sandbox": {
    readingMaterial: {
      summary:
        "Klasifikasi membagi ruang data ke dalam kelas-kelas tertentu. Kita harus membagi data menjadi Train dan Test Set agar bisa mengukur kemampuan generalisasi model.",
      sections: [
        {
          heading: "Train/Test Split & Overfitting",
          body: "Jangan pernah menguji model hanya dengan data yang ia hafal saat latihan! Gunakan `train_test_split` agar kita tahu apakah model benar-benar paham pola atau sekadar menghafal (*overfitting*).",
        },
      ],
      keyTakeaways: [
        "Selalu sisihkan `Test Set` untuk mengukur performa model pada data baru.",
        "Overfitting terjadi jika skor di data latih sangat tinggi, tetapi buruk di data uji.",
      ],
    },
    quiz: [
      {
        id: "q-62-1",
        question: "Mengapa kita membagi dataset menjadi `train` dan `test` menggunakan `train_test_split`?",
        options: [
          "Untuk mengevaluasi performa model pada data baru yang belum pernah dilihatnya",
          "Agar ukuran file Python menjadi lebih kecil",
          "Karena Python tidak bisa membaca lebih dari 100 baris",
        ],
        correctIndex: 0,
        explanation: "Test set menguji kemampuan generalisasi model terhadap data nyata.",
      },
    ],
  },
  "7-1-neural-network-playground": {
    readingMaterial: {
      summary:
        "Multi-Layer Perceptron (MLP) menggabungkan lapisan neuron dengan fungsi aktivasi non-linear dan belajar melalui Forward Pass + Backpropagation.",
      sections: [
        {
          heading: "Mengapa Butuh Hidden Layer & Fungsi Aktivasi?",
          body: "Satu garis lurus tidak bisa memisahkan pola XOR. Dengan menambahkan *Hidden Layer* dan aktivasi non-linear seperti `Sigmoid` atau `ReLU`, jaringan saraf dapat membentuk batas keputusan yang melengkung.",
        },
      ],
      keyTakeaways: [
        "Forward Pass menghasilkan prediksi; Backpropagation menyebarkan koreksi kesalahan ke setiap bobot.",
        "Fungsi aktivasi non-linear membuat Neural Network mampu mempelajari pola kompleks seperti XOR.",
      ],
    },
    quiz: [
      {
        id: "q-71-1",
        question: "Apa peran utama *Backpropagation* saat melatih Neural Network?",
        options: [
          "Menghitung seberapa besar kontribusi kesalahan tiap bobot agar dapat diperbarui",
          "Menghapus hidden layer secara otomatis",
          "Mengubah gambar menjadi teks",
        ],
        correctIndex: 0,
        explanation: "Backpropagation memakai Chain Rule untuk menghitung gradien tiap bobot dari error output.",
      },
    ],
  },
  "7-2-cnn-convolution-filter": {
    readingMaterial: {
      summary:
        "Convolutional Neural Network (CNN) mengenali gambar dengan menggeser filter kecil (kernel) untuk mendeteksi tepi, tekstur, hingga bentuk objek.",
      sections: [
        {
          heading: "Operasi Konvolusi 2D",
          body: "Filter 3x3 dikalikan elemen demi elemen dengan potongan kecil gambar, lalu dijumlahkan menjadi satu angka pada *Feature Map*. Filter yang berbeda mendeteksi fitur berbeda (misal garis vertikal vs horizontal).",
        },
      ],
      keyTakeaways: [
        "Konvolusi mengekstrak pola visual lokal seperti tepi dan sudut.",
        "Hasil penggeseran filter di seluruh gambar disebut *Feature Map*.",
      ],
    },
    quiz: [
      {
        id: "q-72-1",
        question: "Mengapa CNN lebih unggul dibanding MLP biasa untuk memproses gambar?",
        options: [
          "Karena CNN menangkap pola spasial lokal (tepi, bentuk) melalui filter konvolusi",
          "Karena CNN tidak menggunakan bobot sama sekali",
          "Karena CNN hanya menerima teks",
        ],
        correctIndex: 0,
        explanation: "Filter konvolusi menjaga struktur 2D gambar dan berbagi bobot di seluruh area gambar.",
      },
    ],
  },
  "7-3-transformer-attention-capstone": {
    readingMaterial: {
      summary:
        "Arsitektur Transformer dan LLM modern bertumpu pada mekanisme Self-Attention yang menimbang hubungan antar seluruh kata dalam kalimat secara paralel.",
      sections: [
        {
          heading: "Intuisi Query, Key, Value & Softmax",
          body: "Setiap kata menghitung skor kemiripan (`Q @ K.T`) dengan kata lain, dibagi akar dimensi (`sqrt(d_k)`), lalu diubah menjadi probabilitas (jumlah = 1.0) oleh `Softmax`.",
        },
      ],
      keyTakeaways: [
        "Self-Attention menghubungkan kata yang saling merujuk meski berjauhan dalam kalimat.",
        "Bobot Attention pada setiap baris selalu berjumlah `1.0` berkat fungsi Softmax.",
      ],
    },
    quiz: [
      {
        id: "q-73-1",
        question: "Berapa jumlah total bobot perhatian (Attention Weights) pada satu baris setelah melewati fungsi Softmax?",
        options: ["0.0", "1.0", "100.0"],
        correctIndex: 1,
        explanation: "Softmax mengubah skor menjadi distribusi probabilitas sehingga total setiap baris adalah 1.0.",
      },
    ],
  },
};

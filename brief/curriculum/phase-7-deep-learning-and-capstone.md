# Curriculum — Fase 7: Deep Learning Fundamental hingga Arsitektur Modern & Capstone

- **Target:** Membongkar "kotak hitam" Deep Learning sehingga pengguna benar-benar memahami bagaimana jaringan saraf tiruan belajar dari nol, bukan sekadar memanggil `model.fit()`.
- **Mode Utama:** Interactive Visual Neural Network Lab + NumPy-from-Scratch (Pyodide) + Guided PyTorch Lab + One-Click Export ke Google Colab (`.ipynb`).
- **Tujuan Akhir Fase:** Mampu membangun Neural Network sederhana dari nol dengan NumPy, memahami teknik pelatihan modern, mengenal arsitektur inti (CNN, RNN, Transformer), dan menyelesaikan proyek AI end-to-end.

---

## Daftar Modul & Eksperimen Interaktif

### Modul 7.1 — Dari Perceptron ke Multi-Layer Perceptron (MLP)
- **Analogi:** Satu neuron seperti satu pengambil keputusan sederhana; masalah seperti **XOR** tidak bisa dipisahkan oleh 1 garis lurus, sehingga butuh beberapa neuron yang bekerja sama dalam lapisan (*Hidden Layer*).
- **Materi:** Bobot (*weight*), *bias*, penjumlahan berbobot, dan mengapa kita butuh **Fungsi Aktivasi Non-Linear** (**ReLU**, **Sigmoid**, **Tanh**, **Softmax**).
- **Lab Interaktif:** *XOR Neural Playground* — mencoba memecahkan pola XOR dengan 1 neuron (gagal), lalu menambahkan 1 *Hidden Layer* dengan 2–4 neuron dan melihat garis pemisah langsung melengkung memisahkan data dengan sempurna!

### Modul 7.2 — *Forward Pass*, *Loss Function* & *Backpropagation* (Jantung Deep Learning)
- **Analogi:** *Forward Pass* = menebak jawaban; *Loss* = mengecek seberapa jauh tebakannya salah; *Backpropagation* = menelusuri ke belakang neuron mana yang paling bertanggung jawab atas kesalahan tersebut agar bobotnya dikoreksi.
- **Materi:** Aliran data maju (*forward*), *Binary Cross-Entropy* & *Cross-Entropy Loss*, penerapan *Chain Rule* untuk menghitung gradien tiap bobot, dan *weight update*.
- **Lab Interaktif:** *Backprop Signal Visualizer* — melihat sinyal maju (Cyan) dan sinyal koreksi gradien mundur (Amber/Violet) mengalir melewati tiap garis bobot di jaringan.

### Modul 7.3 — Membangun Neural Network dari Nol (100% NumPy di Browser!)
- **Materi:** Mengimplementasikan kelas `MiniNeuralNet` utuh hanya dengan NumPy di Pyodide: inisialisasi bobot, `forward()`, `compute_loss()`, `backward()`, dan loop training per *epoch*.
- **Lab Interaktif:** *NumPy NN Training Live Plot* — melatih jaringan yang ditulis sendiri oleh pengguna pada dataset spiral/lingkaran 2D dan menyaksikan kurva *Loss* turun secara *real-time*.

### Modul 7.4 — Teknik Pelatihan Modern & Stabilitas Training
- **Materi:**
  - *Batch Gradient Descent* vs *Stochastic (SGD)* vs *Mini-Batch*.
  - Optimizer modern: **Momentum** dan **Adam** (analogi bola yang punya daya dorong agar tidak macet di lekukan kecil).
  - Mencegah *Overfitting* di DL: **Dropout**, **L2 Weight Decay**, **Early Stopping**.
  - Menjaga gradien stabil: **Inisialisasi Bobot (He/Xavier)** dan **Batch Normalization**.
- **Lab Interaktif:** *Optimizer & Dropout Arena* — membandingkan kurva konvergensi SGD vs Adam dan efek Dropout pada data ber-noise.

### Modul 7.5 — Computer Vision & *Convolutional Neural Networks* (CNN)
- **Analogi:** Alih-alih melihat gambar sebagai 1 baris panjang piksel acak, CNN menggeser "kaca pembesar pendeteksi pola" (*kernel/filter*) untuk mengenali tepi, sudut, tekstur, hingga bentuk objek utuh.
- **Materi:** Gambar sebagai tensor `(Height, Width, Channels)`, operasi **Konvolusi** (filter, *stride*, *padding*), **Pooling** (*MaxPool*), dan hierarki fitur.
- **Lab Interaktif:** *Interactive Convolution Filter Lab* — menggeser matriks filter 3x3 (detektor tepi vertikal, horizontal, blur, sharpen) di atas gambar piksel secara langsung dan melihat *feature map* hasilnya.

### Modul 7.6 — Data Sekuensial & Pengenalan *Attention / Transformer* (Intuisi di Balik LLM)
- **Analogi:** Membaca kalimat membutuhkan ingatan urutan kata (RNN/LSTM), dan mekanisme **Self-Attention** seperti menyorot kata-kata mana saja dalam kalimat yang paling relevan satu sama lain (misal: kata *"dia"* merujuk ke siapa).
- **Materi:** Konsep tokenisasi & *Word Embeddings* (kata sebagai vektor makna), intuisi RNN/LSTM dan keterbatasannya, serta cara kerja konseptual **Self-Attention (Query, Key, Value)** dan arsitektur **Transformer**.
- **Lab Interaktif:** *Attention Heatmap Explorer* — mengklik sebuah kata pada kalimat contoh dan melihat garis *attention weight* menyala menghubungkannya ke kata-kata paling relevan.

### Modul 7.7 — Transisi ke PyTorch & Ekosistem Nyata (Google Colab)
- **Materi:** Memetakan semua konsep yang sudah dibangun di NumPy ke kode **PyTorch** (`torch.Tensor`, `autograd`, `nn.Module`, `DataLoader`, training loop standar PyTorch).
- **Lab Interaktif:** *PyTorch Code Builder & Colab Export* — menyusun struktur model PyTorch dengan validasi sintaks di LearnPy Lab, lalu mengekspornya menjadi file `.ipynb` siap jalan di **Google Colab (GPU gratis)**.

---

## Boss Challenge & Capstone Akhir: *End-to-End AI Lab Project*
Pengguna memilih salah satu dari 2 jalur proyek akhir:
1. **Jalur Browser (Pyodide):** Membangun & melatih *Neural Network* dari nol (NumPy) + membandingkannya dengan model ML terbaik (`scikit-learn`) pada dataset non-linear, lengkap dengan analisis *overfitting* dan visualisasi hasil.
2. **Jalur PyTorch + Colab:** Merancang arsitektur klasifikasi gambar (CNN mini pada dataset MNIST/Fashion-MNIST) atau klasifikasi teks, mengekspornya ke notebook `.ipynb`, melatihnya di Google Colab, dan mencatat metrik evaluasinya di jurnal LearnPy Lab.

- **Reward:** Badge **Deep Learning Pioneer** (Tamat Kurikulum Penuh LearnPy Lab).

# Curriculum — Fase 5: Data Science & Scientific Python

- **Target:** Menguasai alat kerja harian praktisi Data & AI di Python sebelum melatih model Machine Learning.
- **Mode Utama:** Pyodide Lab (NumPy, Pandas, Visualisasi Grafik Interaktif langsung di browser) + Bug Hunter.
- **Tujuan Akhir Fase:** Mampu memanipulasi array/tensor dengan NumPy secara cepat, membersihkan & menganalisis dataset nyata dengan Pandas, dan membaca pola data secara visual (EDA).

---

## Daftar Modul & Eksperimen Interaktif

### Modul 5.1 — NumPy Dasar: Array, Shape & *Vectorization*
- **Analogi:** List Python biasa seperti memindahkan batu satu per satu; NumPy Array seperti memindahkan seluruh palet batu sekaligus dengan forklift (*vectorization*).
- **Materi:** `np.array`, `.shape`, `.ndim`, `.dtype`, `reshape`, indexing & slicing 1D/2D/3D (tensor dasar), serta perbandingan kecepatan *loop* Python vs operasi vektor NumPy.
- **Lab Interaktif:** *Shape & Tensor Slicer* — memilih potongan baris/kolom pada matriks 2D/3D secara visual dan melihat sintaks slicing NumPy-nya secara langsung.

### Modul 5.2 — NumPy Lanjut: *Broadcasting*, Agregasi & Aljabar Linear
- **Materi:** Aturan *broadcasting* (menjumlahkan vektor ke setiap baris matriks tanpa loop), fungsi agregasi (`sum`, `mean`, `std`, `argmax`, penggunaan `axis=0` vs `axis=1`), dan perkalian matriks (`@` / `np.dot`).
- **Lab Interaktif:** *Axis & Broadcasting Visualizer* — melihat secara visual perbedaan `axis=0` (menurun per kolom) dan `axis=1` (mendatar per baris) yang sering membingungkan pemula.

### Modul 5.3 — Pandas Dasar: Series, DataFrame & Eksplorasi Data
- **Analogi:** Pandas adalah "Excel super cepat yang bisa diprogram" di dalam Python.
- **Materi:** Membaca dataset CSV (disediakan dataset bawaan ringan di browser), `.head()`, `.info()`, `.describe()`, seleksi kolom & baris (`.loc`, `.iloc`), dan filtering kondisi ganda.
- **Lab Interaktif:** *Interactive Table Explorer* — menulis query filter Pandas dan langsung melihat tabel data tersaring secara *real-time*.

### Modul 5.4 — *Data Cleaning* & Persiapan Data Nyata
- **Analogi:** "Sampah masuk, sampah keluar" (*Garbage In, Garbage Out*) — model AI sehebat apa pun akan gagal jika datanya kotor.
- **Materi:** Mendeteksi & menangani *missing values* (`isna`, `dropna`, `fillna` dengan mean/median), menghapus duplikat, memperbaiki tipe data, serta mengubah teks kategori menjadi angka (*Label Encoding* & *One-Hot Encoding*).
- **Lab Interaktif:** *Dirty Dataset Rescue* — memperbaiki dataset penjualan kotor (ada nilai kosong, format harga berantakan, duplikat) hingga lolos seluruh pemeriksaan kualitas data.

### Modul 5.5 — Grouping, Merging & *Feature Creation*
- **Materi:** `.groupby()`, agregasi multi-kolom, `.merge()` / `.concat()`, dan membuat kolom fitur baru (*feature engineering* dasar) dari kolom yang sudah ada.
- **Lab Interaktif:** *Sales Insight Builder* — meringkas performa penjualan per wilayah dan bulan untuk menemukan tren tersembunyi.

### Modul 5.6 — *Exploratory Data Analysis* (EDA) & Visualisasi Data
- **Materi:** Memilih grafik yang tepat: Histogram (distribusi), Scatter Plot (hubungan 2 variabel), Box Plot (mendeteksi *outlier*), dan Correlation Heatmap (hubungan antar fitur).
- **Lab Interaktif:** *Visual Pattern Detective* — menjelajahi dataset harga rumah lewat grafik interaktif untuk menebak fitur mana yang paling memengaruhi harga sebelum membuat model ML.

---

## Boss Challenge Fase 5: *End-to-End Dataset Preparation Pipeline*
- **Tantangan:** Diberikan dataset mentah (misal data kesehatan atau properti dengan data kosong, outlier, dan kolom kategori), pengguna membersihkan data dengan Pandas, mengekstrak fitur penting, mengonversinya menjadi matriks fitur `X` dan target `y` dalam format NumPy siap pakai untuk Fase 6.
- **Reward:** Badge **Data Explorer** + membuka Fase 6.

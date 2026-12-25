import type { Phase } from "@/types/curriculum";

export const phase5: Phase = {
  id: "phase-5",
  number: 5,
  title: "Fase 5 — Data Wrangling & EDA Nyata",
  shortTitle: "NumPy, Pandas & EDA",
  rankTitle: "Data Explorer",
  description:
    "Kuasai manipulasi tensor NumPy (shape, slicing, broadcasting, axis, matmul), analisis & pembersihan data Pandas (groupby, encoding, NaN), dan fondasi EDA sebelum masuk ML.",
  accentColor: "amber",
  modeSummary: "Pyodide Lab (NumPy & Pandas)",
  lessons: [
    {
      slug: "5-1-numpy-array-shape-vectorization",
      phaseId: "phase-5",
      order: 1,
      title: "5.1 NumPy Dasar: Shape, Reshape & Vectorization",
      subtitle: "Ganti loop lambat dengan operasi vektor serentak dan kuasai slicing 2D.",
      xpReward: 95,
      mode: "python",
      visualizer: "none",
      requiredPackages: ["numpy"],
      pedagogy: {
        analogy:
          "List Python seperti memindahkan batu satu per satu; NumPy Array seperti memindahkan seluruh palet sekaligus dengan forklift (*vectorization*).",
        experimentGuide:
          "Ubah array 1D berisi 6 angka menjadi matriks `(2, 3)` dengan `.reshape()`, ambil kolom pertama, dan lakukan perkalian skalar tanpa loop.",
        codeBridge:
          "Hampir semua fitur ML/DL berwujud array NumPy atau Tensor PyTorch yang aturan `shape`-nya persis sama.",
        challengePrompt:
          "Ubah `raw` menjadi array `(2, 3)` bernama `matriks`, ambil `kolom_0` (`matriks[:, 0]`), dan hitung `skala_2 = matriks * 2`.",
      },
      hints: [
        "Gunakan `matriks = raw.reshape(2, 3)`.",
        "Untuk mengambil seluruh baris pada kolom ke-0: `kolom_0 = matriks[:, 0]`.",
        "Untuk perkalian skalar: `skala_2 = matriks * 2`.",
      ],
      starterCode: `import numpy as np

raw = np.array([10, 20, 30, 40, 50, 60])

# TODO 1: Reshape raw menjadi matriks (2, 3)
matriks = None

# TODO 2: Ambil seluruh elemen kolom pertama (indeks 0)
kolom_0 = None

# TODO 3: Kalikan seluruh elemen matriks dengan 2 (tanpa for loop)
skala_2 = None

print("Shape:", matriks.shape if matriks is not None else None)
print("Kolom 0:", kolom_0)
print("Dikali 2:\\n", skala_2)
`,
      solutionCode: `import numpy as np

raw = np.array([10, 20, 30, 40, 50, 60])

matriks = raw.reshape(2, 3)
kolom_0 = matriks[:, 0]
skala_2 = matriks * 2

print("Shape:", matriks.shape)
print("Kolom 0:", kolom_0)
print("Dikali 2:\\n", skala_2)
`,
      testCases: [
        {
          id: "tc-np-shape",
          description: "matriks memiliki shape (2, 3)",
          assertCode: `assert matriks is not None and matriks.shape == (2, 3)`,
        },
        {
          id: "tc-np-col",
          description: "kolom_0 bernilai [10, 40]",
          assertCode: `assert kolom_0 is not None and np.allclose(kolom_0, [10, 40])`,
        },
        {
          id: "tc-np-scale",
          description: "skala_2[1, 2] == 120",
          assertCode: `assert skala_2 is not None and skala_2[1, 2] == 120`,
        },
      ],
    },
    {
      slug: "5-2-numpy-broadcasting-axis-matmul",
      phaseId: "phase-5",
      order: 2,
      title: "5.2 NumPy Lanjut: Axis, Broadcasting & Matrix Multiply (@)",
      subtitle: "Tiga konsep NumPy yang paling sering bikin error di ML & Deep Learning.",
      xpReward: 105,
      mode: "python",
      visualizer: "none",
      requiredPackages: ["numpy"],
      pedagogy: {
        analogy:
          "`axis=0` menekan tabel dari atas ke bawah (ringkas per kolom). **Broadcasting** memungkinkan kamu mengurangi rata-rata kolom dari seluruh baris sekaligus tanpa duplikasi memori!",
        experimentGuide:
          "Lakukan *standardization* sederhana `(X - mean_kolom) / std_kolom` memanfaatkan broadcasting, lalu hitung perkalian matriks `X @ W`.",
        codeBridge:
          "Rumus `X @ W + b` adalah jantung dari Linear Regression, Logistic Regression, dan setiap layer Neural Network!",
        challengePrompt:
          "Hitung `mean_kolom` (`axis=0`), normalisasi `X_norm = X - mean_kolom`, dan `output = X_norm @ W`.",
      },
      hints: [
        "`mean_kolom = X.mean(axis=0)` menghasilkan array shape `(2,)`.",
        "`X_norm = X - mean_kolom` otomatis di-broadcast ke shape `(3, 2)`.",
        "Gunakan operator `@` untuk matrix multiplication: `(3, 2) @ (2, 1)` menghasilkan `(3, 1)`.",
      ],
      starterCode: `import numpy as np

X = np.array([
    [10.0, 2.0],
    [20.0, 4.0],
    [30.0, 6.0]
])
W = np.array([[0.5], [1.0]])

# TODO 1: Hitung rata-rata tiap kolom (axis=0)
mean_kolom = None

# TODO 2: Kurangi setiap baris X dengan mean_kolom (broadcasting)
X_norm = None

# TODO 3: Perkalian matriks X_norm dengan W menggunakan @
output = None

print("Mean kolom:", mean_kolom)
print("Output shape:", output.shape if output is not None else None)
`,
      solutionCode: `import numpy as np

X = np.array([
    [10.0, 2.0],
    [20.0, 4.0],
    [30.0, 6.0]
])
W = np.array([[0.5], [1.0]])

mean_kolom = X.mean(axis=0)
X_norm = X - mean_kolom
output = X_norm @ W

print("Mean kolom:", mean_kolom)
print("Output shape:", output.shape)
`,
      testCases: [
        {
          id: "tc-np-axis",
          description: "mean_kolom bernilai [20., 4.]",
          assertCode: `assert mean_kolom is not None and np.allclose(mean_kolom, [20.0, 4.0])`,
        },
        {
          id: "tc-np-bcast",
          description: "X_norm memiliki rata-rata kolom 0.0",
          assertCode: `assert X_norm is not None and np.allclose(X_norm.mean(axis=0), [0.0, 0.0])`,
        },
        {
          id: "tc-np-matmul",
          description: "output memiliki shape (3, 1) dan nilai [[-7.], [0.], [7.]]",
          assertCode: `assert output is not None and output.shape == (3, 1) and np.allclose(output, [[-7.0], [0.0], [7.0]])`,
        },
      ],
    },
    {
      slug: "5-3-pandas-eda-groupby-encoding",
      phaseId: "phase-5",
      order: 3,
      title: "5.3 Pandas EDA: Filtering, GroupBy & One-Hot Encoding",
      subtitle: "Gali wawasan bisnis dari tabel dan ubah kolom teks menjadi angka untuk ML.",
      xpReward: 110,
      mode: "python",
      visualizer: "none",
      requiredPackages: ["numpy", "pandas"],
      pedagogy: {
        analogy:
          "Model ML tidak mengerti kata `'Jakarta'` atau `'Bandung'`. **One-Hot Encoding** mengubah tiap kota menjadi kolom biner `0/1` tanpa membuat urutan palsu (Jakarta bukan > Bandung!).",
        experimentGuide:
          "Saring baris penjualan, ringkas rata-rata per kota dengan `.groupby()`, lalu lakukan `pd.get_dummies()`.",
        codeBridge:
          "Dalam EDA nyata, `.groupby()`, korelasi, dan encoding kategori adalah langkah rutin sebelum membuat pipeline fitur.",
        challengePrompt:
          "Hitung `rata_per_kota` (`df.groupby('kota')['harga'].mean()`), dan buat `df_encoded` dengan `pd.get_dummies(df, columns=['kota'], dtype=int)`.",
      },
      hints: [
        "Gunakan `df.groupby('kota')['harga'].mean()`.",
        "Gunakan `pd.get_dummies(df, columns=['kota'], dtype=int)`.",
        "Cek nilai rata-rata kota `'Jakarta'` harus `500.0`.",
      ],
      starterCode: `import pandas as pd

df = pd.DataFrame({
    "kota": ["Jakarta", "Bandung", "Jakarta", "Bandung"],
    "luas": [60, 50, 90, 70],
    "harga": [400, 250, 600, 350]
})

# TODO 1: Hitung rata-rata harga per kota dengan groupby
rata_per_kota = None

# TODO 2: Lakukan One-Hot Encoding pada kolom 'kota' (dtype=int)
df_encoded = None

print("Rata per kota:\\n", rata_per_kota)
print("\\nEncoded:\\n", df_encoded)
`,
      solutionCode: `import pandas as pd

df = pd.DataFrame({
    "kota": ["Jakarta", "Bandung", "Jakarta", "Bandung"],
    "luas": [60, 50, 90, 70],
    "harga": [400, 250, 600, 350]
})

rata_per_kota = df.groupby("kota")["harga"].mean()
df_encoded = pd.get_dummies(df, columns=["kota"], dtype=int)

print("Rata per kota:\\n", rata_per_kota)
print("\\nEncoded:\\n", df_encoded)
`,
      testCases: [
        {
          id: "tc-pd-grp",
          description: "rata_per_kota['Jakarta'] == 500.0 dan ['Bandung'] == 300.0",
          assertCode: `assert rata_per_kota is not None and rata_per_kota["Jakarta"] == 500.0 and rata_per_kota["Bandung"] == 300.0`,
        },
        {
          id: "tc-pd-ohe",
          description: "df_encoded memiliki kolom kota_Jakarta dan kota_Bandung",
          assertCode: `assert df_encoded is not None and "kota_Jakarta" in df_encoded.columns and "kota_Bandung" in df_encoded.columns`,
        },
      ],
    },
    {
      slug: "5-4-boss-pandas-cleaning-pipeline",
      phaseId: "phase-5",
      order: 4,
      title: "Boss Fase 5: Data Cleaning & Siapkan Matriks X, y",
      subtitle: "Tangani duplikat, nilai kosong (NaN), dan ubah tabel bersih ke matriks NumPy.",
      xpReward: 125,
      isBoss: true,
      badgeCode: "data-explorer",
      badgeName: "Data Explorer",
      mode: "python",
      visualizer: "none",
      requiredPackages: ["numpy", "pandas"],
      pedagogy: {
        analogy:
          "'Garbage In, Garbage Out' — model AI terbaik pun hancur bila diberi data penuh duplikat atau nilai kosong.",
        experimentGuide:
          "Bersihkan DataFrame kotor lalu pisahkan fitur `X` (2D NumPy array) dan target `y` (1D NumPy array).",
        codeBridge:
          "Output `(X, y)` yang kamu hasilkan di boss ini adalah format standar masuk ke `scikit-learn` di Fase 6.",
        challengePrompt:
          "Boss Fase 5: Hapus duplikat (`drop_duplicates`), isi `NaN` kolom `harga` dengan mediannya, lalu buat `X = df[['luas']].to_numpy()` dan `y = df['harga'].to_numpy()`.",
      },
      hints: [
        "Gunakan `df = df.drop_duplicates().copy()` (ingat `.copy()` agar tidak kena *SettingWithCopyWarning*!).",
        "Hitung `med = df['harga'].median()` lalu `df['harga'] = df['harga'].fillna(med)`.",
        "Pastikan `X.shape == (4, 1)` dan `y.shape == (4,)`.",
      ],
      starterCode: `import pandas as pd
import numpy as np

raw = pd.DataFrame({
    "luas": [50, 80, 80, 120, 95],
    "harga": [300.0, 500.0, 500.0, np.nan, 600.0]
})

# TODO 1: Hapus baris duplikat (gunakan .copy())
df = raw.copy()

# TODO 2: Isi nilai NaN pada kolom 'harga' dengan median kolom 'harga'

# TODO 3: Pisahkan matriks fitur X (2D) dan target y (1D) dalam format NumPy
X = None
y = None

print(df)
print("Sisa NaN:", df.isna().sum().sum())
`,
      solutionCode: `import pandas as pd
import numpy as np

raw = pd.DataFrame({
    "luas": [50, 80, 80, 120, 95],
    "harga": [300.0, 500.0, 500.0, np.nan, 600.0]
})

df = raw.drop_duplicates().copy()
df["harga"] = df["harga"].fillna(df["harga"].median())

X = df[["luas"]].to_numpy()
y = df["harga"].to_numpy()

print(df)
print("Sisa NaN:", df.isna().sum().sum())
`,
      testCases: [
        {
          id: "tc-pd-clean",
          description: "4 baris unik dan 0 nilai NaN tersisa",
          assertCode: `assert len(df) == 4 and df.isna().sum().sum() == 0`,
        },
        {
          id: "tc-pd-xy",
          description: "X berdimensi (4, 1) dan y berdimensi (4,)",
          assertCode: `assert X is not None and y is not None and X.shape == (4, 1) and y.shape == (4,)`,
        },
      ],
    },
  ],
};

import type { Phase } from "@/types/curriculum";

export const phase5: Phase = {
  id: "phase-5",
  number: 5,
  title: "Fase 5 — Data Science & Scientific Python",
  shortTitle: "NumPy & Pandas",
  rankTitle: "Data Explorer",
  description:
    "Olah array/tensor secepat kilat dengan NumPy, bersihkan data kotor dengan Pandas, dan temukan pola data sebelum melatih model AI.",
  accentColor: "amber",
  modeSummary: "Pyodide Lab (NumPy, Pandas, EDA)",
  lessons: [
    {
      slug: "5-1-numpy-vektor-matriks",
      phaseId: "phase-5",
      order: 1,
      title: "5.1 NumPy: Array, Shape & Vectorization",
      subtitle: "Menggantikan loop lambat dengan komputasi matriks instan.",
      xpReward: 95,
      mode: "python",
      visualizer: "none",
      requiredPackages: ["numpy"],
      pedagogy: {
        analogy:
          "List Python seperti memindahkan batu satu per satu dengan tangan; NumPy Array seperti memindahkan seluruh palet batu sekaligus memakai forklift (*vectorization*).",
        experimentGuide:
          "Saat pertama kali dijalankan, mesin akan memuat pustaka **NumPy** langsung di browser kamu.",
        codeBridge:
          "Hampir seluruh input untuk Machine Learning dan Deep Learning berbentuk array NumPy (atau Tensor yang identik dengan NumPy).",
        challengePrompt:
          "Buat array 2D `matriks` berukuran `(2, 3)`, lalu hitung `rata_per_kolom` menggunakan `.mean(axis=0)` dan `hasil_kali` dengan `matriks * 2`.",
      },
      hints: [
        "Buat array 2D: `matriks = np.array([[10, 20, 30], [40, 50, 60]])`.",
        "Gunakan `axis=0` untuk menghitung rata-rata menurun per kolom.",
        "Perkalian skalar di NumPy langsung `matriks * 2` tanpa perlu loop.",
      ],
      starterCode: `import numpy as np

matriks = np.array([[10, 20, 30],
                    [40, 50, 60]])

print("Shape:", matriks.shape)
rata_per_kolom = matriks.mean(axis=0)
hasil_kali = matriks * 2

print("Rata per kolom:", rata_per_kolom)
print("Dikali 2:\n", hasil_kali)
`,
      testCases: [
        {
          id: "tc-np-shape",
          description: "Shape matriks adalah (2, 3)",
          assertCode: `assert matriks.shape == (2, 3)`,
        },
        {
          id: "tc-np-mean",
          description: "rata_per_kolom bernilai [25., 35., 45.]",
          assertCode: `assert np.allclose(rata_per_kolom, [25.0, 35.0, 45.0])`,
        },
      ],
    },
    {
      slug: "5-2-pandas-data-cleaning",
      phaseId: "phase-5",
      order: 2,
      title: "5.2 Boss Fase 5: Pandas & Data Cleaning Pipeline",
      subtitle: "Menangani nilai kosong (NaN), duplikat, dan menyiapkan matriks X & y.",
      xpReward: 125,
      isBoss: true,
      badgeCode: "data-explorer",
      badgeName: "Data Explorer",
      mode: "python",
      visualizer: "none",
      requiredPackages: ["numpy", "pandas"],
      pedagogy: {
        analogy:
          "'Garbage In, Garbage Out' — model AI tercanggih pun akan memberi prediksi ngawur jika diberi data mentah yang bolong atau kotor.",
        experimentGuide:
          "Jalankan kode Pandas di browser untuk melihat cara membersihkan dataset mini yang memiliki nilai `None`/`NaN` dan baris duplikat.",
        codeBridge:
          "Di akhir pipeline Pandas, kita selalu memisahkan kolom fitur (`X`) dan kolom target (`y`) untuk diberikan ke model ML.",
        challengePrompt:
          "Boss Fase 5: Hapus baris duplikat pada `df`, isi nilai kosong pada kolom `'harga'` dengan rata-ratanya (`fillna`), dan pastikan tidak ada lagi `NaN`.",
      },
      hints: [
        "Gunakan `df = df.drop_duplicates()` untuk membuang duplikat.",
        "Hitung rata-rata harga: `mean_harga = df['harga'].mean()`, lalu `df['harga'] = df['harga'].fillna(mean_harga)`.",
        "Cek dengan `df.isna().sum().sum() == 0`.",
      ],
      starterCode: `import pandas as pd
import numpy as np

data = {
    "luas": [50, 80, 80, 120, 95],
    "harga": [300, 500, 500, np.nan, 600]
}
df = pd.DataFrame(data)

# 1. Hapus duplikat
df = df.drop_duplicates().copy()

# 2. Isi NaN pada kolom harga dengan rata-rata
df["harga"] = df["harga"].fillna(df["harga"].mean())

print(df)
print("Sisa nilai kosong:", df.isna().sum().sum())
`,
      testCases: [
        {
          id: "tc-pd-clean",
          description: "Tidak ada nilai kosong (NaN) dan duplikat sudah terhapus (4 baris)",
          assertCode: `assert len(df) == 4 and df.isna().sum().sum() == 0`,
        },
      ],
    },
  ],
};

import type { Phase } from "@/types/curriculum";

export const phase6: Phase = {
  id: "phase-6",
  number: 6,
  title: "Fase 6 — Machine Learning Fundamental",
  shortTitle: "Machine Learning",
  rankTitle: "ML Engineer",
  description:
    "Pahami Supervised vs Unsupervised, Regresi, Klasifikasi, Decision Boundary interaktif, Evaluasi Model, Overfitting, hingga Pipeline Scikit-Learn.",
  accentColor: "violet",
  modeSummary: "Interactive ML Sandbox + Scikit-Learn di Browser",
  lessons: [
    {
      slug: "6-1-regresi-linear-sklearn",
      phaseId: "phase-6",
      order: 1,
      title: "6.1 Regresi Linear & Evaluasi (NumPy → Scikit-Learn)",
      subtitle: "Memprediksi angka kontinu dan mengukur kesalahan (MSE & R²).",
      xpReward: 110,
      mode: "python",
      visualizer: "none",
      requiredPackages: ["numpy", "scikit-learn"],
      pedagogy: {
        analogy:
          "Regresi Linear seperti menarik satu penggaris lurus paling seimbang di tengah sebaran titik data ukuran rumah dan harganya.",
        experimentGuide:
          "Mesin akan memuat **Scikit-Learn** langsung di browser kamu! Latih model `LinearRegression` pada data `luas` → `harga`.",
        codeBridge:
          "Lihat betapa miripnya `.fit(X, y)` dan `.predict()` dengan class buatanmu sendiri di Fase 4!",
        challengePrompt:
          "Latih `model = LinearRegression()`, lalu prediksi harga untuk rumah seluas `100` m² ke dalam variabel `prediksi_100`.",
      },
      hints: [
        "Input `X` di scikit-learn harus berbentuk 2D, misal `np.array([[40], [60], [80], [120]])`.",
        "Panggil `model.fit(X, y)`.",
        "Prediksi untuk 100 m²: `prediksi_100 = model.predict([[100]])[0]`.",
      ],
      starterCode: `import numpy as np
from sklearn.linear_model import LinearRegression

X = np.array([[40], [60], [80], [120]])
y = np.array([200, 300, 400, 600])

model = LinearRegression()
model.fit(X, y)

prediksi_100 = model.predict([[100]])[0]
print(f"Prediksi harga 100m2: {prediksi_100:.1f} juta")
`,
      testCases: [
        {
          id: "tc-lr",
          description: "Prediksi untuk 100m2 bernilai ~500.0",
          assertCode: `assert abs(prediksi_100 - 500.0) < 1.0`,
        },
      ],
    },
    {
      slug: "6-2-decision-boundary-sandbox",
      phaseId: "phase-6",
      order: 2,
      title: "6.2 Klasifikasi: Decision Boundary & Overfitting Lab",
      subtitle: "Klik tambah titik data dan lihat batas keputusan berubah real-time!",
      xpReward: 120,
      mode: "visualizer",
      visualizer: "ml-decision-boundary",
      requiredPackages: ["numpy", "scikit-learn"],
      pedagogy: {
        analogy:
          "Klasifikasi membagi wilayah peta menjadi area kelas Biru dan Merah. Jika batasnya terlalu berkelok-kelok mengikuti satu titik nyasar (*outlier*), itulah *Overfitting*!",
        experimentGuide:
          "Mainkan **ML Decision Boundary Lab** di kanan: klik kanvas untuk menambah titik Kelas A (Cyan) atau B (Rose), ubah nilai **K** pada KNN atau aktifkan **K-Means Clustering** untuk melihat batas wilayah berubah seketika!",
        codeBridge:
          "Setelah bereksperimen secara visual, tulis pipeline klasifikasi `RandomForestClassifier` dengan `train_test_split` di editor.",
        challengePrompt:
          "Boss Fase 6: Bagi data dengan `train_test_split`, latih `RandomForestClassifier`, dan capai akurasi `>= 0.85` pada data uji.",
      },
      hints: [
        "Gunakan `X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)`.",
        "Latih `clf = RandomForestClassifier(random_state=42).fit(X_train, y_train)`.",
        "Hitung akurasi dengan `accuracy_score(y_test, clf.predict(X_test))`.",
      ],
      starterCode: `from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

X, y = make_moons(n_samples=200, noise=0.15, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

clf = RandomForestClassifier(n_estimators=50, random_state=42)
clf.fit(X_train, y_train)

akurasi = accuracy_score(y_test, clf.predict(X_test))
print(f"Akurasi Uji: {akurasi:.2f}")
`,
      isBoss: true,
      badgeCode: "ml-engineer",
      badgeName: "ML Engineer",
      testCases: [
        {
          id: "tc-ml-boss",
          description: "Akurasi uji mencapai minimal 0.85",
          assertCode: `assert akurasi >= 0.85`,
        },
      ],
    },
  ],
};

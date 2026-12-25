import type { Phase } from "@/types/curriculum";

export const phase6: Phase = {
  id: "phase-6",
  number: 6,
  title: "Fase 6 — Machine Learning Fundamental & Praktis",
  shortTitle: "Machine Learning",
  rankTitle: "ML Engineer",
  description:
    "Kuasai inti ML dunia nyata: Data Leakage, Regresi Linear & metrik, Bias-Variance/Regularisasi, Logistic Regression & Scaling, Precision/Recall/F1, Tree/RF/GBDT, hingga Pipeline & Cross-Validation.",
  accentColor: "violet",
  modeSummary: "Interactive ML Sandbox + Scikit-Learn di Browser",
  lessons: [
    {
      slug: "6-1-data-split-dan-data-leakage",
      phaseId: "phase-6",
      order: 1,
      title: "6.1 Bug Hunter: Train/Test Split & Data Leakage",
      subtitle: "Tangkap bug paling mematikan di proyek Machine Learning dunia nyata!",
      xpReward: 105,
      mode: "bug-hunter",
      visualizer: "none",
      requiredPackages: ["numpy", "scikit-learn"],
      pedagogy: {
        analogy:
          "Menghitung rata-rata dan standar deviasi (`StandardScaler.fit`) dari SELURUH data sebelum split sama seperti mengintip soal ujian akhir saat menyusun rangkuman try-out!",
        experimentGuide:
          "Di bawah ada pipeline scaling yang mengandung *Data Leakage*. Perbaiki agar `scaler.fit_transform` HANYA dijalankan pada `X_train`, sedangkan `X_test` cukup `.transform()`.",
        codeBridge:
          "Memahami kebocoran data (*data leakage*) membedakan praktisi ML yang andal dari yang hanya mengejar skor akurasi palsu.",
        challengePrompt:
          "Perbaiki kode agar `train_test_split` dilakukan LEBIH DULU, lalu `fit_transform(X_train)` dan `transform(X_test)`.",
      },
      hints: [
        "Pindahkan `train_test_split(X, y, test_size=0.25, random_state=42)` ke sebelum `StandardScaler()`.",
        "Gunakan `X_train_scaled = scaler.fit_transform(X_train)`.",
        "Gunakan `X_test_scaled = scaler.transform(X_test)` (tanpa `fit`!).",
      ],
      starterCode: `import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

X = np.array([[10.0], [20.0], [30.0], [40.0], [50.0], [60.0], [70.0], [80.0]])
y = np.array([0, 0, 0, 0, 1, 1, 1, 1])

# BUG: Data Leakage! scaler di-fit ke seluruh X (termasuk calon data test)
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)
X_train_scaled, X_test_scaled, y_train, y_test = train_test_split(
    X_scaled, y, test_size=0.25, random_state=42
)

print("Mean scaler (harus dari X_train saja):", scaler.mean_[0])
`,
      solutionCode: `import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

X = np.array([[10.0], [20.0], [30.0], [40.0], [50.0], [60.0], [70.0], [80.0]])
y = np.array([0, 0, 0, 0, 1, 1, 1, 1])

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42
)

scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

print("Mean scaler (dari X_train saja):", scaler.mean_[0])
`,
      testCases: [
        {
          id: "tc-leak-1",
          description: "scaler hanya di-fit pada X_train (6 sampel, bukan 8!)",
          assertCode: `assert scaler.n_samples_seen_ == 6`,
        },
        {
          id: "tc-leak-2",
          description: "X_test_scaled memiliki 2 baris yang sudah di-transform",
          assertCode: `assert X_test_scaled.shape == (2, 1)`,
        },
      ],
    },
    {
      slug: "6-2-regresi-linear-from-scratch-dan-metrik",
      phaseId: "phase-6",
      order: 2,
      title: "6.2 Regresi Linear & Metrik Evaluasi (MSE, MAE, R²)",
      subtitle: "Latih model prediksi angka kontinu dan ukur seberapa besar melesetnya.",
      xpReward: 110,
      mode: "python",
      visualizer: "none",
      requiredPackages: ["numpy", "scikit-learn"],
      pedagogy: {
        analogy:
          "Regresi Linear menarik satu garis paling seimbang di tengah sebaran titik. Metrik seperti MAE memberi tahu rata-rata melesetnya tebakan dalam satuan asli (misal juta rupiah).",
        experimentGuide:
          "Latih `LinearRegression`, prediksi harga untuk `100 m²`, lalu hitung metrik `mse`, `mae`, dan `r2`.",
        codeBridge:
          "Jangan pernah berhenti di `.predict()`! Tanpa metrik evaluasi, kamu tidak tahu apakah modelmu berguna atau asal tebak.",
        challengePrompt:
          "Lengkapi training `model.fit(X, y)`, hitung `prediksi_100`, serta `mse` (`mean_squared_error`) dan `r2` (`r2_score`) pada `y` vs `y_pred`.",
      },
      hints: [
        "Latih model dengan `model.fit(X, y)`.",
        "Prediksi: `prediksi_100 = model.predict([[100]])[0]` dan `y_pred = model.predict(X)`.",
        "Hitung `mse = mean_squared_error(y, y_pred)` dan `r2 = r2_score(y, y_pred)`.",
      ],
      starterCode: `import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score

X = np.array([[40], [60], [80], [120]])
y = np.array([205, 295, 405, 595])

model = LinearRegression()
# TODO 1: Latih model dengan X dan y

# TODO 2: Prediksi harga untuk luas 100m2 dan seluruh X
prediksi_100 = 0.0
y_pred = None

# TODO 3: Hitung MSE dan R2
mse = None
r2 = None

print(f"Prediksi 100m2: {prediksi_100:.1f} | MSE: {mse} | R2: {r2}")
`,
      solutionCode: `import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score

X = np.array([[40], [60], [80], [120]])
y = np.array([205, 295, 405, 595])

model = LinearRegression()
model.fit(X, y)

prediksi_100 = model.predict([[100]])[0]
y_pred = model.predict(X)

mse = mean_squared_error(y, y_pred)
r2 = r2_score(y, y_pred)

print(f"Prediksi 100m2: {prediksi_100:.1f} | MSE: {mse:.2f} | R2: {r2:.4f}")
`,
      testCases: [
        {
          id: "tc-lr-pred",
          description: "prediksi_100 berada di kisaran ~500 juta",
          assertCode: `assert abs(prediksi_100 - 500.0) < 10.0`,
        },
        {
          id: "tc-lr-metrics",
          description: "mse dihitung dan r2 > 0.99",
          assertCode: `assert mse is not None and r2 is not None and r2 > 0.99`,
        },
      ],
    },
    {
      slug: "6-3-bias-variance-dan-regularisasi",
      phaseId: "phase-6",
      order: 3,
      title: "6.3 Bias-Variance Tradeoff & Regularisasi (Ridge L2)",
      subtitle: "Jinakkan kurva polinomial yang terlalu liar mengikuti noise dengan penalty L2.",
      xpReward: 115,
      mode: "python",
      visualizer: "ml-decision-boundary",
      requiredPackages: ["numpy", "scikit-learn"],
      pedagogy: {
        analogy:
          "Model terlalu kaku = *Underfitting* (High Bias). Model menghafal noise = *Overfitting* (High Variance). **Regularisasi Ridge (L2)** seperti tali kekang yang mencegah bobot membengkak ekstrem.",
        experimentGuide:
          "Bandingkan besar koefisien `LinearRegression` vs `Ridge(alpha=10.0)` pada fitur yang saling berkorelasi dan bernoise.",
        codeBridge:
          "Semakin besar nilai `alpha` di Ridge, semakin kuat penalti bobot sehingga kurva lebih halus.",
        challengePrompt:
          "Latih `lin = LinearRegression().fit(X, y)` dan `ridge = Ridge(alpha=10.0).fit(X, y)`, lalu bandingkan norma bobot `np.linalg.norm(ridge.coef_) < np.linalg.norm(lin.coef_)`.",
      },
      hints: [
        "Gunakan `lin = LinearRegression().fit(X, y)`.",
        "Gunakan `ridge = Ridge(alpha=10.0).fit(X, y)`.",
        "Cetak kedua norma koefisien untuk melihat efek penalti L2.",
      ],
      starterCode: `import numpy as np
from sklearn.linear_model import LinearRegression, Ridge

rng = np.random.default_rng(42)
x1 = rng.normal(size=40)
x2 = x1 + rng.normal(scale=0.05, size=40)  # Fitur sangat berkorelasi
X = np.column_stack([x1, x2])
y = 3 * x1 + rng.normal(scale=1.0, size=40)

# TODO: Latih LinearRegression dan Ridge(alpha=10.0)
lin = None
ridge = None

if lin is not None and ridge is not None:
    print("Norma bobot Linear:", round(float(np.linalg.norm(lin.coef_)), 2))
    print("Norma bobot Ridge :", round(float(np.linalg.norm(ridge.coef_)), 2))
`,
      solutionCode: `import numpy as np
from sklearn.linear_model import LinearRegression, Ridge

rng = np.random.default_rng(42)
x1 = rng.normal(size=40)
x2 = x1 + rng.normal(scale=0.05, size=40)
X = np.column_stack([x1, x2])
y = 3 * x1 + rng.normal(scale=1.0, size=40)

lin = LinearRegression().fit(X, y)
ridge = Ridge(alpha=10.0).fit(X, y)

print("Norma bobot Linear:", round(float(np.linalg.norm(lin.coef_)), 2))
print("Norma bobot Ridge :", round(float(np.linalg.norm(ridge.coef_)), 2))
`,
      testCases: [
        {
          id: "tc-ridge",
          description: "Norma koefisien Ridge lebih kecil daripada LinearRegression biasa",
          assertCode: `assert lin is not None and ridge is not None and np.linalg.norm(ridge.coef_) < np.linalg.norm(lin.coef_)`,
        },
      ],
    },
    {
      slug: "6-4-logistic-regression-dan-scaling",
      phaseId: "phase-6",
      order: 4,
      title: "6.4 Klasifikasi: Sigmoid & Logistic Regression",
      subtitle: "Ubah skor linear menjadi probabilitas 0 sampai 1 menggunakan fungsi Sigmoid.",
      xpReward: 115,
      mode: "python",
      visualizer: "ml-decision-boundary",
      requiredPackages: ["numpy", "scikit-learn"],
      pedagogy: {
        analogy:
          "Regresi linear bisa menebak angka -500 atau +1000. Fungsi **Sigmoid** meremas semua angka itu menjadi peluang yang masuk akal antara 0% sampai 100%.",
        experimentGuide:
          "Tulis fungsi `sigmoid(z)` dengan NumPy, lalu latih `LogisticRegression` untuk membaca `.predict_proba()`.",
        codeBridge:
          "Logistic Regression pada dasarnya adalah **1 neuron** dengan aktivasi Sigmoid — jembatan langsung menuju Deep Learning!",
        challengePrompt:
          "Lengkapi `sigmoid(z) = 1 / (1 + np.exp(-z))`, lalu latih `LogisticRegression()` pada `(X, y)` dan hitung `prob_lulus` untuk nilai `[[6.0]]`.",
      },
      hints: [
        "Fungsi sigmoid: `return 1 / (1 + np.exp(-z))`.",
        "Latih `clf = LogisticRegression().fit(X, y)`.",
        "Ambil peluang kelas 1: `prob_lulus = clf.predict_proba([[6.0]])[0, 1]`.",
      ],
      starterCode: `import numpy as np
from sklearn.linear_model import LogisticRegression

def sigmoid(z):
    # TODO 1: Kembalikan nilai fungsi sigmoid
    return 0.0

X = np.array([[1.0], [2.0], [3.0], [7.0], [8.0], [9.0]])
y = np.array([0, 0, 0, 1, 1, 1])

# TODO 2: Latih LogisticRegression dan ambil probabilitas kelas 1 untuk X=[[6.0]]
clf = None
prob_lulus = 0.0

print("sigmoid(0):", sigmoid(0))
print("Prob lulus (belajar 6 jam):", round(float(prob_lulus), 3))
`,
      solutionCode: `import numpy as np
from sklearn.linear_model import LogisticRegression

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

X = np.array([[1.0], [2.0], [3.0], [7.0], [8.0], [9.0]])
y = np.array([0, 0, 0, 1, 1, 1])

clf = LogisticRegression().fit(X, y)
prob_lulus = clf.predict_proba([[6.0]])[0, 1]

print("sigmoid(0):", sigmoid(0))
print("Prob lulus (belajar 6 jam):", round(float(prob_lulus), 3))
`,
      testCases: [
        {
          id: "tc-sig",
          description: "sigmoid(0) == 0.5",
          assertCode: `assert abs(sigmoid(0) - 0.5) < 1e-6`,
        },
        {
          id: "tc-logreg",
          description: "prob_lulus untuk 6 jam belajar > 0.5",
          assertCode: `assert clf is not None and prob_lulus > 0.5`,
        },
      ],
    },
    {
      slug: "6-5-metrik-klasifikasi-imbalanced",
      phaseId: "phase-6",
      order: 5,
      title: "6.5 Evaluasi Klasifikasi: Precision, Recall & F1-Score",
      subtitle: "Mengapa akurasi 99% bisa menipu dan mematikan pada data tidak seimbang!",
      xpReward: 120,
      mode: "python",
      visualizer: "none",
      requiredPackages: ["numpy", "scikit-learn"],
      pedagogy: {
        analogy:
          "Pada kasus deteksi penyakit langka (1% sakit, 99% sehat), model malas yang selalu menebak 'SEHAT' punya akurasi 99% — tapi **Recall = 0%** (semua pasien terlewat!).",
        experimentGuide:
          "Hitung `accuracy_score`, `precision_score`, `recall_score`, dan `f1_score` untuk model deteksi penipuan transaksi.",
        codeBridge:
          "Precision penting saat *False Positive* mahal (email penting masuk spam). Recall penting saat *False Negative* fatal (kanker / fraud lolos).",
        challengePrompt:
          "Hitung `precision`, `recall`, dan `f1` menggunakan `sklearn.metrics` pada `y_true` vs `y_pred`.",
      },
      hints: [
        "Gunakan `precision_score(y_true, y_pred)`.",
        "Gunakan `recall_score(y_true, y_pred)`.",
        "Gunakan `f1_score(y_true, y_pred)`.",
      ],
      starterCode: `from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score

# 1 = Fraud, 0 = Normal
y_true = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1]
y_pred = [0, 0, 0, 0, 0, 0, 0, 1, 1, 0]

acc = accuracy_score(y_true, y_pred)

# TODO: Hitung precision, recall, dan f1
precision = None
recall = None
f1 = None

print(f"Acc: {acc:.2f} | Precision: {precision} | Recall: {recall} | F1: {f1}")
`,
      solutionCode: `from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score

y_true = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1]
y_pred = [0, 0, 0, 0, 0, 0, 0, 1, 1, 0]

acc = accuracy_score(y_true, y_pred)
precision = precision_score(y_true, y_pred)
recall = recall_score(y_true, y_pred)
f1 = f1_score(y_true, y_pred)

print(f"Acc: {acc:.2f} | Precision: {precision:.2f} | Recall: {recall:.2f} | F1: {f1:.2f}")
`,
      testCases: [
        {
          id: "tc-cls-metrics",
          description: "Precision == 0.5, Recall == 0.5, dan F1 == 0.5",
          assertCode: `assert precision is not None and recall is not None and f1 is not None and abs(precision - 0.5) < 1e-6 and abs(recall - 0.5) < 1e-6 and abs(f1 - 0.5) < 1e-6`,
        },
      ],
    },
    {
      slug: "6-6-decision-tree-rf-dan-gbdt",
      phaseId: "phase-6",
      order: 6,
      title: "6.6 Tree-Based Models: Decision Tree, Random Forest & Boosting",
      subtitle: "Pahami mengapa model Ensemble (RF & GBDT) merajai kompetisi data tabular!",
      xpReward: 120,
      mode: "visualizer",
      visualizer: "ml-decision-boundary",
      requiredPackages: ["numpy", "scikit-learn"],
      pedagogy: {
        analogy:
          "**Decision Tree** = 1 orang ahli yang menebak dengan aturan Ya/Tidak. **Random Forest** = 100 ahli independen lalu voting (Bagging). **Gradient Boosting** = 100 ahli yang bekerja estafet memperbaiki kesalahan pendahulunya.",
        experimentGuide:
          "Mainkan **ML Decision Boundary Lab** di kanan (coba KNN / K-Means), lalu bandingkan akurasi `RandomForestClassifier` vs `GradientBoostingClassifier`.",
        codeBridge:
          "Untuk data tabel bisnis nyata (Excel/SQL), Gradient Boosting (XGBoost/LightGBM/`GradientBoostingClassifier`) sering mengalahkan Neural Network.",
        challengePrompt:
          "Latih `rf = RandomForestClassifier(n_estimators=50, random_state=42)` dan `gb = GradientBoostingClassifier(random_state=42)` pada data latih lalu hitung `acc_rf` dan `acc_gb`.",
      },
      hints: [
        "Latih `rf.fit(X_train, y_train)` dan `gb.fit(X_train, y_train)`.",
        "Hitung `acc_rf = accuracy_score(y_test, rf.predict(X_test))`.",
        "Hitung `acc_gb = accuracy_score(y_test, gb.predict(X_test))`.",
      ],
      starterCode: `from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.metrics import accuracy_score

X, y = make_moons(n_samples=200, noise=0.18, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

# TODO: Latih RandomForestClassifier dan GradientBoostingClassifier
rf = None
gb = None
acc_rf = 0.0
acc_gb = 0.0

print(f"Akurasi RF: {acc_rf:.2f} | Akurasi GBDT: {acc_gb:.2f}")
`,
      solutionCode: `from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.metrics import accuracy_score

X, y = make_moons(n_samples=200, noise=0.18, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

rf = RandomForestClassifier(n_estimators=50, random_state=42).fit(X_train, y_train)
gb = GradientBoostingClassifier(random_state=42).fit(X_train, y_train)

acc_rf = accuracy_score(y_test, rf.predict(X_test))
acc_gb = accuracy_score(y_test, gb.predict(X_test))

print(f"Akurasi RF: {acc_rf:.2f} | Akurasi GBDT: {acc_gb:.2f}")
`,
      testCases: [
        {
          id: "tc-ens-rf",
          description: "acc_rf >= 0.85",
          assertCode: `assert rf is not None and acc_rf >= 0.85`,
        },
        {
          id: "tc-ens-gb",
          description: "acc_gb >= 0.85",
          assertCode: `assert gb is not None and acc_gb >= 0.85`,
        },
      ],
    },
    {
      slug: "6-7-boss-pipeline-cv-dan-kmeans",
      phaseId: "phase-6",
      order: 7,
      title: "Boss Fase 6: Pipeline Anti-Leakage & Cross-Validation",
      subtitle: "Gabungkan StandardScaler + Model dalam satu Pipeline dan uji dengan 5-Fold CV.",
      xpReward: 140,
      isBoss: true,
      badgeCode: "ml-engineer",
      badgeName: "ML Engineer",
      mode: "python",
      visualizer: "ml-decision-boundary",
      requiredPackages: ["numpy", "scikit-learn"],
      pedagogy: {
        analogy:
          "`Pipeline` seperti jalur perakitan tertutup: scaler selalu di-fit ulang khusus di tiap lipatan *fold* Cross-Validation sehingga **Data Leakage mustahil terjadi**!",
        experimentGuide:
          "Rakit `Pipeline([('scaler', StandardScaler()), ('clf', LogisticRegression())])` lalu jalankan `cross_val_score(..., cv=5)`.",
        codeBridge:
          "Ini adalah standar emas workflow ML profesional yang bisa langsung kamu bawa ke proyek industri.",
        challengePrompt:
          "Boss Fase 6: Bangun `pipe` dan hitung rata-rata skor 5-Fold CV (`cv_mean >= 0.82`) menggunakan `cross_val_score`.",
      },
      hints: [
        "Buat `pipe = Pipeline([('scaler', StandardScaler()), ('clf', LogisticRegression())])`.",
        "Hitung `scores = cross_val_score(pipe, X, y, cv=5)`.",
        "Ambil rata-rata: `cv_mean = float(scores.mean())`.",
      ],
      starterCode: `import numpy as np
from sklearn.datasets import make_moons
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score

X, y = make_moons(n_samples=200, noise=0.15, random_state=42)

# TODO 1: Rakit Pipeline berisi ('scaler', StandardScaler()) dan ('clf', LogisticRegression())
pipe = None

# TODO 2: Hitung skor 5-Fold Cross-Validation dan rata-ratanya
scores = None
cv_mean = 0.0

print("Skor per fold:", scores)
print(f"Rata-rata CV: {cv_mean:.3f}")
`,
      solutionCode: `import numpy as np
from sklearn.datasets import make_moons
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score

X, y = make_moons(n_samples=200, noise=0.15, random_state=42)

pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("clf", LogisticRegression()),
])

scores = cross_val_score(pipe, X, y, cv=5)
cv_mean = float(scores.mean())

print("Skor per fold:", np.round(scores, 3))
print(f"Rata-rata CV: {cv_mean:.3f}")
`,
      testCases: [
        {
          id: "tc-ml-boss-pipe",
          description: "pipe adalah objek Pipeline dengan scaler dan clf",
          assertCode: `assert isinstance(pipe, Pipeline) and len(pipe.steps) == 2`,
        },
        {
          id: "tc-ml-boss-cv",
          description: "cv_mean dari 5-Fold CV >= 0.82",
          assertCode: `assert scores is not None and len(scores) == 5 and cv_mean >= 0.82`,
        },
      ],
    },
  ],
};

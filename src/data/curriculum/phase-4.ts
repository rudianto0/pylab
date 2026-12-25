import type { Phase } from "@/types/curriculum";

export const phase4: Phase = {
  id: "phase-4",
  number: 4,
  title: "Fase 4 — Python untuk AI & Matematika Visual",
  shortTitle: "Python & AI Math",
  rankTitle: "AI Mathematician",
  description:
    "Kuasai OOP pola .fit()/.predict(), Generator batching, Aljabar Linear (vektor, matriks, shape), Statistika & Probabilitas (Bayes/Distribusi), hingga Turunan, Chain Rule & Gradient Descent.",
  accentColor: "violet",
  modeSummary: "Pythonic Lab + Interactive Math Visualizer",
  lessons: [
    {
      slug: "4-1-oop-estimator-fit-predict",
      phaseId: "phase-4",
      order: 1,
      title: "4.1 OOP Python untuk AI (.fit & .predict)",
      subtitle: "Pahami blueprint class yang dipakai Scikit-Learn dan PyTorch.",
      xpReward: 90,
      mode: "python",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "`Class` adalah cetakan model AI; `Object` adalah model yang sudah dilatih dari data. Semua model ML punya tombol aksi `.fit()` dan `.predict()`.",
        experimentGuide:
          "Lengkapi method `.fit(self, data)` dan `.predict(self)` pada class `RataRataModel`.",
        codeBridge:
          "Pola ini identik dengan `LinearRegression().fit(X, y)` dan `nn.Module` di PyTorch.",
        challengePrompt:
          "Lengkapi `fit()` untuk menyimpan rata-rata ke `self.mean`, dan `predict()` untuk mengembalikannya.",
      },
      hints: [
        "Di `fit(self, data)`: hitung `self.mean = sum(data) / len(data)`.",
        "Jangan lupa `return self` agar bisa di-chain.",
        "Di `predict(self)`: `return self.mean`.",
      ],
      starterCode: `class RataRataModel:
    def __init__(self):
        self.mean = 0.0

    def fit(self, data):
        # TODO: Simpan rata-rata data ke self.mean
        return self

    def predict(self):
        # TODO: Kembalikan self.mean
        return None

model = RataRataModel()
model.fit([10, 20, 30])
print("Prediksi:", model.predict())
`,
      solutionCode: `class RataRataModel:
    def __init__(self):
        self.mean = 0.0

    def fit(self, data):
        self.mean = sum(data) / len(data)
        return self

    def predict(self):
        return self.mean

model = RataRataModel()
model.fit([10, 20, 30])
print("Prediksi:", model.predict())
`,
      testCases: [
        {
          id: "tc-oop",
          description: "model.predict() mengembalikan 20.0",
          assertCode: `assert model.predict() == 20.0`,
        },
        {
          id: "tc-oop-2",
          description: "model.fit([5, 15]) memperbarui predict() ke 10.0",
          assertCode: `assert RataRataModel().fit([5, 15]).predict() == 10.0`,
        },
      ],
    },
    {
      slug: "4-2-comprehension-dan-generator-batch",
      phaseId: "phase-4",
      order: 2,
      title: "4.2 List Comprehension & Generator (Mini-Batching)",
      subtitle: "Tulis transformasi data ringkas dan hemat RAM seperti DataLoader PyTorch.",
      xpReward: 95,
      mode: "python",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "List biasa memuat semua 1 juta data ke meja sekaligus (RAM penuh!). Generator (`yield`) seperti ban berjalan yang menyajikan 1 batch per waktu sesuai permintaan.",
        experimentGuide:
          "Gunakan list comprehension untuk normalisasi sederhana, dan tulis fungsi generator `buat_batch(data, ukuran)` menggunakan `yield`.",
        codeBridge:
          "Di Deep Learning nanti, `DataLoader` PyTorch bekerja persis seperti generator mini-batch ini.",
        challengePrompt:
          "Lengkapi `kuadrat_genap` (list comprehension angka genap yang dikuadratkan) dan generator `buat_batch(data, ukuran)`.",
      },
      hints: [
        "`kuadrat_genap = [x**2 for x in angka if x % 2 == 0]`.",
        "Di `buat_batch`: gunakan `for i in range(0, len(data), ukuran): yield data[i:i+ukuran]`.",
        "Pastikan hasil `list(buat_batch([1,2,3,4,5], 2))` adalah `[[1,2], [3,4], [5]]`.",
      ],
      starterCode: `angka = [1, 2, 3, 4, 5, 6]

# TODO 1: Gunakan list comprehension untuk kuadrat angka genap saja
kuadrat_genap = []

def buat_batch(data, ukuran):
    # TODO 2: Gunakan loop range dengan step=ukuran dan yield slice data[i:i+ukuran]
    pass

batches = list(buat_batch(angka, 2))
print("Kuadrat genap:", kuadrat_genap)
print("Batches:", batches)
`,
      solutionCode: `angka = [1, 2, 3, 4, 5, 6]

kuadrat_genap = [x ** 2 for x in angka if x % 2 == 0]

def buat_batch(data, ukuran):
    for i in range(0, len(data), ukuran):
        yield data[i:i + ukuran]

batches = list(buat_batch(angka, 2))
print("Kuadrat genap:", kuadrat_genap)
print("Batches:", batches)
`,
      testCases: [
        {
          id: "tc-comp",
          description: "kuadrat_genap bernilai [4, 16, 36]",
          assertCode: `assert kuadrat_genap == [4, 16, 36]`,
        },
        {
          id: "tc-gen",
          description: "buat_batch menghasilkan potongan mini-batch yang benar",
          assertCode: `assert batches == [[1, 2], [3, 4], [5, 6]]`,
        },
      ],
    },
    {
      slug: "4-3-vektor-matriks-shape",
      phaseId: "phase-4",
      order: 3,
      title: "4.3 Vektor, Dot Product & Aturan Shape Matriks",
      subtitle: "Pahami bagaimana fitur dikalikan bobot sebelum masuk ke NumPy & Neural Network.",
      xpReward: 100,
      mode: "visualizer",
      visualizer: "math-vector-gd",
      pedagogy: {
        analogy:
          "Vektor fitur seperti `[luas_rumah, jumlah_kamar]`, vektor bobot seperti `[harga_per_m2, harga_per_kamar]`. *Dot product* mengalikan lalu menjumlahkan keduanya menjadi satu prediksi!",
        experimentGuide:
          "Eksperimen dengan visualizer matematika di kanan, lalu tulis fungsi `dot_product(v1, v2)` dengan Python murni.",
        codeBridge:
          "Rumus satu neuron AI (`w · x + b`) tidak lain adalah *dot product* antara input `x` dan bobot `w` ditambah bias `b`.",
        challengePrompt:
          "Lengkapi fungsi `dot_product(v1, v2)` menggunakan `zip` untuk mengalikan elemen seposisi dan menjumlahkannya.",
      },
      hints: [
        "Gunakan `zip(v1, v2)` untuk memasangkan elemen `a` dan `b`.",
        "`return sum(a * b for a, b in zip(v1, v2))`.",
        "Untuk `[2, 3]` dan `[4, 5]`, hasilnya `2*4 + 3*5 = 23`.",
      ],
      starterCode: `def dot_product(v1, v2):
    # TODO: Kalikan elemen seposisi dari v1 dan v2, lalu jumlahkan
    return 0

fitur = [2, 3]
bobot = [4, 5]
skor = dot_product(fitur, bobot)
print("Dot product:", skor)
`,
      solutionCode: `def dot_product(v1, v2):
    return sum(a * b for a, b in zip(v1, v2))

fitur = [2, 3]
bobot = [4, 5]
skor = dot_product(fitur, bobot)
print("Dot product:", skor)
`,
      testCases: [
        {
          id: "tc-dot-1",
          description: "dot_product([2, 3], [4, 5]) == 23",
          assertCode: `assert dot_product([2, 3], [4, 5]) == 23`,
        },
        {
          id: "tc-dot-2",
          description: "dot_product([1, 0, -1], [5, 9, 2]) == 3",
          assertCode: `assert dot_product([1, 0, -1], [5, 9, 2]) == 3`,
        },
      ],
    },
    {
      slug: "4-4-statistika-probabilitas-ai",
      phaseId: "phase-4",
      order: 4,
      title: "4.4 Statistika, Outlier & Probabilitas Bersyarat (Bayes)",
      subtitle: "Pahami sebaran data, efek outlier pada mean vs median, dan intuisi Bayes.",
      xpReward: 105,
      mode: "python",
      visualizer: "math-vector-gd",
      pedagogy: {
        analogy:
          "Jika 9 orang bergaji 5 juta dan 1 orang bergaji 1 miliar, *Mean* langsung melambung menipu — sementara *Median* tetap jujur di angka 5 juta!",
        experimentGuide:
          "Hitung `mean`, `varians`, dan probabilitas posterior sederhana menggunakan teorema Bayes.",
        codeBridge:
          "StandardScaler memakai `mean` dan `std`, evaluasi model memakai distribusi probabilitas, dan Logistic Regression berpijak pada likelihood.",
        challengePrompt:
          "Hitung `rata_rata` dan `varians` (populasi) dari `gaji`, serta `prob_bayes` = `(likelihood * prior) / evidence`.",
      },
      hints: [
        "`rata_rata = sum(data) / len(data)`.",
        "`varians = sum((x - rata_rata) ** 2 for x in data) / len(data)`.",
        "Bayes: `p_sakit_jika_positif = (p_pos_jika_sakit * p_sakit) / p_positif`.",
      ],
      starterCode: `data = [2, 4, 4, 4, 5, 5, 7, 9]

# TODO 1: Hitung rata_rata dan varians populasi
rata_rata = 0.0
varians = 0.0

# TODO 2: Kasus tes medis langka (Teorema Bayes)
p_sakit = 0.01          # Prior: 1% populasi sakit
p_pos_jika_sakit = 0.99 # Sensitivitas tes 99%
p_positif = 0.0594      # Total peluang hasil tes positif
p_sakit_jika_positif = 0.0

print(f"Mean: {rata_rata}, Varians: {varians}")
print(f"P(Sakit | Positif): {p_sakit_jika_positif:.4f}")
`,
      solutionCode: `data = [2, 4, 4, 4, 5, 5, 7, 9]

rata_rata = sum(data) / len(data)
varians = sum((x - rata_rata) ** 2 for x in data) / len(data)

p_sakit = 0.01
p_pos_jika_sakit = 0.99
p_positif = 0.0594
p_sakit_jika_positif = (p_pos_jika_sakit * p_sakit) / p_positif

print(f"Mean: {rata_rata}, Varians: {varians}")
print(f"P(Sakit | Positif): {p_sakit_jika_positif:.4f}")
`,
      testCases: [
        {
          id: "tc-stat",
          description: "rata_rata == 5.0 dan varians == 4.0",
          assertCode: `assert abs(rata_rata - 5.0) < 1e-6 and abs(varians - 4.0) < 1e-6`,
        },
        {
          id: "tc-bayes",
          description: "p_sakit_jika_positif ~ 0.1667 (bukan 99%!)",
          assertCode: `assert abs(p_sakit_jika_positif - (0.99 * 0.01 / 0.0594)) < 1e-4`,
        },
      ],
    },
    {
      slug: "4-5-boss-gradient-descent-chain-rule",
      phaseId: "phase-4",
      order: 5,
      title: "Boss Fase 4: Turunan, Chain Rule & Gradient Descent",
      subtitle: "Jantung pelatihan semua model AI dari Regresi hingga LLM.",
      xpReward: 120,
      isBoss: true,
      badgeCode: "ai-mathematician",
      badgeName: "AI Mathematician",
      mode: "visualizer",
      visualizer: "math-vector-gd",
      pedagogy: {
        analogy:
          "Bayangkan tersesat di gunung berkabut: rasakan kemiringan tanah (*gradien*), lalu melangkah turun (*learning rate*). **Chain Rule** adalah cara meneruskan rasa miring dari satu roda gigi ke roda gigi sebelumnya.",
        experimentGuide:
          "Geser slider **Learning Rate** pada Gradient Descent Simulator kanan (coba `0.05` vs `0.95`), lalu implementasikan loop optimasinya di kode.",
        codeBridge:
          "Rumus ini tidak berubah bahkan pada jaringan bernilai miliaran parameter: `w = w - lr * grad`.",
        challengePrompt:
          "Boss Fase 4: Lengkapi gradien `grad = 2 * (w - 3)` dan update `w` selama 30 langkah mulai dari `w = 10.0` dengan `lr = 0.1`.",
      },
      hints: [
        "Turunan $L(w) = (w - 3)^2$ terhadap $w$ adalah `grad = 2 * (w - 3)`.",
        "Update parameter: `w = w - lr * grad`.",
        "Setelah 30 langkah, `w` mendekati `3.0`.",
      ],
      starterCode: `w = 10.0
lr = 0.1

for step in range(30):
    # TODO: Hitung gradien dari L(w) = (w - 3)^2 dan perbarui w
    pass

print(f"Nilai w akhir: {w:.4f}")
`,
      solutionCode: `w = 10.0
lr = 0.1

for step in range(30):
    grad = 2 * (w - 3)
    w = w - lr * grad

print(f"Nilai w akhir: {w:.4f}")
`,
      testCases: [
        {
          id: "tc-gd",
          description: "w konvergen mendekati 3.0 (selisih < 0.05)",
          assertCode: `assert abs(w - 3.0) < 0.05`,
        },
      ],
    },
  ],
};

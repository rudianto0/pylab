import type { Phase } from "@/types/curriculum";

export const phase4: Phase = {
  id: "phase-4",
  number: 4,
  title: "Fase 4 — Python Lanjut & Matematika Visual untuk AI",
  shortTitle: "Python Lanjut & AI Math",
  rankTitle: "AI Mathematician",
  description:
    "Kuasai OOP Python (kunci memahami Scikit-Learn & PyTorch), Generator/Comprehension, serta pahami Vektor, Matriks, Statistika, dan Gradient Descent secara visual!",
  accentColor: "violet",
  modeSummary: "Pythonic Lab + Interactive Math Visualizer",
  lessons: [
    {
      slug: "4-1-oop-dan-generator",
      phaseId: "phase-4",
      order: 1,
      title: "4.1 OOP Python untuk AI (.fit & .predict)",
      subtitle: "Membuat blueprint model AI sendiri menggunakan Class & Inheritance.",
      xpReward: 90,
      mode: "python",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "`Class` adalah cetakan resep model AI, sedangkan `Object` adalah model yang sudah belajar dari data. Semua library AI (Scikit-Learn & PyTorch) dibangun di atas konsep Class ini!",
        experimentGuide:
          "Buat class `RataRataModel` yang menyimpan nilai rata-rata saat `.fit(data)` dipanggil, lalu mengembalikannya saat `.predict()` dipanggil.",
        codeBridge:
          "Perhatikan pola `.fit()` dan `.predict()`—kamu akan memakai pola persis sama ini di Fase 6 Machine Learning.",
        challengePrompt:
          "Lengkapi class `RataRataModel` agar `model.fit([10, 20, 30])` menghasilkan `model.predict() == 20.0`.",
      },
      hints: [
        "Simpan `self.mean = 0` di dalam `__init__`.",
        "Di `fit(self, data)`, hitung `self.mean = sum(data) / len(data)`.",
        "Di `predict(self)`, kembalikan `self.mean`.",
      ],
      starterCode: `class RataRataModel:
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
      ],
    },
    {
      slug: "4-2-vektor-matriks-gradient-descent",
      phaseId: "phase-4",
      order: 2,
      title: "4.2 Vektor, Matriks & Gradient Descent Visual",
      subtitle: "Rasakan bagaimana AI belajar menuruni lembah kesalahan (Loss).",
      xpReward: 110,
      isBoss: true,
      badgeCode: "ai-mathematician",
      badgeName: "AI Mathematician",
      mode: "visualizer",
      visualizer: "math-vector-gd",
      pedagogy: {
        analogy:
          "Bayangkan tersesat di gunung berkabut dan ingin ke lembah terendah. Kamu merasakan kemiringan tanah (*gradien*) lalu melangkah turun (*learning rate*). Jika langkah terlalu besar, kamu malah melompat ke seberang tebing!",
        experimentGuide:
          "Mainkan **Gradient Descent Hill Simulator** di kanan: geser slider **Learning Rate** (coba `0.05` vs `0.95`) dan lihat bola mencari dasar kurva $L(w) = (w - 3)^2$.",
        codeBridge:
          "Rumus inti seluruh pelatihan AI dari regresi sederhana hingga ChatGPT adalah: `w = w - lr * gradien`.",
        challengePrompt:
          "Boss Fase 4: Jalankan loop Gradient Descent selama 30 langkah pada $L(w) = (w - 3)^2$ (gradien = $2(w - 3)$) mulai dari `w = 10.0` dengan `lr = 0.1` hingga `w` mendekati `3.0`.",
      },
      hints: [
        "Turunan dari $(w - 3)^2$ adalah `grad = 2 * (w - 3)`.",
        "Di dalam loop `for _ in range(30):`, perbarui `w = w - lr * grad`.",
        "Setelah 30 langkah dengan `lr = 0.1`, nilai `w` akan sangat dekat dengan `3.0`.",
      ],
      starterCode: `w = 10.0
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

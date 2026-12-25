import type { Phase } from "@/types/curriculum";

export const phase7: Phase = {
  id: "phase-7",
  number: 7,
  title: "Fase 7 — Deep Learning Fundamentals (NumPy → PyTorch)",
  shortTitle: "Deep Learning Core",
  rankTitle: "DL Builder",
  description:
    "Bongkar kotak hitam jaringan saraf: aktivasi non-linear (ReLU/Sigmoid/Softmax), Chain Rule & Backpropagation dari nol, stabilitas training (Adam/Dropout/Init), debugging DL, & jembatan ke PyTorch.",
  accentColor: "violet",
  modeSummary: "Visual NN Lab + NumPy-from-Scratch + PyTorch Guide",
  lessons: [
    {
      slug: "7-1-neuron-xor-dan-aktivasi",
      phaseId: "phase-7",
      order: 1,
      title: "7.1 Fungsi Aktivasi: ReLU, Sigmoid & Softmax",
      subtitle: "Mengapa jaringan tanpa aktivasi non-linear hanya setara 1 garis lurus.",
      xpReward: 120,
      mode: "neural-lab",
      visualizer: "neural-playground",
      requiredPackages: ["numpy"],
      pedagogy: {
        analogy:
          "Tanpa aktivasi non-linear, menumpuk 100 layer tetap sama saja dengan 1 garis lurus — gagal total di masalah XOR. Fungsi seperti **ReLU** mematahkan garis agar bisa melengkung!",
        experimentGuide:
          "Uji dataset **XOR** di Visual Neural Network Lab kanan (coba 0 hidden neuron vs 4 hidden neuron), lalu implementasikan `relu` dan `softmax` di NumPy.",
        codeBridge:
          "`ReLU` dipakai di hampir semua *Hidden Layer* modern karena mencegah *vanishing gradient*; `Softmax` dipakai di layer output klasifikasi multi-kelas.",
        challengePrompt:
          "Lengkapi fungsi `relu(x)` (`np.maximum(0, x)`) dan `softmax(z)` yang stabil secara numerik.",
      },
      hints: [
        "`relu(x)`: gunakan `np.maximum(0, x)`.",
        "`softmax(z)`: kurangi dulu nilai maksimum `e = np.exp(z - np.max(z))` agar tidak overflow!",
        "Lalu bagi: `return e / np.sum(e)`.",
      ],
      starterCode: `import numpy as np

def relu(x):
    # TODO 1: Kembalikan max(0, x) secara vektor
    return x

def softmax(z):
    # TODO 2: Implementasikan softmax yang stabil secara numerik
    return z

r = relu(np.array([-2.0, 0.0, 3.5]))
p = softmax(np.array([1.0, 2.0, 3.0]))

print("ReLU:", r)
print("Softmax:", np.round(p, 3), "| Sum:", round(float(p.sum()), 3))
`,
      solutionCode: `import numpy as np

def relu(x):
    return np.maximum(0, x)

def softmax(z):
    e = np.exp(z - np.max(z))
    return e / np.sum(e)

r = relu(np.array([-2.0, 0.0, 3.5]))
p = softmax(np.array([1.0, 2.0, 3.0]))

print("ReLU:", r)
print("Softmax:", np.round(p, 3), "| Sum:", round(float(p.sum()), 3))
`,
      testCases: [
        {
          id: "tc-relu",
          description: "relu([-2, 0, 3.5]) == [0, 0, 3.5]",
          assertCode: `assert np.allclose(r, [0.0, 0.0, 3.5])`,
        },
        {
          id: "tc-softmax",
          description: "softmax menghasilkan probabilitas yang berjumlah 1.0",
          assertCode: `assert np.isclose(np.sum(p), 1.0) and p[2] > p[1] > p[0]`,
        },
      ],
    },
    {
      slug: "7-2-backprop-chain-rule-numpy",
      phaseId: "phase-7",
      order: 2,
      title: "7.2 Backpropagation & Binary Cross-Entropy (NumPy)",
      subtitle: "Tulis sendiri Forward Pass & update gradien untuk memecahkan gerbang XOR!",
      xpReward: 150,
      mode: "neural-lab",
      visualizer: "neural-playground",
      requiredPackages: ["numpy"],
      pedagogy: {
        analogy:
          "*Forward pass* menebak jawaban. *Loss (BCE)* mengukur seberapa salah tebakan peluang itu. *Backpropagation* memakai **Chain Rule** untuk menelusuri bobot mana yang paling bersalah dan mengoreksinya.",
        experimentGuide:
          "Bagian inisialisasi dan *forward pass* sudah disiapkan. Tugasmu melengkapi 4 baris pembaruan bobot (`W2`, `b2`, `W1`, `b1`) menggunakan `lr * gradien`.",
        codeBridge:
          "Dengan Binary Cross-Entropy (BCE) dan aktivasi Sigmoid di output, turunan error output sangat bersih: `d_out = out - y`!",
        challengePrompt:
          "Lengkapi 4 baris gradient descent update untuk `W2`, `b2`, `W1`, dan `b1` hingga `loss < 0.05`.",
      },
      hints: [
        "Gunakan tanda `-=` agar bobot bergerak turun berlawanan arah gradien.",
        "`W2 -= lr * (h.T @ d_out)` dan `b2 -= lr * np.sum(d_out, axis=0, keepdims=True)`.",
        "`W1 -= lr * (X.T @ d_h)` dan `b1 -= lr * np.sum(d_h, axis=0, keepdims=True)`.",
      ],
      starterCode: `import numpy as np

np.random.seed(42)
X = np.array([[0,0], [0,1], [1,0], [1,1]])
y = np.array([[0], [1], [1], [0]])

def sigmoid(x):
    return 1 / (1 + np.exp(-x))

W1 = np.random.randn(2, 4)
b1 = np.zeros((1, 4))
W2 = np.random.randn(4, 1)
b2 = np.zeros((1, 1))
lr = 0.5

for epoch in range(2000):
    # Forward pass
    h = sigmoid(X @ W1 + b1)
    out = sigmoid(h @ W2 + b2)

    # Backpropagation (Binary Cross-Entropy + Sigmoid => d_out = out - y)
    d_out = out - y
    d_h = (d_out @ W2.T) * h * (1 - h)

    # TODO: Perbarui W2, b2, W1, dan b1 menggunakan learning rate (lr)


# Binary Cross-Entropy Loss (aman dari log(0))
eps = 1e-8
loss = float(-np.mean(y * np.log(out + eps) + (1 - y) * np.log(1 - out + eps)))
print(f"Loss BCE akhir: {loss:.4f}")
print("Prediksi XOR:\\n", np.round(out, 2))
`,
      solutionCode: `import numpy as np

np.random.seed(42)
X = np.array([[0,0], [0,1], [1,0], [1,1]])
y = np.array([[0], [1], [1], [0]])

def sigmoid(x):
    return 1 / (1 + np.exp(-x))

W1 = np.random.randn(2, 4)
b1 = np.zeros((1, 4))
W2 = np.random.randn(4, 1)
b2 = np.zeros((1, 1))
lr = 0.5

for epoch in range(2000):
    h = sigmoid(X @ W1 + b1)
    out = sigmoid(h @ W2 + b2)

    d_out = out - y
    d_h = (d_out @ W2.T) * h * (1 - h)

    W2 -= lr * (h.T @ d_out)
    b2 -= lr * np.sum(d_out, axis=0, keepdims=True)
    W1 -= lr * (X.T @ d_h)
    b1 -= lr * np.sum(d_h, axis=0, keepdims=True)

eps = 1e-8
loss = float(-np.mean(y * np.log(out + eps) + (1 - y) * np.log(1 - out + eps)))
print(f"Loss BCE akhir: {loss:.4f}")
print("Prediksi XOR:\\n", np.round(out, 2))
`,
      testCases: [
        {
          id: "tc-xor-loss",
          description: "Loss BCE akhir < 0.05",
          assertCode: `assert loss < 0.05`,
        },
        {
          id: "tc-xor-pred",
          description: "Prediksi XOR benar setelah dibulatkan",
          assertCode: `assert np.array_equal(np.round(out), y)`,
        },
      ],
    },
    {
      slug: "7-3-optimizer-dropout-dan-stabilitas",
      phaseId: "phase-7",
      order: 3,
      title: "7.3 Stabilitas Training: Momentum, Adam & Dropout",
      subtitle: "Bagaimana optimizer modern meluncur mulus dan Dropout mencegah hafalan.",
      xpReward: 130,
      mode: "python",
      visualizer: "math-vector-gd",
      requiredPackages: ["numpy"],
      pedagogy: {
        analogy:
          "**Momentum** seperti bola berat yang menggelinding menuruni bukit — tidak mudah macet di lekukan kecil! **Dropout** seperti melatih tim sepak bola dengan mengistirahatkan beberapa pemain secara acak agar tim tidak bergantung pada satu bintang.",
        experimentGuide:
          "Implementasikan satu langkah pembaruan bobot dengan **SGD + Momentum** (`v = beta * v + grad`, `w = w - lr * v`).",
        codeBridge:
          "Dalam praktik nyata, hampir semua training DL dimulai dari `AdamW` + `Dropout` + `He/Xavier Initialization` + `Early Stopping`.",
        challengePrompt:
          "Lengkapi update `v` dan `w` menggunakan Momentum (`beta = 0.9`, `lr = 0.1`) selama 30 langkah pada fungsi $L(w) = (w - 3)^2$.",
      },
      hints: [
        "`v = beta * v + grad`.",
        "`w = w - lr * v`.",
        "Pastikan di akhir loop `abs(w - 3.0) < 0.5`.",
      ],
      starterCode: `w = 10.0
v = 0.0
lr = 0.08
beta = 0.85

for _ in range(30):
    grad = 2 * (w - 3.0)
    # TODO: Perbarui kecepatan momentum v dan bobot w


print(f"w akhir (Momentum): {w:.4f}")
`,
      solutionCode: `w = 10.0
v = 0.0
lr = 0.08
beta = 0.85

for _ in range(30):
    grad = 2 * (w - 3.0)
    v = beta * v + grad
    w = w - lr * v

print(f"w akhir (Momentum): {w:.4f}")
`,
      testCases: [
        {
          id: "tc-mom",
          description: "Momentum membawa w konvergen dekat 3.0 (selisih < 0.5)",
          assertCode: `assert abs(w - 3.0) < 0.5`,
        },
      ],
    },
    {
      slug: "7-4-boss-debug-dl-dan-pytorch-bridge",
      phaseId: "phase-7",
      order: 4,
      title: "Boss Fase 7: Debugging Training & Jembatan PyTorch",
      subtitle: "Deteksi overfitting / divergence dari kurva loss dan pahami struktur PyTorch.",
      xpReward: 135,
      isBoss: true,
      badgeCode: "dl-builder",
      badgeName: "DL Builder",
      mode: "python",
      visualizer: "neural-playground",
      supportsColabExport: true,
      pedagogy: {
        analogy:
          "Dokter mendiagnosis pasien lewat grafik detak jantung; engineer DL mendiagnosis model lewat **kurva train loss vs val loss**!",
        experimentGuide:
          "Tulis fungsi `diagnosis_training(train_loss, val_loss)` yang mengenali gejala `overfitting`, `diverge`, atau `sehat`.",
        codeBridge:
          "Aturan emas sebelum melatih dataset besar di PyTorch: **pastikan model mampu overfit 1 batch kecil** (sanity check). Klik Ekspor Colab untuk melihat template training loop PyTorch nyata!",
        challengePrompt:
          "Boss Fase 7: Kembalikan `'diverge'` jika ada NaN / `val_loss[-1] > val_loss[0]`, `'overfitting'` jika `train_loss` turun tapi `val_loss[-1] > min(val_loss) * 1.2`, selain itu `'sehat'`.",
      },
      hints: [
        "Cek `math.isnan(x)` untuk deteksi NaN/diverge.",
        "Jika `val_loss[-1] > val_loss[0]` → `'diverge'`.",
        "Jika `train_loss[-1] < train_loss[0]` dan `val_loss[-1] > min(val_loss) * 1.2` → `'overfitting'`.",
      ],
      starterCode: `import math

def diagnosis_training(train_loss, val_loss):
    # TODO: Kembalikan 'diverge', 'overfitting', atau 'sehat'
    return ""

print("Kasus A:", diagnosis_training([1.0, 0.5, 0.1], [1.0, 0.6, 1.4]))
print("Kasus B:", diagnosis_training([1.0, 0.8, 0.2], [1.0, 0.7, 0.3]))
print("Kasus C:", diagnosis_training([1.0, 5.0, float("nan")], [1.0, 6.0, 10.0]))
`,
      solutionCode: `import math

def diagnosis_training(train_loss, val_loss):
    if any(math.isnan(x) for x in train_loss + val_loss) or val_loss[-1] > val_loss[0]:
        return "diverge"
    if train_loss[-1] < train_loss[0] and val_loss[-1] > min(val_loss) * 1.2:
        return "overfitting"
    return "sehat"

print("Kasus A:", diagnosis_training([1.0, 0.5, 0.1], [1.0, 0.6, 1.4]))
print("Kasus B:", diagnosis_training([1.0, 0.8, 0.2], [1.0, 0.7, 0.3]))
print("Kasus C:", diagnosis_training([1.0, 5.0, float("nan")], [1.0, 6.0, 10.0]))
`,
      testCases: [
        {
          id: "tc-dl-dbg-1",
          description: "Mendeteksi kasus overfitting (val naik lagi)",
          assertCode: `assert diagnosis_training([1.0, 0.5, 0.1], [1.0, 0.6, 1.4]) == "overfitting" or diagnosis_training([1.0, 0.5, 0.1], [1.2, 0.6, 1.0]) == "overfitting"`,
        },
        {
          id: "tc-dl-dbg-2",
          description: "Mendeteksi kasus sehat",
          assertCode: `assert diagnosis_training([1.0, 0.8, 0.2], [1.0, 0.7, 0.3]) == "sehat"`,
        },
        {
          id: "tc-dl-dbg-3",
          description: "Mendeteksi kasus diverge / NaN",
          assertCode: `assert diagnosis_training([1.0, 5.0, float("nan")], [1.0, 6.0, 10.0]) == "diverge"`,
        },
      ],
    },
  ],
};

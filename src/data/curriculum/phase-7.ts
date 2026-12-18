import type { Phase } from "@/types/curriculum";

export const phase7: Phase = {
  id: "phase-7",
  number: 7,
  title: "Fase 7 — Deep Learning Fundamental hingga Arsitektur Modern",
  shortTitle: "Deep Learning & AI",
  rankTitle: "Deep Learning Pioneer",
  description:
    "Bongkar kotak hitam Deep Learning: Visual Neural Network Playground, bangun Backpropagation dari nol dengan NumPy, CNN Filter, Attention/Transformer, & Ekspor Google Colab.",
  accentColor: "violet",
  modeSummary: "Visual NN Lab + NumPy-from-Scratch + PyTorch/Colab",
  lessons: [
    {
      slug: "7-1-neural-network-playground",
      phaseId: "phase-7",
      order: 1,
      title: "7.1 Perceptron, MLP & Backpropagation (Visual + NumPy)",
      subtitle: "Memecahkan masalah XOR dan melatih Neural Network 100% dari nol!",
      xpReward: 150,
      mode: "neural-lab",
      visualizer: "neural-playground",
      requiredPackages: ["numpy"],
      pedagogy: {
        analogy:
          "Satu neuron hanya bisa menggambar 1 garis lurus. Dengan menggabungkan beberapa neuron ke dalam *Hidden Layer* dan fungsi aktivasi non-linear (ReLU/Tanh), jaringan saraf bisa melengkung memisahkan pola rumit seperti XOR dan Spiral!",
        experimentGuide:
          "Mainkan **Visual Neural Network Lab** di kanan: pilih dataset **XOR** atau **Circle**, atur jumlah neuron Hidden Layer, tekan **Train**, dan amati ketebalan bobot serta kurva *Loss* turun!",
        codeBridge:
          "Di editor kode, kita membuktikan tidak ada sihir: kamu menulis sendiri *Forward Pass*, *Loss*, dan *Backpropagation* untuk gerbang XOR hanya dengan NumPy!",
        challengePrompt:
          "Latih jaringan NumPy XOR di bawah selama 2000 epoch hingga rata-rata error (`loss`) turun di bawah `0.05`.",
      },
      hints: [
        "Fungsi sigmoid: `1 / (1 + np.exp(-x))` dan turunannya `s * (1 - s)`.",
        "Pastikan `lr = 0.5` atau `1.0` agar konvergen cepat pada XOR kecil ini.",
        "Jalankan loop dan periksa `loss < 0.05` di akhir training.",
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
lr = 1.0

for epoch in range(2000):
    # Forward pass
    h = sigmoid(X @ W1 + b1)
    out = sigmoid(h @ W2 + b2)

    # Backpropagation
    err = out - y
    d_out = err * out * (1 - out)
    d_h = (d_out @ W2.T) * h * (1 - h)

    W2 -= lr * (h.T @ d_out)
    b2 -= lr * np.sum(d_out, axis=0, keepdims=True)
    W1 -= lr * (X.T @ d_h)
    b1 -= lr * np.sum(d_h, axis=0, keepdims=True)

loss = float(np.mean((y - out) ** 2))
print(f"Loss akhir: {loss:.4f}")
print("Prediksi XOR:\n", np.round(out, 2))
`,
      testCases: [
        {
          id: "tc-xor-loss",
          description: "Loss akhir training XOR < 0.05",
          assertCode: `assert loss < 0.05`,
        },
      ],
    },
    {
      slug: "7-2-cnn-convolution-filter",
      phaseId: "phase-7",
      order: 2,
      title: "7.2 Computer Vision: Cara Kerja Filter CNN",
      subtitle: "Geser kernel 3x3 di atas gambar piksel untuk mendeteksi tepi objek.",
      xpReward: 130,
      mode: "visualizer",
      visualizer: "cnn-filter",
      requiredPackages: ["numpy"],
      pedagogy: {
        analogy:
          "CNN tidak melihat foto sebagai jutaan angka acak. Ia menggeser 'kaca pembesar pendeteksi pola' (filter 3x3) ke seluruh gambar untuk menemukan garis vertikal, horizontal, lalu menyusunnya menjadi bentuk mata atau roda.",
        experimentGuide:
          "Pilih jenis filter (*Edge Vertical*, *Edge Horizontal*, *Sharpen*) pada **CNN Convolution Lab** di kanan dan lihat bagaimana piksel gambar berubah menjadi *Feature Map*!",
        codeBridge:
          "Secara matematis, konvolusi 2D hanyalah perkalian elemen-demi-elemen (*dot product*) antara matriks gambar kecil dan matriks filter.",
        challengePrompt:
          "Hitung satu langkah konvolusi 2D antara potongan gambar `patch` 3x3 dan filter tepi vertikal `kernel` menggunakan NumPy.",
      },
      hints: [
        "Kalikan elemen demi elemen: `patch * kernel`.",
        "Jumlahkan semua hasilnya dengan `np.sum(patch * kernel)`.",
        "Nilai hasil konvolusi pada gambar kontras vertikal seharusnya tinggi (`300`).",
      ],
      starterCode: `import numpy as np

patch = np.array([
    [100, 100, 0],
    [100, 100, 0],
    [100, 100, 0]
])

kernel = np.array([
    [1, 0, -1],
    [1, 0, -1],
    [1, 0, -1]
])

hasil_konvolusi = int(np.sum(patch * kernel))
print("Respon deteksi tepi:", hasil_konvolusi)
`,
      testCases: [
        {
          id: "tc-cnn",
          description: "hasil_konvolusi bernilai 300",
          assertCode: `assert hasil_konvolusi == 300`,
        },
      ],
    },
    {
      slug: "7-3-transformer-attention-capstone",
      phaseId: "phase-7",
      order: 3,
      title: "Boss Akhir: Self-Attention, PyTorch & Ekspor Colab",
      subtitle: "Pahami mekanisme AI modern (Transformer) dan ekspor model PyTorch ke Colab.",
      isBoss: true,
      xpReward: 200,
      badgeCode: "dl-pioneer",
      badgeName: "Deep Learning Pioneer",
      mode: "visualizer",
      visualizer: "attention-heatmap",
      requiredPackages: ["numpy"],
      supportsColabExport: true,
      pedagogy: {
        analogy:
          "Saat membaca kalimat *'Kucing itu mengejar tikus karena ia lapar'*, mekanisme **Self-Attention** membantu AI menyorot bahwa kata *'ia'* paling kuat terhubung ke *'Kucing'*.",
        experimentGuide:
          "Klik kata-kata pada **Attention Heatmap Explorer** di kanan untuk melihat bobot perhatian antar kata. Lalu klik **Ekspor ke Google Colab (.ipynb)** untuk menjalankan model PyTorch nyata di GPU gratis!",
        codeBridge:
          "Rumus terkenal Attention di balik Transformer & LLM adalah: $\\text{Softmax}(\\frac{QK^T}{\\sqrt{d_k}})V$.",
        challengePrompt:
          "Boss Akhir: Hitung skor `attention_weights` menggunakan fungsi `softmax` pada matriks `Q @ K.T / np.sqrt(d_k)` dengan NumPy.",
      },
      hints: [
        "Hitung `scores = (Q @ K.T) / np.sqrt(Q.shape[-1])`.",
        "Terapkan softmax per baris: `exp_s = np.exp(scores - np.max(scores, axis=-1, keepdims=True))`.",
        "Normalisasi: `attention_weights = exp_s / np.sum(exp_s, axis=-1, keepdims=True)`.",
      ],
      starterCode: `import numpy as np

# Contoh 3 token dengan dimensi d_k = 4
Q = np.array([[1.0, 0.0, 1.0, 0.0],
              [0.0, 1.0, 0.0, 1.0],
              [1.0, 1.0, 0.0, 0.0]])
K = Q.copy()

d_k = Q.shape[-1]
scores = (Q @ K.T) / np.sqrt(d_k)
exp_s = np.exp(scores - np.max(scores, axis=-1, keepdims=True))
attention_weights = exp_s / np.sum(exp_s, axis=-1, keepdims=True)

print("Attention Weights:\n", np.round(attention_weights, 3))
`,
      testCases: [
        {
          id: "tc-attn",
          description: "Setiap baris attention_weights berjumlah 1.0",
          assertCode: `assert np.allclose(attention_weights.sum(axis=-1), [1.0, 1.0, 1.0])`,
        },
      ],
    },
  ],
};

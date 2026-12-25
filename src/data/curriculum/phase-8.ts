import type { Phase } from "@/types/curriculum";

export const phase8: Phase = {
  id: "phase-8",
  number: 8,
  title: "Fase 8 — Arsitektur Modern & Capstone Industri",
  shortTitle: "CNN, Transformer & Capstone",
  rankTitle: "Deep Learning Pioneer",
  description:
    "Kuasai arsitektur AI modern: CNN (stride, padding, pooling & Transfer Learning), NLP Sekuensial (Tokenization/Embedding/RNN), Self-Attention lengkap (Q, K, V), & Ekspor PyTorch ke Google Colab.",
  accentColor: "violet",
  modeSummary: "Visual Filter & Attention Lab + NumPy + Colab PyTorch",
  lessons: [
    {
      slug: "8-1-cnn-stride-padding-pooling",
      phaseId: "phase-8",
      order: 1,
      title: "8.1 Computer Vision: Konvolusi 2D, Stride & Output Shape",
      subtitle: "Pahami filter tepi, dimensi feature map, MaxPool, & Transfer Learning.",
      xpReward: 130,
      mode: "visualizer",
      visualizer: "cnn-filter",
      requiredPackages: ["numpy"],
      pedagogy: {
        analogy:
          "CNN menggeser kaca pembesar (*kernel 3x3*) melintasi gambar untuk menangkap tepi & tekstur. Di industri, 90% proyek visi komputer memakai **Transfer Learning** (memakai model pralatih seperti ResNet/ViT, bukan melatih dari nol).",
        experimentGuide:
          "Coba berbagai filter pada **CNN Convolution Lab** di kanan, lalu hitung satu nilai konvolusi dan rumus ukuran output *feature map*.",
        codeBridge:
          "Rumus wajib saat merancang CNN di PyTorch: `out = ((H - K + 2*P) // S) + 1`.",
        challengePrompt:
          "Hitung `hasil_konvolusi` (`np.sum(patch * kernel)`) dan ukuran sisi output `out_size` untuk gambar `32x32`, kernel `3`, padding `0`, stride `1`.",
      },
      hints: [
        "`hasil_konvolusi = int(np.sum(patch * kernel))`.",
        "`out_size = ((32 - 3 + 2 * 0) // 1) + 1` → `30`.",
        "Uji di terminal dan pastikan `hasil_konvolusi == 300` dan `out_size == 30`.",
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

# TODO 1: Hitung respon konvolusi 2D antara patch dan kernel
hasil_konvolusi = 0

# TODO 2: Hitung ukuran output feature map untuk H=32, K=3, P=0, S=1
H, K, P, S = 32, 3, 0, 1
out_size = 0

print("Respon tepi:", hasil_konvolusi, "| Out size:", out_size)
`,
      solutionCode: `import numpy as np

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
H, K, P, S = 32, 3, 0, 1
out_size = ((H - K + 2 * P) // S) + 1

print("Respon tepi:", hasil_konvolusi, "| Out size:", out_size)
`,
      testCases: [
        {
          id: "tc-cnn-val",
          description: "hasil_konvolusi bernilai 300",
          assertCode: `assert hasil_konvolusi == 300`,
        },
        {
          id: "tc-cnn-shape",
          description: "out_size bernilai 30",
          assertCode: `assert out_size == 30`,
        },
      ],
    },
    {
      slug: "8-2-nlp-tokenisasi-embedding-rnn",
      phaseId: "phase-8",
      order: 2,
      title: "8.2 NLP Sekuensial: Tokenisasi, Vocabulary & Embedding",
      subtitle: "Bagaimana kalimat diubah menjadi urutan ID angka sebelum masuk RNN/Transformer.",
      xpReward: 130,
      mode: "python",
      visualizer: "attention-heatmap",
      pedagogy: {
        analogy:
          "Model AI tidak membaca huruf — ia membaca indeks angka (*Token ID*) yang kemudian dipetakan menjadi koordinat makna (**Word Embedding**). Model lama (RNN/LSTM) membacanya berurutan satu per satu dan sering 'lupa' awal kalimat panjang.",
        experimentGuide:
          "Ubah kalimat menjadi list token huruf kecil lalu petakan ke ID angka memakai dictionary `vocab` (dengan fallback `<UNK>` = 0).",
        codeBridge:
          "Kombinasi `split` + Hash Map (`dict`) dari Fase 2–3 inilah langkah pertama dari setiap tokenizer modern!",
        challengePrompt:
          "Lengkapi `encode_kalimat(teks, vocab)` agar mengubah kata menjadi huruf kecil, memisahnya dengan `.split()`, lalu memetakan tiap kata ke `vocab.get(kata, 0)`.",
      },
      hints: [
        "Gunakan `teks.lower().split()` untuk memecah kalimat jadi token.",
        "Gunakan list comprehension: `[vocab.get(k, 0) for k in teks.lower().split()]`.",
        "Kata asing yang tidak ada di `vocab` otomatis dipetakan ke `0` (`<UNK>`).",
      ],
      starterCode: `vocab = {"<UNK>": 0, "saya": 1, "belajar": 2, "ai": 3, "python": 4}

def encode_kalimat(teks, vocab):
    # TODO: Pecah teks huruf kecil dan petakan tiap kata ke ID vocab (default 0)
    return []

ids = encode_kalimat("Saya belajar Deep Learning", vocab)
print("Token IDs:", ids)
`,
      solutionCode: `vocab = {"<UNK>": 0, "saya": 1, "belajar": 2, "ai": 3, "python": 4}

def encode_kalimat(teks, vocab):
    return [vocab.get(k, 0) for k in teks.lower().split()]

ids = encode_kalimat("Saya belajar Deep Learning", vocab)
print("Token IDs:", ids)
`,
      testCases: [
        {
          id: "tc-tok-1",
          description: "encode_kalimat memetakan kata dikenal dan <UNK> dengan benar",
          assertCode: `assert encode_kalimat("Saya belajar Deep Learning", vocab) == [1, 2, 0, 0]`,
        },
        {
          id: "tc-tok-2",
          description: "encode_kalimat('belajar python') == [2, 4]",
          assertCode: `assert encode_kalimat("belajar python", vocab) == [2, 4]`,
        },
      ],
    },
    {
      slug: "8-3-transformer-self-attention-qkv",
      phaseId: "phase-8",
      order: 3,
      title: "8.3 Transformer: Scaled Dot-Product Attention (Q, K, V)",
      subtitle: "Hitung perhatian antar kata sekaligus vektor konteks akhir dengan matriks Value!",
      xpReward: 150,
      mode: "visualizer",
      visualizer: "attention-heatmap",
      requiredPackages: ["numpy"],
      pedagogy: {
        analogy:
          "**Query (Q)** = pertanyaan yang dicari kata ini. **Key (K)** = label isi tiap kata lain. **Value (V)** = informasi asli yang akan dirangkum sesuai skor perhatian.",
        experimentGuide:
          "Klik kata di **Attention Heatmap Explorer** kanan untuk melihat koneksi bobot, lalu hitung rumus lengkap $\\text{Softmax}(\\frac{QK^T}{\\sqrt{d_k}})V$.",
        codeBridge:
          "Tidak seperti versi sederhana yang melupakan `V`, di sini kamu menghasilkan `context` utuh seperti di layer Self-Attention Transformer sungguhan!",
        challengePrompt:
          "Lengkapi perhitungan `scores`, `attention_weights` (softmax per baris), dan `context = attention_weights @ V`.",
      },
      hints: [
        "`scores = (Q @ K.T) / np.sqrt(d_k)`.",
        "`exp_s = np.exp(scores - np.max(scores, axis=-1, keepdims=True))` dan `attention_weights = exp_s / np.sum(exp_s, axis=-1, keepdims=True)`.",
        "Kalikan dengan Value: `context = attention_weights @ V`.",
      ],
      starterCode: `import numpy as np

# 3 token, dimensi d_k = 4
Q = np.array([[1.0, 0.0, 1.0, 0.0],
              [0.0, 1.0, 0.0, 1.0],
              [1.0, 1.0, 0.0, 0.0]])
K = Q.copy()
V = np.array([[10.0, 0.0],
              [0.0, 10.0],
              [5.0, 5.0]])

d_k = Q.shape[-1]

# TODO 1: Hitung scaled dot-product scores
scores = None

# TODO 2: Hitung attention_weights dengan Softmax per baris
attention_weights = None

# TODO 3: Kalikan attention_weights dengan V untuk menghasilkan context
context = None

print("Attention Weights:\\n", np.round(attention_weights, 3) if attention_weights is not None else None)
print("Context:\\n", np.round(context, 3) if context is not None else None)
`,
      solutionCode: `import numpy as np

Q = np.array([[1.0, 0.0, 1.0, 0.0],
              [0.0, 1.0, 0.0, 1.0],
              [1.0, 1.0, 0.0, 0.0]])
K = Q.copy()
V = np.array([[10.0, 0.0],
              [0.0, 10.0],
              [5.0, 5.0]])

d_k = Q.shape[-1]
scores = (Q @ K.T) / np.sqrt(d_k)
exp_s = np.exp(scores - np.max(scores, axis=-1, keepdims=True))
attention_weights = exp_s / np.sum(exp_s, axis=-1, keepdims=True)
context = attention_weights @ V

print("Attention Weights:\\n", np.round(attention_weights, 3))
print("Context:\\n", np.round(context, 3))
`,
      testCases: [
        {
          id: "tc-attn-row",
          description: "Setiap baris attention_weights berjumlah 1.0",
          assertCode: `assert attention_weights is not None and np.allclose(attention_weights.sum(axis=-1), [1.0, 1.0, 1.0])`,
        },
        {
          id: "tc-attn-ctx",
          description: "context memiliki shape (3, 2) hasil attention_weights @ V",
          assertCode: `assert context is not None and context.shape == (3, 2) and np.allclose(context, attention_weights @ V)`,
        },
      ],
    },
    {
      slug: "8-4-boss-capstone-pytorch-colab",
      phaseId: "phase-8",
      order: 4,
      title: "Boss Akhir Capstone: Evaluasi Model & Ekspor PyTorch Colab",
      subtitle: "Tamatkan kurikulum 9 fase dan ekspor notebook PyTorch siap GPU ke Google Colab!",
      isBoss: true,
      xpReward: 200,
      badgeCode: "dl-pioneer",
      badgeName: "Deep Learning Pioneer",
      mode: "python",
      visualizer: "neural-playground",
      requiredPackages: ["numpy", "scikit-learn"],
      supportsColabExport: true,
      pedagogy: {
        analogy:
          "Engineer AI yang matang selalu membuat **baseline sederhana** dulu sebelum menumpuk GPU dan arsitektur raksasa. Jika Neural Network tidak mengalahkan baseline, cek data dan pipeline-mu!",
        experimentGuide:
          "Bandingkan skor F1 *baseline* (`LogisticRegression`) vs *candidate* (`MLPClassifier` di Scikit-Learn) pada dataset non-linear, lalu klik **Ekspor ke Google Colab (.ipynb)** untuk melanjutkan dengan **PyTorch asli (`nn.Module` + training loop)** di GPU gratis!",
        codeBridge:
          "Tombol ekspor Colab sekarang menghasilkan notebook **PyTorch lengkap** (Dataset, DataLoader, `nn.Module`, `AdamW`, training & eval loop).",
        challengePrompt:
          "Capstone Akhir: Latih `baseline` (`LogisticRegression`) dan `nn_model` (`MLPClassifier(hidden_layer_sizes=(16, 16), max_iter=500, random_state=42)`), lalu pastikan `f1_nn > f1_base`.",
      },
      hints: [
        "Latih `baseline = LogisticRegression().fit(X_train, y_train)`.",
        "Latih `nn_model = MLPClassifier(hidden_layer_sizes=(16, 16), max_iter=500, random_state=42).fit(X_train, y_train)`.",
        "Hitung F1 masing-masing dengan `f1_score(y_test, model.predict(X_test))`.",
      ],
      starterCode: `from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.neural_network import MLPClassifier
from sklearn.metrics import f1_score

X, y = make_moons(n_samples=300, noise=0.18, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

# TODO 1: Latih baseline LogisticRegression dan hitung f1_base
baseline = None
f1_base = 0.0

# TODO 2: Latih MLPClassifier((16, 16), max_iter=500, random_state=42) dan hitung f1_nn
nn_model = None
f1_nn = 0.0

print(f"F1 Baseline (Linear): {f1_base:.3f}")
print(f"F1 Neural Net (MLP) : {f1_nn:.3f}")
`,
      solutionCode: `from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.neural_network import MLPClassifier
from sklearn.metrics import f1_score

X, y = make_moons(n_samples=300, noise=0.18, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

baseline = LogisticRegression().fit(X_train, y_train)
f1_base = float(f1_score(y_test, baseline.predict(X_test)))

nn_model = MLPClassifier(hidden_layer_sizes=(16, 16), max_iter=500, random_state=42).fit(X_train, y_train)
f1_nn = float(f1_score(y_test, nn_model.predict(X_test)))

print(f"F1 Baseline (Linear): {f1_base:.3f}")
print(f"F1 Neural Net (MLP) : {f1_nn:.3f}")
`,
      testCases: [
        {
          id: "tc-cap-models",
          description: "Baseline dan MLP berhasil dilatih",
          assertCode: `assert baseline is not None and nn_model is not None`,
        },
        {
          id: "tc-cap-win",
          description: "Neural Network mengalahkan baseline linear (f1_nn > f1_base dan f1_nn >= 0.90)",
          assertCode: `assert f1_nn > f1_base and f1_nn >= 0.90`,
        },
      ],
    },
  ],
};

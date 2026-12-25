# Curriculum — Fase 8: Arsitektur Modern & Capstone Industri

- **Target:** Learner yang sudah menguasai fundamental ML (Fase 6) dan Deep Learning NumPy/PyTorch (Fase 7).
- **Mode Utama:** Visual Filter & Attention Lab + NumPy + Ekspor PyTorch ke Google Colab (`.ipynb`).
- **Tujuan Akhir Fase:** Memahami arsitektur utama CV (CNN + Transfer Learning) dan NLP modern (Tokenisasi, Embedding, RNN/LSTM, Self-Attention lengkap `Q, K, V`, Transformer), serta menyelesaikan proyek capstone end-to-end siap jalan di GPU gratis Google Colab.

---

## Daftar Modul

### Modul 8.1 — Computer Vision: CNN Lengkap (Stride, Padding, Pooling & Shape)
- Multi-channel RGB `(H, W, C)`, konvolusi 2D, rumus ukuran output, MaxPooling, Flatten, dan konsep **Transfer Learning** (mengapa industri jarang melatih CNN dari nol).

### Modul 8.2 — NLP Sekuensial: Tokenisasi, Embedding & Keterbatasan RNN/LSTM
- Bagaimana teks diubah menjadi angka (*tokenization* & *vocabulary*), *word embedding* sebagai vektor makna, intuisi RNN/LSTM, serta masalah *vanishing gradient* pada kalimat panjang.

### Modul 8.3 — Transformer & Self-Attention Lengkap (`Q, K, V`)
- Menghitung skor kemiripan `Q @ K.T / sqrt(d_k)`, *Softmax*, **mengalikan bobot dengan `V` (Value)** untuk menghasilkan vektor konteks, serta konsep *Causal Masking*, *Positional Encoding*, dan *Multi-Head Attention*.

### Modul 8.4 — Boss Akhir & Capstone: End-to-End PyTorch & Ekspor Google Colab
- Workflow notebook/Colab/GPU, merakit evaluasi baseline ML vs model PyTorch (`nn.Module`), dan mengekspor notebook `.ipynb` siap dijalankan di Google Colab.
- **Reward:** Badge **Deep Learning Pioneer** (Tamat Kurikulum Penuh 9 Fase LearnPy Lab).

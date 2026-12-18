# Curriculum — Fase 3: Struktur Data, Algoritma & Problem Solving

- **Target:** Memperkuat ketajaman logika, kemampuan memecahkan masalah kompleks, dan intuisi efisiensi komputasi (sangat penting saat nantinya bekerja dengan dataset besar di ML/DL).
- **Mode Utama:** Full Python Editor + Interactive Algorithm Visualizer + Trace & Call Stack Visualizer.
- **Tujuan Akhir Fase:** Mampu memilih struktur data dan algoritma yang tepat, memahami kompleksitas waktu/memori (Big-O), serta terbiasa memecah soal algoritmik kompleks menjadi kode Python yang bersih.

---

## Daftar Modul & Eksperimen Interaktif

### Modul 3.1 — Intuisi Efisiensi Kode & Big-O Notation
- **Analogi:** Mencari nama di buku telepon halaman per halaman ($O(n)$) vs langsung membuka bagian tengah ($O(\log n)$).
- **Materi:** Mengapa kode yang "benar" bisa tetap terlalu lambat untuk 1 juta data; mengenal $O(1)$, $O(\log n)$, $O(n)$, $O(n \log n)$, dan $O(n^2)$ secara visual.
- **Lab Interaktif:** *Complexity Race Visualizer* — menjalankan dua versi kode (misal pencarian pakai `list` vs `set`) dan melihat grafik perbandingan jumlah langkah saat ukuran data naik dari 10 ke 10.000.

### Modul 3.2 — Algoritma Pencarian (*Searching*)
- **Materi:** Linear Search vs Binary Search (dan syarat data harus terurut), teknik *Two Pointers* dan *Sliding Window* dasar.
- **Lab Interaktif:** *Binary Search Visualizer* — melihat rentang pencarian menyempit separuh di setiap langkah; mengimplementasikan Binary Search di Python.

### Modul 3.3 — Algoritma Pengurutan (*Sorting*)
- **Materi:** Cara kerja Bubble Sort, Insertion Sort, Merge Sort (*Divide & Conquer*), dan Quick Sort, serta penggunaan `sorted()` dengan `key` di Python.
- **Lab Interaktif:** *Sorting Arena* — membandingkan animasi Bubble Sort vs Merge Sort secara berdampingan, lalu menulis implementasi Insertion Sort & Merge Sort di Python.

### Modul 3.4 — Struktur Data Linear: Stack, Queue & Hash Table
- **Analogi:** Stack = tumpukan piring (LIFO, fitur Undo); Queue = antrean kasir (FIFO); Hash Table = loker dengan rumus posisi instan.
- **Materi:** Implementasi & kasus penggunaan `Stack`, `Queue` (`collections.deque`), serta cara kerja *hashing* di balik `dict` Python.
- **Lab Interaktif:** *Bracket Validator & Task Queue Simulator* — membuat pemeriksa tanda kurung seimbang (`{[()]}`) dengan Stack dan simulasi antrean cetak dengan Queue.

### Modul 3.5 — Rekursi (*Recursion*) & *Call Stack*
- **Analogi:** Boneka Matryoshka atau cermin saling berhadapan yang berhenti di *base case*.
- **Materi:** *Base case*, *recursive case*, cara kerja *Call Stack*, dan kapan rekursi menyebabkan *Stack Overflow*.
- **Lab Interaktif:** *Call Stack Visualizer* — melihat tumpukan pemanggilan fungsi naik dan turun saat menghitung faktorial, Fibonacci, atau menelusuri folder bersarang.

### Modul 3.6 — Tree & Graph Dasar (Fondasi Computational Graph di AI)
- **Analogi:** Tree = struktur folder / pohon keputusan (*Decision Tree*); Graph = peta jalan antar kota / jaringan neuron.
- **Materi:** Representasi Tree & Graph (`adjacency list`), traversal **BFS (Breadth-First Search)** dan **DFS (Depth-First Search)**, serta jalur terpendek sederhana.
- **Lab Interaktif:** *Maze & Network Explorer* — memilih titik awal dan tujuan di grid/graf, lalu menyaksikan BFS dan DFS menjelajahi node lapis demi lapis sebelum mengimplementasikannya di Python.

### Modul 3.7 — Strategi Optimasi: Greedy & Pengenalan Dynamic Programming (Memoization)
- **Materi:** Pendekatan *Greedy* (mengambil pilihan terbaik lokal) vs *Dynamic Programming* (menyimpan hasil sub-masalah agar tidak dihitung ulang — *memoization*).
- **Lab Interaktif:** *Fibonacci Speedup Lab* — membandingkan pohon panggilan Fibonacci rekursif biasa (lambat, banyak cabang berulang) dengan versi *Memoization* yang langsung melesat cepat.

---

## Boss Challenge Fase 3: *Smart Route & Delivery Optimizer*
- **Tantangan:** Diberikan peta jaringan titik pengantaran (Graph berbobot/grid dengan rintangan), pengguna menulis program Python menggunakan BFS/Queue & struktur data efisien untuk menemukan rute terpendek dan menampilkan jalurnya pada peta visual.
- **Reward:** Badge **Problem Solver** + membuka Fase 4.

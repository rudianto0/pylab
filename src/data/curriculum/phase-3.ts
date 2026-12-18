import type { Phase } from "@/types/curriculum";

export const phase3: Phase = {
  id: "phase-3",
  number: 3,
  title: "Fase 3 — Struktur Data, Algoritma & Problem Solving",
  shortTitle: "DSA & Algoritma",
  rankTitle: "Problem Solver",
  description:
    "Asah ketajaman algoritma: efisiensi Big-O, animasi Sorting & Searching, Stack/Queue, Rekursi, Graph BFS/DFS, serta Memoization.",
  accentColor: "emerald",
  modeSummary: "Full Python + Sorting & Graph Visualizer",
  lessons: [
    {
      slug: "3-1-sorting-searching-arena",
      phaseId: "phase-3",
      order: 1,
      title: "3.1 Sorting & Binary Search Arena",
      subtitle: "Bandingkan kecepatan algoritma secara visual dan tulis kodenya.",
      xpReward: 80,
      mode: "visualizer",
      visualizer: "sorting-arena",
      pedagogy: {
        analogy:
          "Mencari kata di kamus tidak dilakukan dari halaman 1—kita membuka bagian tengah lalu membuang separuh halaman yang salah (*Binary Search*, $O(\\log n)$).",
        experimentGuide:
          "Mainkan **Sorting Arena** di kanan: pilih Bubble Sort vs Quick Sort dan klik Acak / Mulai untuk melihat jumlah perbandingan langkahnya!",
        codeBridge:
          "Mengerti efisiensi algoritma membuatmu paham mengapa dataset 1 juta baris butuh pendekatan yang tepat agar tidak hang.",
        challengePrompt:
          "Lengkapi fungsi `binary_search(arr, target)` yang mengembalikan indeks `target` (atau `-1` jika tidak ada).",
      },
      hints: [
        "Gunakan dua penunjuk: `kiri = 0` dan `kanan = len(arr) - 1`.",
        "Selama `kiri <= kanan`, cek `tengah = (kiri + kanan) // 2`.",
        "Jika `arr[tengah] < target`, geser `kiri = tengah + 1`; jika lebih besar, geser `kanan = tengah - 1`.",
      ],
      starterCode: `def binary_search(arr, target):
    kiri, kanan = 0, len(arr) - 1
    while kiri <= kanan:
        tengah = (kiri + kanan) // 2
        if arr[tengah] == target:
            return tengah
        elif arr[tengah] < target:
            kiri = tengah + 1
        else:
            kanan = tengah - 1
    return -1

angka = [3, 8, 12, 19, 25, 31, 42]
print("Indeks 25:", binary_search(angka, 25))
`,
      testCases: [
        {
          id: "tc-bsearch-1",
          description: "Menemukan 25 di indeks 4",
          assertCode: `assert binary_search([3, 8, 12, 19, 25, 31, 42], 25) == 4`,
        },
        {
          id: "tc-bsearch-2",
          description: "Mengembalikan -1 jika tidak ada",
          assertCode: `assert binary_search([3, 8, 12], 99) == -1`,
        },
      ],
    },
    {
      slug: "3-2-stack-rekursi-memoization",
      phaseId: "phase-3",
      order: 2,
      title: "3.2 Stack, Rekursi & Dynamic Programming (Memoization)",
      subtitle: "Melihat tumpukan Call Stack dan mempercepat rekursi ratusan kali lipat.",
      xpReward: 85,
      mode: "python",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "Jika seseorang bertanya 'berapa 1+1+1+1+1?', kamu jawab 5. Jika ia tambah '+1' lagi, kamu tidak menghitung ulang dari awal karena kamu mengingat angka 5 tadi—itulah *Memoization*!",
        experimentGuide:
          "Jalankan dengan Trace untuk melihat tumpukan fungsi (*Call Stack*) memanggil dirinya sendiri hingga mencapai *base case*.",
        codeBridge:
          "Konsep *Computational Graph* di Deep Learning sangat bergantung pada penelusuran graf dan penyimpanan nilai antara (*caching*).",
        challengePrompt:
          "Implementasikan `fib_memo(n, memo)` agar `fib_memo(35)` selesai seketika tanpa lambat.",
      },
      hints: [
        "Cek dulu `if n in memo: return memo[n]`.",
        "Base case: `if n <= 1: return n`.",
        "Simpan hasil sebelum return: `memo[n] = fib_memo(n-1, memo) + fib_memo(n-2, memo)`.",
      ],
      starterCode: `def fib_memo(n, memo=None):
    if memo is None:
        memo = {}
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)
    return memo[n]

print("Fibonacci ke-35:", fib_memo(35))
`,
      testCases: [
        {
          id: "tc-fib",
          description: "fib_memo(35) menghasilkan 9227465",
          assertCode: `assert fib_memo(35) == 9227465`,
        },
      ],
    },
    {
      slug: "3-3-boss-graph-bfs-dfs",
      phaseId: "phase-3",
      order: 3,
      title: "Boss Fase 3: Graph Explorer (BFS & Jalur Terpendek)",
      subtitle: "Jelajahi jaringan node lapis demi lapis untuk mencari rute tercepat.",
      isBoss: true,
      xpReward: 120,
      badgeCode: "problem-solver",
      badgeName: "Problem Solver",
      mode: "visualizer",
      visualizer: "graph-bfs-dfs",
      pedagogy: {
        analogy:
          "BFS (*Breadth-First Search*) seperti riak air saat batu dilempar ke kolam—menyebar rata ke semua tetangga terdekat dulu sebelum melangkah lebih jauh.",
        experimentGuide:
          "Klik tombol **Mulai BFS** dan **Mulai DFS** pada Graph Explorer di sebelah kanan untuk melihat perbedaan cara keduanya menjelajahi jaringan.",
        codeBridge:
          "Jaringan saraf tiruan (*Neural Network*) pada dasarnya adalah sebuah Graf Berarah (*Directed Graph*)!",
        challengePrompt:
          "Boss Fase 3: Lengkapi fungsi `bfs_jarak(graf, mulai, tujuan)` menggunakan `deque` untuk mencari jumlah langkah terpendek dari `'A'` ke `'F'`.",
      },
      hints: [
        "Gunakan `collections.deque([(mulai, 0)])` dan `visited = {mulai}`.",
        "Ambil `(node, jarak) = antrean.popleft()`. Jika `node == tujuan`, kembalikan `jarak`.",
        "Untuk setiap `tetangga` yang belum dikunjungi, tandai visited dan masukkan `(tetangga, jarak + 1)`.",
      ],
      starterCode: `from collections import deque

graf = {
    "A": ["B", "C"],
    "B": ["A", "D", "E"],
    "C": ["A", "F"],
    "D": ["B"],
    "E": ["B", "F"],
    "F": ["C", "E"],
}

def bfs_jarak(g, mulai, tujuan):
    antrean = deque([(mulai, 0)])
    visited = {mulai}
    while antrean:
        node, jarak = antrean.popleft()
        if node == tujuan:
            return jarak
        for tetangga in g[node]:
            if tetangga not in visited:
                visited.add(tetangga)
                antrean.append((tetangga, jarak + 1))
    return -1

hasil = bfs_jarak(graf, "A", "F")
print("Jarak terpendek A -> F:", hasil)
`,
      testCases: [
        {
          id: "tc-bfs",
          description: "Jarak terpendek A ke F adalah 2 langkah (A -> C -> F)",
          assertCode: `assert bfs_jarak(graf, "A", "F") == 2`,
        },
      ],
    },
  ],
};

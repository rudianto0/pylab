import type { Phase } from "@/types/curriculum";

export const phase3: Phase = {
  id: "phase-3",
  number: 3,
  title: "Fase 3 — Applied Problem Solving (Jembatan ke AI)",
  shortTitle: "Problem Solving & DSA",
  rankTitle: "Problem Solver",
  description:
    "Fokus pada algoritma yang benar-benar relevan untuk ML/DL: intuisi Big-O, Binary Search, kecepatan Hash Table, Rekursi & Memoization, serta Tree/Graph BFS-DFS.",
  accentColor: "emerald",
  modeSummary: "Full Python + Sorting & Graph Visualizer",
  lessons: [
    {
      slug: "3-1-big-o-dan-binary-search",
      phaseId: "phase-3",
      order: 1,
      title: "3.1 Intuisi Big-O & Binary Search",
      subtitle: "Memangkas pencarian 1 juta data terurut dari 1.000.000 langkah jadi ~20 langkah!",
      xpReward: 80,
      mode: "visualizer",
      visualizer: "sorting-arena",
      pedagogy: {
        analogy:
          "Mencari kata di kamus tidak dari halaman 1 ($O(n)$) — kita membuka bagian tengah dan membuang separuh halaman yang salah ($O(\\log n)$).",
        experimentGuide:
          "Bandingkan jumlah langkah di **Sorting Arena** kanan untuk melihat beda $O(n^2)$ vs $O(n \\log n)$, lalu implementasikan `binary_search`.",
        codeBridge:
          "Saat dataset membesar dari 1.000 menjadi 10 juta baris, kompleksitas Big-O menentukan apakah eksperimen ML selesai dalam 2 detik atau hang semalaman.",
        challengePrompt:
          "Lengkapi fungsi `binary_search(arr, target)` agar mengembalikan indeks `target` (atau `-1` jika tidak ditemukan).",
      },
      hints: [
        "Gunakan `tengah = (kiri + kanan) // 2`.",
        "Jika `arr[tengah] < target`, geser batas kiri: `kiri = tengah + 1`.",
        "Jika `arr[tengah] > target`, geser batas kanan: `kanan = tengah - 1`.",
      ],
      starterCode: `def binary_search(arr, target):
    kiri, kanan = 0, len(arr) - 1
    while kiri <= kanan:
        tengah = (kiri + kanan) // 2
        # TODO: Bandingkan arr[tengah] dengan target
        # Return tengah jika sama, atau geser kiri/kanan
        break
    return -1

angka = [3, 8, 12, 19, 25, 31, 42]
print("Indeks 25:", binary_search(angka, 25))
`,
      solutionCode: `def binary_search(arr, target):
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
      slug: "3-2-hash-lookup-vs-list",
      phaseId: "phase-3",
      order: 2,
      title: "3.2 Hash Lookup (O(1)) dengan Set & Dict",
      subtitle: "Mengapa fitur preprocessing cepat selalu memakai hash map, bukan nested loop.",
      xpReward: 75,
      mode: "python",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "Mencari ID pelanggan di `list` seperti membaca buku absen dari baris 1. Mencari di `set`/`dict` seperti langsung membuka loker bernomor — hampir instan ($O(1)$)!",
        experimentGuide:
          "Tulis fungsi pencari irisan (item yang muncul di dua daftar) menggunakan `set` agar tidak perlu nested loop $O(n^2)$.",
        codeBridge:
          "Di NLP, kamus vocabulary (`word_to_idx`) memakai Hash Table (`dict`) agar mengubah jutaan kata menjadi angka berjalan super cepat.",
        challengePrompt:
          "Lengkapi `temukan_irisan(list_a, list_b)` agar mengembalikan `set` berisi item yang muncul di kedua list.",
      },
      hints: [
        "Ubah `list_a` dan `list_b` menjadi `set`.",
        "Gunakan operator irisan `set(list_a) & set(list_b)` atau `.intersection()`.",
        "Return set hasilnya.",
      ],
      starterCode: `def temukan_irisan(list_a, list_b):
    # TODO: Gunakan set untuk mencari elemen yang ada di kedua list secara O(n)
    return set()

user_lama = ["u1", "u2", "u3", "u5", "u8"]
user_baru = ["u3", "u4", "u8", "u9"]
irisan = temukan_irisan(user_lama, user_baru)
print("Irisan:", irisan)
`,
      solutionCode: `def temukan_irisan(list_a, list_b):
    return set(list_a) & set(list_b)

user_lama = ["u1", "u2", "u3", "u5", "u8"]
user_baru = ["u3", "u4", "u8", "u9"]
irisan = temukan_irisan(user_lama, user_baru)
print("Irisan:", irisan)
`,
      testCases: [
        {
          id: "tc-hash-1",
          description: "Irisan mengembalikan {'u3', 'u8'}",
          assertCode: `assert temukan_irisan(["u1", "u2", "u3", "u5", "u8"], ["u3", "u4", "u8", "u9"]) == {"u3", "u8"}`,
        },
        {
          id: "tc-hash-2",
          description: "Irisan kosong mengembalikan set kosong",
          assertCode: `assert temukan_irisan([1, 2], [3, 4]) == set()`,
        },
      ],
    },
    {
      slug: "3-3-rekursi-call-stack-memo",
      phaseId: "phase-3",
      order: 3,
      title: "3.3 Rekursi, Call Stack & Memoization",
      subtitle: "Hindari perhitungan ulang jutaan kali dengan menyimpan hasil sementara.",
      xpReward: 85,
      mode: "python",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "Kalau kamu sudah menghitung 1+1+1+1 = 4, kamu tidak menghitung ulang dari awal saat ditambah 1 lagi — kamu mengingat angka 4 tadi (*Memoization*)!",
        experimentGuide:
          "Jalankan dengan Trace untuk melihat tumpukan panggilan fungsi (*Call Stack*) yang berakhir di *base case*.",
        codeBridge:
          "Auto-differentiation (*autograd*) di PyTorch menyimpan nilai antara di *Computational Graph* agar gradien tidak dihitung ulang.",
        challengePrompt:
          "Lengkapi `fib_memo(n, memo)` agar `fib_memo(35)` selesai seketika dan mengembalikan `9227465`.",
      },
      hints: [
        "Cek cache dulu: `if n in memo: return memo[n]`.",
        "Base case: `if n <= 1: return n`.",
        "Simpan ke `memo[n] = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)` lalu `return memo[n]`.",
      ],
      starterCode: `def fib_memo(n, memo=None):
    if memo is None:
        memo = {}
    # TODO 1: Jika n sudah ada di memo, kembalikan memo[n]

    # TODO 2: Base case jika n <= 1, kembalikan n

    # TODO 3: Hitung, simpan ke memo[n], lalu return memo[n]
    return 0

print("Fibonacci ke-35:", fib_memo(35))
`,
      solutionCode: `def fib_memo(n, memo=None):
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
        {
          id: "tc-fib-base",
          description: "fib_memo(0) == 0 dan fib_memo(1) == 1",
          assertCode: `assert fib_memo(0) == 0 and fib_memo(1) == 1`,
        },
      ],
    },
    {
      slug: "3-4-boss-graph-bfs-dfs",
      phaseId: "phase-3",
      order: 4,
      title: "Boss Fase 3: Graph, DAG & BFS Jalur Terpendek",
      subtitle: "Jembatan langsung menuju Decision Tree & Computational Graph di Deep Learning.",
      isBoss: true,
      xpReward: 120,
      badgeCode: "problem-solver",
      badgeName: "Problem Solver",
      mode: "visualizer",
      visualizer: "graph-bfs-dfs",
      pedagogy: {
        analogy:
          "BFS (*Breadth-First Search*) seperti riak air di kolam: menyebar rata ke tetangga terdekat lebih dulu, sehingga dijamin menemukan rute terpendek.",
        experimentGuide:
          "Jalankan animasi **BFS** dan **DFS** pada Graph Explorer kanan untuk melihat perbedaan urutan kunjungan node.",
        codeBridge:
          "Neural Network adalah sebuah Graf Berarah Tanpa Siklus (*DAG*). Memahami node, edge, dan traversal membantumu membayangkan Forward Pass & Backpropagation.",
        challengePrompt:
          "Boss Fase 3: Lengkapi loop `for tetangga in g[node]:` di dalam `bfs_jarak` menggunakan `deque` dan `visited`.",
      },
      hints: [
        "Untuk tiap `tetangga in g[node]`: cek `if tetangga not in visited:`.",
        "Tambahkan ke `visited.add(tetangga)`.",
        "Masukkan ke antrean: `antrean.append((tetangga, jarak + 1))`.",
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
        # TODO: Kunjungi semua tetangga yang belum di-visited,
        # tandai visited, dan tambahkan (tetangga, jarak + 1) ke antrean.
    return -1

hasil = bfs_jarak(graf, "A", "F")
print("Jarak terpendek A -> F:", hasil)
`,
      solutionCode: `from collections import deque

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
        {
          id: "tc-bfs-ad",
          description: "Jarak terpendek A ke D adalah 2 langkah (A -> B -> D)",
          assertCode: `assert bfs_jarak(graf, "A", "D") == 2`,
        },
      ],
    },
  ],
};

import type { Phase } from "@/types/curriculum";

export const phase1: Phase = {
  id: "phase-1",
  number: 1,
  title: "Fase 1 — Algoritma Dasar & Flowchart",
  shortTitle: "Algoritma & Flowchart",
  rankTitle: "Algorithm Architect",
  description:
    "Kuasai fondasi utama semua bahasa pemrograman: variabel, aritmetika penting (// dan %), flowchart, percabangan if/elif/else, loop for & while, serta pola akumulator.",
  accentColor: "cyan",
  modeSummary: "Flowchart + Memory Trace + Bug Hunter + Python",
  lessons: [
    {
      slug: "1-1-variabel-dan-aritmetika",
      phaseId: "phase-1",
      order: 1,
      title: "1.1 Variabel, Tipe Data & Aritmetika Penting",
      subtitle: "Simpan data di memori dan kuasai operator +, -, *, /, //, %, **.",
      xpReward: 50,
      mode: "python",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "Variabel seperti loker berlabel di lab. Tanda `=` bukan berarti 'sama dengan' di matematika, melainkan 'masukkan nilai dari kanan ke dalam loker di kiri'.",
        experimentGuide:
          "Gunakan **Step-by-Step Trace** untuk melihat isi loker `energi`, `jumlah_batch`, dan `sisa_data` berubah saat program dijalankan.",
        codeBridge:
          "Operator pembagian bulat (`//`) dan sisa bagi (`%`) sering sekali dipakai di algoritma seperti Binary Search dan pembagian batch data AI!",
        challengePrompt:
          "Perbarui `energi` (kurangi 35 lalu tambah 20), hitung `jumlah_batch = 100 // 32`, dan `sisa_data = 100 % 32`.",
      },
      hints: [
        "Gunakan `energi = energi - 35` lalu `energi = energi + 20`.",
        "`//` menghasilkan hasil bagi bulat ke bawah (`100 // 32 == 3`).",
        "`%` menghasilkan sisa bagi (`100 % 32 == 4`).",
      ],
      starterCode: `energi = 100
total_data = 100
ukuran_batch = 32

# TODO: Kurangi energi sebesar 35, lalu tambah bonus 20

# TODO: Hitung jumlah_batch penuh (//) dan sisa_data (%)
jumlah_batch = 0
sisa_data = 0

print("Energi:", energi, "| Batch penuh:", jumlah_batch, "| Sisa:", sisa_data)
`,
      solutionCode: `energi = 100
total_data = 100
ukuran_batch = 32

energi = energi - 35
energi = energi + 20

jumlah_batch = total_data // ukuran_batch
sisa_data = total_data % ukuran_batch

print("Energi:", energi, "| Batch penuh:", jumlah_batch, "| Sisa:", sisa_data)
`,
      testCases: [
        {
          id: "tc-var-energi",
          description: "Variabel energi bernilai akhir 85",
          assertCode: `assert energi == 85`,
        },
        {
          id: "tc-var-div",
          description: "jumlah_batch == 3 dan sisa_data == 4",
          assertCode: `assert jumlah_batch == 3 and sisa_data == 4`,
        },
      ],
    },
    {
      slug: "1-2-flowchart-builder",
      phaseId: "phase-1",
      order: 2,
      title: "1.2 Merancang Alur dengan Flowchart",
      subtitle: "Ubah diagram alir keputusan menjadi percabangan if/else di Python.",
      xpReward: 55,
      mode: "flowchart",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "Arsitek menggambar denah sebelum membangun gedung. Programmer menggunakan Flowchart agar cabang logika jelas sebelum menulis kode.",
        experimentGuide:
          "Klik **Simulasi Alur** pada diagram Flowchart di kanan untuk melihat cabang Ya/Tidak menyala, lalu implementasikan logika diskon di kode.",
        codeBridge:
          "Simbol belah ketupat (Decision) pada flowchart selalu menjadi `if ...:` dan `else:` di Python.",
        challengePrompt:
          "Lengkapi `if/else`: jika `total >= 100000`, beri `diskon = 15000`; selain itu `diskon = 0`. Lalu hitung `bayar = total - diskon`.",
      },
      hints: [
        "Tulis `if total >= 100000:` diikuti baris indentasi 4 spasi.",
        "Di bawah `else:`, set `diskon = 0`.",
        "Jangan lupa menghitung `bayar = total - diskon` di luar blok if/else.",
      ],
      starterCode: `total = 120000
diskon = 0

# TODO: Tulis percabangan if/else sesuai Flowchart


bayar = total - diskon
print("Total bayar:", bayar)
`,
      solutionCode: `total = 120000
diskon = 0

if total >= 100000:
    diskon = 15000
else:
    diskon = 0

bayar = total - diskon
print("Total bayar:", bayar)
`,
      testCases: [
        {
          id: "tc-flow",
          description: "diskon = 15000 dan bayar = 105000 untuk total 120000",
          assertCode: `assert diskon == 15000 and bayar == 105000`,
        },
      ],
    },
    {
      slug: "1-3-percabangan-keputusan",
      phaseId: "phase-1",
      order: 3,
      title: "1.3 Bug Hunter: Urutan if / elif / else",
      subtitle: "Temukan mengapa nilai 92 malah mendapat grade 'B'!",
      xpReward: 60,
      mode: "bug-hunter",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "Seperti mesin sortir paket otomatis: cek syarat paling ketat dulu! Jika syarat longgar ditaruh di atas, semua paket langsung tertelan di cabang pertama.",
        experimentGuide:
          "Jalankan kode yang ada terlebih dahulu untuk melihat bug-nya, lalu perbaiki urutan pengecekan.",
        codeBridge:
          "Python mengevaluasi `if` / `elif` dari atas ke bawah dan langsung berhenti di kondisi pertama yang bernilai `True`.",
        challengePrompt:
          "Perbaiki bug agar `nilai >= 90` mendapat `'A'`, `>= 75` mendapat `'B'`, dan sisanya `'C'`.",
      },
      hints: [
        "Karena `92 >= 75` bernilai True, cabang `'B'` menang lebih dulu sebelum sempat mengecek `>= 90`.",
        "Tukar posisi pengecekan `>= 90` ke paling atas.",
        "Pastikan `grade == 'A'` untuk `nilai = 92`.",
      ],
      starterCode: `nilai = 92

# BUG: Urutan pengecekan terbalik!
if nilai >= 75:
    grade = "B"
elif nilai >= 90:
    grade = "A"
else:
    grade = "C"

print("Grade:", grade)
`,
      solutionCode: `nilai = 92

if nilai >= 90:
    grade = "A"
elif nilai >= 75:
    grade = "B"
else:
    grade = "C"

print("Grade:", grade)
`,
      testCases: [
        {
          id: "tc-grade",
          description: "Nilai 92 menghasilkan grade 'A'",
          assertCode: `assert grade == "A"`,
        },
      ],
    },
    {
      slug: "1-4-loop-for-dan-while",
      phaseId: "phase-1",
      order: 4,
      title: "1.4 Perulangan while & Pencegahan Infinite Loop",
      subtitle: "Pahami kapan memakai while vs for dan pastikan loop selalu berhenti.",
      xpReward: 65,
      mode: "bug-hunter",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "Loop `for` seperti mengecek rak buku 1 sampai 10 (jumlah pasti). Loop `while` seperti mengisi gelas *selama* belum penuh (bergantung kondisi berhenti).",
        experimentGuide:
          "Di bawah ada loop `while` yang menghitung berapa kali baterai dibagi dua hingga `<= 10`. Pastikan ada pembaruan variabel di dalam loop agar tidak menjadi *infinite loop*!",
        codeBridge:
          "Loop `while` akan menjadi tulang punggung algoritma seperti Binary Search dan *training loop* dengan kondisi *early stopping*.",
        challengePrompt:
          "Lengkapi loop `while` agar `daya` terus dibagi 2 (`daya = daya // 2`) dan `langkah` bertambah 1 selama `daya > 10`.",
      },
      hints: [
        "Gunakan `while daya > 10:`.",
        "Di dalam loop: `daya = daya // 2` dan `langkah = langkah + 1`.",
        "Mulai dari 100 → 50 → 25 → 12 → 6 (berhenti setelah 4 langkah).",
      ],
      starterCode: `daya = 100
langkah = 0

# TODO: Buat loop while selama daya > 10
# Setiap iterasi: bagi bulat daya dengan 2, lalu tambah langkah 1


print("Daya akhir:", daya, "| Jumlah langkah:", langkah)
`,
      solutionCode: `daya = 100
langkah = 0

while daya > 10:
    daya = daya // 2
    langkah = langkah + 1

print("Daya akhir:", daya, "| Jumlah langkah:", langkah)
`,
      testCases: [
        {
          id: "tc-while-1",
          description: "daya akhir bernilai 6",
          assertCode: `assert daya == 6`,
        },
        {
          id: "tc-while-2",
          description: "langkah bernilai 4",
          assertCode: `assert langkah == 4`,
        },
      ],
    },
    {
      slug: "1-5-boss-nested-loop-akumulator",
      phaseId: "phase-1",
      order: 5,
      title: "Boss Fase 1: Pola Akumulator, Min/Max & Nested Loop",
      subtitle: "Rangkum data konsumsi listrik mingguan dan hitung total matriks 2D.",
      xpReward: 85,
      isBoss: true,
      badgeCode: "algorithm-architect",
      badgeName: "Algorithm Architect",
      mode: "python",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "Pola Akumulator seperti celengan (`total = 0` di luar loop). *Nested loop* (loop di dalam loop) seperti membaca baris demi baris lalu kolom demi kolom di tabel matriks.",
        experimentGuide:
          "Gunakan **Trace** untuk memeriksa bagaimana `total_listrik`, `maksimum`, dan `total_grid` terakumulasi langkah demi langkah.",
        codeBridge:
          "Membaca matriks 2D dengan nested loop mempersiapkanmu memahami cara kerja piksel gambar dan tabel dataset sebelum beralih ke NumPy!",
        challengePrompt:
          "Boss Fase 1: Hitung `total_listrik` & `maksimum` dari `data_harian`, serta `total_grid` (jumlah seluruh angka di matriks 2D `grid`).",
      },
      hints: [
        "Gunakan `for x in data_harian:` untuk menambah `total_listrik` dan memperbarui `maksimum`.",
        "Untuk `grid`, gunakan nested loop: `for baris in grid:` lalu `for sel in baris: total_grid += sel`.",
        "Hasil akhir: `total_listrik == 123`, `maksimum == 24`, dan `total_grid == 21`.",
      ],
      starterCode: `data_harian = [12, 18, 15, 24, 19, 14, 21]
total_listrik = 0
maksimum = data_harian[0]

# TODO 1: Hitung total_listrik dan maksimum menggunakan for loop


grid = [
    [1, 2, 3],
    [4, 5, 6]
]
total_grid = 0

# TODO 2: Hitung jumlah seluruh elemen grid dengan nested loop


print("Total:", total_listrik, "Maks:", maksimum, "Total Grid:", total_grid)
`,
      solutionCode: `data_harian = [12, 18, 15, 24, 19, 14, 21]
total_listrik = 0
maksimum = data_harian[0]

for x in data_harian:
    total_listrik = total_listrik + x
    if x > maksimum:
        maksimum = x

grid = [
    [1, 2, 3],
    [4, 5, 6]
]
total_grid = 0

for baris in grid:
    for sel in baris:
        total_grid = total_grid + sel

print("Total:", total_listrik, "Maks:", maksimum, "Total Grid:", total_grid)
`,
      testCases: [
        {
          id: "tc-total",
          description: "total_listrik bernilai 123",
          assertCode: `assert total_listrik == 123`,
        },
        {
          id: "tc-max",
          description: "maksimum bernilai 24",
          assertCode: `assert maksimum == 24`,
        },
        {
          id: "tc-grid",
          description: "total_grid bernilai 21",
          assertCode: `assert total_grid == 21`,
        },
      ],
    },
  ],
};

import type { Phase } from "@/types/curriculum";

export const phase2: Phase = {
  id: "phase-2",
  number: 2,
  title: "Fase 2 — Fundamental Python Kuat",
  shortTitle: "Python Fundamental",
  rankTitle: "Python Builder",
  description:
    "Transisi mulus menuju Python sejati lewat Code Puzzle, struktur data inti (List, Tuple, Dict, Set), Fungsi modular, dan penanganan error.",
  accentColor: "emerald",
  modeSummary: "Code Puzzle + Bug Hunter + Full Python",
  lessons: [
    {
      slug: "2-1-code-puzzle-sintaks",
      phaseId: "phase-2",
      order: 1,
      title: "2.1 Code Puzzle: Indentasi & Fungsi Sederhana",
      subtitle: "Susun potongan baris Python ke urutan dan indentasi yang tepat.",
      xpReward: 60,
      mode: "code-puzzle",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "Menyusun baris kode yang sudah tersedia seperti merangkai puzzle kata—kamu fokus pada urutan logika dan aturan spasi (indentasi) tanpa pusing typo.",
        experimentGuide:
          "Gunakan tombol panah atas/bawah untuk mengurutkan baris, dan tombol geser kiri/kanan untuk mengatur indentasi. Abaikan baris pengecoh jika ada!",
        codeBridge:
          "Di Python, semua baris di dalam fungsi `def` atau `if` wajib menjorok 4 spasi ke kanan.",
        challengePrompt:
          "Susun fungsi `sapa_pengguna(nama)` yang mengembalikan teks sapaan ramah.",
      },
      hints: [
        "Definisi fungsi `def sapa_pengguna(nama):` selalu berada di paling atas tanpa indentasi.",
        "Isi di dalam fungsi menjorok 1 tingkat (4 spasi).",
        "Pemanggilan fungsi `print(...)` di luar fungsi kembali ke indentasi 0.",
      ],
      starterCode: `def sapa_pengguna(nama):
    pesan = f"Halo {nama}, selamat datang di LearnPy Lab!"
    return pesan

hasil = sapa_pengguna("Rudi")
print(hasil)
`,
      puzzleLines: [
        { id: "p1", code: `def sapa_pengguna(nama):`, correctOrder: 0, correctIndent: 0 },
        { id: "p2", code: `pesan = f"Halo {nama}, selamat datang di LearnPy Lab!"`, correctOrder: 1, correctIndent: 1 },
        { id: "p3", code: `return pesan`, correctOrder: 2, correctIndent: 1 },
        { id: "p4", code: `hasil = sapa_pengguna("Rudi")`, correctOrder: 3, correctIndent: 0 },
        { id: "p5", code: `print(hasil)`, correctOrder: 4, correctIndent: 0 },
      ],
      testCases: [
        {
          id: "tc-puzzle",
          description: "Fungsi sapa_pengguna mengembalikan sapaan dengan benar",
          assertCode: `assert "Halo Budi" in sapa_pengguna("Budi")`,
        },
      ],
    },
    {
      slug: "2-2-list-tuple-dict-set",
      phaseId: "phase-2",
      order: 2,
      title: "2.2 Struktur Data Inti: List, Dict & Set",
      subtitle: "Mengelola koleksi data terstruktur seperti database mini.",
      xpReward: 70,
      mode: "python",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "`List` = rak bernomor urut; `Dictionary` = buku kontak (`nama → nomor`); `Set` = stoples stiker unik tanpa duplikat.",
        experimentGuide:
          "Jalankan dengan Trace untuk melihat bagaimana `list`, `dict`, dan `set` direpresentasikan di kotak memori.",
        codeBridge:
          "Struktur `list of dicts` adalah format paling umum sebelum kita mengenal tabel DataFrame di Pandas nanti.",
        challengePrompt:
          "Dari daftar tag `['ai', 'python', 'ai', 'data', 'python']`, buat `tag_unik` (set) dan dictionary `stok` berisi `'laptop': 5`.",
      },
      hints: [
        "Ubah list menjadi set menggunakan fungsi `set(daftar_tag)`.",
        "Dictionary dibuat dengan kurung kurawal: `stok = {'laptop': 5}`.",
        "Pastikan jumlah `len(tag_unik)` adalah 3.",
      ],
      starterCode: `daftar_tag = ["ai", "python", "ai", "data", "python"]
tag_unik = set(daftar_tag)

stok = {"laptop": 5, "sensor": 12}
print("Tag unik:", tag_unik)
print("Stok laptop:", stok.get("laptop"))
`,
      testCases: [
        {
          id: "tc-set",
          description: "tag_unik berisi 3 item unik",
          assertCode: `assert isinstance(tag_unik, set) and len(tag_unik) == 3`,
        },
        {
          id: "tc-dict",
          description: "stok['laptop'] bernilai 5",
          assertCode: `assert stok["laptop"] == 5`,
        },
      ],
    },
    {
      slug: "2-3-boss-budget-analyzer",
      phaseId: "phase-2",
      order: 3,
      title: "Boss Fase 2: Expense & Budget Analyzer",
      subtitle: "Bangun program Python modular lengkap dengan try/except.",
      isBoss: true,
      xpReward: 100,
      badgeCode: "python-builder",
      badgeName: "Python Builder",
      mode: "python",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "Kamu sekarang membangun aplikasi pengolah pengeluaran nyata: menerima daftar transaksi, mengelompokkan per kategori, dan memastikan program tidak crash.",
        experimentGuide:
          "Lengkapi fungsi `ringkasan_pengeluaran(transaksi)` agar mengembalikan dictionary total pengeluaran per kategori.",
        codeBridge:
          "Menggabungkan fungsi, loop, dan dictionary adalah keahlian inti yang akan terus terpakai hingga proyek Machine Learning.",
        challengePrompt:
          "Hitung total per kategori dari list transaksi `transaksi` dan kembalikan dictionary hasilnya.",
      },
      hints: [
        "Siapkan `hasil = {}` di dalam fungsi.",
        "Untuk tiap item `t` di `transaksi`: `kat = t['kategori']`, `hasil[kat] = hasil.get(kat, 0) + t['jumlah']`.",
        "Jangan lupa `return hasil` di akhir fungsi.",
      ],
      starterCode: `transaksi = [
    {"kategori": "makan", "jumlah": 25000},
    {"kategori": "transport", "jumlah": 15000},
    {"kategori": "makan", "jumlah": 30000},
]

def ringkasan_pengeluaran(daftar):
    hasil = {}
    for t in daftar:
        kat = t["kategori"]
        hasil[kat] = hasil.get(kat, 0) + t["jumlah"]
    return hasil

laporan = ringkasan_pengeluaran(transaksi)
print("Laporan:", laporan)
`,
      testCases: [
        {
          id: "tc-boss-2",
          description: "Kategori 'makan' berjumlah 55000 dan 'transport' 15000",
          assertCode: `assert laporan["makan"] == 55000 and laporan["transport"] == 15000`,
        },
      ],
    },
  ],
};

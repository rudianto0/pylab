import type { Phase } from "@/types/curriculum";

export const phase2: Phase = {
  id: "phase-2",
  number: 2,
  title: "Fase 2 — Fundamental Python & Debugging",
  shortTitle: "Python Fundamental",
  rankTitle: "Python Builder",
  description:
    "Kuasai sintaks Python, manipulasi teks, jebakan aliasing vs copy pada list, struktur data Dict/Set, fungsi modular, serta penanganan error try/except.",
  accentColor: "emerald",
  modeSummary: "Code Puzzle + Bug Hunter + Full Python",
  lessons: [
    {
      slug: "2-1-code-puzzle-fungsi",
      phaseId: "phase-2",
      order: 1,
      title: "2.1 Code Puzzle: Fungsi (def), Indentasi & return",
      subtitle: "Susun baris kode fungsi Python dengan urutan dan indentasi yang benar.",
      xpReward: 60,
      mode: "code-puzzle",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "Fungsi seperti mesin pembuat jus: buah yang masuk adalah parameter, blender adalah isi fungsi, dan segelas jus yang keluar adalah `return`.",
        experimentGuide:
          "Susun urutan baris menggunakan panah atas/bawah dan atur spasi indentasi (4 spasi untuk isi di dalam `def`).",
        codeBridge:
          "Berbeda dengan `print()` yang hanya menampilkan teks ke layar, `return` mengembalikan nilai agar bisa disimpan dan diproses lagi.",
        challengePrompt:
          "Susun fungsi `sapa_pengguna(nama)` yang mengembalikan f-string sapaan lalu memanggilnya.",
      },
      hints: [
        "Baris `def sapa_pengguna(nama):` selalu di paling atas tanpa indentasi.",
        "Semua baris di dalam tubuh fungsi menjorok 1 tingkat (4 spasi).",
        "Baris `hasil = ...` dan `print(hasil)` berada di luar fungsi (indentasi 0).",
      ],
      starterCode: `def sapa_pengguna(nama):
    pesan = f"Halo {nama}, selamat datang di PY Lab!"
    return pesan

hasil = sapa_pengguna("Rudi")
print(hasil)
`,
      solutionCode: `def sapa_pengguna(nama):
    pesan = f"Halo {nama}, selamat datang di PY Lab!"
    return pesan

hasil = sapa_pengguna("Rudi")
print(hasil)
`,
      puzzleLines: [
        { id: "p1", code: `def sapa_pengguna(nama):`, correctOrder: 0, correctIndent: 0 },
        { id: "p2", code: `pesan = f"Halo {nama}, selamat datang di PY Lab!"`, correctOrder: 1, correctIndent: 1 },
        { id: "p3", code: `return pesan`, correctOrder: 2, correctIndent: 1 },
        { id: "p4", code: `hasil = sapa_pengguna("Rudi")`, correctOrder: 3, correctIndent: 0 },
        { id: "p5", code: `print(hasil)`, correctOrder: 4, correctIndent: 0 },
      ],
      testCases: [
        {
          id: "tc-puzzle",
          description: "Fungsi sapa_pengguna mengembalikan sapaan dengan nama yang diberikan",
          assertCode: `assert "Halo Budi" in sapa_pengguna("Budi")`,
        },
      ],
    },
    {
      slug: "2-2-string-dan-data-cleaning-awal",
      phaseId: "phase-2",
      order: 2,
      title: "2.2 Manipulasi String & Slicing",
      subtitle: "Bersihkan teks berantakan dengan .strip(), .lower(), .replace(), dan .split().",
      xpReward: 65,
      mode: "python",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "Data teks nyata sering kotor—penuh spasi nyasar dan huruf besar-kecil acak. Method string bekerja seperti mesin cuci teks sebelum data dianalisis.",
        experimentGuide:
          "Chain (rangkai) method string untuk merapikan email dan memisahkan tag CSV menjadi list.",
        codeBridge:
          "Di proyek NLP & Data Science nanti, teks kotor selalu dibersihkan dengan teknik string yang persis sama sebelum masuk ke tokenisasi.",
        challengePrompt:
          "Bersihkan `raw_email` menjadi huruf kecil tanpa spasi pinggir (`email_bersih`), dan pecah `raw_tags` menjadi list `tags`.",
      },
      hints: [
        "Gunakan `raw_email.strip().lower()`.",
        "Untuk memecah string berdasarkan koma, gunakan `.split(',')`.",
        "Jangan lupa rapikan spasi tiap tag (atau gunakan `[t.strip() for t in raw_tags.split(',')]`).",
      ],
      starterCode: `raw_email = "   Budi.Santoso@Example.COM  "
raw_tags = "python,ai,data"

# TODO: Bersihkan spasi & jadikan huruf kecil
email_bersih = ""

# TODO: Pecah raw_tags menjadi list ["python", "ai", "data"]
tags = []

print("Email:", repr(email_bersih))
print("Tags:", tags)
`,
      solutionCode: `raw_email = "   Budi.Santoso@Example.COM  "
raw_tags = "python,ai,data"

email_bersih = raw_email.strip().lower()
tags = raw_tags.split(",")

print("Email:", repr(email_bersih))
print("Tags:", tags)
`,
      testCases: [
        {
          id: "tc-str-email",
          description: "email_bersih bernilai 'budi.santoso@example.com'",
          assertCode: `assert email_bersih == "budi.santoso@example.com"`,
        },
        {
          id: "tc-str-tags",
          description: "tags bernilai ['python', 'ai', 'data']",
          assertCode: `assert tags == ["python", "ai", "data"]`,
        },
      ],
    },
    {
      slug: "2-3-list-tuple-dan-aliasing",
      phaseId: "phase-2",
      order: 3,
      title: "2.3 Bug Hunter: List, Tuple & Jebakan Aliasing (.copy())",
      subtitle: "Pahami mengapa `b = a` bisa diam-diam merusak data asli di ML!",
      xpReward: 70,
      mode: "bug-hunter",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "Menulis `b = a` pada list bukan memfotokopi buku—melainkan menempel 2 label nama pada SATU buku yang sama. Jika kamu mencoret `b`, buku `a` ikut tercoret!",
        experimentGuide:
          "Jalankan kode dengan **Trace**: lihat bagaimana mengubah `cadangan` malah ikut mengubah `data_asli`!",
        codeBridge:
          "Di Pandas dan NumPy nanti, bug aliasing ini bisa menyebabkan **Data Leakage** diam-diam. Solusinya: selalu gunakan `.copy()` saat ingin salinan independen.",
        challengePrompt:
          "Perbaiki baris `cadangan = data_asli` agar penambahan nilai `999` ke `cadangan` TIDAK mengubah `data_asli`.",
      },
      hints: [
        "Ganti `cadangan = data_asli` dengan `cadangan = data_asli.copy()`.",
        "Pastikan `koordinat` tetap menggunakan `tuple` (immutable).",
        "Setelah diperbaiki, `data_asli` tetap `[10, 20, 30]`.",
      ],
      starterCode: `data_asli = [10, 20, 30]
koordinat = (100, 200)  # Tuple bersifat immutable (tidak bisa diubah)

# BUG: ini membuat alias ke list yang sama, bukan salinan baru!
cadangan = data_asli
cadangan.append(999)

print("Data asli:", data_asli)
print("Cadangan :", cadangan)
`,
      solutionCode: `data_asli = [10, 20, 30]
koordinat = (100, 200)

cadangan = data_asli.copy()
cadangan.append(999)

print("Data asli:", data_asli)
print("Cadangan :", cadangan)
`,
      testCases: [
        {
          id: "tc-alias-1",
          description: "data_asli tetap [10, 20, 30] (tidak ikut berubah)",
          assertCode: `assert data_asli == [10, 20, 30]`,
        },
        {
          id: "tc-alias-2",
          description: "cadangan berisi [10, 20, 30, 999]",
          assertCode: `assert cadangan == [10, 20, 30, 999]`,
        },
      ],
    },
    {
      slug: "2-4-dict-set-dan-grouping",
      phaseId: "phase-2",
      order: 4,
      title: "2.4 Dictionary & Set: Struktur Data Kunci-Nilai",
      subtitle: "Hilangkan duplikat dengan Set dan kelola pencarian cepat dengan Dictionary.",
      xpReward: 70,
      mode: "python",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "`Dictionary` = buku kontak (`nama → nomor`); `Set` = stoples stiker unik tanpa duplikat.",
        experimentGuide:
          "Ubah daftar tag yang penuh duplikat menjadi `set`, lalu gunakan `.get()` untuk membaca dictionary dengan aman.",
        codeBridge:
          "Format `list of dicts` dan JSON yang kamu latih di sini adalah bentuk data mentah paling umum sebelum masuk ke DataFrame Pandas.",
        challengePrompt:
          "Buat `tag_unik` (tipe `set`) dari `daftar_tag`, dan hitung `stok_kamera` dari `stok` dengan nilai default `0` jika kunci tidak ada.",
      },
      hints: [
        "Gunakan `set(daftar_tag)` untuk menghilangkan duplikat.",
        "Gunakan `stok.get('kamera', 0)` agar tidak muncul `KeyError`.",
        "Jumlah elemen `tag_unik` adalah 3.",
      ],
      starterCode: `daftar_tag = ["ai", "python", "ai", "data", "python"]
stok = {"laptop": 5, "sensor": 12}

# TODO: Buat set tag unik dari daftar_tag
tag_unik = set()

# TODO: Ambil stok 'kamera' secara aman dengan nilai default 0
stok_kamera = -1

print("Tag unik:", tag_unik)
print("Stok kamera:", stok_kamera)
`,
      solutionCode: `daftar_tag = ["ai", "python", "ai", "data", "python"]
stok = {"laptop": 5, "sensor": 12}

tag_unik = set(daftar_tag)
stok_kamera = stok.get("kamera", 0)

print("Tag unik:", tag_unik)
print("Stok kamera:", stok_kamera)
`,
      testCases: [
        {
          id: "tc-set",
          description: "tag_unik berupa set berisi 3 elemen unik",
          assertCode: `assert isinstance(tag_unik, set) and len(tag_unik) == 3`,
        },
        {
          id: "tc-dict-safe",
          description: "stok_kamera bernilai 0 tanpa KeyError",
          assertCode: `assert stok_kamera == 0`,
        },
      ],
    },
    {
      slug: "2-5-boss-error-handling-budget",
      phaseId: "phase-2",
      order: 5,
      title: "Boss Fase 2: Expense Analyzer + try/except",
      subtitle: "Bangun fungsi modular tahan banting yang tidak crash saat data rusak.",
      isBoss: true,
      xpReward: 105,
      badgeCode: "python-builder",
      badgeName: "Python Builder",
      mode: "python",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "Aplikasi nyata akan selalu bertemu data aneh (seperti `'abc'` di kolom harga). Blok `try / except` adalah sabuk pengaman agar program tidak langsung crash.",
        experimentGuide:
          "Lengkapi fungsi `ringkasan_pengeluaran(daftar)` yang mengelompokkan total per kategori sekaligus melewati item jika `jumlah` gagal dikonversi ke `int`.",
        codeBridge:
          "Data kotor + fungsi modular + dictionary grouping adalah kombinasi harian seorang Data Engineer & ML Engineer.",
        challengePrompt:
          "Boss Fase 2: Konversi `t['jumlah']` dengan `int(...)` di dalam `try/except ValueError`, lalu jumlahkan ke `hasil[kat]`. Data `'invalid'` harus dilewati.",
      },
      hints: [
        "Di dalam loop `for t in daftar:`, bungkus `nilai = int(t['jumlah'])` dengan `try: ... except ValueError: continue`.",
        "Gunakan `hasil[kat] = hasil.get(kat, 0) + nilai`.",
        "Hasil akhir: `laporan['makan'] == 55000` dan `laporan['transport'] == 15000`.",
      ],
      starterCode: `transaksi = [
    {"kategori": "makan", "jumlah": 25000},
    {"kategori": "transport", "jumlah": "15000"},
    {"kategori": "makan", "jumlah": "RUSAK"},
    {"kategori": "makan", "jumlah": 30000},
]

def ringkasan_pengeluaran(daftar):
    hasil = {}
    for t in daftar:
        kat = t["kategori"]
        # TODO: Gunakan try/except ValueError untuk mengubah t["jumlah"] ke int
        # Jika gagal, lewati (continue). Jika berhasil, jumlahkan ke hasil[kat].
        pass
    return hasil

laporan = ringkasan_pengeluaran(transaksi)
print("Laporan:", laporan)
`,
      solutionCode: `transaksi = [
    {"kategori": "makan", "jumlah": 25000},
    {"kategori": "transport", "jumlah": "15000"},
    {"kategori": "makan", "jumlah": "RUSAK"},
    {"kategori": "makan", "jumlah": 30000},
]

def ringkasan_pengeluaran(daftar):
    hasil = {}
    for t in daftar:
        kat = t["kategori"]
        try:
            nilai = int(t["jumlah"])
        except ValueError:
            continue
        hasil[kat] = hasil.get(kat, 0) + nilai
    return hasil

laporan = ringkasan_pengeluaran(transaksi)
print("Laporan:", laporan)
`,
      testCases: [
        {
          id: "tc-boss-2",
          description: "makan == 55000, transport == 15000, dan baris RUSAK dilewati",
          assertCode: `assert laporan == {"makan": 55000, "transport": 15000}`,
        },
      ],
    },
  ],
};

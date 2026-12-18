import type { Phase } from "@/types/curriculum";

export const phase1: Phase = {
  id: "phase-1",
  number: 1,
  title: "Fase 1 — Algoritma Dasar & Flowchart",
  shortTitle: "Algoritma & Flowchart",
  rankTitle: "Algorithm Architect",
  description:
    "Kuasai fondasi utama semua bahasa pemrograman: variabel (kotak memori), flowchart alur program, percabangan if/else, perulangan, dan tracing langkah demi langkah.",
  accentColor: "cyan",
  modeSummary: "Flowchart Builder + Memory Tracer + Preview Python",
  lessons: [
    {
      slug: "1-1-variabel-kotak-memori",
      phaseId: "phase-1",
      order: 1,
      title: "1.1 Variabel & Kotak Memori",
      subtitle: "Memahami bagaimana komputer menyimpan dan mengubah data.",
      xpReward: 50,
      mode: "python",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "Variabel seperti loker penyimpanan berlabel di lab. Labelnya adalah nama variabel (misal `skor`), dan barang di dalamnya adalah nilainya (`10`). Isi loker bisa diganti kapan saja.",
        experimentGuide:
          "Klik tombol **Step-by-Step (Trace)** lalu tekan langkah demi langkah untuk melihat kotak memori `energi` berubah nilainya.",
        codeBridge:
          "Tanda `=` di pemrograman bukan berarti 'sama dengan' seperti matematika, melainkan 'simpan nilai ke dalam loker'.",
        challengePrompt:
          "Buat variabel `energi = 100`, kurangi `35` karena misi, lalu tambahkan bonus `20`. Pastikan nilai akhir `energi` adalah `85`.",
      },
      hints: [
        "Mulai dengan `energi = 100`.",
        "Untuk mengurangi nilai variabel, tulis `energi = energi - 35`.",
        "Terakhir tambahkan bonus: `energi = energi + 20`.",
      ],
      starterCode: `energi = 100
# Kurangi energi sebesar 35, lalu tambah 20
energi = energi - 35
energi = energi + 20
print("Energi akhir:", energi)
`,
      testCases: [
        {
          id: "tc-var",
          description: "Variabel energi bernilai akhir 85",
          assertCode: `assert energi == 85`,
        },
      ],
    },
    {
      slug: "1-2-flowchart-builder",
      phaseId: "phase-1",
      order: 2,
      title: "1.2 Merancang Alur dengan Flowchart",
      subtitle: "Susun diagram alir dan lihat simulasi pulsa logika berjalan.",
      xpReward: 55,
      mode: "flowchart",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "Sebelum membangun gedung, arsitek menggambar denah. Sebelum menulis program rumit, programmer menggambar Flowchart agar alur logikanya terlihat jelas.",
        experimentGuide:
          "Perhatikan diagram Flowchart interaktif di workspace. Klik tombol **Simulasi Alur** dan coba ubah nilai `total_belanja` untuk melihat cabang mana yang menyala!",
        codeBridge:
          "Bentuk belah ketupat (Decision) di flowchart diterjemahkan langsung menjadi kata kunci `if` dan `else` di Python.",
        challengePrompt:
          "Lengkapi logika diskon pada kode: jika `total >= 100000`, beri `diskon = 15000`, jika tidak `diskon = 0`.",
      },
      hints: [
        "Gunakan `if total >= 100000:` untuk cabang Ya.",
        "Gunakan `else:` untuk cabang Tidak.",
        "Hitung `bayar = total - diskon`.",
      ],
      starterCode: `total = 120000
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
          description: "Nilai bayar benar (105000 untuk total 120000)",
          assertCode: `assert bayar == 105000`,
        },
      ],
    },
    {
      slug: "1-3-percabangan-keputusan",
      phaseId: "phase-1",
      order: 3,
      title: "1.3 Percabangan Multi-Kondisi (if / elif / else)",
      subtitle: "Membuat program cerdas yang memilih dari banyak kemungkinan.",
      xpReward: 60,
      mode: "bug-hunter",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "Seperti mesin sortir paket otomatis: jika berat > 10 kg masuk jalur Kargo, jika tidak tapi > 2 kg masuk jalur Reguler, sisanya masuk jalur Ringan.",
        experimentGuide:
          "Ini adalah mode **Bug Hunter**! Jalankan kode yang ada dan perhatikan mengapa nilai `92` malah mendapat kategori `'B'` bukan `'A'`.",
        codeBridge:
          "Python mengecek kondisi `if` dan `elif` dari atas ke bawah. Begitu satu kondisi benar, kondisi di bawahnya dilewati!",
        challengePrompt:
          "Perbaiki urutan kondisi `if / elif` agar nilai `>= 90` mendapat `'A'`, `>= 75` mendapat `'B'`, dan lainnya `'C'`.",
      },
      hints: [
        "Karena `92 >= 75` bernilai True, kondisi pertama langsung menang sebelum sempat mengecek `>= 90`!",
        "Tukar posisi pengecekan: cek nilai tertinggi (`>= 90`) terlebih dahulu.",
        "Urutan benar: `if nilai >= 90:` lalu `elif nilai >= 75:`.",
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
      testCases: [
        {
          id: "tc-grade",
          description: "Nilai 92 menghasilkan grade 'A'",
          assertCode: `assert grade == "A"`,
        },
      ],
    },
    {
      slug: "1-4-perulangan-for-while",
      phaseId: "phase-1",
      order: 4,
      title: "1.4 Perulangan (for & while) + Pola Akumulator",
      subtitle: "Menjumlahkan data otomatis dan melacak perubahan variabel.",
      xpReward: 70,
      isBoss: true,
      badgeCode: "algorithm-architect",
      badgeName: "Algorithm Architect",
      mode: "python",
      visualizer: "memory-trace",
      pedagogy: {
        analogy:
          "Pola Akumulator seperti celengan: mulai dari `total = 0`, lalu setiap hari kita memasukkan koin baru ke dalamnya (`total = total + koin`).",
        experimentGuide:
          "Gunakan **Step-by-Step Trace** untuk melihat bagaimana variabel `hari` dan `total_listrik` berubah di setiap putaran loop.",
        codeBridge:
          "`for pemakaian in data:` akan mengambil tiap angka satu per satu tanpa kita perlu menulis kode penjumlahan berulang.",
        challengePrompt:
          "Boss Fase 1: Hitung `total_listrik` dan cari `maksimum` dari daftar pemakaian listrik 7 hari `[12, 18, 15, 24, 19, 14, 21]`.",
      },
      hints: [
        "Siapkan `total_listrik = 0` dan `maksimum = 0` sebelum loop.",
        "Di dalam loop: `total_listrik += x`, dan `if x > maksimum: maksimum = x`.",
        "Total seharusnya `123` dan maksimum `24`.",
      ],
      starterCode: `data_harian = [12, 18, 15, 24, 19, 14, 21]
total_listrik = 0
maksimum = 0

for x in data_harian:
    total_listrik = total_listrik + x
    if x > maksimum:
        maksimum = x

print("Total:", total_listrik, "Maks:", maksimum)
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
      ],
    },
  ],
};

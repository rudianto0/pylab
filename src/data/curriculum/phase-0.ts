import type { Phase } from "@/types/curriculum";

export const phase0: Phase = {
  id: "phase-0",
  number: 0,
  title: "Fase 0 — Berpikir Komputasional & Logika Dasar",
  shortTitle: "Logika Dasar",
  rankTitle: "Logic Initiate",
  description:
    "Mulai dari nol tanpa takut sintaks. Latih cara berpikir terstruktur, mengenali pola, operator perbandingan, dan logika Benar/Salah lewat blok visual & simulasi sirkuit.",
  accentColor: "cyan",
  modeSummary: "Blok Visual + Simulasi Sirkuit Boolean",
  lessons: [
    {
      slug: "0-1-instruksi-berurutan",
      phaseId: "phase-0",
      order: 1,
      title: "0.1 Instruksi Berurutan (Sequence)",
      subtitle: "Memberi perintah langkah demi langkah yang literal ke drone lab.",
      xpReward: 40,
      mode: "blockly",
      visualizer: "drone-grid",
      pedagogy: {
        analogy:
          "Bayangkan kamu memberi instruksi membuat kopi ke robot yang sangat literal. Robot tidak bisa menebak maksudmu—kalau lupa menyuruh 'ambil gelas', air akan tumpah!",
        experimentGuide:
          "Susun blok Maju dan Belok di kanvas untuk menggerakkan Drone dari titik biru (0,0) menuju baterai hijau di (3,1).",
        codeBridge:
          "Setiap blok yang kamu pasang otomatis diterjemahkan menjadi baris perintah `drone.maju()` yang dibaca komputer dari atas ke bawah.",
        challengePrompt:
          "Antarkan drone ke titik tujuan (3, 1) tanpa menabrak dinding rintangan!",
      },
      hints: [
        "Drone awalnya menghadap ke kanan. Hitung langkah lurus ke kanan sebelum turun.",
        "Dari (0,0) ke (3,0) butuh 3x maju, lalu belok kanan (menghadap bawah) dan 1x maju.",
        "Susunan blok: Maju → Maju → Maju → Belok Kanan → Maju.",
      ],
      starterCode: `# Susun blok visual untuk menggerakkan drone ke (3, 1)
drone.maju()
`,
      solutionCode: `drone.maju()
drone.maju()
drone.maju()
drone.belok_kanan()
drone.maju()
`,
      droneConfig: {
        gridSize: 5,
        start: [0, 0],
        goal: [3, 1],
        obstacles: [
          [1, 1],
          [2, 1],
          [2, 3],
        ],
      },
      testCases: [
        {
          id: "tc-goal",
          description: "Drone sampai di target (3, 1)",
          expectedGridGoal: [3, 1],
        },
      ],
    },
    {
      slug: "0-2-pengenalan-pola",
      phaseId: "phase-0",
      order: 2,
      title: "0.2 Pengenalan Pola & Blok Ulangi",
      subtitle: "Menyederhanakan langkah berulang agar algoritma lebih ringkas.",
      xpReward: 45,
      mode: "blockly",
      visualizer: "drone-grid",
      pedagogy: {
        analogy:
          "Daripada menulis 'Maju' 4 kali berturut-turut, kita cukup bilang: 'Ulangi 4 kali: Maju'. Itulah inti pengenalan pola!",
        experimentGuide:
          "Gunakan blok `Ulangi ... kali` untuk menggerakkan drone melintasi koridor lurus menuju target (4, 0).",
        codeBridge:
          "Di Python nanti, blok Ulangi menjadi `for _ in range(4):`.",
        challengePrompt:
          "Selesaikan misi menuju (4, 0) dengan memanfaatkan blok Ulangi.",
      },
      hints: [
        "Target berada 4 langkah lurus di depan drone.",
        "Pasang blok 'Ulangi 4 kali', lalu masukkan 1 blok 'Maju' di dalamnya.",
        "Pastikan hasil akhirnya menuju koordinat (4, 0).",
      ],
      starterCode: `# Gunakan blok Ulangi untuk menempuh 4 langkah ke (4, 0)
drone.maju()
`,
      solutionCode: `for _ in range(4):
    drone.maju()
`,
      droneConfig: {
        gridSize: 5,
        start: [0, 0],
        goal: [4, 0],
        obstacles: [
          [1, 1],
          [2, 1],
          [3, 1],
        ],
      },
      testCases: [
        {
          id: "tc-pattern-goal",
          description: "Drone mencapai koordinat (4, 0)",
          expectedGridGoal: [4, 0],
        },
      ],
    },
    {
      slug: "0-3-operator-perbandingan",
      phaseId: "phase-0",
      order: 3,
      title: "0.3 Operator Perbandingan & Nilai Boolean",
      subtitle: "Mengajarkan komputer membandingkan angka untuk menghasilkan True atau False.",
      xpReward: 45,
      mode: "python",
      visualizer: "logic-gates",
      pedagogy: {
        analogy:
          "Seperti penjaga wahana yang mengecek syarat: apakah `tinggi >= 120`? Jawabannya hanya dua kemungkinan: Ya (`True`) atau Tidak (`False`).",
        experimentGuide:
          "Lengkapi ekspresi perbandingan di editor Python untuk mengecek apakah suhu ruang server aman dan apakah skor memenuhi syarat lulus.",
        codeBridge:
          "Operator perbandingan (`==`, `!=`, `<`, `>`, `<=`, `>=`) adalah fondasi dari semua keputusan `if/else` dan filter data di Pandas.",
        challengePrompt:
          "Lengkapi variabel `lulus` (True jika `skor >= 75`) dan `bukan_nol` (True jika `energi != 0`).",
      },
      hints: [
        "Gunakan operator `>=` untuk mengecek 'lebih besar atau sama dengan'.",
        "Gunakan operator `!=` untuk mengecek 'tidak sama dengan'.",
        "Tulis: `lulus = skor >= 75` dan `bukan_nol = energi != 0`.",
      ],
      starterCode: `skor = 82
energi = 15

# TODO: Ganti None dengan ekspresi perbandingan yang benar
lulus = None
bukan_nol = None

print("Lulus:", lulus, "| Bukan nol:", bukan_nol)
`,
      solutionCode: `skor = 82
energi = 15

lulus = skor >= 75
bukan_nol = energi != 0

print("Lulus:", lulus, "| Bukan nol:", bukan_nol)
`,
      testCases: [
        {
          id: "tc-cmp-1",
          description: "lulus bernilai True (Boolean) untuk skor 82",
          assertCode: `assert lulus is True`,
        },
        {
          id: "tc-cmp-2",
          description: "bukan_nol bernilai True (Boolean) untuk energi 15",
          assertCode: `assert bukan_nol is True`,
        },
      ],
    },
    {
      slug: "0-4-gerbang-logika-boolean",
      phaseId: "phase-0",
      order: 4,
      title: "0.4 Gerbang Logika (AND, OR, NOT)",
      subtitle: "Menggabungkan beberapa syarat keamanan menggunakan saklar logika.",
      xpReward: 55,
      mode: "visualizer",
      visualizer: "logic-gates",
      pedagogy: {
        analogy:
          "Brankas butuh kunci A DAN kunci B (`and`). Pintu rumah bisa dibuka dengan kunci ATAU sidik jari (`or`). Lampu taman menyala jika TIDAK ada matahari (`not`).",
        experimentGuide:
          "Uji saklar A dan B di simulator gerbang logika sebelah kanan, lalu tulis aturan akses lab di editor kode.",
        codeBridge:
          "Di Python, kata kunci logika ditulis langsung dengan huruf kecil: `and`, `or`, `not`.",
        challengePrompt:
          "Lengkapi `akses_lab` agar bernilai `True` jika `punya_kartu` AND `pin_benar`, ATAU `adalah_admin` bernilai `True`. Dan `alarm_mati` bernilai `True` jika TIDAK ada `bahaya`.",
      },
      hints: [
        "Gabungkan dengan tanda kurung: `(punya_kartu and pin_benar) or adalah_admin`.",
        "Untuk membalikkan Boolean `bahaya`, gunakan operator `not`.",
        "Tulis `alarm_mati = not bahaya`.",
      ],
      starterCode: `punya_kartu = True
pin_benar = False
adalah_admin = True
bahaya = False

# TODO: Lengkapi aturan akses lab dan status alarm
akses_lab = None
alarm_mati = None

print("Akses lab:", akses_lab, "| Alarm mati:", alarm_mati)
`,
      solutionCode: `punya_kartu = True
pin_benar = False
adalah_admin = True
bahaya = False

akses_lab = (punya_kartu and pin_benar) or adalah_admin
alarm_mati = not bahaya

print("Akses lab:", akses_lab, "| Alarm mati:", alarm_mati)
`,
      testCases: [
        {
          id: "tc-bool-1",
          description: "akses_lab bernilai True sesuai kombinasi AND/OR",
          assertCode: `assert akses_lab is True`,
        },
        {
          id: "tc-bool-2",
          description: "alarm_mati bernilai True saat bahaya False",
          assertCode: `assert alarm_mati is True`,
        },
      ],
    },
    {
      slug: "0-5-boss-kurir-otonom",
      phaseId: "phase-0",
      order: 5,
      title: "Boss Fase 0: Kurir Lab Otonom",
      subtitle: "Pecah rute labirin (dekomposisi) dan gabungkan urutan + pengulangan.",
      isBoss: true,
      xpReward: 85,
      badgeCode: "logic-initiate",
      badgeName: "Logic Initiate",
      mode: "blockly",
      visualizer: "drone-grid",
      pedagogy: {
        analogy:
          "Sebagai kepala kontrol drone, pecah rute berbelok-belok menjadi segmen-segmen kecil (*dekomposisi*), lalu susun bloknya satu per satu!",
        experimentGuide:
          "Arahkan drone dari (0,0) melewati semua dinding menuju titik akhir (4,4).",
        codeBridge:
          "Dekomposisi masalah besar menjadi sub-langkah kecil adalah keterampilan utama programmer hingga proyek AI skala besar.",
        challengePrompt:
          "Capai titik (4, 4) tanpa menabrak satu pun dinding labirin.",
      },
      hints: [
        "Bagi jalur menjadi 4 segmen lurus yang dipisahkan belokan.",
        "Jalur aman: Maju 2x → Belok Kanan → Maju 2x → Belok Kiri → Maju 2x → Belok Kanan → Maju 2x.",
        "Kamu bisa memakai blok Ulangi 2x di setiap segmen lurus.",
      ],
      starterCode: `# Dekomposisi rute menuju (4, 4)
drone.maju()
`,
      solutionCode: `drone.maju()
drone.maju()
drone.belok_kanan()
drone.maju()
drone.maju()
drone.belok_kiri()
drone.maju()
drone.maju()
drone.belok_kanan()
drone.maju()
drone.maju()
`,
      droneConfig: {
        gridSize: 5,
        start: [0, 0],
        goal: [4, 4],
        obstacles: [
          [0, 1],
          [1, 1],
          [3, 0],
          [3, 1],
          [1, 3],
          [2, 3],
          [3, 3],
        ],
      },
      testCases: [
        {
          id: "tc-boss-0",
          description: "Drone mencapai titik akhir (4, 4)",
          expectedGridGoal: [4, 4],
        },
      ],
    },
  ],
};

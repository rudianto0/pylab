import type { Phase } from "@/types/curriculum";

export const phase0: Phase = {
  id: "phase-0",
  number: 0,
  title: "Fase 0 — Berpikir Komputasional & Logika Dasar",
  shortTitle: "Logika Dasar",
  rankTitle: "Logic Initiate",
  description:
    "Mulai dari nol tanpa mengetik kode. Latih cara berpikir terstruktur, mengenali pola, dan logika Benar/Salah lewat blok visual & simulasi interaktif.",
  accentColor: "cyan",
  modeSummary: "100% Blok Visual & Simulasi Sirkuit",
  lessons: [
    {
      slug: "0-1-instruksi-berurutan",
      phaseId: "phase-0",
      order: 1,
      title: "0.1 Instruksi Berurutan (Sequence)",
      subtitle: "Belajar memberi perintah langkah demi langkah ke drone lab.",
      xpReward: 40,
      mode: "blockly",
      visualizer: "drone-grid",
      pedagogy: {
        analogy:
          "Bayangkan kamu memberi instruksi membuat kopi ke robot yang sangat literal. Robot tidak bisa menebak maksudmu—kalau kamu lupa menyuruh 'ambil gelas', kopi akan tumpah!",
        experimentGuide:
          "Susun blok Maju dan Belok di kanvas untuk menggerakkan Drone dari titik biru menuju target baterai hijau di koordinat (3, 1).",
        codeBridge:
          "Lihat panel Python di samping: setiap blok yang kamu pasang otomatis berubah menjadi baris perintah `drone.maju()` yang dibaca komputer dari atas ke bawah.",
        challengePrompt:
          "Antarkan drone ke titik tujuan (3, 1) tanpa menabrak dinding rintangan!",
      },
      hints: [
        "Perhatikan arah hadap awal drone (menghadap ke kanan). Hitung berapa langkah maju yang dibutuhkan ke kanan.",
        "Dari (0,0) ke (3,0) butuh 3x maju, lalu belok kanan (ke bawah) dan 1x maju.",
        "Susunan blok: Maju → Maju → Maju → Belok Kanan → Maju.",
      ],
      starterCode: `# Drone otomatis dikendalikan oleh blok visual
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
      title: "0.2 Pengenalan Pola & Perulangan Awal",
      subtitle: "Menyederhanakan langkah berulang dengan blok Ulangi.",
      xpReward: 45,
      mode: "blockly",
      visualizer: "drone-grid",
      pedagogy: {
        analogy:
          "Daripada menulis 'Maju' sebanyak 4 kali berturut-turut, lebih cerdas jika kita bilang: 'Ulangi 4 kali: Maju'. Itulah inti pengenalan pola!",
        experimentGuide:
          "Gunakan blok `Ulangi ... kali` untuk menggerakkan drone melintasi koridor lurus menuju target (4, 0).",
        codeBridge:
          "Di Python, blok Ulangi berubah menjadi `for _ in range(4):` yang akan kamu kuasai di fase berikutnya.",
        challengePrompt:
          "Selesaikan misi menuju (4, 0) dengan memanfaatkan blok Ulangi.",
      },
      hints: [
        "Target berada 4 langkah lurus di depan drone.",
        "Pasang blok 'Ulangi 4 kali', lalu masukkan 1 blok 'Maju' di dalamnya.",
        "for _ in range(4): drone.maju()",
      ],
      starterCode: `for _ in range(4):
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
      slug: "0-3-gerbang-logika-boolean",
      phaseId: "phase-0",
      order: 3,
      title: "0.3 Logika Boolean & Gerbang (AND, OR, NOT)",
      subtitle: "Eksperimen saklar Benar/Salah untuk membuka pintu keamanan lab.",
      xpReward: 50,
      mode: "visualizer",
      visualizer: "logic-gates",
      pedagogy: {
        analogy:
          "Brankas bank butuh kunci A DAN kunci B (keduanya wajib ada). Pintu rumah bisa dibuka dengan kunci ATAU sidik jari (salah satu cukup). Lampu taman menyala jika TIDAK ada matahari.",
        experimentGuide:
          "Klik saklar A dan B pada Simulator Gerbang Logika di kanan. Amati bagaimana output lampu berubah untuk gerbang AND, OR, dan NOT.",
        codeBridge:
          "Di Python, kondisi seperti ini ditulis langsung menggunakan kata `and`, `or`, `not` dengan nilai `True` dan `False`.",
        challengePrompt:
          "Tulis ekspresi logika Python di bawah agar `pintu_terbuka` bernilai `True` ketika `punya_kartu = True` dan `pin_benar = True`.",
      },
      hints: [
        "Gunakan operator `and` untuk memastikan kedua syarat bernilai True.",
        "Formatnya: `pintu_terbuka = punya_kartu and pin_benar`",
        "Pastikan hasil cetak (`print`) bernilai `True`.",
      ],
      starterCode: `punya_kartu = True
pin_benar = True

# Ubah bagian di bawah menggunakan operator logika:
pintu_terbuka = punya_kartu and pin_benar
print("Pintu terbuka:", pintu_terbuka)
`,
      testCases: [
        {
          id: "tc-bool",
          description: "Variabel pintu_terbuka bernilai True saat kedua syarat True",
          assertCode: `assert pintu_terbuka is True`,
        },
      ],
    },
    {
      slug: "0-4-boss-kurir-otonom",
      phaseId: "phase-0",
      order: 4,
      title: "Boss Fase 0: Kurir Lab Otonom",
      subtitle: "Gabungkan urutan langkah dan pola berulang menembus labirin.",
      isBoss: true,
      xpReward: 80,
      badgeCode: "logic-initiate",
      badgeName: "Logic Initiate",
      mode: "blockly",
      visualizer: "drone-grid",
      pedagogy: {
        analogy:
          "Sekarang kamu adalah kepala kontrol drone. Pecah rute berbelok-belok menjadi beberapa bagian kecil (*dekomposisi*), lalu susun bloknya!",
        experimentGuide:
          "Arahkan drone dari (0,0) melewati rintangan menuju titik akhir (4,4).",
        codeBridge:
          "Setiap kali kamu menggabungkan pengulangan dan belokan, komputer mengeksekusi rencana algoritmamu secara presisi.",
        challengePrompt:
          "Capai titik (4, 4) tanpa menabrak satu pun dinding labirin.",
      },
      hints: [
        "Coba maju ke kanan dulu sampai mentok di (4, 0) atau turun dulu menghindari blok.",
        "Jalur aman: Maju 2x → Belok Kanan → Maju 2x → Belok Kiri → Maju 2x → Belok Kanan → Maju 2x.",
        "Gunakan blok Ulangi agar susunan lebih ringkas.",
      ],
      starterCode: `drone.maju()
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

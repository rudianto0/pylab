import type { QuizQuestion, ReadingMaterial } from "@/types/curriculum";

export interface LessonSupplementalContent {
  readingMaterial: ReadingMaterial;
  quiz: QuizQuestion[];
}

export const LESSON_CONTENT_PART_1: Record<string, LessonSupplementalContent> = {
  "0-1-instruksi-berurutan": {
    readingMaterial: {
      summary:
        "Komputer tidak bisa menebak keinginan kita. Ia hanya menjalankan instruksi tepat seperti yang kita tulis, satu per satu dari atas ke bawah (Sequence).",
      sections: [
        {
          heading: "Apa itu Algoritma & Sequence?",
          body: "Algoritma adalah daftar langkah-langkah yang jelas dan berurutan untuk menyelesaikan suatu masalah. Dalam pemrograman, urutan instruksi dari baris pertama ke baris berikutnya disebut Sequence.",
        },
        {
          heading: "Mengapa Urutan Sangat Penting?",
          body: "Bayangkan menyuruh robot membuat teh: jika kamu menyuruh 'tuang air' sebelum 'ambil gelas', airnya pasti tumpah. Komputer bekerja dengan cara yang sama—ia sangat patuh dan literal.",
          codeExample: `# Urutan eksekusi: baris 1 -> baris 2 -> baris 3
drone.maju()
drone.belok_kanan()
drone.maju()`,
        },
      ],
      keyTakeaways: [
        "Algoritma adalah urutan langkah logis untuk menyelesaikan masalah.",
        "Komputer membaca perintah secara berurutan dari atas ke bawah.",
        "Kesalahan urutan langkah akan menghasilkan output yang keliru.",
      ],
    },
    quiz: [
      {
        id: "q-01-1",
        question: "Bagaimana cara komputer membaca dan menjalankan instruksi program?",
        options: [
          "Secara acak sesuai keinginan komputer",
          "Berurutan dari atas ke bawah (Sequence)",
          "Dari baris paling bawah ke atas",
        ],
        correctIndex: 1,
        explanation: "Komputer selalu mengeksekusi instruksi secara berurutan dari atas ke bawah.",
      },
      {
        id: "q-01-2",
        question: "Jika drone menghadap ke kanan di (0,0), lalu menjalankan `maju()`, di mana posisinya sekarang?",
        options: ["(1, 0)", "(0, 1)", "(0, 0)"],
        correctIndex: 0,
        explanation: "Maju ke arah kanan menambah koordinat X sebesar 1, menjadi (1, 0).",
      },
    ],
  },
  "0-2-pengenalan-pola": {
    readingMaterial: {
      summary:
        "Daripada menulis perintah yang sama berulang-ulang, programmer mengenali pola yang berulang lalu membungkusnya ke dalam perulangan (Loop).",
      sections: [
        {
          heading: "Pattern Recognition (Pengenalan Pola)",
          body: "Saat melihat perintah `maju()` ditulis 5 kali berturut-turut, mata kita melihat pola berulang. Di dunia pemrograman, kita menyederhanakannya dengan perintah Ulangi (Loop).",
          codeExample: `# Tanpa pola (panjang):
drone.maju()
drone.maju()
drone.maju()
drone.maju()

# Dengan pola (ringkas):
for _ in range(4):
    drone.maju()`,
        },
      ],
      keyTakeaways: [
        "Pengenalan pola membantu kode lebih singkat dan mudah dibaca.",
        "`for _ in range(4):` berarti mengulang blok di dalamnya sebanyak 4 kali.",
      ],
    },
    quiz: [
      {
        id: "q-02-1",
        question: "Mengapa kita perlu mengenali pola berulang sebelum menulis program?",
        options: [
          "Agar kode lebih ringkas dan tidak perlu menulis perintah sama berkali-kali",
          "Agar program berjalan lebih lambat",
          "Agar komputer bingung membaca kode",
        ],
        correctIndex: 0,
        explanation: "Mengenali pola memungkinkan kita memakai Loop sehingga kode jauh lebih efisien.",
      },
      {
        id: "q-02-2",
        question: "Berapa kali `drone.maju()` dijalankan pada `for _ in range(5):`?",
        options: ["4 kali", "5 kali", "6 kali"],
        correctIndex: 1,
        explanation: "`range(5)` mengulang tepat sebanyak 5 kali.",
      },
    ],
  },
  "0-3-gerbang-logika-boolean": {
    readingMaterial: {
      summary:
        "Di balik semua kecerdasan komputer, hanya ada dua nilai dasar: Benar (True) dan Salah (False). Nilai ini disebut tipe data Boolean.",
      sections: [
        {
          heading: "Operator Logika: AND, OR, NOT",
          body: "`and` bernilai True hanya jika KEDUA syarat True. `or` bernilai True jika SALAH SATU syarat True. `not` membalikkan nilai (True jadi False, False jadi True).",
          codeExample: `punya_kartu = True
pin_benar = False

print(punya_kartu and pin_benar)  # False
print(punya_kartu or pin_benar)   # True
print(not pin_benar)              # True`,
        },
      ],
      keyTakeaways: [
        "Boolean hanya memiliki 2 nilai: `True` dan `False`.",
        "`and` butuh semua kondisi benar; `or` cukup salah satu benar; `not` membalikkan nilai.",
      ],
    },
    quiz: [
      {
        id: "q-03-1",
        question: "Apa hasil dari `True and False` di Python?",
        options: ["True", "False", "Error"],
        correctIndex: 1,
        explanation: "Operator `and` hanya menghasilkan `True` jika kedua sisinya `True`.",
      },
      {
        id: "q-03-2",
        question: "Apa hasil dari `not False`?",
        options: ["True", "False", "None"],
        correctIndex: 0,
        explanation: "Operator `not` membalikkan `False` menjadi `True`.",
      },
    ],
  },
  "0-4-boss-kurir-otonom": {
    readingMaterial: {
      summary:
        "Dekomposisi adalah teknik memecah masalah besar yang rumit menjadi bagian-bagian kecil yang mudah diselesaikan satu per satu.",
      sections: [
        {
          heading: "Strategi Menembus Labirin",
          body: "Saat menghadapi rute berliku, jangan langsung panik. Bagi perjalanan menjadi segmen-segmen kecil: Segmen 1 (lurus ke kanan) → Belok → Segmen 2 (turun), dan seterusnya.",
        },
      ],
      keyTakeaways: [
        "Pecah masalah besar menjadi sub-masalah kecil (Dekomposisi).",
        "Gabungkan Sequence, Belokan, dan Pengulangan untuk menyelesaikan Boss Labirin.",
      ],
    },
    quiz: [
      {
        id: "q-04-1",
        question: "Apa arti Dekomposisi dalam berpikir komputasional?",
        options: [
          "Menghapus semua kode yang error",
          "Memecah masalah besar menjadi bagian-bagian kecil yang lebih mudah dikelola",
          "Menjalankan program tanpa rencana",
        ],
        correctIndex: 1,
        explanation: "Dekomposisi memecah masalah kompleks menjadi sub-masalah kecil.",
      },
    ],
  },
  "1-1-variabel-kotak-memori": {
    readingMaterial: {
      summary:
        "Variabel adalah wadah bernama di memori komputer untuk menyimpan data yang bisa dibaca dan diubah kapan saja.",
      sections: [
        {
          heading: "Cara Kerja Tanda `=` (Assignment)",
          body: "Dalam matematika, `x = x + 5` terasa aneh. Tapi di pemrograman, `=` artinya 'simpan nilai di kanan ke dalam loker di kiri'. Jadi `energi = energi + 20` berarti ambil nilai energi lama, tambah 20, lalu simpan kembali.",
          codeExample: `energi = 100
energi = energi - 35  # Sekarang 65
energi = energi + 20  # Sekarang 85`,
        },
      ],
      keyTakeaways: [
        "Variabel menyimpan data di memori dengan nama tertentu.",
        "Tanda `=` mengisi/memperbarui nilai variabel dari kanan ke kiri.",
      ],
    },
    quiz: [
      {
        id: "q-11-1",
        question: "Jika `skor = 10`, lalu kita tulis `skor = skor + 5`, berapakah nilai `skor` sekarang?",
        options: ["10", "5", "15"],
        correctIndex: 2,
        explanation: "Nilai lama (10) ditambah 5 lalu disimpan kembali ke variabel `skor` menjadi 15.",
      },
      {
        id: "q-11-2",
        question: "Manakah nama variabel yang valid di Python?",
        options: ["total_skor", "total skor", "1skor"],
        correctIndex: 0,
        explanation: "Nama variabel tidak boleh mengandung spasi atau diawali angka.",
      },
    ],
  },
  "1-2-flowchart-builder": {
    readingMaterial: {
      summary:
        "Flowchart adalah peta visual alur program yang membantu kita melihat ke mana program bercabang sebelum menulis kode.",
      sections: [
        {
          heading: "Simbol Utama Flowchart",
          body: "Oval menandai Start/End, Persegi panjang menandai Proses/Perhitungan, dan Belah Ketupat (Decision) menandai percabangan Ya/Tidak (`if/else`).",
          codeExample: `if total >= 100000:
    diskon = 15000
else:
    diskon = 0`,
        },
      ],
      keyTakeaways: [
        "Belah ketupat pada Flowchart merepresentasikan kondisi `if / else`.",
        "Flowchart memudahkan pengecekan alur logika sebelum coding.",
      ],
    },
    quiz: [
      {
        id: "q-12-1",
        question: "Simbol Flowchart berbentuk belah ketupat digunakan untuk apa?",
        options: [
          "Memulai program",
          "Mengambil keputusan / kondisi (Ya atau Tidak)",
          "Menampilkan hasil ke layar",
        ],
        correctIndex: 1,
        explanation: "Simbol Decision (belah ketupat) menentukan cabang alur berdasarkan kondisi.",
      },
    ],
  },
  "1-3-percabangan-keputusan": {
    readingMaterial: {
      summary:
        "Dengan `if`, `elif`, dan `else`, program bisa memilih jalur eksekusi yang berbeda tergantung kondisi data.",
      sections: [
        {
          heading: "Aturan Penting: Urutan Pengecekan",
          body: "Python mengecek kondisi dari atas ke bawah dan langsung berhenti di cabang pertama yang bernilai True. Jika kamu mengecek `nilai >= 75` sebelum `nilai >= 90`, maka nilai 92 akan terjebak di cabang `>= 75`!",
          codeExample: `if nilai >= 90:
    grade = "A"
elif nilai >= 75:
    grade = "B"
else:
    grade = "C"`,
        },
      ],
      keyTakeaways: [
        "Selalu urutkan kondisi dari yang paling spesifik/tinggi ke yang lebih umum.",
        "Hanya satu cabang dalam satu blok `if/elif/else` yang akan dijalankan.",
      ],
    },
    quiz: [
      {
        id: "q-13-1",
        question: "Pada blok `if / elif / else`, berapa banyak cabang yang akan dijalankan dalam satu kali eksekusi?",
        options: [
          "Semua cabang yang bernilai True",
          "Hanya 1 cabang pertama yang bernilai True (atau `else` jika semua False)",
          "Selalu 2 cabang",
        ],
        correctIndex: 1,
        explanation: "Begitu satu kondisi True terpenuhi, sisa `elif` dan `else` dilewati.",
      },
    ],
  },
  "1-4-perulangan-for-while": {
    readingMaterial: {
      summary:
        "Perulangan (`for` dan `while`) mengotomasi pekerjaan berulang, termasuk pola Akumulator untuk menjumlahkan data.",
      sections: [
        {
          heading: "Pola Akumulator & Min/Max",
          body: "Untuk menjumlahkan seluruh isi daftar, siapkan variabel awal `total = 0` di luar loop, lalu tambahkan tiap elemen di dalam loop (`total = total + x`).",
          codeExample: `total = 0
for angka in [10, 20, 30]:
    total = total + angka
print(total)  # 60`,
        },
      ],
      keyTakeaways: [
        "`for` cocok untuk mengulang sejumlah item yang sudah jelas.",
        "Variabel akumulator harus diinisialisasi di luar loop sebelum digunakan.",
      ],
    },
    quiz: [
      {
        id: "q-14-1",
        question: "Apa yang terjadi jika `total = 0` diletakkan DI DALAM loop `for`?",
        options: [
          "Hasilnya tetap benar",
          "Nilai `total` selalu ter-reset menjadi 0 di setiap putaran loop",
          "Program menjadi lebih cepat",
        ],
        correctIndex: 1,
        explanation: "Inisialisasi akumulator wajib di luar loop agar nilainya terus terakumulasi.",
      },
    ],
  },
  "2-1-code-puzzle-sintaks": {
    readingMaterial: {
      summary:
        "Python menggunakan spasi menjorok (indentasi) sebagai pengganti kurung kurawal `{}` untuk menandai blok kode.",
      sections: [
        {
          heading: "Fungsi & Indentasi 4 Spasi",
          body: "Baris setelah tanda titik dua `:` (seperti `def nama_fungsi():`) wajib menjorok ke kanan (4 spasi). Baris yang kembali rata kiri dianggap berada di luar fungsi.",
          codeExample: `def sapa(nama):
    return f"Halo {nama}"  # Di dalam fungsi

print(sapa("Rudi"))        # Di luar fungsi`,
        },
      ],
      keyTakeaways: [
        "Indentasi di Python bersifat wajib dan menentukan struktur blok kode.",
        "`return` mengembalikan nilai hasil fungsi ke pemanggilnya.",
      ],
    },
    quiz: [
      {
        id: "q-21-1",
        question: "Apa fungsi utama indentasi (spasi menjorok) di Python?",
        options: [
          "Hanya sebagai hiasan agar kode rapi",
          "Menentukan baris kode mana yang termasuk ke dalam blok `def`, `if`, atau `for`",
          "Mempercepat koneksi internet",
        ],
        correctIndex: 1,
        explanation: "Python memakai indentasi untuk mendefinisikan cakupan blok kode.",
      },
    ],
  },
  "2-2-list-tuple-dict-set": {
    readingMaterial: {
      summary:
        "Python menyediakan 4 struktur data inti: List (berurutan, bisa diubah), Tuple (tetap), Dictionary (kunci-nilai), dan Set (unik tanpa duplikat).",
      sections: [
        {
          heading: "Memilih Struktur Data yang Tepat",
          body: "Gunakan `list` `[1, 2, 3]` untuk daftar berurutan, `dict` `{'nama': 'Adi'}` untuk pencarian berdasarkan kunci, dan `set` `{'ai', 'python'}` untuk membuang data duplikat secara otomatis.",
        },
      ],
      keyTakeaways: [
        "`set()` otomatis menghilangkan nilai duplikat.",
        "`dict.get(kunci)` lebih aman daripada `dict[kunci]` karena tidak crash jika kunci tidak ada.",
      ],
    },
    quiz: [
      {
        id: "q-22-1",
        question: "Berapa panjang `len(set(['a', 'b', 'a', 'c']))`?",
        options: ["4", "3", "2"],
        correctIndex: 1,
        explanation: "Set menghapus duplikat `'a'`, sehingga hanya tersisa 3 elemen unik: `'a', 'b', 'c'`.",
      },
    ],
  },
  "2-3-boss-budget-analyzer": {
    readingMaterial: {
      summary:
        "Menggabungkan fungsi, perulangan, dan dictionary memungkinkan kita mengolah kumpulan catatan transaksi layaknya aplikasi keuangan mini.",
      sections: [
        {
          heading: "Pola Grouping dengan Dictionary",
          body: "Kita bisa menggunakan `hasil[kat] = hasil.get(kat, 0) + jumlah` untuk menjumlahkan nilai per kategori secara aman tanpa error `KeyError`.",
        },
      ],
      keyTakeaways: [
        "`hasil.get(kat, 0)` mengembalikan `0` jika kategori belum pernah tercatat.",
        "Memecah logika ke dalam fungsi membuat kode mudah diuji dan digunakan ulang.",
      ],
    },
    quiz: [
      {
        id: "q-23-1",
        question: "Apa nilai yang dikembalikan `d.get('makan', 0)` jika kunci `'makan'` belum ada di dictionary `d`?",
        options: ["Error KeyError", "0", "None"],
        correctIndex: 1,
        explanation: "Argumen kedua pada `.get(kunci, default)` menjadi nilai balik jika kunci belum ada.",
      },
    ],
  },
  "3-1-sorting-searching-arena": {
    readingMaterial: {
      summary:
        "Algoritma yang efisien bisa memangkas waktu pencarian 1 juta data dari jutaan langkah menjadi hanya ~20 langkah!",
      sections: [
        {
          heading: "Linear Search vs Binary Search",
          body: "Linear Search mengecek data satu per satu ($O(n)$). Binary Search membelah data yang sudah terurut menjadi dua bagian di setiap langkah ($O(\\log n)$), jauh lebih cepat untuk data besar.",
        },
      ],
      keyTakeaways: [
        "Binary Search hanya bekerja jika data sudah terurut.",
        "Setiap langkah Binary Search membuang separuh area pencarian.",
      ],
    },
    quiz: [
      {
        id: "q-31-1",
        question: "Apa syarat wajib agar algoritma Binary Search dapat bekerja dengan benar?",
        options: [
          "Data harus berupa huruf saja",
          "Data dalam list harus sudah dalam keadaan terurut",
          "Jumlah data harus genap",
        ],
        correctIndex: 1,
        explanation: "Binary Search membandingkan nilai tengah; ini hanya valid jika data sudah terurut.",
      },
    ],
  },
  "3-2-stack-rekursi-memoization": {
    readingMaterial: {
      summary:
        "Rekursi terjadi saat fungsi memanggil dirinya sendiri. Agar tidak berputar selamanya, wajib ada Base Case, dan Memoization mencegah perhitungan ulang.",
      sections: [
        {
          heading: "Call Stack & Memoization",
          body: "Setiap pemanggilan fungsi ditumpuk di Call Stack. Pada Fibonacci rekursif biasa, cabang yang sama dihitung jutaan kali. Dengan menyimpan hasil di dictionary `memo`, kompleksitas turun drastis menjadi linear!",
        },
      ],
      keyTakeaways: [
        "Setiap fungsi rekursif wajib memiliki kondisi berhenti (*Base Case*).",
        "Memoization menyimpan hasil sub-masalah agar tidak dihitung berulang kali.",
      ],
    },
    quiz: [
      {
        id: "q-32-1",
        question: "Apa tujuan utama teknik Memoization pada fungsi rekursif?",
        options: [
          "Menyimpan hasil perhitungan yang sudah pernah dikerjakan agar tidak dihitung ulang",
          "Menghapus memori RAM komputer",
          "Membuat fungsi berjalan tanpa base case",
        ],
        correctIndex: 0,
        explanation: "Memoization (caching) mempercepat rekursi secara drastis dengan menghindari kerja ganda.",
      },
    ],
  },
  "3-3-boss-graph-bfs-dfs": {
    readingMaterial: {
      summary:
        "Graph memodelkan jaringan hubungan antar titik (node), seperti peta jalan atau jaringan saraf tiruan.",
      sections: [
        {
          heading: "BFS vs DFS",
          body: "BFS (*Breadth-First Search*) memakai antrean (`deque`) dan menjelajah lapis demi lapis sehingga dijamin menemukan jalur terpendek pada graf tanpa bobot. DFS menelusuri satu cabang sedalam mungkin terlebih dahulu.",
        },
      ],
      keyTakeaways: [
        "BFS menggunakan struktur antrean FIFO (`collections.deque`).",
        "Himpunan `visited` wajib dipakai agar tidak berputar di siklus graf yang sama.",
      ],
    },
    quiz: [
      {
        id: "q-33-1",
        question: "Struktur data apa yang digunakan algoritma BFS untuk menyimpan antrean node yang akan dikunjungi?",
        options: ["Queue (FIFO) / deque", "Set acak", "String"],
        correctIndex: 0,
        explanation: "BFS memproses node berdasarkan urutan kedatangan (First-In, First-Out).",
      },
    ],
  },
};

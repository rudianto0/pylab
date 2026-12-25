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
          body: "Algoritma adalah daftar langkah-langkah yang jelas dan berurutan untuk menyelesaikan suatu masalah. Dalam pemrograman, urutan eksekusi dari baris pertama ke baris berikutnya disebut Sequence.",
        },
        {
          heading: "Mengapa Urutan Sangat Penting?",
          body: "Jika kamu menyuruh robot 'tuang air' sebelum 'ambil gelas', air akan tumpah. Di Python, satu baris yang tertukar dapat mengubah hasil akhir secara total.",
          codeExample: `# Urutan eksekusi: baris 1 -> 2 -> 3
drone.maju()
drone.belok_kanan()
drone.maju()`,
        },
      ],
      keyTakeaways: [
        "Algoritma adalah urutan langkah logis dan literal.",
        "Komputer selalu mengeksekusi baris dari atas ke bawah.",
        "Urutan perintah yang salah menghasilkan output yang salah meski perintahnya sama.",
      ],
    },
    quiz: [
      {
        id: "q-01-1",
        question: "Bagaimana komputer membaca dan menjalankan instruksi program secara default?",
        options: [
          "Secara acak sesuai konteks kalimat",
          "Berurutan dari atas ke bawah (Sequence)",
          "Dari baris paling pendek ke paling panjang",
        ],
        correctIndex: 1,
        explanation: "Komputer mengeksekusi perintah secara sekuensial dari atas ke bawah.",
      },
      {
        id: "q-01-2",
        question: "Drone di (0,0) menghadap kanan. Jika menjalankan `maju()`, `belok_kanan()`, `maju()`, di mana posisinya?",
        options: ["(1, 0)", "(1, 1)", "(0, 1)"],
        correctIndex: 1,
        explanation: "Maju pertama → (1,0), belok kanan menghadap bawah (+Y), maju kedua → (1,1).",
      },
    ],
  },
  "0-2-pengenalan-pola": {
    readingMaterial: {
      summary:
        "Daripada menulis perintah identik berulang-ulang, programmer mengenali pola berulang lalu membungkusnya ke dalam perulangan (Loop).",
      sections: [
        {
          heading: "Pattern Recognition & Abstraksi",
          body: "Saat melihat `maju()` berulang 4 kali, kita mengabstraksinya menjadi satu blok `Ulangi 4x`. Kode menjadi lebih ringkas, mudah dibaca, dan lebih kecil risiko salah ketik.",
          codeExample: `# Ringkas dengan pola berulang:
for _ in range(4):
    drone.maju()`,
        },
      ],
      keyTakeaways: [
        "Pengenalan pola memangkas duplikasi langkah.",
        "`for _ in range(n):` mengulang blok di dalamnya tepat `n` kali.",
      ],
    },
    quiz: [
      {
        id: "q-02-1",
        question: "Manfaat utama mengenali pola berulang dalam algoritma adalah...",
        options: [
          "Agar komputer bekerja lebih lambat namun teliti",
          "Agar kode lebih ringkas, mudah dirawat, dan minim duplikasi",
          "Agar kita tidak perlu menentukan tujuan akhir",
        ],
        correctIndex: 1,
        explanation: "Pola berulang memungkinkan abstraksi menggunakan loop.",
      },
      {
        id: "q-02-2",
        question: "Berapa kali perintah di dalam `for _ in range(5):` dijalankan?",
        options: ["4 kali", "5 kali", "6 kali"],
        correctIndex: 1,
        explanation: "`range(5)` menghasilkan 5 iterasi (0, 1, 2, 3, 4).",
      },
    ],
  },
  "0-3-operator-perbandingan": {
    readingMaterial: {
      summary:
        "Operator perbandingan membandingkan dua nilai dan selalu menghasilkan nilai Boolean (`True` atau `False`).",
      sections: [
        {
          heading: "6 Operator Perbandingan Wajib",
          body: "Gunakan `==` (sama dengan — dua tanda sama dengan!), `!=` (tidak sama dengan), `<`, `>`, `<=`, dan `>=`. Jangan tertukar antara `=` (simpan ke variabel) dan `==` (bandingkan nilai).",
          codeExample: `skor = 82
print(skor >= 75)   # True
print(skor == 100)  # False
print(skor != 0)    # True`,
        },
      ],
      keyTakeaways: [
        "Hasil perbandingan selalu bertipe Boolean: `True` atau `False`.",
        "`=` untuk assignment; `==` untuk perbandingan kesetaraan.",
      ],
    },
    quiz: [
      {
        id: "q-03-1",
        question: "Apa hasil ekspresi `15 != 15` di Python?",
        options: ["True", "False", "15"],
        correctIndex: 1,
        explanation: "`!=` artinya 'tidak sama dengan'. Karena 15 sama dengan 15, hasilnya `False`.",
      },
      {
        id: "q-03-2",
        question: "Operator mana yang benar untuk mengecek apakah variabel `x` bernilai sama dengan 10?",
        options: ["x = 10", "x == 10", "x equals 10"],
        correctIndex: 1,
        explanation: "`==` membandingkan nilai, sedangkan `=` menyimpan nilai ke variabel.",
      },
    ],
  },
  "0-4-gerbang-logika-boolean": {
    readingMaterial: {
      summary:
        "Operator logika (`and`, `or`, `not`) menggabungkan beberapa ekspresi Boolean menjadi aturan keputusan yang presisi.",
      sections: [
        {
          heading: "Tabel Kebenaran & Prioritas",
          body: "`and` bernilai `True` hanya jika SEMUA sisi `True`. `or` bernilai `True` jika MINIMAL SATU sisi `True`. `not` membalikkan nilai. Gunakan tanda kurung `()` agar urutan evaluasi tidak membingungkan.",
          codeExample: `akses = (punya_kartu and pin_benar) or adalah_admin
alarm_mati = not bahaya`,
        },
      ],
      keyTakeaways: [
        "`and` menuntut semua kondisi terpenuhi.",
        "`or` cukup salah satu kondisi terpenuhi.",
        "Gunakan tanda kurung saat mencampur `and` dan `or`.",
      ],
    },
    quiz: [
      {
        id: "q-04-1",
        question: "Apa hasil dari `(True and False) or True`?",
        options: ["True", "False", "Error"],
        correctIndex: 0,
        explanation: "`True and False` menghasilkan `False`, lalu `False or True` menghasilkan `True`.",
      },
      {
        id: "q-04-2",
        question: "Jika `bahaya = True`, apa nilai `not bahaya`?",
        options: ["True", "False", "None"],
        correctIndex: 1,
        explanation: "Operator `not` membalik nilai Boolean `True` menjadi `False`.",
      },
    ],
  },
  "0-5-boss-kurir-otonom": {
    readingMaterial: {
      summary:
        "Dekomposisi memecah masalah besar menjadi sub-masalah kecil yang lebih mudah diuji dan digabungkan kembali.",
      sections: [
        {
          heading: "Strategi Memecah Labirin",
          body: "Alih-alih memikirkan seluruh rute sekaligus, pecah menjadi segmen lurus → belok → segmen lurus berikutnya. Di setiap proyek software maupun AI, masalah besar selalu dipecah jadi komponen kecil.",
        },
      ],
      keyTakeaways: [
        "Dekomposisi mengurangi beban kognitif pada masalah kompleks.",
        "Gabungkan urutan, belokan, dan pengulangan untuk menyelesaikan Boss Labirin.",
      ],
    },
    quiz: [
      {
        id: "q-05-1",
        question: "Mengapa dekomposisi penting sebelum mulai menulis program besar?",
        options: [
          "Memudahkan penyelesaian dan pengujian tiap bagian kecil secara terpisah",
          "Agar program tidak membutuhkan input",
          "Agar semua kode berada di satu baris",
        ],
        correctIndex: 0,
        explanation: "Sub-masalah kecil jauh lebih mudah dirancang, dites, dan di-debug.",
      },
    ],
  },
  "1-1-variabel-dan-aritmetika": {
    readingMaterial: {
      summary:
        "Variabel menyimpan nilai di memori. Selain `+`, `-`, `*`, `/`, Python punya operator penting `//` (pembagian bulat), `%` (modulo/sisa bagi), dan `**` (pangkat).",
      sections: [
        {
          heading: "Assignment & Operator Pembagian",
          body: "`/` selalu menghasilkan desimal (`float`). `//` membulatkan ke bawah menjadi bilangan bulat (`int`), dan `%` mengambil sisanya — sangat berguna untuk menentukan genap/ganjil dan membagi batch dataset.",
          codeExample: `print(10 / 3)   # 3.3333...
print(10 // 3)  # 3
print(10 % 3)   # 1
print(2 ** 4)   # 16`,
        },
      ],
      keyTakeaways: [
        "`x = x + 5` memperbarui isi variabel `x` berdasarkan nilai lamanya.",
        "`//` adalah hasil bagi bulat; `%` adalah sisa bagi.",
      ],
    },
    quiz: [
      {
        id: "q-11-1",
        question: "Berapa hasil dari `100 // 32` dan `100 % 32` secara berurutan?",
        options: ["3 dan 4", "3.125 dan 4", "4 dan 3"],
        correctIndex: 0,
        explanation: "32 × 3 = 96, sehingga hasil bagi bulatnya `3` dan sisanya `100 - 96 = 4`.",
      },
      {
        id: "q-11-2",
        question: "Jika `energi = 100`, lalu `energi = energi - 35`, nilai `energi` sekarang adalah...",
        options: ["35", "65", "135"],
        correctIndex: 1,
        explanation: "Nilai kanan dievaluasi dulu (`100 - 35 = 65`), lalu disimpan kembali ke `energi`.",
      },
    ],
  },
  "1-2-flowchart-builder": {
    readingMaterial: {
      summary:
        "Flowchart memvisualisasikan jalur keputusan program menggunakan simbol standar sebelum kita mengetik kode Python.",
      sections: [
        {
          heading: "Dari Simbol ke Kode Python",
          body: "Oval = Start/End, Persegi panjang = Proses, dan Belah ketupat = Decision (`if/else`). Selalu periksa kedua cabang Ya dan Tidak agar tidak ada kasus yang terlewat.",
          codeExample: `if total >= 100000:
    diskon = 15000
else:
    diskon = 0`,
        },
      ],
      keyTakeaways: [
        "Belah ketupat pada Flowchart diterjemahkan menjadi `if / else`.",
        "Uji flowchart dengan nilai batas (misal tepat 100000 dan 99999).",
      ],
    },
    quiz: [
      {
        id: "q-12-1",
        question: "Simbol belah ketupat pada flowchart berpadanan dengan sintaks Python apa?",
        options: ["print()", "if / else", "for"],
        correctIndex: 1,
        explanation: "Belah ketupat menyatakan percabangan kondisi Ya/Tidak.",
      },
      {
        id: "q-12-2",
        question: "Jika `total = 100000` dan syaratnya `if total >= 100000:`, apakah cabang `diskon = 15000` dijalankan?",
        options: ["Ya, karena >= mencakup sama dengan", "Tidak, harus lebih dari 100000", "Error"],
        correctIndex: 0,
        explanation: "Operator `>=` bernilai True saat kiri lebih besar ATAU sama dengan kanan.",
      },
    ],
  },
  "1-3-percabangan-keputusan": {
    readingMaterial: {
      summary:
        "Urutan cabang `if / elif / else` sangat menentukan kebenaran program karena Python berhenti di kondisi pertama yang bernilai `True`.",
      sections: [
        {
          heading: "Kesalahan Klasik: Kondisi Umum di Atas",
          body: "Jika kamu menulis `if nilai >= 75:` sebelum `elif nilai >= 90:`, maka angka 92 langsung masuk cabang pertama (`>= 75`) dan tidak pernah mencapai `>= 90`!",
          codeExample: `# Urutan BENAR: spesifik/ketat dulu
if nilai >= 90:
    grade = "A"
elif nilai >= 75:
    grade = "B"
else:
    grade = "C"`,
        },
      ],
      keyTakeaways: [
        "Urutkan syarat dari yang paling ketat/tinggi ke yang lebih longgar.",
        "Maksimal hanya 1 cabang dalam satu blok `if/elif/else` yang dieksekusi.",
      ],
    },
    quiz: [
      {
        id: "q-13-1",
        question: "Pada blok `if / elif / else`, berapa cabang yang dieksekusi untuk satu nilai input?",
        options: [
          "Semua cabang yang True",
          "Hanya cabang pertama yang True (atau `else` jika semua False)",
          "Selalu dua cabang",
        ],
        correctIndex: 1,
        explanation: "Python keluar dari blok begitu menemukan satu kondisi True pertama.",
      },
      {
        id: "q-13-2",
        question: "Jika `if x > 10:` ditaruh di atas `elif x > 50:`, apa output untuk `x = 80`?",
        options: ["Masuk cabang `x > 50`", "Masuk cabang `x > 10`", "Masuk kedua cabang"],
        correctIndex: 1,
        explanation: "80 > 10 sudah True, sehingga cabang `elif x > 50` tidak pernah dicek.",
      },
    ],
  },
  "1-4-loop-for-dan-while": {
    readingMaterial: {
      summary:
        "`for` mengulang sebanyak koleksi/rentang yang diketahui. `while` terus mengulang selama suatu kondisi masih `True` — karena itu wajib ada perubahan kondisi agar tidak terjadi *infinite loop*.",
      sections: [
        {
          heading: "Syarat Berhenti pada `while`",
          body: "Setiap loop `while` harus memperbarui variabel kondisi di dalam badannya sehingga suatu saat kondisi menjadi `False`.",
          codeExample: `daya = 100
while daya > 10:
    daya = daya // 2  # Mendekatkan kondisi ke False`,
        },
      ],
      keyTakeaways: [
        "Gunakan `for` untuk jumlah iterasi pasti; `while` untuk kondisi dinamis.",
        "Lupa memperbarui variabel kondisi di `while` menyebabkan *infinite loop*.",
      ],
    },
    quiz: [
      {
        id: "q-14-1",
        question: "Apa penyebab paling umum terjadinya *infinite loop* pada `while`?",
        options: [
          "Variabel kondisi tidak pernah berubah menuju kondisi berhenti (False)",
          "Menggunakan operator `//`",
          "Menulis `print()` di luar loop",
        ],
        correctIndex: 0,
        explanation: "Jika kondisi selalu True di setiap iterasi, loop tidak akan pernah berhenti.",
      },
      {
        id: "q-14-2",
        question: "Mulai dari `daya = 100`, setelah berapa kali `daya = daya // 2` nilai `daya` menjadi `<= 10`?",
        options: ["3 kali", "4 kali", "5 kali"],
        correctIndex: 1,
        explanation: "100 → 50 (1) → 25 (2) → 12 (3) → 6 (4).",
      },
    ],
  },
  "1-5-boss-nested-loop-akumulator": {
    readingMaterial: {
      summary:
        "Empat pola wajib pemula: Counter (hitung), Accumulator (jumlahkan), Min/Max Finder, dan Nested Loop untuk membaca data 2D (baris × kolom).",
      sections: [
        {
          heading: "Akumulator & Nested Loop",
          body: "Selalu inisialisasi `total = 0` di LUAR loop agar tidak ter-reset. Untuk matriks 2D, loop luar memilih baris dan loop dalam memilih setiap elemen di baris tersebut.",
          codeExample: `total = 0
for baris in [[1, 2], [3, 4]]:
    for sel in baris:
        total += sel  # Hasil: 10`,
        },
      ],
      keyTakeaways: [
        "Inisialisasi akumulator wajib di luar loop.",
        "Inisialisasi `maksimum` terbaik memakai elemen pertama (`data[0]`), bukan `0` (aman untuk angka negatif!).",
      ],
    },
    quiz: [
      {
        id: "q-15-1",
        question: "Mengapa menginisialisasi `maksimum = data[0]` lebih baik daripada `maksimum = 0`?",
        options: [
          "Agar tetap benar jika semua angka di `data` bernilai negatif",
          "Agar loop menjadi 10x lebih cepat",
          "Karena Python melarang angka 0",
        ],
        correctIndex: 0,
        explanation: "Jika data berisi `[-5, -2, -9]`, `maksimum = 0` akan salah mengembalikan `0`.",
      },
      {
        id: "q-15-2",
        question: "Jika `grid` berukuran 3 baris × 4 kolom, berapa kali badan loop terdalam dijalankan?",
        options: ["7 kali", "12 kali", "3 kali"],
        correctIndex: 1,
        explanation: "Nested loop mengeksekusi `3 × 4 = 12` iterasi.",
      },
    ],
  },
  "2-1-code-puzzle-fungsi": {
    readingMaterial: {
      summary:
        "Python memakai indentasi (4 spasi) untuk menandai blok fungsi `def`, dan kata kunci `return` untuk mengembalikan hasil keluar dari fungsi.",
      sections: [
        {
          heading: "`print()` vs `return`",
          body: "`print()` hanya mencetak ke layar dan mengembalikan `None`. `return` menyerahkan nilai hasil ke pemanggil sehingga bisa disimpan ke variabel atau diuji dengan `assert`.",
          codeExample: `def sapa(nama):
    return f"Halo {nama}"

teks = sapa("Rudi")  # tersimpan di variabel teks`,
        },
      ],
      keyTakeaways: [
        "Indentasi wajib konsisten (4 spasi) di dalam `def`, `if`, dan `for`.",
        "Selalu gunakan `return` jika hasil fungsi akan dipakai kembali.",
      ],
    },
    quiz: [
      {
        id: "q-21-1",
        question: "Apa yang dikembalikan sebuah fungsi Python jika di dalamnya tidak ada perintah `return`?",
        options: ["0", "False", "None"],
        correctIndex: 2,
        explanation: "Secara default fungsi tanpa `return` mengembalikan `None`.",
      },
      {
        id: "q-21-2",
        question: "Baris kode yang berada rata kiri (indentasi 0) tepat setelah blok `def` dianggap...",
        options: [
          "Masih di dalam fungsi",
          "Sudah di luar fungsi",
          "Sebagai komentar",
        ],
        correctIndex: 1,
        explanation: "Kembalinya indentasi ke 0 menandakan berakhirnya blok fungsi.",
      },
    ],
  },
  "2-2-string-dan-data-cleaning-awal": {
    readingMaterial: {
      summary:
        "String di Python bersifat *immutable* — method seperti `.strip()`, `.lower()`, dan `.replace()` selalu mengembalikan string baru.",
      sections: [
        {
          heading: "Merangkai Method (*Method Chaining*)",
          body: "Kamu dapat membersihkan teks berantakan dalam satu baris terbaca: `teks.strip().lower()`. Untuk memecah teks CSV sederhana menjadi list, gunakan `.split(',')`.",
          codeExample: `email = "  User@Site.COM  ".strip().lower()
tags = "ai,python,data".split(",")`,
        },
      ],
      keyTakeaways: [
        "String tidak berubah di tempat; simpan hasil method ke variabel baru.",
        "`.split(',')` mengubah string terpisah koma menjadi `list`.",
      ],
    },
    quiz: [
      {
        id: "q-22-1",
        question: "Apa output dari `'  Halo Dunia  '.strip().lower()`?",
        options: ["'  halo dunia  '", "'halo dunia'", "'HALODUNIA'"],
        correctIndex: 1,
        explanation: "`.strip()` membuang spasi di awal/akhir, lalu `.lower()` mengubah huruf menjadi kecil.",
      },
      {
        id: "q-22-2",
        question: "Tipe data apa yang dikembalikan oleh `'a,b,c'.split(',')`?",
        options: ["string", "list", "dictionary"],
        correctIndex: 1,
        explanation: "`.split()` selalu mengembalikan `list` berisi potongan string.",
      },
    ],
  },
  "2-3-list-tuple-dan-aliasing": {
    readingMaterial: {
      summary:
        "`list` bersifat *mutable* (bisa diubah), sedangkan `tuple` bersifat *immutable*. Menulis `b = a` pada list membuat **alias** ke objek memori yang sama, bukan salinan.",
      sections: [
        {
          heading: "Bahaya Aliasing & Solusi `.copy()`",
          body: "Saat memodifikasi `b.append(...)` tanpa `.copy()`, `a` ikut berubah diam-diam. Ini salah satu sumber bug paling menyebalkan dalam preprocessing data!",
          codeExample: `a = [1, 2, 3]
b = a.copy()  # Salinan independen
b.append(99)  # a tetap [1, 2, 3]!`,
        },
      ],
      keyTakeaways: [
        "Gunakan `.copy()` saat ingin menyalin list tanpa mengubah data asli.",
        "Gunakan `tuple` untuk data tetap seperti dimensi shape `(baris, kolom)`.",
      ],
    },
    quiz: [
      {
        id: "q-23-1",
        question: "Jika `a = [1, 2]`, `b = a`, lalu `b.append(3)`, berapa isi `a`?",
        options: ["[1, 2]", "[1, 2, 3]", "Error"],
        correctIndex: 1,
        explanation: "`b` hanya alias ke list yang sama dengan `a`, sehingga perubahan terlihat di keduanya.",
      },
      {
        id: "q-23-2",
        question: "Bagaimana cara membuat salinan list independen dari `a`?",
        options: ["b = a", "b = a.copy()", "b = (a)"],
        correctIndex: 1,
        explanation: "`.copy()` membuat objek list baru dengan elemen yang sama.",
      },
    ],
  },
  "2-4-dict-set-dan-grouping": {
    readingMaterial: {
      summary:
        "`dict` menyimpan pasangan kunci→nilai untuk akses instan, sedangkan `set` menyimpan elemen unik tanpa duplikat.",
      sections: [
        {
          heading: "Akses Aman dengan `.get()`",
          body: "Mengakses `stok['kamera']` langsung akan meledakkan `KeyError` jika kunci belum ada. Gunakan `stok.get('kamera', 0)` agar program tetap aman.",
        },
      ],
      keyTakeaways: [
        "`set()` otomatis membuang duplikat.",
        "`.get(kunci, default)` mencegah `KeyError` saat kunci belum tersedia.",
      ],
    },
    quiz: [
      {
        id: "q-24-1",
        question: "Apa yang terjadi jika kita memanggil `d.get('x', 0)` pada `d = {'a': 1}`?",
        options: ["Error KeyError", "Mengembalikan 0", "Mengembalikan 1"],
        correctIndex: 1,
        explanation: "Nilai default `0` dikembalikan saat kunci `'x'` tidak ditemukan.",
      },
      {
        id: "q-24-2",
        question: "Struktur data mana yang otomatis menghapus elemen duplikat?",
        options: ["list", "tuple", "set"],
        correctIndex: 2,
        explanation: "`set` hanya menyimpan elemen unik.",
      },
    ],
  },
  "2-5-boss-error-handling-budget": {
    readingMaterial: {
      summary:
        "Di dunia nyata, data selalu mengandung nilai rusak atau format tidak terduga. `try / except` menangkap error spesifik sehingga pipeline tetap berjalan dengan aman.",
      sections: [
        {
          heading: "Tangkap Error Spesifik (Jangan Asal `except:`)",
          body: "Menangkap `ValueError` saat mengonversi teks ke `int` memastikan kita hanya melewati data yang gagal di-parse, bukan menyembunyikan bug lain.",
          codeExample: `try:
    nilai = int(raw_val)
except ValueError:
    continue  # Lewati baris rusak`,
        },
      ],
      keyTakeaways: [
        "Gunakan `except ValueError:` (spesifik), hindari `except:` kosong.",
        "Pola `hasil[k] = hasil.get(k, 0) + v` adalah dasar agregasi/grouping.",
      ],
    },
    quiz: [
      {
        id: "q-25-1",
        question: "Exception apa yang muncul saat menjalankan `int('RUSAK')` di Python?",
        options: ["KeyError", "ValueError", "ZeroDivisionError"],
        correctIndex: 1,
        explanation: "Teks yang tidak merepresentasikan angka memicu `ValueError`.",
      },
      {
        id: "q-25-2",
        question: "Apa fungsi perintah `continue` di dalam loop `for`?",
        options: [
          "Menghentikan seluruh loop",
          "Melewati sisa baris iterasi saat ini dan lanjut ke item berikutnya",
          "Mengulang dari baris pertama file",
        ],
        correctIndex: 1,
        explanation: "`continue` melompat ke iterasi berikutnya tanpa mematikan loop.",
      },
    ],
  },
  "3-1-big-o-dan-binary-search": {
    readingMaterial: {
      summary:
        "Big-O mengukur bagaimana jumlah langkah algoritma tumbuh saat ukuran data `n` membesar. Binary Search memangkas pencarian terurut menjadi $O(\\log n)$.",
      sections: [
        {
          heading: "Perbandingan Skala Nyata",
          body: "Untuk `n = 1.000.000`, Linear Search butuh hingga 1.000.000 langkah. Binary Search hanya butuh maksimal ~20 langkah karena setiap iterasi membuang separuh ruang pencarian.",
        },
      ],
      keyTakeaways: [
        "Syarat mutlak Binary Search: data harus sudah terurut.",
        "Gunakan `//` (integer division) untuk menghitung indeks tengah.",
      ],
    },
    quiz: [
      {
        id: "q-31-1",
        question: "Syarat wajib agar Binary Search menghasilkan jawaban yang benar adalah...",
        options: [
          "Data sudah terurut",
          "Semua data bernilai positif",
          "Ukuran data harus kelipatan 10",
        ],
        correctIndex: 0,
        explanation: "Membuang separuh data hanya valid jika urutan elemen terjamin.",
      },
      {
        id: "q-31-2",
        question: "Berapa kompleksitas waktu Binary Search?",
        options: ["O(1)", "O(log n)", "O(n^2)"],
        correctIndex: 1,
        explanation: "Ruang pencarian dibagi 2 setiap langkah → logaritmik.",
      },
    ],
  },
  "3-2-hash-lookup-vs-list": {
    readingMaterial: {
      summary:
        "Mencari `x in my_list` memeriksa elemen satu per satu ($O(n)$). Mencari `x in my_set` memakai fungsi hash sehingga hampir instan ($O(1)$).",
      sections: [
        {
          heading: "Menghindari Nested Loop Lambat",
          body: "Mencari elemen yang sama di dua list dengan 2 loop `for` bersarang membutuhkan $O(n \\times m)$ langkah. Mengubahnya ke `set` memangkasnya menjadi $O(n + m)$.",
        },
      ],
      keyTakeaways: [
        "Gunakan `set`/`dict` untuk lookup keanggotaan berulang.",
        "`set(a) & set(b)` mencari irisan dua himpunan secara cepat.",
      ],
    },
    quiz: [
      {
        id: "q-32-1",
        question: "Berapa rata-rata kompleksitas waktu pengecekan `x in my_set`?",
        options: ["O(1)", "O(n)", "O(n log n)"],
        correctIndex: 0,
        explanation: "Hash table langsung melompat ke alamat bucket elemen.",
      },
      {
        id: "q-32-2",
        question: "Di bidang NLP, struktur data apa yang umum dipakai memetakan kata → ID integer secara instan?",
        options: ["dict (Hash Map)", "Nested list", "String panjang"],
        correctIndex: 0,
        explanation: "Dictionary vocabulary memberikan lookup $O(1)$ per kata.",
      },
    ],
  },
  "3-3-rekursi-call-stack-memo": {
    readingMaterial: {
      summary:
        "Rekursi memecah masalah ke versi lebih kecil dari dirinya sendiri hingga menyentuh *Base Case*. Memoization menyimpan hasil agar cabang yang sama tidak dihitung berulang kali.",
      sections: [
        {
          heading: "Dari Lambat Eksponensial ke Linear",
          body: "Fibonacci rekursif biasa untuk `n = 35` memicu puluhan juta panggilan berulang. Dengan dictionary `memo`, setiap nilai `fib(k)` hanya dihitung tepat 1 kali!",
        },
      ],
      keyTakeaways: [
        "Tanpa Base Case, rekursi berakhir dengan `RecursionError` (Stack Overflow).",
        "Memoization (caching) adalah dasar konsep Dynamic Programming.",
      ],
    },
    quiz: [
      {
        id: "q-33-1",
        question: "Apa yang terjadi jika fungsi rekursif tidak memiliki Base Case?",
        options: [
          "Berjalan terus hingga memicu RecursionError",
          "Otomatis mengembalikan 0",
          "Berubah menjadi for loop",
        ],
        correctIndex: 0,
        explanation: "Call Stack akan penuh dan Python menghentikan program dengan `RecursionError`.",
      },
      {
        id: "q-33-2",
        question: "Apa fungsi utama dictionary `memo` pada `fib_memo`?",
        options: [
          "Menyimpan hasil sub-masalah yang sudah dihitung agar bisa dipakai ulang",
          "Mengurutkan hasil Fibonacci",
          "Menghapus bilangan ganjil",
        ],
        correctIndex: 0,
        explanation: "Lookup `n in memo` menghemat jutaan perhitungan redundan.",
      },
    ],
  },
  "3-4-boss-graph-bfs-dfs": {
    readingMaterial: {
      summary:
        "Graph terdiri dari Node dan Edge. BFS memakai antrean (`deque`) untuk menjelajah lapis demi lapis; ini juga menjadi intuisi penting untuk Tree dan Computational Graph (DAG) di Deep Learning.",
      sections: [
        {
          heading: "Mengapa `visited` Wajib Ada?",
          body: "Pada graf yang memiliki siklus (`A -> B -> A`), tanpa himpunan `visited`, BFS akan berputar selamanya mengunjungi node yang sama berulang-ulang.",
        },
      ],
      keyTakeaways: [
        "BFS menjamin jalur terpendek pada graf tak berbobot.",
        "Selalu tandai node sebagai `visited` saat dimasukkan ke antrean.",
      ],
    },
    quiz: [
      {
        id: "q-34-1",
        question: "Struktur data antrean FIFO yang efisien di Python untuk BFS adalah...",
        options: ["collections.deque", "dict", "set"],
        correctIndex: 0,
        explanation: "`deque.popleft()` berjalan dalam $O(1)$.",
      },
      {
        id: "q-34-2",
        question: "Apa risiko jika tidak memakai `visited` pada traversal graf yang punya siklus?",
        options: [
          "Terjebak dalam perulangan tak terbatas",
          "Graf otomatis terurut",
          "Jarak menjadi nol",
        ],
        correctIndex: 0,
        explanation: "Node akan terus dimasukkan ulang ke antrean tanpa henti.",
      },
    ],
  },
};

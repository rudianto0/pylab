# Curriculum — Fase 1: Algoritma Dasar & Flowchart

- **Target:** Pengguna yang sudah paham logika dasar dari Fase 0.
- **Mode Utama:** Logic Block Playground + Flowchart Builder + Trace & Memory Visualizer + **Live Python Preview** (hanya dilihat, belum wajib mengetik).
- **Tujuan Akhir Fase:** Menguasai konsep fundamental seluruh bahasa pemrograman: variabel, input/output, percabangan, perulangan, dan mampu melakukan *tracing* alur algoritma secara mandiri.

---

## Daftar Modul & Eksperimen Interaktif

### Modul 1.1 — Variabel & Tipe Data Dasar
- **Analogi:** Loker penyimpanan berlabel di laboratorium (label = nama variabel, isi = nilai, jenis loker = tipe data: Angka Bulat, Angka Desimal, Teks, Benar/Salah).
- **Materi:** Membuat variabel, mengubah nilai variabel (*reassignment*), operasi aritmetika dasar (`+`, `-`, `*`, `/`, pembagian bulat, sisa bagi/modulo).
- **Lab Interaktif:** *Memory Locker Visualizer* — saat blok `skor = 10` lalu `skor = skor + 5` dijalankan step-by-step, pengguna melihat isi loker berubah secara langsung.

### Modul 1.2 — Input, Proses, Output & Flowchart Dasar
- **Analogi:** Mesin kasir atau kalkulator (masukkan data → olah → tampilkan hasil).
- **Materi:** Simbol standar flowchart (`Start/End`, `Input/Output`, `Process`, `Decision`) dan cara membaca alur panah.
- **Lab Interaktif:** *Flowchart Builder* — merangkai flowchart kalkulator diskon belanja dan mensimulasikannya dengan berbagai input angka.

### Modul 1.3 — Percabangan Keputusan (`IF`, `ELIF`, `ELSE`)
- **Analogi:** Sistem lampu lalu lintas atau penentuan kategori nilai ujian.
- **Materi:** Kondisi tunggal, dua cabang, multi-cabang (`elif`), percabangan bersarang (*nested if*), dan urutan pengecekan kondisi yang benar.
- **Lab Interaktif:** *Smart Sorting Conveyor* — menyusun blok/flowchart untuk menyortir paket lab berdasarkan berat dan kategori suhu.

### Modul 1.4 — Perulangan Terhitung (`FOR Loop`)
- **Analogi:** Mengecek satu per satu rak buku dari rak 1 sampai rak 10.
- **Materi:** Konsep iterasi, variabel pencacah (*counter*), rentang angka (*range*).
- **Lab Interaktif:** *Loop Stepper* — menjalankan perulangan dengan *speed slider* sambil melihat variabel `i` bertambah dan kotak hasil terisi satu per satu.

### Modul 1.5 — Perulangan Bersyarat (`WHILE Loop`) & Bahaya *Infinite Loop*
- **Analogi:** Mengisi gelas air *selama* gelas belum penuh.
- **Materi:** Kapan memakai `while` vs `for`, syarat berhenti (*termination condition*), dan cara mencegah perulangan tak terbatas.
- **Lab Interaktif:** *Bug Hunter: Infinite Loop Rescue* — menemukan mengapa pompa air virtual tidak pernah berhenti dan memperbaiki kondisi berhentinya.

### Modul 1.6 — Perulangan Bersarang (*Nested Loop*) & Pola Algoritma Klasik
- **Analogi:** Mengisi kursi bioskop (baris demi baris, lalu kolom demi kolom).
- **Materi:** *Nested loop* (dasar penting untuk matriks/gambar di AI nanti!), serta 4 pola algoritma wajib: **Counter** (menghitung), **Accumulator** (menjumlahkan total), **Min/Max Finder** (mencari nilai terbesar/terkecil), dan **Flag** (penanda ketemu/tidak).
- **Lab Interaktif:** *Grid Painter & Stats Tracker* — mewarnai pola matriks 5x5 dengan nested loop dan membangun algoritma pencari suhu tertinggi dari data sensor.

---

## Boss Challenge Fase 1: *Smart Energy Controller Flowchart & Block*
- **Tantangan:** Merancang algoritma lengkap (variabel + input + loop + percabangan + pola akumulator/max) untuk memantau data konsumsi listrik harian selama 7 hari, menghitung total & rata-rata, mendeteksi hari pemakaian tertinggi, dan menyalakan mode hemat jika melewati ambang batas.
- **Reward:** Badge **Algorithm Architect** + membuka Fase 2.

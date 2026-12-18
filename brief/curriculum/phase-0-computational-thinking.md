# Curriculum — Fase 0: Berpikir Komputasional & Logika Dasar

- **Target:** Pengguna benar-benar awam / non-IT (nol pengalaman coding).
- **Mode Utama:** Logic Block Playground (100% visual, tanpa mengetik kode Python sama sekali).
- **Tujuan Akhir Fase:** Pengguna terbiasa memecah masalah menjadi langkah-langkah logis yang terurut, mengenali pola, dan memahami logika Benar/Salah (Boolean).

---

## Daftar Modul & Eksperimen Interaktif

### Modul 0.1 — Cara Kerja Komputer & Instruksi Berurutan (*Sequence*)
- **Analogi:** Memberi instruksi resep membuat kopi ke robot yang sangat literal (tidak bisa menebak maksud tersirat).
- **Materi:** Apa itu algoritma, mengapa urutan langkah menentukan hasil.
- **Lab Interaktif:** *Drone Grid Navigator* — menyusun blok `Maju`, `Belok Kiri`, `Belok Kanan`, `Ambil Energi` untuk mengantar drone ke titik tujuan tanpa menabrak dinding.

### Modul 0.2 — Dekomposisi Masalah (*Decomposition*)
- **Analogi:** Membersihkan rumah besar dengan membaginya menjadi tugas kecil (kamar, dapur, ruang tamu).
- **Materi:** Memecah masalah besar menjadi sub-tugas yang lebih mudah diselesaikan dan diuji satu per satu.
- **Lab Interaktif:** *Lab Assembly Puzzle* — memecah tugas pengantaran multi-paket menjadi 3 blok sub-misi terpisah lalu menggabungkannya.

### Modul 0.3 — Pengenalan Pola & Abstraksi (*Pattern Recognition & Abstraction*)
- **Analogi:** Mengenali rutinitas berulang dan hanya menyimpan informasi penting (seperti peta MRT yang menyederhanakan peta kota).
- **Materi:** Menemukan langkah yang berulang, menyaring detail tidak relevan.
- **Lab Interaktif:** *Pattern Detector* — menyederhanakan jalur robot 16 langkah menjadi 1 blok pola berulang (`Ulangi 4x`).

### Modul 0.4 — Logika Benar/Salah (*Boolean*) & Perbandingan
- **Analogi:** Saklar lampu (`ON`/`OFF`), syarat masuk wahana (`tinggi >= 120 cm`).
- **Materi:** Nilai `True` dan `False`, operator perbandingan (`==`, `!=`, `<`, `>`, `<=`, `>=`).
- **Lab Interaktif:** *Smart Sensor Gate* — mengatur syarat sensor pintu lab agar hanya terbuka untuk kartu akses yang valid.

### Modul 0.5 — Operator & Gerbang Logika (`AND`, `OR`, `NOT`)
- **Analogi:** Brankas butuh 2 kunci sekaligus (`AND`), pintu terbuka dengan kartu ATAU sidik jari (`OR`), lampu menyala jika TIDAK ada cahaya matahari (`NOT`).
- **Materi:** Kombinasi kondisi Boolean dan tabel kebenaran (*truth table*) secara visual.
- **Lab Interaktif:** *Interactive Logic Circuit* — menyambungkan saklar `True`/`False` ke gerbang `AND`, `OR`, `NOT` untuk menyalakan lampu target; pengguna langsung melihat aliran listrik menyala/padam.

---

## Boss Challenge Fase 0: *Autonomous Lab Courier*
- **Tantangan:** Menyusun blok logika lengkap (urutan + pengenalan pola + sensor kondisi `AND`/`OR`/`NOT`) agar robot kurir dapat menavigasi labirin dinamis, menghindari zona bahaya, dan mengantarkan 3 sampel ke titik tujuan.
- **Reward:** Badge **Logic Initiate** + membuka Fase 1.

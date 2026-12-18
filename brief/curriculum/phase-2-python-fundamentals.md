# Curriculum — Fase 2: Fundamental Python Kuat

- **Target:** Transisi penuh dari blok visual ke menulis kode Python asli dengan percaya diri.
- **Mode Utama:** Hybrid (Blok ↔ Live Python) → Code Puzzle (*Parsons Problem*) → Bug Hunter → Full Python Editor (Pyodide).
- **Tujuan Akhir Fase:** Menguasai sintaks Python, seluruh struktur data bawaan Python, fungsi, modularisasi, dan penanganan error dengan pemahaman mendalam (*bukan sekadar hafal sintaks*).

---

## Daftar Modul & Eksperimen Interaktif

### Modul 2.1 — Transisi Blok ke Sintaks Python & Indentasi
- **Materi:** Aturan penulisan Python, *indentation* (mengapa spasi penting di Python), komentar (`#`), `print()`, `input()`, f-string (`f"Halo {nama}"`), dan konversi tipe data (`int()`, `float()`, `str()`).
- **Lab Interaktif:** *Dual-View Converter & Code Puzzle* — menyusun baris Python yang teracak dengan indentasi yang tepat, lalu mencoba mengetik ulang program singkat pertama.

### Modul 2.2 — Manipulasi Teks (`String`) secara Mendalam
- **Materi:** Indexing & slicing (`teks[0:4]`, indeks negatif), method penting (`.lower()`, `.strip()`, `.split()`, `.join()`, `.replace()`).
- **Lab Interaktif:** *Data Cleaner Mini* — membersihkan teks nama dan email berantakan (spasi berlebih, huruf acak) menjadi format rapi.

### Modul 2.3 — Struktur Data Inti Python: `List` & `Tuple`
- **Analogi:** `List` = daftar belanja yang bisa ditambah/dihapus; `Tuple` = koordinat GPS tetap yang tidak boleh diubah.
- **Materi:** Membuat, indexing, slicing, `.append()`, `.pop()`, iterasi list, *nested list* (matriks 2D), dan perbedaan *mutable* vs *immutable*.
- **Lab Interaktif:** *Visual List Rack* — melihat indeks list bergeser secara visual saat item ditambah/dihapus, lalu menyelesaikan tantangan manipulasi daftar nilai.

### Modul 2.4 — Struktur Data Inti Python: `Dictionary` & `Set`
- **Analogi:** `Dictionary` = kamus/buku kontak (`kunci → nilai`); `Set` = kumpulan stiker unik tanpa duplikat.
- **Materi:** Operasi CRUD `dict`, `.get()`, `.items()`, nested dictionary (struktur mirip JSON), operasi himpunan `set` (`union`, `intersection`, menghilangkan duplikat).
- **Lab Interaktif:** *Inventory & Tag Analyzer* — membangun katalog barang lab dengan dictionary dan mencari kategori unik menggunakan set.

### Modul 2.5 — Fungsi (`def`), Parameter, `return` & *Scope*
- **Analogi:** Mesin pembuat jus (input buah = parameter, proses blender = isi fungsi, segelas jus = `return`).
- **Materi:** Mendefinisikan fungsi, *default parameter*, *keyword arguments*, `*args` & `**kwargs` (penting untuk membaca dokumentasi library ML nanti), perbedaan `print` vs `return`, serta variabel lokal vs global (*scope*).
- **Lab Interaktif:** *Function Refactoring Lab* — mengubah kode panjang yang berulang-ulang menjadi fungsi modular yang rapi dan bisa dipakai ulang.

### Modul 2.6 — Referensi Memori, Copy, & Penanganan Error (`try/except`)
- **Materi:** Mengapa `b = a` pada list membuat keduanya ikut berubah (aliasing vs `.copy()`), membaca pesan error Python, menangani error dengan `try / except / finally`, dan validasi input.
- **Lab Interaktif:** *Bug Hunter: Memory Trap & Safe Calculator* — melacak bug mutasi list menggunakan Memory Visualizer dan membuat program yang tidak crash saat diberi input salah.

### Modul 2.7 — File I/O Virtual, JSON & Modul Standar
- **Materi:** Membaca/menulis file teks & JSON di virtual filesystem browser, menggunakan `import` dan modul bawaan (`math`, `random`, `datetime`, `json`).
- **Lab Interaktif:** *Virtual Log Analyzer* — membaca file log JSON virtual, menghitung ringkasan statistik, dan menyimpan hasilnya ke file laporan baru.

---

## Boss Challenge Fase 2: *Personal Expense & Budget Analyzer (Pure Python)*
- **Tantangan:** Menulis program Python modular lengkap (fungsi + list of dicts + string/date parsing + error handling) untuk mengolah data transaksi harian, mengelompokkan pengeluaran per kategori, mencari pengeluaran terbesar, dan menghasilkan ringkasan laporan.
- **Reward:** Badge **Python Builder** + membuka Fase 3.

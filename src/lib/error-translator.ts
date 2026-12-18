export interface FriendlyError {
  title: string;
  explanation: string;
  line?: number;
  rawError: string;
}

export function translatePythonError(rawError: string): FriendlyError {
  const lineMatch = rawError.match(/File "<exec>", line (\d+)/) || rawError.match(/line (\d+)/);
  const line = lineMatch ? parseInt(lineMatch[1], 10) : undefined;
  const lineInfo = line ? ` di baris ke-${line}` : "";

  if (rawError.includes("TimeoutError") || rawError.includes("infinite loop")) {
    return {
      title: "Perulangan Tidak Berhenti (Infinite Loop)",
      explanation:
        "Program kamu berjalan terlalu lama dan dihentikan otomatis. Cek perulangan `while` atau `for` kamu—pastikan ada kondisi yang membuatnya berhenti.",
      line,
      rawError,
    };
  }

  if (rawError.includes("SyntaxError")) {
    if (rawError.includes("expected ':'")) {
      return {
        title: "Lupa Tanda Titik Dua (:)",
        explanation: `Pada${lineInfo}, Python mengharapkan tanda titik dua \`:\` di akhir perintah \`if\`, \`elif\`, \`else\`, \`for\`, \`while\`, atau \`def\`.`,
        line,
        rawError,
      };
    }
    if (rawError.includes("was never closed") || rawError.includes("EOL while scanning") || rawError.includes("unterminated string")) {
      return {
        title: "Tanda Kutip atau Kurung Belum Ditutup",
        explanation: `Cek kembali${lineInfo}—ada tanda kutip (\`"\` atau \`'\`) atau tanda kurung (\`(\`, \`[\`, \`{\`) yang lupa ditutup.`,
        line,
        rawError,
      };
    }
    return {
      title: "Kesalahan Penulisan Sintaks",
      explanation: `Ada aturan penulisan Python yang kurang tepat${lineInfo}. Periksa tanda kurung, titik dua, atau ejaan kata kunci.`,
      line,
      rawError,
    };
  }

  if (rawError.includes("IndentationError")) {
    return {
      title: "Spasi Menjorok (Indentasi) Belum Rapi",
      explanation: `Baris${lineInfo} perlu digeser ke kanan (tekan Tab atau 4 spasi) atau diratakan posisinya dengan baris di atasnya.`,
      line,
      rawError,
    };
  }

  const nameMatch = rawError.match(/NameError: name '([^']+)' is not defined/);
  if (nameMatch) {
    return {
      title: `Variabel atau Fungsi '${nameMatch[1]}' Belum Dikenal`,
      explanation: `Python tidak menemukan '${nameMatch[1]}'${lineInfo}. Pastikan sudah dibuat sebelum dipakai, dan periksa huruf besar/kecilnya.`,
      line,
      rawError,
    };
  }

  if (rawError.includes("TypeError")) {
    if (rawError.includes("can only concatenate str") || rawError.includes("unsupported operand type")) {
      return {
        title: "Tipe Data Tidak Cocok",
        explanation: `Kamu mencoba menggabungkan atau menghitung tipe data yang berbeda (misalnya teks \`str\` dengan angka \`int\`)${lineInfo}. Ubah dulu dengan \`str(...)\` atau \`int(...)\`, atau pakai f-string \`f"{variabel}"\`.`,
        line,
        rawError,
      };
    }
    return {
      title: "Tipe Data atau Argumen Fungsi Keliru",
      explanation: `Nilai atau jumlah argumen yang diberikan${lineInfo} tidak sesuai dengan yang diharapkan fungsi/operator.`,
      line,
      rawError,
    };
  }

  if (rawError.includes("IndexError")) {
    return {
      title: "Urutan List Melewati Batas",
      explanation: `Indeks yang kamu akses${lineInfo} di luar jumlah item yang ada. Ingat, indeks Python mulai dari \`0\`!`,
      line,
      rawError,
    };
  }

  const keyMatch = rawError.match(/KeyError: (.+)/);
  if (keyMatch) {
    return {
      title: `Kunci ${keyMatch[1]} Tidak Ada di Dictionary`,
      explanation: `Dictionary tidak memiliki kunci ${keyMatch[1]}${lineInfo}. Kamu bisa memakai \`.get()\` agar lebih aman.`,
      line,
      rawError,
    };
  }

  if (rawError.includes("ZeroDivisionError")) {
    return {
      title: "Pembagian dengan Nol",
      explanation: `Terjadi pembagian angka dengan \`0\`${lineInfo}. Pastikan penyebut tidak bernilai nol.`,
      line,
      rawError,
    };
  }

  if (rawError.includes("ValueError")) {
    if (rawError.includes("shapes") && rawError.includes("not aligned")) {
      return {
        title: "Ukuran Matriks Tidak Cocok",
        explanation: `Dimensi matriks atau array NumPy tidak selaras${lineInfo}. Cek \`.shape\` masing-masing matriks atau gunakan \`.T\` (transpose).`,
        line,
        rawError,
      };
    }
    return {
      title: "Nilai Input Tidak Sesuai",
      explanation: `Tipe datanya benar, tetapi nilainya tidak valid untuk operasi ini${lineInfo} (misal mengubah teks huruf menjadi \`int()\`).`,
      line,
      rawError,
    };
  }

  if (rawError.includes("AssertionError")) {
    return {
      title: "Hasil Belum Sesuai Target Misi",
      explanation: `Kode berhasil berjalan tanpa crash, tetapi output atau nilai akhirnya belum sesuai dengan yang diminta misi.`,
      line,
      rawError,
    };
  }

  return {
    title: "Terjadi Error Saat Menjalankan Kode",
    explanation: `Ada kendala${lineInfo}. Coba periksa kembali logika atau nilai variabel yang digunakan.`,
    line,
    rawError,
  };
}

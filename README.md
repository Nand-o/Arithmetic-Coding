<div align="center">

# 🧮 Kalkulator Arithmetic Coding

**Alat visual interaktif untuk memahami prinsip Arithmetic Coding dalam Teori Informasi**

[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-EDCE76?style=for-the-badge)](LICENSE)

<br/>

*Dibuat untuk keperluan akademik — Mata Kuliah Teori Informasi, Semester 4*

</div>

---

## 📖 Tentang Project

**Arithmetic Coding** adalah teknik kompresi data *lossless* yang merepresentasikan seluruh urutan simbol sebagai satu angka desimal dalam interval `[0, 1)`. Berbeda dengan Huffman Coding yang memetakan setiap simbol ke kode biner tertentu, Arithmetic Coding menghasilkan satu nilai tunggal yang mewakili keseluruhan pesan.

Aplikasi web ini menyediakan **kalkulator interaktif** yang memvisualisasikan seluruh proses encoding secara real-time, sehingga konsep-konsep abstrak dalam teori informasi menjadi lebih mudah dipahami.

### ✨ Fitur Utama

| Fitur | Deskripsi |
|-------|-----------|
| 🔤 **Input Teks Real-time** | Masukkan teks (huruf kecil & spasi) dan lihat hasil encoding secara instan |
| 📊 **Visualisasi Probabilitas** | Grafik bar chart interaktif menggunakan Recharts untuk distribusi probabilitas karakter |
| 📋 **Tabel Probabilitas** | Tabel detail menampilkan frekuensi, probabilitas, dan range kumulatif setiap karakter |
| 📈 **Visualisasi Penyempitan Interval** | Animasi visual step-by-step proses narrowing interval `[low, high)` |
| 📝 **Log Langkah Detail** | Tabel paginasi menampilkan setiap langkah encoding dengan nilai Low, High, dan Range |
| 🎯 **Hasil Akhir** | Menampilkan final code, batas bawah, dan batas atas dari proses encoding |

---

## 🚀 Memulai

### Prasyarat

Pastikan sistem Anda telah terinstall:

- **[Node.js](https://nodejs.org/)** versi 16 atau lebih baru
- **npm** (sudah termasuk dalam Node.js) atau **yarn**

### Instalasi

1. **Clone repository**
   ```bash
   git clone https://github.com/Nand-o/Arithmetic-Coding.git
   cd Arithmetic-Coding
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Jalankan development server**
   ```bash
   npm run dev
   ```

4. Buka browser dan akses `http://localhost:5173`

### Build untuk Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## 🏗️ Struktur Project

```
Arithmetic-Coding/
├── 📄 index.html                # HTML template utama
├── 📦 package.json              # Dependencies & scripts
├── ⚙️ vite.config.js            # Konfigurasi Vite
├── 🎨 tailwind.config.js        # Konfigurasi Tailwind CSS
├── 🔧 postcss.config.js         # Konfigurasi PostCSS
└── 📁 src/
    ├── 🚀 main.jsx              # Entry point aplikasi
    ├── 🧩 App.jsx               # Root component & state management
    ├── 🎨 index.css             # Global styles & Tailwind directives
    ├── 📁 components/
    │   ├── Header.jsx                    # Header & judul aplikasi
    │   ├── Footer.jsx                    # Footer dengan penjelasan singkat
    │   ├── InputSection.jsx              # Form input teks pengguna
    │   ├── ProbabilitySection.jsx        # Tabel & chart probabilitas
    │   ├── ResultsSection.jsx            # Log interval & hasil akhir
    │   └── AcademicRangeVisualization.jsx # Visualisasi range interval
    └── 📁 utils/
        └── arithmeticCoding.js           # Core algorithm implementation
```

---

## 🔬 Cara Kerja Algoritma

Proses Arithmetic Coding yang diimplementasikan terdiri dari **4 tahap utama**:

### 1️⃣ Menghitung Probabilitas

Setiap karakter dalam input dihitung frekuensinya, lalu probabilitasnya dihitung:

```
P(karakter) = frekuensi(karakter) / total_panjang_input
```

### 2️⃣ Membuat Distribusi Kumulatif

Karakter diurutkan secara alfabet, kemudian range kumulatif dihitung:

| Karakter | Probabilitas | Range Low | Range High |
|----------|:------------:|:---------:|:----------:|
| a        | 0.333        | 0.000     | 0.333      |
| b        | 0.333        | 0.333     | 0.667      |
| c        | 0.333        | 0.667     | 1.000      |

### 3️⃣ Penyempitan Interval (Encoding)

Untuk setiap karakter dalam input, interval `[low, high)` dipersempit:

```
new_low  = low + range × Range_low(karakter)
new_high = low + range × Range_high(karakter)
range    = new_high - new_low
```

### 4️⃣ Menghasilkan Kode Akhir

Kode akhir dihitung sebagai titik tengah dari interval terakhir:

```
final_code = (low + high) / 2
```

---

## 🛠️ Tech Stack

| Teknologi | Versi | Deskripsi |
|-----------|:-----:|-----------|
| [React](https://react.dev/) | 18.2 | Library UI untuk membangun antarmuka interaktif |
| [Vite](https://vitejs.dev/) | 5.0 | Build tool & dev server yang cepat |
| [Tailwind CSS](https://tailwindcss.com/) | 3.3 | Utility-first CSS framework |
| [Recharts](https://recharts.org/) | 3.8 | Library charting berbasis React untuk visualisasi data |
| [PostCSS](https://postcss.org/) | 8.4 | CSS processing & transformasi |

---

## 📜 Referensi Akademik

- Shannon, C. E. (1948). *A Mathematical Theory of Communication*. Bell System Technical Journal.
- Witten, I. H., Neal, R. M., & Cleary, J. G. (1987). *Arithmetic Coding for Data Compression*. Communications of the ACM.
- Sayood, K. (2017). *Introduction to Data Compression* (5th ed.). Morgan Kaufmann.

---

## 👨‍💻 Pembuat

<div align="center">

**Ernando Febrian**

Mahasiswa Universitas Negeri Jakarta (UNJ)

Tugas Mata Kuliah **Teori Informasi** — Semester 4

</div>

---

<div align="center">

*⭐ Berikan star jika project ini membantu Anda memahami Arithmetic Coding!*

</div>

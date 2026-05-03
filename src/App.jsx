/**
 * ============================================================================
 * APP.JSX — Komponen Utama Aplikasi Arithmetic Coding
 * ============================================================================
 *
 * File ini adalah komponen root (akar) dari seluruh aplikasi.
 * Bertanggung jawab atas:
 *   1. Mengelola state input pengguna
 *   2. Menjalankan kalkulasi arithmetic coding secara reaktif
 *   3. Menyiapkan data untuk tabel dan grafik
 *   4. Mengkomposisikan (menyusun) seluruh komponen UI
 *
 * ARSITEKTUR DATA (Top-Down Data Flow):
 *   App (state: input)
 *     ├── Header           → Menampilkan judul dan deskripsi
 *     ├── InputSection     → Menerima input teks dari pengguna
 *     ├── ProbabilitySection → Menampilkan tabel probabilitas & grafik
 *     ├── ResultsSection   → Menampilkan log interval & hasil akhir
 *     └── Footer           → Menampilkan informasi kredit
 *
 * CATATAN:
 *   - Seluruh kalkulasi dilakukan secara otomatis setiap kali input berubah
 *     menggunakan useMemo untuk optimasi performa (memoization)
 *   - Input dibatasi hanya huruf kecil (a-z) dan spasi
 */

import { useState, useMemo } from 'react';
import { arithmeticCode } from './utils/arithmeticCoding';
import Header from './components/Header';
import Footer from './components/Footer';
import InputSection from './components/InputSection';
import ProbabilitySection from './components/ProbabilitySection';
import ResultsSection from './components/ResultsSection';

/**
 * Komponen utama aplikasi Arithmetic Coding Calculator.
 *
 * Mengelola state input pengguna dan secara reaktif menghitung
 * seluruh hasil arithmetic coding setiap kali input berubah.
 *
 * @returns {JSX.Element} Struktur halaman lengkap aplikasi
 */
export default function App() {
  /**
   * State untuk menyimpan teks input pengguna.
   * Hanya menerima huruf kecil (a-z) dan spasi.
   * @type {[string, Function]}
   */
  const [input, setInput] = useState('');

  /**
   * Handler untuk perubahan input teks.
   * Memfilter input agar hanya menerima karakter yang valid:
   *   - Huruf kecil: a sampai z
   *   - Spasi
   * Karakter lain (angka, huruf besar, simbol) otomatis dihapus.
   *
   * @param {React.ChangeEvent<HTMLTextAreaElement>} e - Event perubahan textarea
   */
  const handleInputChange = (e) => {
    const value = e.target.value;
    // Regex [^a-z ] mencocokkan semua karakter SELAIN huruf kecil dan spasi,
    // lalu menggantinya dengan string kosong (menghapusnya)
    const filtered = value.replace(/[^a-z ]/g, '');
    setInput(filtered);
  };

  /**
   * Hasil kalkulasi arithmetic coding yang di-memoize.
   *
   * useMemo memastikan kalkulasi hanya dijalankan ulang ketika nilai `input`
   * berubah, bukan setiap kali komponen di-render ulang. Ini penting untuk
   * performa karena proses encoding bisa memakan waktu untuk string panjang.
   *
   * Mengembalikan objek berisi:
   *   - frequencies:              Frekuensi setiap karakter
   *   - probabilities:            Probabilitas setiap karakter
   *   - characters:               Daftar karakter unik (terurut)
   *   - totalLength:              Panjang string input
   *   - cumulativeDistribution:   Distribusi kumulatif (CDF)
   *   - intervalLog:              Log langkah penyempitan interval
   *   - finalCode:                Kode akhir (titik tengah interval)
   *   - finalLow, finalHigh:      Batas interval akhir
   */
  const codingResults = useMemo(() => {
    return arithmeticCode(input);
  }, [input]);

  // Destructure hasil kalkulasi untuk kemudahan akses
  const {
    frequencies,
    probabilities,
    characters,
    totalLength,
    cumulativeDistribution,
    intervalLog,
    finalCode,
    finalLow,
    finalHigh,
  } = codingResults;

  /**
   * Data yang disiapkan untuk grafik batang (bar chart) probabilitas.
   *
   * Setiap karakter diubah ke format yang dibutuhkan oleh komponen Recharts:
   *   - Spasi direpresentasikan sebagai "[space]" agar terlihat di grafik
   *   - Menyertakan probabilitas dan frekuensi untuk tooltip
   *
   * @type {Array<{character: string, probability: number, frequency: number}>}
   */
  const chartData = characters.map((char) => ({
    character: char === ' ' ? '[space]' : char,
    probability: probabilities[char],
    frequency: frequencies[char],
  }));

  /**
   * Data yang disiapkan untuk tabel distribusi probabilitas.
   *
   * Menggabungkan data probabilitas dengan distribusi kumulatif:
   *   - character:    Nama karakter (spasi ditampilkan sebagai "[space]")
   *   - frequency:    Jumlah kemunculan karakter
   *   - probability:  Probabilitas karakter (6 desimal)
   *   - Range_low:    Batas bawah interval kumulatif (6 desimal)
   *   - Range_high:   Batas atas interval kumulatif (6 desimal)
   *
   * @type {Array<Object>}
   */
  const probabilityTableData = characters.map((char) => ({
    character: char === ' ' ? '[space]' : char,
    frequency: frequencies[char],
    probability: probabilities[char].toFixed(6),
    Range_low: cumulativeDistribution[char]?.Range_low.toFixed(6),
    Range_high: cumulativeDistribution[char]?.Range_high.toFixed(6),
  }));

  return (
    <div className="page-container">
      {/* Bagian header: judul dan deskripsi singkat aplikasi */}
      <Header />

      {/* Bagian input: textarea untuk memasukkan teks + statistik karakter */}
      <InputSection
        input={input}
        onInputChange={handleInputChange}
        totalLength={totalLength}
        characters={characters}
      />

      {/* Bagian probabilitas: tabel CDF dan grafik batang probabilitas */}
      <ProbabilitySection
        characters={characters}
        probabilityTableData={probabilityTableData}
        chartData={chartData}
      />

      {/* Bagian hasil: log interval, visualisasi, dan kode akhir */}
      <ResultsSection
        characters={characters}
        intervalLog={intervalLog}
        finalCode={finalCode}
        finalLow={finalLow}
        finalHigh={finalHigh}
      />

      {/* Bagian footer: informasi kredit dan deskripsi singkat */}
      <Footer />
    </div>
  );
}

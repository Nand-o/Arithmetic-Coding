/**
 * ============================================================================
 * RESULTS SECTION — Komponen Bagian Hasil Encoding
 * ============================================================================
 *
 * Komponen ini menampilkan hasil proses Arithmetic Coding, meliputi:
 *   1. Log penyempitan interval (tabel langkah demi langkah)
 *   2. Visualisasi interval (diagram SVG interaktif)
 *   3. Hasil akhir: kode final, batas low/high, dan bar interval
 *
 * SUB-KOMPONEN:
 *   - IntervalLogTable:   Tabel log proses penyempitan interval dengan paginasi
 *   - PaginationControls: Kontrol navigasi halaman untuk tabel log
 *   - FinalOutputCard:    Kartu hasil akhir berisi kode, interval, dan bar visual
 *   - ResultsSection:     Komponen utama yang menggabungkan semuanya
 *
 * SECTION HANYA MUNCUL jika ada data (characters.length > 0 dan finalCode !== null)
 */

import { useState } from 'react';
import AcademicRangeVisualization from './AcademicRangeVisualization';

/* ── Interval Log Table ─────────────────────────────────── */
/**
 * Komponen tabel log penyempitan interval.
 *
 * Menampilkan detail setiap langkah proses Arithmetic Coding:
 *   - Step:       Nomor langkah (0 = awal, 1+ = proses karakter)
 *   - Char:       Karakter yang diproses pada langkah ini
 *   - Range Low:  Batas bawah interval kumulatif karakter
 *   - Range High: Batas atas interval kumulatif karakter
 *   - Low:        Batas bawah interval kerja saat ini
 *   - High:       Batas atas interval kerja saat ini
 *   - Range:      Lebar interval kerja (high - low)
 *
 * Mendukung paginasi untuk menangani string input yang panjang.
 *
 * @param {Object} props
 * @param {Array<Object>} props.intervalLog   - Array log setiap langkah encoding
 * @param {number}        props.currentPage   - Halaman tabel saat ini (1-indexed)
 * @param {number}        props.itemsPerPage  - Jumlah baris per halaman
 * @returns {JSX.Element} Tabel HTML dengan data interval
 */
function IntervalLogTable({ intervalLog, currentPage, itemsPerPage }) {
  // Hitung indeks awal dan akhir untuk data halaman saat ini
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedData = intervalLog.slice(startIndex, endIndex);

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Step</th>
            <th>Char</th>
            <th className="text-right">Range Low</th>
            <th className="text-right">Range High</th>
            <th className="text-right">Low</th>
            <th className="text-right">High</th>
            <th className="text-right">Range</th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((row, idx) => (
            <tr
              key={idx}
              className={row.step === 0 ? 'row-highlight' : ''}
            >
              {/* Nomor langkah */}
              <td style={{ color: 'var(--text-faint)' }}>{row.step}</td>
              {/* Karakter yang diproses (spasi ditampilkan sebagai ␣) */}
              <td>
                <span className="pill pill-accent" style={{ fontWeight: 500 }}>
                  {row.character === ' ' ? '␣' : row.character}
                </span>
              </td>
              {/* Range Low kumulatif karakter (pill biru) */}
              <td className="text-right">
                {row.Range_low
                  ? <span className="pill pill-low">{row.Range_low}</span>
                  : <span style={{ color: 'var(--text-faint)' }}>—</span>}
              </td>
              {/* Range High kumulatif karakter (pill oranye) */}
              <td className="text-right">
                {row.Range_high
                  ? <span className="pill pill-high">{row.Range_high}</span>
                  : <span style={{ color: 'var(--text-faint)' }}>—</span>}
              </td>
              {/* Batas bawah interval kerja saat ini */}
              <td className="text-right" style={{ color: 'var(--text-accent)' }}>
                {row.low}
              </td>
              {/* Batas atas interval kerja saat ini */}
              <td className="text-right" style={{ color: 'var(--text-accent)' }}>
                {row.high}
              </td>
              {/* Lebar interval (high - low) */}
              <td className="text-right" style={{ color: 'var(--text-secondary)' }}>
                {row.range}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── Pagination ─────────────────────────────────────────── */
/**
 * Komponen kontrol paginasi (navigasi halaman).
 *
 * Menampilkan tombol Previous, Next, dan hingga 5 nomor halaman.
 * Menggunakan logika sliding window untuk menampilkan nomor halaman
 * yang relevan ketika total halaman lebih dari 5.
 *
 * LOGIKA SLIDING WINDOW:
 *   - Jika total ≤ 5:           Tampilkan semua halaman [1, 2, 3, 4, 5]
 *   - Jika halaman aktif ≤ 3:   Tampilkan [1, 2, 3, 4, 5]
 *   - Jika halaman aktif ≥ N-2: Tampilkan 5 halaman terakhir
 *   - Selainnya:                 Tampilkan [aktif-2, ..., aktif+2]
 *
 * @param {Object} props
 * @param {number}   props.currentPage  - Halaman yang sedang aktif
 * @param {number}   props.totalPages   - Total jumlah halaman
 * @param {Function} props.onPageChange - Callback saat halaman berubah
 * @returns {JSX.Element} Baris kontrol paginasi
 */
function PaginationControls({ currentPage, totalPages, onPageChange }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: '0.75rem',
      padding: '0.5rem 0',
    }}>
      {/* Info halaman saat ini */}
      <span className="small-metadata">
        Halaman {currentPage} dari {totalPages}
      </span>

      <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
        {/* Tombol halaman sebelumnya */}
        <button
          className="btn"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          ←
        </button>

        {/* Nomor-nomor halaman (sliding window, max 5 terlihat) */}
        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
          let pageNum;
          if (totalPages <= 5) {
            pageNum = i + 1;
          } else if (currentPage <= 3) {
            pageNum = i + 1;
          } else if (currentPage >= totalPages - 2) {
            pageNum = totalPages - 4 + i;
          } else {
            pageNum = currentPage - 2 + i;
          }

          return (
            <button
              key={pageNum}
              className={`btn-page ${currentPage === pageNum ? 'active' : ''}`}
              onClick={() => onPageChange(pageNum)}
            >
              {pageNum}
            </button>
          );
        })}

        {/* Tombol halaman berikutnya */}
        <button
          className="btn"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          →
        </button>
      </div>
    </div>
  );
}

/* ── Final Output Card ──────────────────────────────────── */
/**
 * Komponen kartu hasil akhir Arithmetic Coding.
 *
 * Menampilkan informasi final dari proses encoding:
 *   - Kode akhir (titik tengah interval final) dengan presisi 15 desimal
 *   - Interval [low, high) dalam format notasi matematika
 *   - Bar visual yang menunjukkan posisi interval dalam [0, 1)
 *   - Detail batas bawah (low) dan batas atas (high)
 *
 * BAR VISUAL:
 *   Bar menunjukkan secara proporsional di mana interval final berada
 *   dalam rentang [0, 1). Lebar bar = (high - low) × 100%,
 *   dan posisinya = low × 100% dari kiri.
 *
 * @param {Object} props
 * @param {number} props.finalCode - Kode akhir (titik tengah interval)
 * @param {number} props.finalLow  - Batas bawah interval akhir
 * @param {number} props.finalHigh - Batas atas interval akhir
 * @returns {JSX.Element} Kartu hasil akhir dengan styling premium
 */
function FinalOutputCard({ finalCode, finalLow, finalHigh }) {
  return (
    <div className="card-featured">
      {/* Label bagian */}
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '10px',
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        color: 'var(--text-faint)',
        marginBottom: '0.5rem',
      }}>
        Hasil Akhir Arithmetic Code
      </div>

      {/* Nilai kode akhir — elemen visual utama */}
      <div className="large-code-value" style={{ marginBottom: '1rem' }}>
        {finalCode.toFixed(15)}
      </div>

      {/* Notasi interval matematika */}
      <div className="small-metadata">
        interval [ {finalLow.toFixed(6)} , {finalHigh.toFixed(6)} )
      </div>

      {/* Bar visual posisi interval dalam [0, 1) */}
      <div style={{ marginTop: '1rem' }}>
        <div className="interval-bar-track">
          <div
            className="interval-bar-fill"
            style={{
              width: `${Math.max((finalHigh - finalLow) * 100, 1)}%`,
              marginLeft: `${finalLow * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Detail batas bawah dan atas dalam grid 2 kolom */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1rem',
        marginTop: '1rem',
      }}>
        {/* Batas Bawah (Low) */}
        <div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: 'var(--text-faint)',
            marginBottom: '4px',
          }}>
            Batas Bawah [Low]
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '14px',
            fontWeight: 500,
            color: 'var(--text-primary)',
          }}>
            {finalLow.toFixed(15)}
          </div>
        </div>
        {/* Batas Atas (High) */}
        <div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: 'var(--text-faint)',
            marginBottom: '4px',
          }}>
            Batas Atas [High]
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '14px',
            fontWeight: 500,
            color: 'var(--text-primary)',
          }}>
            {finalHigh.toFixed(15)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Main Results Section ───────────────────────────────── */
/**
 * Komponen utama bagian hasil (Results Section).
 *
 * Mengelola dua section utama:
 *   1. Proses Penyempitan Interval — log tabel + visualisasi diagram
 *   2. Hasil Akhir — kartu kode final dengan detail interval
 *
 * STATE:
 *   - currentPage: Halaman tabel log saat ini (untuk paginasi)
 *   - activeTab:   Tab aktif di section interval ('table' atau 'visualizer')
 *
 * PAGINASI:
 *   Tabel log dipaginasi dengan 50 item per halaman (ITEMS_PER_PAGE).
 *   Saat berpindah halaman, halaman otomatis di-scroll ke atas section.
 *
 * @param {Object} props
 * @param {string[]}      props.characters   - Daftar karakter unik
 * @param {Array<Object>} props.intervalLog  - Log langkah penyempitan interval
 * @param {number|null}   props.finalCode    - Kode akhir arithmetic coding
 * @param {number}        props.finalLow     - Batas bawah interval akhir
 * @param {number}        props.finalHigh    - Batas atas interval akhir
 * @returns {JSX.Element} Fragment berisi section interval dan section hasil akhir
 */
export default function ResultsSection({
  characters,
  intervalLog,
  finalCode,
  finalLow,
  finalHigh,
}) {
  /** Jumlah baris tabel per halaman */
  const ITEMS_PER_PAGE = 50;

  /** @type {[number, Function]} Halaman tabel saat ini */
  const [currentPage, setCurrentPage] = useState(1);

  /** @type {[string, Function]} Tab aktif: 'table' atau 'visualizer' */
  const [activeTab, setActiveTab] = useState('table');

  /** Total halaman berdasarkan jumlah data dan item per halaman */
  const totalPages = Math.ceil(intervalLog.length / ITEMS_PER_PAGE);

  /**
   * Handler untuk perubahan halaman pada paginasi.
   *
   * Memvalidasi bahwa halaman baru berada dalam rentang valid [1, totalPages],
   * lalu mengupdate state dan melakukan smooth scroll ke atas section.
   *
   * @param {number} newPage - Nomor halaman yang dituju
   */
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      // Scroll halus ke bagian atas section interval log
      const el = document.getElementById('interval-log-section');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════
          SECTION 1: Log Penyempitan Interval
          Hanya ditampilkan jika ada karakter (input tidak kosong)
          ═══════════════════════════════════════════════════════════ */}
      {characters.length > 0 && (
        <section
          id="interval-log-section"
          className="section-gap animate-in animate-in-delay-3"
        >
          <div className="section-label">
            ⟶ Proses Penyempitan Interval
          </div>

          <div className="card">
            {/* Deskripsi section */}
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              color: 'var(--text-secondary)',
              marginBottom: '1rem',
            }}>
              Visualisasi langkah demi langkah tentang bagaimana interval [low, high) menyempit saat setiap
              karakter diproses.{' '}
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-accent)' }}>
                {intervalLog.length} langkah
              </span>
            </p>

            {/* Tab toggle: Table View / Interval Visualizer */}
            <div style={{ marginBottom: '1rem' }}>
              <div className="tab-group">
                <button
                  id="tab-table-log"
                  className={`tab-btn ${activeTab === 'table' ? 'active' : ''}`}
                  onClick={() => setActiveTab('table')}
                >
                  Table view
                </button>
                <button
                  id="tab-interval-viz"
                  className={`tab-btn ${activeTab === 'visualizer' ? 'active' : ''}`}
                  onClick={() => setActiveTab('visualizer')}
                >
                  Interval visualizer
                </button>
              </div>
            </div>

            {/* Konten: tabel log ATAU visualisasi interval */}
            {activeTab === 'table' ? (
              <>
                <IntervalLogTable
                  intervalLog={intervalLog}
                  currentPage={currentPage}
                  itemsPerPage={ITEMS_PER_PAGE}
                />
                {/* Kontrol paginasi — hanya muncul jika data melebihi 1 halaman */}
                {intervalLog.length > ITEMS_PER_PAGE && (
                  <PaginationControls
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                )}
              </>
            ) : (
              <AcademicRangeVisualization intervalLog={intervalLog} />
            )}
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════
          SECTION 2: Hasil Akhir Arithmetic Code
          Hanya ditampilkan jika finalCode sudah dihitung (bukan null)
          ═══════════════════════════════════════════════════════════ */}
      {finalCode !== null && (
        <section className="section-gap animate-in animate-in-delay-4">
          <div className="section-label">
            ✦ Hasil Akhir
          </div>
          <FinalOutputCard finalCode={finalCode} finalLow={finalLow} finalHigh={finalHigh} />
        </section>
      )}
    </>
  );
}

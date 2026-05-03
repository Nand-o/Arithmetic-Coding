/**
 * ============================================================================
 * PROBABILITY SECTION — Komponen Distribusi Probabilitas
 * ============================================================================
 *
 * Komponen ini menampilkan analisis probabilitas karakter dalam dua mode:
 *   1. Table View — Tabel data dengan kolom: Karakter, Frekuensi, P(X), Range
 *   2. Chart View — Grafik batang (bar chart) menggunakan library Recharts
 *
 * SUB-KOMPONEN:
 *   - CustomTooltip:     Tooltip kustom untuk grafik batang
 *   - ProbabilityTable:  Tabel distribusi probabilitas dan CDF
 *   - ProbabilityChart:  Grafik batang probabilitas dengan warna kategorikal
 *   - ProbabilitySection: Komponen utama yang menggabungkan semuanya
 *
 * FITUR SORTING:
 *   Data tabel dapat diurutkan berdasarkan:
 *   - Default (A-Z): urutan alfabet
 *   - Frekuensi:     dari yang paling sering muncul
 *   - P(X):          dari probabilitas tertinggi
 *   - Range Low/High: dari nilai range terbesar
 */

import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

/**
 * Palet warna untuk grafik batang.
 * Digunakan secara berulang (cyclic) jika karakter unik lebih banyak dari warna.
 * Warna dipilih agar kontras tinggi terhadap latar belakang gelap.
 * @type {string[]}
 */
const CHART_COLORS = [
  '#4ade9a', '#3b82f6', '#f97316', '#8b5cf6',
  '#f59e0b', '#ec4899', '#06b6d4',
];

/**
 * Mengambil warna dari palet berdasarkan indeks.
 * Menggunakan modulo agar indeks yang melebihi panjang array
 * tetap menghasilkan warna (berulang dari awal).
 *
 * @param {number} index - Indeks karakter dalam daftar
 * @returns {string} Kode warna hex dari palet
 */
function getChartColor(index) {
  return CHART_COLORS[index % CHART_COLORS.length];
}

/* ── Custom Tooltip ─────────────────────────────────────── */
/**
 * Komponen tooltip kustom untuk grafik Recharts.
 *
 * Menampilkan popup informasi saat pengguna menghover bar pada grafik.
 * Menampilkan nama karakter dan nilai probabilitasnya.
 *
 * @param {Object} props
 * @param {boolean}       props.active  - Apakah tooltip sedang aktif (hover)
 * @param {Array<Object>} props.payload - Data payload dari Recharts (berisi nilai)
 * @param {string}        props.label   - Label sumbu X (nama karakter)
 * @returns {JSX.Element|null} Elemen tooltip atau null jika tidak aktif
 */
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={{
      background: '#1e1e1e',
      border: '1px solid #333',
      borderRadius: '6px',
      padding: '0.5rem 0.75rem',
    }}>
      {/* Nama karakter */}
      <p style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
        color: '#888',
        marginBottom: '4px',
      }}>
        {label}
      </p>
      {/* Nilai probabilitas dengan presisi 6 desimal */}
      <p style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '13px',
        color: '#e0e0e0',
      }}>
        {payload[0].value.toFixed(6)}
      </p>
    </div>
  );
}

/* ── Probability Table ──────────────────────────────────── */
/**
 * Komponen tabel distribusi probabilitas.
 *
 * Menampilkan data dalam format tabel dengan kolom:
 *   - Character:  Nama karakter (dalam pill/badge)
 *   - Freq:       Frekuensi kemunculan
 *   - P(X):       Probabilitas karakter
 *   - Range Low:  Batas bawah interval kumulatif
 *   - Range High: Batas atas interval kumulatif
 *
 * Range Low dan Range High ditampilkan dalam pill berwarna
 * (biru untuk low, oranye untuk high) agar mudah dibedakan.
 *
 * @param {Object} props
 * @param {Array<Object>} props.probabilityTableData - Array data tabel probabilitas
 * @returns {JSX.Element} Tabel HTML dengan data probabilitas
 */
function ProbabilityTable({ probabilityTableData }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Character</th>
            <th className="text-right">Freq</th>
            <th className="text-right">P(X)</th>
            <th className="text-right">Range Low</th>
            <th className="text-right">Range High</th>
          </tr>
        </thead>
        <tbody>
          {probabilityTableData.map((row, idx) => (
            <tr key={idx}>
              {/* Nama karakter dalam badge/pill hijau */}
              <td>
                <span className="pill pill-accent">{row.character}</span>
              </td>
              {/* Frekuensi kemunculan */}
              <td className="text-right">{row.frequency}</td>
              {/* Probabilitas dengan warna aksen */}
              <td className="text-right" style={{ color: 'var(--text-accent)' }}>
                {row.probability}
              </td>
              {/* Range Low dalam pill biru */}
              <td className="text-right">
                <span className="pill pill-low">{row.Range_low}</span>
              </td>
              {/* Range High dalam pill oranye */}
              <td className="text-right">
                <span className="pill pill-high">{row.Range_high}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── Probability Chart ──────────────────────────────────── */
/**
 * Komponen grafik batang (bar chart) probabilitas.
 *
 * Menggunakan library Recharts untuk menampilkan visualisasi
 * distribusi probabilitas karakter. Setiap bar diwarnai berbeda
 * menggunakan palet CHART_COLORS.
 *
 * FITUR:
 *   - Responsive container (menyesuaikan lebar parent)
 *   - Tooltip kustom saat hover
 *   - Legend kustom di bawah grafik
 *   - Bar dengan sudut membulat di atas (radius)
 *
 * @param {Object} props
 * @param {Array<{character: string, probability: number, frequency: number}>} props.chartData
 *   - Data grafik berisi nama karakter, probabilitas, dan frekuensi
 * @returns {JSX.Element} Grafik batang dan legend
 */
function ProbabilityChart({ chartData }) {
  return (
    <div>
      {/* Container responsif untuk grafik batang */}
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={chartData} margin={{ top: 8, right: 8, bottom: 8, left: -8 }}>
          {/* Grid horizontal dengan garis putus-putus halus */}
          <CartesianGrid
            stroke="rgba(255,255,255,0.05)"
            strokeDasharray="3 3"
            vertical={false}
          />
          {/* Sumbu X: nama karakter */}
          <XAxis
            dataKey="character"
            tick={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, fill: '#666' }}
            axisLine={{ stroke: '#2a2a2a' }}
            tickLine={false}
          />
          {/* Sumbu Y: nilai probabilitas */}
          <YAxis
            tick={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, fill: '#666' }}
            axisLine={{ stroke: '#2a2a2a' }}
            tickLine={false}
          />
          {/* Tooltip kustom yang muncul saat hover */}
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
          {/* Bar chart dengan warna berbeda per karakter */}
          <Bar
            dataKey="probability"
            name="P(X)"
            radius={[4, 4, 0, 0]}
            maxBarSize={40}
          >
            {chartData.map((_, index) => (
              <Cell key={index} fill={getChartColor(index)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Legend kustom berupa daftar karakter dengan warna masing-masing */}
      <div className="chart-legend">
        {chartData.map((item, index) => (
          <div key={index} className="chart-legend-item">
            <div
              className="chart-legend-swatch"
              style={{ background: getChartColor(index) }}
            />
            {item.character}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Main Section ───────────────────────────────────────── */
/**
 * Komponen utama Probability Section.
 *
 * Mengelola tampilan distribusi probabilitas dengan dua mode:
 *   - "table": Menampilkan ProbabilityTable
 *   - "chart": Menampilkan ProbabilityChart
 *
 * Menyediakan fitur sorting pada mode tabel dan tab switching.
 *
 * STATE:
 *   - sortBy:    Kriteria pengurutan tabel ('default', 'frequency', 'probability', dll.)
 *   - activeTab: Tab yang aktif ('table' atau 'chart')
 *
 * @param {Object} props
 * @param {string[]}      props.characters            - Daftar karakter unik
 * @param {Array<Object>}  props.probabilityTableData - Data untuk tabel probabilitas
 * @param {Array<Object>}  props.chartData            - Data untuk grafik batang
 * @returns {JSX.Element} Section distribusi probabilitas lengkap
 */
export default function ProbabilitySection({
  characters,
  probabilityTableData,
  chartData,
}) {
  /** @type {[string, Function]} Kriteria pengurutan tabel saat ini */
  const [sortBy, setSortBy] = useState('default');

  /** @type {[string, Function]} Tab yang sedang aktif ('table' atau 'chart') */
  const [activeTab, setActiveTab] = useState('table');

  /**
   * Mengurutkan data tabel berdasarkan kriteria yang dipilih.
   *
   * Kriteria yang tersedia:
   *   - 'default':     Urutan alfabet (A-Z), tanpa perubahan
   *   - 'frequency':   Dari frekuensi tertinggi ke terendah
   *   - 'probability': Dari probabilitas tertinggi ke terendah
   *   - 'range_low':   Dari Range Low tertinggi ke terendah
   *   - 'range_high':  Dari Range High tertinggi ke terendah
   *
   * @returns {Array<Object>} Salinan data yang sudah diurutkan
   */
  const getSortedData = () => {
    // Buat salinan array agar tidak mengubah data asli (immutability)
    const dataCopy = [...probabilityTableData];
    switch (sortBy) {
      case 'frequency':
        return dataCopy.sort((a, b) => b.frequency - a.frequency);
      case 'probability':
        return dataCopy.sort((a, b) => parseFloat(b.probability) - parseFloat(a.probability));
      case 'range_low':
        return dataCopy.sort((a, b) => parseFloat(b.Range_low) - parseFloat(a.Range_low));
      case 'range_high':
        return dataCopy.sort((a, b) => parseFloat(b.Range_high) - parseFloat(a.Range_high));
      default:
        return dataCopy;
    }
  };

  const sortedData = getSortedData();

  return (
    <section className="section-gap animate-in animate-in-delay-2">
      {/* Label bagian dengan ikon sigma */}
      <div className="section-label">
        ∑ Distribusi Probabilitas
      </div>

      <div className="card">
        {/* Baris atas: Tab selector + Dropdown sorting */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.75rem',
          marginBottom: '1rem',
        }}>
          {/* Tab toggle: Table View / Chart */}
          <div className="tab-group">
            <button
              id="tab-table-view"
              className={`tab-btn ${activeTab === 'table' ? 'active' : ''}`}
              onClick={() => setActiveTab('table')}
            >
              Table view
            </button>
            <button
              id="tab-chart-view"
              className={`tab-btn ${activeTab === 'chart' ? 'active' : ''}`}
              onClick={() => setActiveTab('chart')}
            >
              Chart
            </button>
          </div>

          {/* Dropdown sorting — hanya muncul pada Table View */}
          {characters.length > 0 && activeTab === 'table' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="small-metadata">Urutkan:</span>
              <select
                id="sort-select"
                className="select-input"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Default (A-Z)</option>
                <option value="frequency">Frekuensi ↓</option>
                <option value="probability">P(X) ↓</option>
                <option value="range_low">Range Low ↓</option>
                <option value="range_high">Range High ↓</option>
              </select>
            </div>
          )}
        </div>

        {/* Konten utama: tabel atau grafik, tergantung tab aktif */}
        {characters.length > 0 ? (
          activeTab === 'table'
            ? <ProbabilityTable probabilityTableData={sortedData} />
            : <ProbabilityChart chartData={chartData} />
        ) : (
          /* Placeholder saat belum ada input */
          <p style={{
            textAlign: 'center',
            padding: '2rem 0',
            color: 'var(--text-faint)',
            fontFamily: 'var(--font-mono)',
            fontSize: '12px',
          }}>
            Masukkan teks untuk menghitung probabilitas
          </p>
        )}
      </div>
    </section>
  );
}

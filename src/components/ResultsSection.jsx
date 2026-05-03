import { useState } from 'react';
import AcademicRangeVisualization from './AcademicRangeVisualization';

/* ── Interval Log Table ─────────────────────────────────── */
function IntervalLogTable({ intervalLog, currentPage, itemsPerPage }) {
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
              <td style={{ color: 'var(--text-faint)' }}>{row.step}</td>
              <td>
                <span className="pill pill-accent" style={{ fontWeight: 500 }}>
                  {row.character === ' ' ? '␣' : row.character}
                </span>
              </td>
              <td className="text-right">
                {row.Range_low
                  ? <span className="pill pill-low">{row.Range_low}</span>
                  : <span style={{ color: 'var(--text-faint)' }}>—</span>}
              </td>
              <td className="text-right">
                {row.Range_high
                  ? <span className="pill pill-high">{row.Range_high}</span>
                  : <span style={{ color: 'var(--text-faint)' }}>—</span>}
              </td>
              <td className="text-right" style={{ color: 'var(--text-accent)' }}>
                {row.low}
              </td>
              <td className="text-right" style={{ color: 'var(--text-accent)' }}>
                {row.high}
              </td>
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
function PaginationControls({ currentPage, totalPages, onPageChange }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: '0.75rem',
      padding: '0.5rem 0',
    }}>
      <span className="small-metadata">
        Halaman {currentPage} dari {totalPages}
      </span>

      <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
        <button
          className="btn"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          ←
        </button>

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
function FinalOutputCard({ finalCode, finalLow, finalHigh }) {
  return (
    <div className="card-featured">
      {/* Label */}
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

      {/* Main value */}
      <div className="large-code-value" style={{ marginBottom: '1rem' }}>
        {finalCode.toFixed(15)}
      </div>

      {/* Sub-text interval */}
      <div className="small-metadata">
        interval [ {finalLow.toFixed(6)} , {finalHigh.toFixed(6)} )
      </div>

      {/* Interval bar */}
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

      {/* Low / High detail row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1rem',
        marginTop: '1rem',
      }}>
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
export default function ResultsSection({
  characters,
  intervalLog,
  finalCode,
  finalLow,
  finalHigh,
}) {
  const ITEMS_PER_PAGE = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState('table');

  const totalPages = Math.ceil(intervalLog.length / ITEMS_PER_PAGE);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      const el = document.getElementById('interval-log-section');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Interval Log Section */}
      {characters.length > 0 && (
        <section
          id="interval-log-section"
          className="section-gap animate-in animate-in-delay-3"
        >
          <div className="section-label">
            ⟶ Proses Penyempitan Interval
          </div>

          <div className="card">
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

            {/* Tabs */}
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

            {activeTab === 'table' ? (
              <>
                <IntervalLogTable
                  intervalLog={intervalLog}
                  currentPage={currentPage}
                  itemsPerPage={ITEMS_PER_PAGE}
                />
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

      {/* Final Output Section */}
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

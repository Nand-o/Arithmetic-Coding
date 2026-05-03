import { useState } from 'react';
import AcademicRangeVisualization from './AcademicRangeVisualization';

function IntervalLogTable({ intervalLog, currentPage, itemsPerPage }) {
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedData = intervalLog.slice(startIndex, endIndex);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr style={{ backgroundColor: '#465A33' }}>
            <th className="px-3 py-2 text-left font-semibold" style={{ color: '#EDCE76', borderBottom: '2px solid #EDCE76' }}>
              Step
            </th>
            <th className="px-3 py-2 text-left font-semibold" style={{ color: '#EDCE76', borderBottom: '2px solid #EDCE76' }}>
              Char
            </th>
            <th className="px-3 py-2 text-right font-semibold" style={{ color: '#EDCE76', borderBottom: '2px solid #EDCE76' }}>
              Range_low
            </th>
            <th className="px-3 py-2 text-right font-semibold" style={{ color: '#EDCE76', borderBottom: '2px solid #EDCE76' }}>
              Range_high
            </th>
            <th className="px-3 py-2 text-right font-semibold" style={{ color: '#EDCE76', borderBottom: '2px solid #EDCE76' }}>
              Low
            </th>
            <th className="px-3 py-2 text-right font-semibold" style={{ color: '#EDCE76', borderBottom: '2px solid #EDCE76' }}>
              High
            </th>
            <th className="px-3 py-2 text-right font-semibold" style={{ color: '#EDCE76', borderBottom: '2px solid #EDCE76' }}>
              Range
            </th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((row, idx) => (
            <tr
              key={idx}
              className="transition"
              style={{ 
                borderBottom: '1px solid #EDCE76',
                backgroundColor: row.step === 0 ? '#EDCE76' : (idx % 2 === 0 ? '#FDF6E9' : '#F5EEDC'),
                fontWeight: row.step === 0 ? 'bold' : 'normal',
                color: row.step === 0 ? '#465A33' : 'inherit'
              }}
            >
              <td className="px-3 py-2 font-mono" style={{ color: row.step === 0 ? '#465A33' : '#465A33' }}>
                {row.step}
              </td>
              <td className="px-3 py-2 font-mono font-semibold" style={{ color: row.step === 0 ? '#465A33' : '#465A33' }}>
                {row.character === ' ' ? '[sp]' : row.character}
              </td>
              <td className="px-3 py-2 text-right font-mono" style={{ color: row.step === 0 ? '#465A33' : '#465A33' }}>
                {row.Range_low || '-'}
              </td>
              <td className="px-3 py-2 text-right font-mono" style={{ color: row.step === 0 ? '#465A33' : '#465A33' }}>
                {row.Range_high || '-'}
              </td>
              <td className="px-3 py-2 text-right font-mono" style={{ color: row.step === 0 ? '#465A33' : '#465A33' }}>
                {row.low}
              </td>
              <td className="px-3 py-2 text-right font-mono" style={{ color: row.step === 0 ? '#465A33' : '#465A33' }}>
                {row.high}
              </td>
              <td className="px-3 py-2 text-right font-mono font-semibold" style={{ color: row.step === 0 ? '#465A33' : '#465A33' }}>
                {row.range}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PaginationControls({ currentPage, totalPages, onPageChange }) {
  return (
    <div className="flex items-center justify-between mt-6 p-4 rounded-sm border" style={{ backgroundColor: '#FDF6E9', borderColor: '#EDCE76' }}>
      <p className="text-sm font-semibold" style={{ color: '#465A33' }}>
        Halaman <span style={{ color: '#EDCE76' }}>{currentPage}</span> dari{' '}
        <span style={{ color: '#EDCE76' }}>{totalPages}</span>
      </p>

      <div className="flex gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 text-white font-semibold rounded-sm disabled:cursor-not-allowed transition"
          style={{ backgroundColor: currentPage === 1 ? '#ccc' : '#465A33' }}
        >
          ← Sebelumnya
        </button>

        <div className="flex items-center gap-2 px-4">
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
                onClick={() => onPageChange(pageNum)}
                className="w-8 h-8 rounded-sm font-semibold transition"
                style={{
                  backgroundColor: currentPage === pageNum ? '#465A33' : '#FDF6E9',
                  color: currentPage === pageNum ? '#EDCE76' : '#465A33',
                  border: `2px solid #EDCE76`,
                }}
              >
                {pageNum}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 text-white font-semibold rounded-sm disabled:cursor-not-allowed transition"
          style={{ backgroundColor: currentPage === totalPages ? '#ccc' : '#465A33' }}
        >
          Selanjutnya →
        </button>
      </div>
    </div>
  );
}

function FinalOutputCard({ finalCode, finalLow, finalHigh }) {
  return (
    <div 
      className="rounded-sm shadow-xl p-8 transition-smooth hover-lift"
      style={{ 
        background: 'linear-gradient(135deg, #465A33 0%, #4a6b3a 100%)',
        border: '4px solid #EDCE76',
        boxShadow: '0 20px 50px rgba(70, 90, 51, 0.3)'
      }}
    >
      <h2 className="text-2xl font-bold mb-6 transition-smooth" style={{ color: '#EDCE76', textShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
        Hasil Akhir Arithmetic Code
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          className="rounded-sm p-6 shadow-md transition-smooth hover-lift"
          style={{ 
            background: 'linear-gradient(135deg, #FDF6E9 0%, #F5EEDC 100%)',
            border: '2px solid #EDCE76'
          }}
        >
          <p className="text-sm font-semibold mb-2 transition-smooth" style={{ color: '#465A33' }}>
            NILAI CODE AKHIR
          </p>
          <p className="text-4xl font-bold font-mono break-all transition-smooth" style={{ color: '#465A33' }}>
            {finalCode.toFixed(15)}
          </p>
        </div>

        <div 
          className="rounded-sm p-6 shadow-md transition-smooth hover-lift"
          style={{ 
            background: 'linear-gradient(135deg, #FDF6E9 0%, #F5EEDC 100%)',
            border: '2px solid #EDCE76'
          }}
        >
          <p className="text-sm font-semibold mb-2 transition-smooth" style={{ color: '#465A33' }}>
            BATAS BAWAH [Low]
          </p>
          <p className="text-3xl font-bold font-mono break-all transition-smooth" style={{ color: '#465A33' }}>
            {finalLow.toFixed(15)}
          </p>
        </div>

        <div 
          className="rounded-sm p-6 shadow-md transition-smooth hover-lift"
          style={{ 
            background: 'linear-gradient(135deg, #FDF6E9 0%, #F5EEDC 100%)',
            border: '2px solid #EDCE76'
          }}
        >
          <p className="text-sm font-semibold mb-2 transition-smooth" style={{ color: '#465A33' }}>
            BATAS ATAS [High]
          </p>
          <p className="text-3xl font-bold font-mono break-all transition-smooth" style={{ color: '#465A33' }}>
            {finalHigh.toFixed(15)}
          </p>
        </div>
      </div>

      <div 
        className="mt-6 p-4 rounded-sm border transition-smooth"
        style={{ 
          background: 'linear-gradient(135deg, #EDCE76 0%, #D4B744 100%)',
          borderColor: '#EDCE76',
          color: '#465A33'
        }}
      >
        <p className="text-sm">
          <span className="font-semibold">Range Valid:</span> Nilai code akhir
          jatuh dalam interval [
          <span className="font-mono font-semibold">
            {finalLow.toFixed(6)}
          </span>
          ,{' '}
          <span className="font-mono font-semibold">
            {finalHigh.toFixed(6)}
          </span>
          )
        </p>
      </div>
    </div>
  );
}

export default function ResultsSection({
  characters,
  intervalLog,
  finalCode,
  finalLow,
  finalHigh,
}) {
  const ITEMS_PER_PAGE = 50;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(intervalLog.length / ITEMS_PER_PAGE);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      // Scroll to table when page changes
      const tableElement = document.getElementById('interval-log-table');
      if (tableElement) {
        tableElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <>
      {/* Interval Log Section */}
      {characters.length > 0 && (
        <div
          id="interval-log-table"
          className="rounded-sm shadow-lg p-6 mb-8 animate-fade-in-up transition-smooth hover-lift"
          style={{ 
            background: 'linear-gradient(135deg, #FDF6E9 0%, #F5EEDC 100%)',
            borderLeft: '4px solid #EDCE76',
            animationDelay: '0.4s'
          }}
        >
          <h2 className="text-xl font-semibold mb-4 transition-smooth" style={{ color: '#465A33' }}>
            Proses Penyempitan Interval
          </h2>

          <p className="text-sm mb-4" style={{ color: '#465A33' }}>
            Visualisasi langkah demi langkah tentang bagaimana interval [low, high) menyempit saat setiap
            karakter diproses: (Total: <span className="font-semibold" style={{ color: '#465A33' }}>{intervalLog.length} langkah</span>)
          </p>

          <AcademicRangeVisualization intervalLog={intervalLog} />

          <h3 className="text-md font-semibold mt-8 mb-4 transition-smooth" style={{ color: '#465A33' }}>
            Log Langkah Demi Langkah Detail
          </h3>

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
        </div>
      )}

      {/* Final Output Section */}
      {finalCode !== null && (
        <div className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <FinalOutputCard finalCode={finalCode} finalLow={finalLow} finalHigh={finalHigh} />
        </div>
      )}
    </>
  );
}

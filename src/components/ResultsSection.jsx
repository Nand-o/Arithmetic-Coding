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
          <tr className="bg-slate-100 border-b-2 border-slate-300">
            <th className="px-3 py-2 text-left font-semibold text-slate-700">
              Step
            </th>
            <th className="px-3 py-2 text-left font-semibold text-slate-700">
              Char
            </th>
            <th className="px-3 py-2 text-right font-semibold text-slate-700">
              Range_low
            </th>
            <th className="px-3 py-2 text-right font-semibold text-slate-700">
              Range_high
            </th>
            <th className="px-3 py-2 text-right font-semibold text-slate-700">
              Low
            </th>
            <th className="px-3 py-2 text-right font-semibold text-slate-700">
              High
            </th>
            <th className="px-3 py-2 text-right font-semibold text-slate-700">
              Range
            </th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((row, idx) => (
            <tr
              key={idx}
              className={`border-b border-slate-200 ${
                row.step === 0
                  ? 'bg-blue-50 font-semibold'
                  : idx % 2 === 0
                    ? 'bg-white'
                    : 'bg-slate-50'
              } hover:bg-yellow-50 transition`}
            >
              <td className="px-3 py-2 font-mono text-slate-700">
                {row.step}
              </td>
              <td className="px-3 py-2 font-mono font-semibold text-slate-900">
                {row.character === ' ' ? '[sp]' : row.character}
              </td>
              <td className="px-3 py-2 text-right font-mono text-green-600">
                {row.Range_low || '-'}
              </td>
              <td className="px-3 py-2 text-right font-mono text-green-600">
                {row.Range_high || '-'}
              </td>
              <td className="px-3 py-2 text-right font-mono text-blue-600">
                {row.low}
              </td>
              <td className="px-3 py-2 text-right font-mono text-purple-600">
                {row.high}
              </td>
              <td className="px-3 py-2 text-right font-mono text-orange-600 font-semibold">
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
    <div className="flex items-center justify-between mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
      <p className="text-sm font-semibold text-slate-700">
        Page <span className="text-orange-600">{currentPage}</span> of{' '}
        <span className="text-orange-600">{totalPages}</span>
      </p>

      <div className="flex gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 disabled:bg-slate-300 disabled:cursor-not-allowed transition"
        >
          ← Previous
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
                className={`w-8 h-8 rounded-lg font-semibold transition ${
                  currentPage === pageNum
                    ? 'bg-orange-600 text-white'
                    : 'bg-white border-2 border-orange-300 text-orange-600 hover:bg-orange-50'
                }`}
              >
                {pageNum}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 disabled:bg-slate-300 disabled:cursor-not-allowed transition"
        >
          Next →
        </button>
      </div>
    </div>
  );
}

function FinalOutputCard({ finalCode, finalLow, finalHigh }) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg shadow-xl p-8 border-l-4 border-blue-500 border-t-4 border-purple-500">
      <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
        <span className="text-blue-500 text-3xl mr-3">✓</span>
        Final Arithmetic Code Result
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg p-6 shadow-md border-2 border-blue-200">
          <p className="text-sm font-semibold text-slate-600 mb-2">
            FINAL CODE VALUE
          </p>
          <p className="text-4xl font-bold text-blue-600 font-mono break-all">
            {finalCode.toFixed(15)}
          </p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md border-2 border-green-200">
          <p className="text-sm font-semibold text-slate-600 mb-2">
            LOWER BOUND [Low]
          </p>
          <p className="text-3xl font-bold text-green-600 font-mono break-all">
            {finalLow.toFixed(15)}
          </p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md border-2 border-purple-200">
          <p className="text-sm font-semibold text-slate-600 mb-2">
            UPPER BOUND [High]
          </p>
          <p className="text-3xl font-bold text-purple-600 font-mono break-all">
            {finalHigh.toFixed(15)}
          </p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-300">
        <p className="text-sm text-slate-700">
          <span className="font-semibold">Valid Range:</span> The final code value
          falls within the interval [
          <span className="font-mono font-semibold text-green-600">
            {finalLow.toFixed(6)}
          </span>
          ,{' '}
          <span className="font-mono font-semibold text-purple-600">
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
          className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-orange-500 mb-8"
        >
          <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center">
            <span className="text-orange-500 text-2xl mr-2">🔄</span>
            Interval Narrowing Process
          </h2>

          <p className="text-sm text-slate-600 mb-4">
            Step-by-step visualization of how the [low, high) interval shrinks as each
            character is processed: (Total: <span className="font-semibold text-orange-600">{intervalLog.length} steps</span>)
          </p>

          <AcademicRangeVisualization intervalLog={intervalLog} />

          <h3 className="text-md font-semibold text-slate-900 mt-8 mb-4">
            📋 Detailed Step-by-Step Log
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
        <FinalOutputCard finalCode={finalCode} finalLow={finalLow} finalHigh={finalHigh} />
      )}
    </>
  );
}

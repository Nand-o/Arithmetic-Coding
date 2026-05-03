import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

function ProbabilityTable({ probabilityTableData }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr style={{ backgroundColor: '#465A33' }}>
            <th className="px-4 py-3 text-left font-semibold" style={{ color: '#EDCE76', borderBottom: '2px solid #EDCE76' }}>
              Character
            </th>
            <th className="px-4 py-3 text-right font-semibold" style={{ color: '#EDCE76', borderBottom: '2px solid #EDCE76' }}>
              Frequency
            </th>
            <th className="px-4 py-3 text-right font-semibold" style={{ color: '#EDCE76', borderBottom: '2px solid #EDCE76' }}>
              P(X)
            </th>
            <th className="px-4 py-3 text-right font-semibold" style={{ color: '#EDCE76', borderBottom: '2px solid #EDCE76' }}>
              Range_low
            </th>
            <th className="px-4 py-3 text-right font-semibold" style={{ color: '#EDCE76', borderBottom: '2px solid #EDCE76' }}>
              Range_high
            </th>
          </tr>
        </thead>
        <tbody>
          {probabilityTableData.map((row, idx) => (
            <tr
              key={idx}
              className="transition"
              style={{ backgroundColor: idx % 2 === 0 ? '#FDF6E9' : '#F5EEDC' }}
              style={{ borderBottom: '1px solid #EDCE76' }}
            >
              <td className="px-4 py-3">
                <span className="font-mono font-semibold px-2 py-1 rounded" style={{ backgroundColor: '#EDCE76', color: '#465A33' }}>
                  {row.character}
                </span>
              </td>
              <td className="px-4 py-3 text-right">
                {row.frequency}
              </td>
              <td className="px-4 py-3 text-right font-mono" style={{ color: '#465A33' }}>
                {row.probability}
              </td>
              <td className="px-4 py-3 text-right font-mono" style={{ color: '#465A33' }}>
                {row.Range_low}
              </td>
              <td className="px-4 py-3 text-right font-mono" style={{ color: '#465A33' }}>
                {row.Range_high}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ProbabilityChart({ chartData }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#EDCE76" />
        <XAxis
          dataKey="character"
          tick={{ fontSize: 12, fill: '#465A33' }}
        />
        <YAxis
          tick={{ fontSize: 12, fill: '#465A33' }}
          label={{
            value: 'Probability',
            angle: -90,
            position: 'insideLeft',
            style: { fill: '#465A33' },
          }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#465A33',
            border: '2px solid #EDCE76',
            borderRadius: '8px',
            color: '#EDCE76',
          }}
          formatter={(value) => value.toFixed(6)}
          labelStyle={{ color: '#EDCE76' }}
        />
        <Legend />
        <Bar
          dataKey="probability"
          fill="#EDCE76"
          name="P(X)"
          radius={[8, 8, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default function ProbabilitySection({
  characters,
  probabilityTableData,
  chartData,
}) {
  const [sortBy, setSortBy] = useState('default');

  // Function to sort data based on selected criteria
  const getSortedData = () => {
    const dataCopy = [...probabilityTableData];

    switch (sortBy) {
      case 'frequency':
        return dataCopy.sort(
          (a, b) => b.frequency - a.frequency
        );
      case 'probability':
        return dataCopy.sort(
          (a, b) => parseFloat(b.probability) - parseFloat(a.probability)
        );
      case 'range_low':
        return dataCopy.sort(
          (a, b) => parseFloat(b.Range_low) - parseFloat(a.Range_low)
        );
      case 'range_high':
        return dataCopy.sort(
          (a, b) => parseFloat(b.Range_high) - parseFloat(a.Range_high)
        );
      default:
        return dataCopy; // Keep original order
    }
  };

  const sortedData = getSortedData();

  return (
    <div className="lg:col-span-2 space-y-8">
      {/* Probability Table */}
      <div 
        className="rounded-sm shadow-lg p-6 animate-slide-in-right transition-smooth hover-lift"
        style={{ 
          background: 'linear-gradient(135deg, #FDF6E9 0%, #F5EEDC 100%)',
          borderLeft: '4px solid #EDCE76',
          animationDelay: '0.2s'
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold transition-smooth" style={{ color: '#465A33' }}>
            Distribusi Probabilitas
          </h2>

          {characters.length > 0 && (
            <div className="flex items-center gap-3">
              <label htmlFor="sort-select" className="text-sm font-semibold" style={{ color: '#465A33' }}>
                Urutkan berdasarkan:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border-2 rounded-sm font-medium focus:outline-none focus:ring-2 cursor-pointer transition-smooth"
                style={{ 
                  background: 'linear-gradient(135deg, #FDF6E9 0%, #F5EEDC 100%)',
                  borderColor: '#EDCE76',
                  color: '#465A33',
                  '--tw-ring-color': '#EDCE76'
                }}
              >
                <option value="default">Default (A-Z)</option>
                <option value="frequency">Frekuensi ↓</option>
                <option value="probability">P(X) ↓</option>
                <option value="range_low">Range_low ↓</option>
                <option value="range_high">Range_high ↓</option>
              </select>
            </div>
          )}
        </div>

        {characters.length > 0 ? (
          <ProbabilityTable probabilityTableData={sortedData} />
        ) : (
          <p className="text-center py-8 italic" style={{ color: '#465A33', opacity: 0.6 }}>
            Masukkan teks untuk menghitung probabilitas
          </p>
        )}
      </div>

      {/* Probability Chart */}
      {characters.length > 0 && (
        <div 
          className="rounded-sm shadow-lg p-6 animate-scale-in transition-smooth hover-lift"
          style={{ 
            background: 'linear-gradient(135deg, #FDF6E9 0%, #F5EEDC 100%)',
            borderLeft: '4px solid #EDCE76',
            animationDelay: '0.3s'
          }}
        >
          <h2 className="text-xl font-semibold mb-4 transition-smooth" style={{ color: '#465A33' }}>
            Visualisasi Probabilitas
          </h2>

          <ProbabilityChart chartData={chartData} />
        </div>
      )}
    </div>
  );
}

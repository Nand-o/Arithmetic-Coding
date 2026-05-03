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
          <tr className="bg-slate-100 border-b-2 border-slate-300">
            <th className="px-4 py-3 text-left font-semibold text-slate-700">
              Character
            </th>
            <th className="px-4 py-3 text-right font-semibold text-slate-700">
              Frequency
            </th>
            <th className="px-4 py-3 text-right font-semibold text-slate-700">
              P(X)
            </th>
            <th className="px-4 py-3 text-right font-semibold text-slate-700">
              Range_low
            </th>
            <th className="px-4 py-3 text-right font-semibold text-slate-700">
              Range_high
            </th>
          </tr>
        </thead>
        <tbody>
          {probabilityTableData.map((row, idx) => (
            <tr
              key={idx}
              className={`border-b border-slate-200 ${
                idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'
              } hover:bg-blue-50 transition`}
            >
              <td className="px-4 py-3">
                <span className="font-mono font-semibold bg-slate-100 px-2 py-1 rounded">
                  {row.character}
                </span>
              </td>
              <td className="px-4 py-3 text-right">
                {row.frequency}
              </td>
              <td className="px-4 py-3 text-right font-mono text-blue-600">
                {row.probability}
              </td>
              <td className="px-4 py-3 text-right font-mono text-green-600">
                {row.Range_low}
              </td>
              <td className="px-4 py-3 text-right font-mono text-purple-600">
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
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis
          dataKey="character"
          tick={{ fontSize: 12, fill: '#475569' }}
        />
        <YAxis
          tick={{ fontSize: 12, fill: '#475569' }}
          label={{
            value: 'Probability',
            angle: -90,
            position: 'insideLeft',
            style: { fill: '#475569' },
          }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#f1f5f9',
            border: '2px solid #3b82f6',
            borderRadius: '8px',
          }}
          formatter={(value) => value.toFixed(6)}
          labelStyle={{ color: '#1e293b' }}
        />
        <Legend />
        <Bar
          dataKey="probability"
          fill="#3b82f6"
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
  return (
    <div className="lg:col-span-2 space-y-8">
      {/* Probability Table */}
      <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
        <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center">
          <span className="text-green-500 text-2xl mr-2">📊</span>
          Probability Distribution
        </h2>

        {characters.length > 0 ? (
          <ProbabilityTable probabilityTableData={probabilityTableData} />
        ) : (
          <p className="text-slate-500 text-center py-8 italic">
            Enter text to calculate probabilities
          </p>
        )}
      </div>

      {/* Probability Chart */}
      {characters.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-purple-500">
          <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center">
            <span className="text-purple-500 text-2xl mr-2">📈</span>
            Probability Visualization
          </h2>

          <ProbabilityChart chartData={chartData} />
        </div>
      )}
    </div>
  );
}

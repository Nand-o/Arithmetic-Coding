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

const CHART_COLORS = [
  '#4ade9a', '#3b82f6', '#f97316', '#8b5cf6',
  '#f59e0b', '#ec4899', '#06b6d4',
];

function getChartColor(index) {
  return CHART_COLORS[index % CHART_COLORS.length];
}

/* ── Custom Tooltip ─────────────────────────────────────── */
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={{
      background: '#1e1e1e',
      border: '1px solid #333',
      borderRadius: '6px',
      padding: '0.5rem 0.75rem',
    }}>
      <p style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
        color: '#888',
        marginBottom: '4px',
      }}>
        {label}
      </p>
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
              <td>
                <span className="pill pill-accent">{row.character}</span>
              </td>
              <td className="text-right">{row.frequency}</td>
              <td className="text-right" style={{ color: 'var(--text-accent)' }}>
                {row.probability}
              </td>
              <td className="text-right">
                <span className="pill pill-low">{row.Range_low}</span>
              </td>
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
function ProbabilityChart({ chartData }) {
  return (
    <div>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={chartData} margin={{ top: 8, right: 8, bottom: 8, left: -8 }}>
          <CartesianGrid
            stroke="rgba(255,255,255,0.05)"
            strokeDasharray="3 3"
            vertical={false}
          />
          <XAxis
            dataKey="character"
            tick={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, fill: '#666' }}
            axisLine={{ stroke: '#2a2a2a' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, fill: '#666' }}
            axisLine={{ stroke: '#2a2a2a' }}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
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

      {/* Custom HTML legend */}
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
export default function ProbabilitySection({
  characters,
  probabilityTableData,
  chartData,
}) {
  const [sortBy, setSortBy] = useState('default');
  const [activeTab, setActiveTab] = useState('table');

  const getSortedData = () => {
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
      <div className="section-label">
        ∑ Distribusi Probabilitas
      </div>

      <div className="card">
        {/* Tabs + Sort */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.75rem',
          marginBottom: '1rem',
        }}>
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

        {/* Content */}
        {characters.length > 0 ? (
          activeTab === 'table'
            ? <ProbabilityTable probabilityTableData={sortedData} />
            : <ProbabilityChart chartData={chartData} />
        ) : (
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

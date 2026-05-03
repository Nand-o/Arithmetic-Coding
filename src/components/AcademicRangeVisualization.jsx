export default function AcademicRangeVisualization({ intervalLog }) {
  if (!intervalLog || intervalLog.length === 0) {
    return null;
  }

  const DIAGRAM_WIDTH = 100;
  const DIAGRAM_HEIGHT = 240;
  const PADDING = 32;

  // Select key intervals: start, every nth step, and final
  const getKeyIntervals = () => {
    const intervals = [];
    const total = intervalLog.length;

    intervals.push(0);

    const step = Math.ceil((total - 1) / 5);
    for (let i = step; i < total - 1; i += step) {
      if (!intervals.includes(i)) {
        intervals.push(i);
      }
    }

    if (total > 1) {
      intervals.push(total - 1);
    }

    return intervals.sort((a, b) => a - b);
  };

  const keyIntervals = getKeyIntervals();

  return (
    <div>
      {/* Diagram Container */}
      <div style={{ overflowX: 'auto', paddingBottom: '0.5rem' }}>
        <div style={{ display: 'flex', gap: '1.5rem', minWidth: 'max-content', padding: '0.5rem 0' }}>
          {keyIntervals.map((intervalIndex) => {
            const interval = intervalLog[intervalIndex];
            const low = parseFloat(interval.low);
            const high = parseFloat(interval.high);
            const range = high - low;
            const char = interval.character === ' ' ? '␣' : interval.character;

            // Calculate positions
            const topPos = (1.0 - high) * (DIAGRAM_HEIGHT - 2 * PADDING);
            const bottomPos = (1.0 - low) * (DIAGRAM_HEIGHT - 2 * PADDING);
            const intervalHeight = bottomPos - topPos;

            return (
              <div
                key={intervalIndex}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}
              >
                {/* Range value at top */}
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  fontWeight: 500,
                  color: 'var(--text-accent)',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                }}>
                  {range.toFixed(4)}
                </div>

                {/* SVG Diagram */}
                <svg
                  width={DIAGRAM_WIDTH + PADDING}
                  height={DIAGRAM_HEIGHT}
                  style={{
                    borderRadius: '4px',
                    border: '1px solid var(--border-default)',
                    background: 'var(--bg-surface)',
                  }}
                >
                  {/* Y-axis */}
                  <line
                    x1={PADDING}
                    y1={PADDING}
                    x2={PADDING}
                    y2={DIAGRAM_HEIGHT - PADDING}
                    stroke="#2a2a2a"
                    strokeWidth="1"
                  />

                  {/* Scale markers on Y-axis */}
                  {[0, 0.25, 0.5, 0.75, 1.0].map((val) => {
                    const y = PADDING + (1 - val) * (DIAGRAM_HEIGHT - 2 * PADDING);
                    return (
                      <g key={val}>
                        <line
                          x1={PADDING - 4}
                          y1={y}
                          x2={PADDING}
                          y2={y}
                          stroke="#555"
                          strokeWidth="1"
                        />
                        <text
                          x={PADDING - 8}
                          y={y + 3}
                          fontSize="9"
                          fill="#555"
                          textAnchor="end"
                          fontFamily="'IBM Plex Mono', monospace"
                        >
                          {val.toFixed(1)}
                        </text>
                      </g>
                    );
                  })}

                  {/* Range interval box */}
                  <rect
                    x={PADDING + 12}
                    y={topPos + PADDING}
                    width={36}
                    height={Math.max(intervalHeight, 3)}
                    fill="rgba(74, 222, 154, 0.15)"
                    stroke="#4ade9a"
                    strokeWidth="1"
                    strokeDasharray={intervalIndex === 0 ? '0' : '4,3'}
                    rx="2"
                  />

                  {/* Character label */}
                  <text
                    x={PADDING + 30}
                    y={PADDING + (topPos + bottomPos) / 2 + 4}
                    fontSize="14"
                    fontWeight="500"
                    textAnchor="middle"
                    fill="#4ade9a"
                    fontFamily="'IBM Plex Mono', monospace"
                  >
                    {char}
                  </text>

                  {/* Range indicator lines */}
                  <line
                    x1={PADDING + 8}
                    y1={topPos + PADDING}
                    x2={PADDING + 12}
                    y2={topPos + PADDING}
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />
                  <line
                    x1={PADDING + 8}
                    y1={bottomPos + PADDING}
                    x2={PADDING + 12}
                    y2={bottomPos + PADDING}
                    stroke="#f97316"
                    strokeWidth="2"
                  />
                </svg>

                {/* Low and High values at bottom */}
                <div style={{ textAlign: 'center', width: '100%' }}>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    color: 'var(--pill-low-text)',
                  }}>
                    {low.toFixed(4)}
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    color: 'var(--pill-high-text)',
                  }}>
                    {high.toFixed(4)}
                  </div>
                </div>

                {/* Step label */}
                <div className="small-metadata">
                  step {intervalIndex}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend + Stats row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '0.75rem',
        marginTop: '1.25rem',
      }}>
        <div className="card" style={{ padding: '0.75rem 1rem' }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: 'var(--text-faint)',
            marginBottom: '4px',
          }}>
            Interval Awal
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '16px',
            fontWeight: 500,
            color: 'var(--text-primary)',
          }}>
            [0, 1.0]
          </div>
        </div>

        <div className="card" style={{ padding: '0.75rem 1rem' }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: 'var(--text-faint)',
            marginBottom: '4px',
          }}>
            Interval Akhir
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            fontWeight: 500,
            color: 'var(--text-accent)',
          }}>
            [{parseFloat(intervalLog[intervalLog.length - 1].low).toFixed(5)},
            {parseFloat(intervalLog[intervalLog.length - 1].high).toFixed(5)})
          </div>
        </div>

        <div className="card" style={{ padding: '0.75rem 1rem' }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: 'var(--text-faint)',
            marginBottom: '4px',
          }}>
            Rasio Kompresi
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '16px',
            fontWeight: 500,
            color: 'var(--text-accent)',
          }}>
            {(1 / parseFloat(intervalLog[intervalLog.length - 1].range)).toFixed(2)}x
          </div>
        </div>
      </div>

      {/* Reading guide */}
      <div style={{
        marginTop: '1rem',
        display: 'flex',
        gap: '1.5rem',
        flexWrap: 'wrap',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '12px', height: '3px', background: '#3b82f6', borderRadius: '1px' }} />
          <span className="small-metadata">Batas Low</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '12px', height: '3px', background: '#f97316', borderRadius: '1px' }} />
          <span className="small-metadata">Batas High</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '12px', height: '12px', border: '1px solid #4ade9a', borderRadius: '2px', background: 'rgba(74, 222, 154, 0.15)' }} />
          <span className="small-metadata">Interval aktif</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '16px', height: '0', borderTop: '1px dashed #4ade9a' }} />
          <span className="small-metadata">Penyempitan</span>
        </div>
      </div>
    </div>
  );
}

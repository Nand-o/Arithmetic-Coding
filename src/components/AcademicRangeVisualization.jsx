import { useState } from 'react';

export default function AcademicRangeVisualization({ intervalLog }) {
    if (!intervalLog || intervalLog.length === 0) {
        return null;
    }

    const DIAGRAM_WIDTH = 120;
    const DIAGRAM_HEIGHT = 280;
    const PADDING = 40;

    // Select key intervals: start, every nth step, and final
    const getKeyIntervals = () => {
        const intervals = [];
        const total = intervalLog.length;

        // Always include start
        intervals.push(0);

        // Add steps with equal spacing
        const step = Math.ceil((total - 1) / 5);
        for (let i = step; i < total - 1; i += step) {
            if (!intervals.includes(i)) {
                intervals.push(i);
            }
        }

        // Always include final
        if (total > 1) {
            intervals.push(total - 1);
        }

        return intervals.sort((a, b) => a - b);
    };

    const keyIntervals = getKeyIntervals();
    const maxRangeValue = 1.0;

    return (
        <div 
          className="rounded-sm p-8 border-2 mb-8 transition-smooth animate-scale-in"
          style={{ 
            background: 'linear-gradient(135deg, #FDF6E9 0%, #F5EEDC 100%)',
            borderColor: '#EDCE76',
            boxShadow: '0 10px 30px rgba(70, 90, 51, 0.1)'
          }}
        >
            <h3 className="text-lg font-bold mb-2 transition-smooth" style={{ color: '#465A33' }}>
                Tampilan Grafis Range yang Menyempit
            </h3>

            <p className="text-sm mb-8 transition-smooth" style={{ color: '#465A33' }}>
                Visualisasi akademis menunjukkan penyempitan interval pada langkah pemrosesan kunci:
            </p>

            {/* Diagram Container */}
            <div className="overflow-x-auto rounded-sm p-6 border transition-smooth" style={{ backgroundColor: '#FDF6E9', borderColor: '#EDCE76' }}>
                <div className="flex gap-8 min-w-max pb-4">
                    {keyIntervals.map((intervalIndex) => {
                        const interval = intervalLog[intervalIndex];
                        const low = parseFloat(interval.low);
                        const high = parseFloat(interval.high);
                        const range = high - low;
                        const char = interval.character === ' ' ? 'S' : interval.character.toUpperCase();

                        // Calculate positions
                        const topPos = (1.0 - high) * (DIAGRAM_HEIGHT - 2 * PADDING);
                        const bottomPos = (1.0 - low) * (DIAGRAM_HEIGHT - 2 * PADDING);
                        const intervalHeight = bottomPos - topPos;

                        return (
                            <div
                                key={intervalIndex}
                                className="flex flex-col items-center gap-2"
                            >
                                {/* Range value at top */}
                                <div className="text-center h-8 flex items-center">
                                    <span className="text-lg font-bold transition-smooth" style={{ color: '#465A33' }}>
                                        {range.toFixed(4)}
                                    </span>
                                </div>

                                {/* SVG Diagram */}
                                <svg
                                    width={DIAGRAM_WIDTH + PADDING}
                                    height={DIAGRAM_HEIGHT}
                                    className="border-2 transition-smooth hover:shadow-lg rounded-sm"
                                    style={{ backgroundColor: '#FDF6E9', borderColor: '#EDCE76' }}
                                >
                                    {/* Y-axis */}
                                    <line
                                        x1={PADDING}
                                        y1={PADDING}
                                        x2={PADDING}
                                        y2={DIAGRAM_HEIGHT - PADDING}
                                        stroke="#465A33"
                                        strokeWidth="2"
                                    />

                                    {/* X-axis (bottom line) */}
                                    <line
                                        x1={PADDING - 5}
                                        y1={DIAGRAM_HEIGHT - PADDING}
                                        x2={DIAGRAM_WIDTH + PADDING}
                                        y2={DIAGRAM_HEIGHT - PADDING}
                                        stroke="#465A33"
                                        strokeWidth="2"
                                    />

                                    {/* Scale markers on Y-axis */}
                                    {[0, 0.25, 0.5, 0.75, 1.0].map((val) => {
                                        const y = PADDING + (1 - val) * (DIAGRAM_HEIGHT - 2 * PADDING);
                                        return (
                                            <g key={val}>
                                                <line
                                                    x1={PADDING - 5}
                                                    y1={y}
                                                    x2={PADDING}
                                                    y2={y}
                                                    stroke="#EDCE76"
                                                    strokeWidth="1"
                                                />
                                                <text
                                                    x={PADDING - 15}
                                                    y={y + 4}
                                                    fontSize="10"
                                                    fill="#465A33"
                                                    fontWeight="500"
                                                >
                                                    {val.toFixed(2)}
                                                </text>
                                            </g>
                                        );
                                    })}

                                    {/* Range interval box */}
                                    <rect
                                        x={PADDING + 20}
                                        y={topPos + PADDING}
                                        width={40}
                                        height={Math.max(intervalHeight, 5)}
                                        fill="none"
                                        stroke="#EDCE76"
                                        strokeWidth="2"
                                        strokeDasharray={intervalIndex === 0 ? '0' : '4,4'}
                                    />

                                    {/* Character label background circle */}
                                    <circle
                                        cx={PADDING + 40}
                                        cy={PADDING + (topPos + bottomPos) / 2}
                                        r="18"
                                        fill="#EDCE76"
                                        stroke="#465A33"
                                        strokeWidth="2"
                                    />

                                    {/* Character label in middle */}
                                    <text
                                        x={PADDING + 40}
                                        y={PADDING + (topPos + bottomPos) / 2 + 7}
                                        fontSize="24"
                                        fontWeight="bold"
                                        textAnchor="middle"
                                        fill="#465A33"
                                    >
                                        {char}
                                    </text>

                                    {/* Connecting lines to show range */}
                                    <line
                                        x1={PADDING + 10}
                                        y1={topPos + PADDING}
                                        x2={PADDING + 15}
                                        y2={topPos + PADDING}
                                        stroke="#22c55e"
                                        strokeWidth="3"
                                    />
                                    <line
                                        x1={PADDING + 10}
                                        y1={bottomPos + PADDING}
                                        x2={PADDING + 15}
                                        y2={bottomPos + PADDING}
                                        stroke="#ef4444"
                                        strokeWidth="3"
                                    />
                                </svg>

                                {/* Low and High values at bottom */}
                                <div className="text-center w-full pt-2 border-t-2 transition-smooth" style={{ borderColor: '#EDCE76' }}>
                                    <div className="text-xs font-mono mb-1" style={{ color: '#465A33' }}>
                                        <span style={{ fontWeight: 'bold' }}>{high.toFixed(4)}</span>
                                    </div>
                                    <div className="text-xs font-mono" style={{ color: '#465A33' }}>
                                        <span style={{ fontWeight: 'bold' }}>{low.toFixed(4)}</span>
                                    </div>
                                </div>

                                {/* Step label */}
                                <div className="text-xs font-semibold mt-1 transition-smooth" style={{ color: '#465A33' }}>
                                    Langkah {intervalIndex}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Legend */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="rounded-sm p-4 border-2 transition-smooth hover:shadow-md" 
                  style={{ 
                    background: 'linear-gradient(135deg, #FDF6E9 0%, #F5EEDC 100%)',
                    borderColor: '#EDCE76'
                  }}>
                    <h4 className="font-semibold mb-3 text-sm transition-smooth" style={{ color: '#465A33' }}>
                        Cara Membaca:
                    </h4>
                    <ul className="text-sm transition-smooth space-y-2" style={{ color: '#465A33' }}>
                        <li>• Setiap diagram menunjukkan satu langkah pemrosesan</li>
                        <li>• Sumbu vertikal mewakili range nilai [0, 1]</li>
                        <li>• Kotak emas menunjukkan interval aktif [low, high)</li>
                        <li>• Garis putus-putus menunjukkan penyempitan interval</li>
                        <li>• Karakter di tengah menunjukkan simbol saat ini</li>
                    </ul>
                </div>

                <div className="rounded-sm p-4 border-2 transition-smooth hover:shadow-md"
                  style={{ 
                    background: 'linear-gradient(135deg, #FDF6E9 0%, #F5EEDC 100%)',
                    borderColor: '#EDCE76'
                  }}>
                    <h4 className="font-semibold mb-3 text-sm transition-smooth" style={{ color: '#465A33' }}>
                        Panduan Warna:
                    </h4>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 rounded transition-smooth" style={{ borderColor: '#22c55e', backgroundColor: 'rgba(34, 197, 94, 0.1)' }}></div>
                            <span className="text-sm transition-smooth" style={{ color: '#465A33' }}>Batas High (atas)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 rounded transition-smooth" style={{ borderColor: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)' }}></div>
                            <span className="text-sm transition-smooth" style={{ color: '#465A33' }}>Batas Low (bawah)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 rounded transition-smooth" style={{ borderColor: '#EDCE76' }}></div>
                            <span className="text-sm transition-smooth" style={{ color: '#465A33' }}>Interval saat ini</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-16 h-0.5 border-t-2 border-dashed transition-smooth" style={{ borderColor: '#EDCE76' }}></div>
                            <span className="text-sm transition-smooth" style={{ color: '#465A33' }}>Indikator penyempitan</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Statistics */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <div className="rounded-sm p-4 border-2 transition-smooth hover:shadow-md hover:scale-105"
                  style={{ 
                    background: 'linear-gradient(135deg, #EDCE76 0%, #D4B744 100%)',
                    borderColor: '#465A33'
                  }}>
                    <p className="text-xs font-semibold mb-2 transition-smooth" style={{ color: '#465A33' }}>INTERVAL AWAL</p>
                    <p className="text-3xl font-bold transition-smooth" style={{ color: '#465A33' }}>[0, 1.0]</p>
                </div>
                <div className="rounded-sm p-4 border-2 transition-smooth hover:shadow-md hover:scale-105"
                  style={{ 
                    background: 'linear-gradient(135deg, #FDF6E9 0%, #F5EEDC 100%)',
                    borderColor: '#EDCE76'
                  }}>
                    <p className="text-xs font-semibold mb-2 transition-smooth" style={{ color: '#465A33' }}>INTERVAL AKHIR</p>
                    <p className="text-lg font-mono transition-smooth" style={{ color: '#465A33' }}>
                        [{parseFloat(intervalLog[intervalLog.length - 1].low).toFixed(5)}, {parseFloat(intervalLog[intervalLog.length - 1].high).toFixed(5)})
                    </p>
                </div>
                <div className="rounded-sm p-4 border-2 transition-smooth hover:shadow-md hover:scale-105"
                  style={{ 
                    background: 'linear-gradient(135deg, #EDCE76 0%, #D4B744 100%)',
                    borderColor: '#465A33'
                  }}>
                    <p className="text-xs font-semibold mb-2 transition-smooth" style={{ color: '#465A33' }}>RASIO KOMPRESI</p>
                    <p className="text-3xl font-bold transition-smooth" style={{ color: '#465A33' }}>
                        {(
                            1 /
                            parseFloat(
                                intervalLog[intervalLog.length - 1].range
                            )
                        ).toFixed(2)}
                        x
                    </p>
                </div>
            </div>
        </div>
    );
}

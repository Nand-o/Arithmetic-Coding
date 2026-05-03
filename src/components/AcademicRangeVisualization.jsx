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
        <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-8 border-2 border-slate-200 mb-8">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center">
                <span className="text-blue-600 text-2xl mr-3">📐</span>
                Graphical Display of Shrinking Ranges
            </h3>

            <p className="text-sm text-slate-600 mb-8">
                Academic visualization showing interval narrowing at key processing steps:
            </p>

            {/* Diagram Container */}
            <div className="overflow-x-auto bg-white rounded-lg p-6 border border-slate-300">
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
                                    <span className="text-lg font-bold text-slate-900">
                                        {range.toFixed(4)}
                                    </span>
                                </div>

                                {/* SVG Diagram */}
                                <svg
                                    width={DIAGRAM_WIDTH + PADDING}
                                    height={DIAGRAM_HEIGHT}
                                    className="border border-slate-400 bg-white"
                                >
                                    {/* Y-axis */}
                                    <line
                                        x1={PADDING}
                                        y1={PADDING}
                                        x2={PADDING}
                                        y2={DIAGRAM_HEIGHT - PADDING}
                                        stroke="#333"
                                        strokeWidth="2"
                                    />

                                    {/* X-axis (bottom line) */}
                                    <line
                                        x1={PADDING - 5}
                                        y1={DIAGRAM_HEIGHT - PADDING}
                                        x2={DIAGRAM_WIDTH + PADDING}
                                        y2={DIAGRAM_HEIGHT - PADDING}
                                        stroke="#333"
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
                                                    stroke="#666"
                                                    strokeWidth="1"
                                                />
                                                <text
                                                    x={PADDING - 15}
                                                    y={y + 4}
                                                    fontSize="10"
                                                    textAnchor="end"
                                                    className="text-slate-700"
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
                                        stroke="#2563eb"
                                        strokeWidth="2"
                                        strokeDasharray={intervalIndex === 0 ? '0' : '4,4'}
                                    />

                                    {/* Character label background circle */}
                                    <circle
                                        cx={PADDING + 40}
                                        cy={PADDING + (topPos + bottomPos) / 2}
                                        r="18"
                                        fill="#dbeafe"
                                        stroke="#2563eb"
                                        strokeWidth="2"
                                    />

                                    {/* Character label in middle */}
                                    <text
                                        x={PADDING + 40}
                                        y={PADDING + (topPos + bottomPos) / 2 + 7}
                                        fontSize="24"
                                        fontWeight="bold"
                                        textAnchor="middle"
                                        fill="#1d4ed8"
                                    >
                                        {char}
                                    </text>

                                    {/* Connecting lines to show range */}
                                    <line
                                        x1={PADDING + 10}
                                        y1={topPos + PADDING}
                                        x2={PADDING + 15}
                                        y2={topPos + PADDING}
                                        stroke="#059669"
                                        strokeWidth="2"
                                    />
                                    <line
                                        x1={PADDING + 10}
                                        y1={bottomPos + PADDING}
                                        x2={PADDING + 15}
                                        y2={bottomPos + PADDING}
                                        stroke="#7c3aed"
                                        strokeWidth="2"
                                    />
                                </svg>

                                {/* Low and High values at bottom */}
                                <div className="text-center w-full pt-2 border-t border-slate-300">
                                    <div className="text-xs font-mono text-slate-700 mb-1">
                                        <span className="text-green-600">{high.toFixed(4)}</span>
                                    </div>
                                    <div className="text-xs font-mono text-slate-700">
                                        <span className="text-purple-600">{low.toFixed(4)}</span>
                                    </div>
                                </div>

                                {/* Step label */}
                                <div className="text-xs font-semibold text-slate-600 mt-1">
                                    Step {intervalIndex}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Legend */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-semibold text-blue-900 mb-3 text-sm">📝 How to Read:</h4>
                    <ul className="text-sm text-blue-800 space-y-2">
                        <li>• Each diagram shows one processing step</li>
                        <li>• Vertical axis represents the value range [0, 1]</li>
                        <li>• Blue boxes show the active interval [low, high)</li>
                        <li>• Dashed lines indicate interval narrowing</li>
                        <li>• Character in the middle shows current symbol</li>
                    </ul>
                </div>

                <div className="bg-slate-100 rounded-lg p-4 border border-slate-300">
                    <h4 className="font-semibold text-slate-900 mb-3 text-sm">🎨 Color Guide:</h4>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-green-600 rounded"></div>
                            <span className="text-sm text-slate-700">High boundary (top)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-purple-600 rounded"></div>
                            <span className="text-sm text-slate-700">Low boundary (bottom)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-blue-600 rounded"></div>
                            <span className="text-sm text-slate-700">Current interval</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-16 h-0.5 border-t-2 border-dashed border-blue-600"></div>
                            <span className="text-sm text-slate-700">Narrowing indicator</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Statistics */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border-2 border-blue-300">
                    <p className="text-xs text-blue-700 font-semibold mb-2">INITIAL INTERVAL</p>
                    <p className="text-3xl font-bold text-blue-600">[0, 1.0]</p>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border-2 border-orange-300">
                    <p className="text-xs text-orange-700 font-semibold mb-2">FINAL INTERVAL</p>
                    <p className="text-lg font-mono text-orange-600">
                        [{parseFloat(intervalLog[intervalLog.length - 1].low).toFixed(5)}, {parseFloat(intervalLog[intervalLog.length - 1].high).toFixed(5)})
                    </p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border-2 border-green-300">
                    <p className="text-xs text-green-700 font-semibold mb-2">COMPRESSION RATIO</p>
                    <p className="text-3xl font-bold text-green-600">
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

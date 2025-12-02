'use client';

import React, { useState } from 'react';

type TimeRange = '12H' | '1D' | '3D' | '3W' | '1M';

export default function PriceChart() {
  const [selectedRange, setSelectedRange] = useState<TimeRange>('1D');

  const timeRanges: TimeRange[] = ['12H', '1D', '3D', '3W', '1M'];

  // Generate mock chart data points
  const generateChartPath = () => {
    const points: string[] = [];
    const height = 200;
    const width = 600;
    let lastY = height / 2;

    for (let i = 0; i <= 100; i++) {
      const x = (i / 100) * width;
      const randomChange = (Math.random() - 0.5) * 40;
      lastY = Math.max(20, Math.min(height - 20, lastY + randomChange));
      points.push(`${i === 0 ? 'M' : 'L'} ${x} ${lastY}`);
    }

    return points.join(' ');
  };

  const chartPath = React.useMemo(() => generateChartPath(), [selectedRange]);

  return (
    <div className="flex-1 bg-white rounded-2xl border border-gray-100 p-6">
      {/* Header */}
      <div className="mb-6">
        <p className="text-sm text-gray-500 mb-1">USDC / USD</p>
        <p className="text-3xl font-bold text-[#111111]">0.999802</p>
      </div>

      {/* Chart */}
      <div className="relative h-[200px] mb-6">
        <svg
          viewBox="0 0 600 200"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          {/* Grid lines */}
          <defs>
            <pattern id="grid" width="60" height="40" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 40" fill="none" stroke="#f0f0f0" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Chart line */}
          <path
            d={chartPath}
            fill="none"
            stroke="#0051FF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Time Range Selector */}
      <div className="flex justify-end gap-2">
        {timeRanges.map((range) => (
          <button
            key={range}
            onClick={() => setSelectedRange(range)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              selectedRange === range
                ? 'bg-[#0051FF] text-white'
                : 'bg-[#F7F7F7] text-gray-600 hover:bg-gray-200'
            }`}
          >
            {range}
          </button>
        ))}
      </div>
    </div>
  );
}

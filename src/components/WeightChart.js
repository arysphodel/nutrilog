import React from 'react';

function WeightChart({ weightLogs }) {
  if (weightLogs.length === 0) {
    return (
      <div className="weight-chart">
        <h3>Weight Trend</h3>
        <p className="no-data">Add at least 2 weight entries to see your trend chart.</p>
      </div>
    );
  }

  // Sort by date
  const sortedLogs = [...weightLogs].sort((a, b) => new Date(a.date) - new Date(b.date));

  // Calculate chart dimensions and scaling
  const weights = sortedLogs.map(log => log.weight);
  const minWeight = Math.min(...weights);
  const maxWeight = Math.max(...weights);
  const weightRange = maxWeight - minWeight || 10; // Default range if all weights are the same
  
  const chartHeight = 300;
  const chartWidth = 600;
  const padding = 40;
  const graphHeight = chartHeight - (padding * 2);
  const graphWidth = chartWidth - (padding * 2);

  // Calculate points for the line
  const points = sortedLogs.map((log, index) => {
    const x = padding + (index / Math.max(sortedLogs.length - 1, 1)) * graphWidth;
    const y = chartHeight - padding - ((log.weight - minWeight) / weightRange) * graphHeight;
    return { x, y, weight: log.weight, date: log.date };
  });

  // Create path for the line
  const linePath = points.map((point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`;
    return `L ${point.x} ${point.y}`;
  }).join(' ');

  // Calculate statistics
  const startWeight = sortedLogs[0].weight;
  const currentWeight = sortedLogs[sortedLogs.length - 1].weight;
  const weightChange = currentWeight - startWeight;
  const percentChange = ((weightChange / startWeight) * 100).toFixed(1);
  const unit = sortedLogs[0].unit || 'lbs';

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="weight-chart">
      <h3>Weight Trend</h3>
      
      {/* Statistics */}
      <div className="weight-stats">
        <div className="weight-stat">
          <span className="stat-label">Starting</span>
          <span className="stat-value">{startWeight} {unit}</span>
        </div>
        <div className="weight-stat">
          <span className="stat-label">Current</span>
          <span className="stat-value">{currentWeight} {unit}</span>
        </div>
        <div className="weight-stat">
          <span className="stat-label">Change</span>
          <span className={`stat-value ${weightChange < 0 ? 'negative' : weightChange > 0 ? 'positive' : ''}`}>
            {weightChange > 0 ? '+' : ''}{weightChange.toFixed(1)} {unit}
            <span className="stat-percent">({percentChange > 0 ? '+' : ''}{percentChange}%)</span>
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="chart-container">
        <svg width="100%" height={chartHeight} viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
          {/* Grid lines */}
          {[0, 1, 2, 3, 4].map(i => {
            const y = padding + (i / 4) * graphHeight;
            const weight = (maxWeight - (i / 4) * weightRange).toFixed(1);
            return (
              <g key={i}>
                <line
                  x1={padding}
                  y1={y}
                  x2={chartWidth - padding}
                  y2={y}
                  stroke="#e0e0e0"
                  strokeWidth="1"
                />
                <text
                  x={padding - 10}
                  y={y + 5}
                  textAnchor="end"
                  fontSize="12"
                  fill="#666"
                >
                  {weight}
                </text>
              </g>
            );
          })}

          {/* Line chart */}
          <path
            d={linePath}
            fill="none"
            stroke="#4CAF50"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data points */}
          {points.map((point, index) => (
            <g key={index}>
              <circle
                cx={point.x}
                cy={point.y}
                r="6"
                fill="#4CAF50"
                stroke="white"
                strokeWidth="2"
              />
              {/* Date labels (show every other or based on count) */}
              {(sortedLogs.length <= 7 || index % Math.ceil(sortedLogs.length / 7) === 0) && (
                <text
                  x={point.x}
                  y={chartHeight - padding + 20}
                  textAnchor="middle"
                  fontSize="11"
                  fill="#666"
                >
                  {formatDate(point.date)}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

export default WeightChart;
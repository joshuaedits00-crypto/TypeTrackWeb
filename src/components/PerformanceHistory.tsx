import React from "react";

interface PerformanceHistoryProps {
  history: number[]; // WPM history
}

export const PerformanceHistory: React.FC<PerformanceHistoryProps> = ({ history }) => {
  // If history has less than 6 elements, pad it with sample data
  const sampleData = [75, 77, 81, 79, 84, 83];
  const chartData = history.length > 0 ? history.slice(-6) : sampleData;

  // Calculate average WPM
  const averageWpm = chartData.length > 0 
    ? Math.round((chartData.reduce((a, b) => a + b, 0) / chartData.length) * 10) / 10 
    : 79.8;

  // Dynamic feedback subtitle based on performance
  const getFeedbackMessage = () => {
    if (chartData.length < 2) return "Start typing to build your history!";
    const latest = chartData[chartData.length - 1];
    const prev = chartData[chartData.length - 2];
    if (latest > prev) return "You're improving! Your best run yet!";
    if (latest === prev) return "Steady pace! Keep pushing for more speed.";
    return "Keep practicing! Accuracy and consistency build speed.";
  };

  // SVG Chart Layout math
  const width = 600;
  const height = 150;
  const paddingX = 40;
  const paddingY = 25;

  const minVal = Math.max(0, Math.min(...chartData) - 8);
  const maxVal = Math.max(...chartData) + 8;
  const valRange = maxVal - minVal || 10;

  const points = chartData.map((val, idx) => {
    // Distribute X evenly across available width
    const totalSteps = chartData.length - 1 || 1;
    const x = paddingX + (idx / totalSteps) * (width - 2 * paddingX);
    
    // Scale Y between padding bounds
    const ratio = (val - minVal) / valRange;
    const y = height - paddingY - ratio * (height - 2 * paddingY);
    
    return { x, y, val };
  });

  // Build SVG path strings
  const pathD = points.length > 0 
    ? `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(" ")
    : "";

  const areaD = points.length > 0
    ? `${pathD} L ${points[points.length - 1].x} ${height - 15} L ${points[0].x} ${height - 15} Z`
    : "";

  return (
    <section id="progress" className="mx-auto max-w-4xl px-6 py-8">
      <div className="rounded-2xl border border-brand-border bg-brand-card p-6 md:p-8 shadow-md">
        
        {/* Header Block */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold text-white">Performance History</h3>
            <p className="mt-1 text-xs text-blue-400 font-medium">
              {getFeedbackMessage()}
            </p>
          </div>
          
          <div className="text-right">
            <span className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase">
              Average
            </span>
            <div className="text-xl font-bold text-white md:text-2xl mt-0.5">
              {averageWpm} <span className="text-xs font-semibold text-neutral-500 uppercase">WPM</span>
            </div>
          </div>
        </div>

        {/* Chart SVG */}
        <div className="mt-8 relative w-full h-[180px]">
          <svg
            className="w-full h-full"
            viewBox={`0 0 ${width} ${height}`}
            preserveAspectRatio="none"
          >
            <defs>
              {/* Fade blue gradient to transparent */}
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Grid Line (subtle baseline) */}
            <line
              x1={paddingX}
              y1={height - 15}
              x2={width - paddingX}
              y2={height - 15}
              stroke="#22252e"
              strokeWidth={1}
            />

            {/* Gradient Area Fill */}
            {areaD && <path d={areaD} fill="url(#chartGradient)" />}

            {/* Line Path */}
            {pathD && (
              <path
                d={pathD}
                fill="none"
                stroke="#93c5fd" // Light blue line
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Interactive / Value Dots */}
            {points.map((p, idx) => (
              <g key={idx}>
                {/* Outer shadow/glow circle */}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={6}
                  fill="#15171e"
                  stroke="#3b82f6"
                  strokeWidth={2}
                />
                {/* Inner white circle */}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={3}
                  fill="#ffffff"
                />
              </g>
            ))}
          </svg>

          {/* X Axis Labels overlay */}
          <div className="absolute bottom-0 left-0 w-full flex justify-between px-[32px] text-[10px] font-semibold text-neutral-500">
            {points.map((_, idx) => {
              const isLast = idx === points.length - 1;
              const label = isLast ? "Latest" : `Trial ${idx + 1}`;
              return <span key={idx}>{label}</span>;
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

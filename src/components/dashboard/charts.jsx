import React from 'react';

// Small, dependency-free SVG chart primitives for the dashboard.
// The project has no chart library installed; these keep the bundle light
// and match the site's existing hand-built visual style.

export function MiniBarChart({ data, height = 120, barColor = '#2F6B4C', mutedText = '#3D4A58' }) {
  if (!data || data.length === 0) return null;
  const max = Math.max(1, ...data.map((d) => d.value));
  const barWidth = 100 / data.length;

  return (
    <svg viewBox={`0 0 100 ${height}`} className="w-full" style={{ height }} preserveAspectRatio="none">
      {data.map((d, i) => {
        const barHeight = (d.value / max) * (height - 22);
        const x = i * barWidth + barWidth * 0.18;
        const w = barWidth * 0.64;
        return (
          <g key={d.label + i}>
            <rect
              x={x}
              y={height - 18 - barHeight}
              width={w}
              height={Math.max(barHeight, d.value > 0 ? 2 : 0)}
              rx={1.5}
              fill={barColor}
              opacity={0.85}
            />
            <text
              x={i * barWidth + barWidth / 2}
              y={height - 5}
              fontSize="6"
              textAnchor="middle"
              fill={mutedText}
            >
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function MiniLineChart({ data, height = 120, lineColor = '#10263F', mutedText = '#3D4A58' }) {
  if (!data || data.length === 0) return null;
  const max = Math.max(1, ...data.map((d) => d.value));
  const min = Math.min(0, ...data.map((d) => d.value));
  const range = max - min || 1;
  const stepX = data.length > 1 ? 100 / (data.length - 1) : 0;

  const points = data.map((d, i) => {
    const x = data.length > 1 ? i * stepX : 50;
    const y = height - 18 - ((d.value - min) / range) * (height - 28);
    return { x, y, value: d.value };
  });

  const pathD = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
    .join(' ');
  const areaD = `${pathD} L ${points[points.length - 1].x.toFixed(2)} ${height - 18} L ${points[0].x.toFixed(2)} ${height - 18} Z`;

  if (data.length === 0) return null;

  return (
    <svg viewBox={`0 0 100 ${height}`} className="w-full" style={{ height }} preserveAspectRatio="none">
      <path d={areaD} fill={lineColor} opacity={0.12} />
      <path d={pathD} fill="none" stroke={lineColor} strokeWidth={1.6} vectorEffect="non-scaling-stroke" />
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={1.6} fill={lineColor} />
      ))}
      {data.length <= 8 &&
        data.map((d, i) => (
          <text
            key={`lbl-${i}`}
            x={points[i].x}
            y={height - 5}
            fontSize="5.5"
            textAnchor="middle"
            fill={mutedText}
          >
            {d.label}
          </text>
        ))}
    </svg>
  );
}

export function MiniDonut({ correct, incorrect, unattempted = 0, size = 96 }) {
  const total = correct + incorrect + unattempted;
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const safeTotal = total || 1;

  const segments = [
    { value: correct, color: '#3D6350' },
    { value: incorrect, color: '#C14545' },
    { value: unattempted, color: '#D9C69C' },
  ];

  let offset = 0;
  return (
    <svg viewBox="0 0 96 96" width={size} height={size}>
      <g transform="rotate(-90 48 48)">
        {segments.map((seg, i) => {
          const fraction = seg.value / safeTotal;
          const dash = fraction * circumference;
          const circle = (
            <circle
              key={i}
              cx="48"
              cy="48"
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth="14"
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offset}
            />
          );
          offset += dash;
          return circle;
        })}
      </g>
      <text x="48" y="44" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#101C2C">
        {total ? Math.round((correct / safeTotal) * 100) : 0}%
      </text>
      <text x="48" y="58" textAnchor="middle" fontSize="7" fill="#3D4A58">
        Accuracy
      </text>
    </svg>
  );
}

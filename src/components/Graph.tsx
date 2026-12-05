import { circle } from '../lib/graph.ts';
export const palette = [
  '#2563eb',
  '#d97706',
  '#16834b',
  '#9333ea',
  '#0891b2',
  '#db2777',
];
export default function Graph({
  n,
  edges,
  points = circle(n),
  labels = [],
  edgeColors = [],
  nodeColors = [],
  title = 'Graph diagram',
}: {
  n: number;
  edges: number[][];
  points?: number[][];
  labels?: (string | number)[];
  edgeColors?: (string | undefined)[];
  nodeColors?: (string | undefined)[];
  title?: string;
}) {
  return (
    <svg
      className="diagram"
      viewBox="0 0 300 210"
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={points[a][0]}
          y1={points[a][1]}
          x2={points[b][0]}
          y2={points[b][1]}
          stroke={edgeColors[i] || 'currentColor'}
          strokeOpacity={edgeColors[i] ? 1 : 0.65}
          strokeWidth="2.5"
        />
      ))}
      {points.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="13" fill={nodeColors[i] || '#2563eb'} />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fill="white">
            {labels[i] ?? i + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}

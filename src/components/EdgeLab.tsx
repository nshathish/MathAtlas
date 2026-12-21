import { useState } from 'react';
const points = [
  [50, 45],
  [250, 45],
  [250, 175],
  [50, 175],
];
const labels = 'ABCD';
export default function EdgeLab() {
  const [closed, set] = useState(false);
  const edges = [[0, 1], [1, 2], [2, 3], ...(closed ? [[3, 0]] : [])];
  const A = points.map((_, i) =>
    points.map((_, j) =>
      Number(edges.some((e) => e.includes(i) && e.includes(j) && i !== j)),
    ),
  );
  const d = A.map((r) => r.reduce((a, b) => a + b, 0));
  return (
    <section className="lab">
      <strong>Experiment · Close the path</strong>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-evenly',
          gap: 16,
        }}
      >
        <svg
          viewBox="0 0 300 220"
          style={{
            width: 300,
            maxWidth: '100%',
            background: 'white',
            borderRadius: 14,
          }}
          role="img"
          aria-label={closed ? 'Square ABCDA' : 'Path ABCD'}
        >
          {edges.map(([i, j]) => (
            <line
              key={i}
              x1={points[i][0]}
              y1={points[i][1]}
              x2={points[j][0]}
              y2={points[j][1]}
              stroke={i === 3 ? '#169758' : '#2563eb'}
              strokeWidth="5"
            />
          ))}
          {points.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="25" fill="#475569" />
              <text
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                fill="white"
                fontSize="25"
                fontWeight="700"
              >
                {labels[i]}
              </text>
            </g>
          ))}
        </svg>
        <div>
          <strong>Adjacency matrix</strong>
          <table>
            <thead>
              <tr>
                <th></th>
                {[...labels].map((l) => (
                  <th key={l}>{l}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {A.map((r, i) => (
                <tr key={i}>
                  <th>{labels[i]}</th>
                  {r.map((v, j) => (
                    <td
                      key={j}
                      style={{
                        color:
                          closed && Math.abs(i - j) === 3
                            ? '#159858'
                            : undefined,
                      }}
                    >
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <button onClick={() => set(!closed)}>
        {closed ? 'Remove AD' : 'Add AD'}
      </button>
      <p aria-live="polite">
        Degrees in order · {d.join(', ')}
        <br />
        Degree sum · {2 * edges.length} = 2 × {edges.length} edges
        <br />
        Algebraic connectivity · {closed ? '2' : '2 − √2 ≈ 0.586'}
      </p>
    </section>
  );
}

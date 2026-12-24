import { useState } from 'react';

const examples = {
  adjacency: [
    ['Endpoint input', 2, 3, 5],
    ['Same sums', 4, 3, 3],
    ['Degrees', 1, 1, 1],
  ],
  cycles: [
    ['Constant', 1, 1, 1, 1],
    ['Alternating', 1, -1, 1, -1],
    ['Opposite pair', 1, 0, -1, 0],
    ['Other pair', 0, 1, 0, -1],
  ],
  walks: [
    ['Start at A', 1, 0, 0],
    ['Start at B', 0, 1, 0],
    ['Start at C', 0, 0, 1],
  ],
  positive: [
    ['Flat', 2, 2, 2],
    ['Ramp', 1, 3, 4],
    ['Peak', 1, 4, 1],
  ],
  radius: [
    ['Constant', 1, 1, 1, 1],
    ['Alternating', 1, -1, 1, -1],
    ['Rotate once', -1, 1, -1, 1],
  ],
  decomposition: [
    ['Original', 3, 1],
    ['Constant part', 2, 2],
    ['Opposite part', 1, -1],
  ],
} as const;

export default function SpectrumLab({
  lesson,
}: {
  lesson: keyof typeof examples;
}) {
  const [choice, setChoice] = useState(0);
  const options = examples[lesson];
  const x = options[choice].slice(1).map(Number);
  const n = x.length;
  const points =
    n === 4
      ? [
          [85, 48],
          [235, 48],
          [235, 194],
          [85, 194],
        ]
      : n === 3
        ? [
            [45, 50],
            [160, 50],
            [275, 50],
          ]
        : [
            [85, 50],
            [235, 50],
          ];
  const edges =
    n === 4
      ? [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 0],
        ]
      : n === 3
        ? [
            [0, 1],
            [1, 2],
          ]
        : [[0, 1]];
  const apply = (v: number[]) =>
    v.map((_, i) =>
      edges.reduce(
        (sum, [a, b]) => sum + (a === i ? v[b] : b === i ? v[a] : 0),
        0,
      ),
    );
  const y = apply(x);
  const energy = edges.map(([a, b]) => (x[a] - x[b]) ** 2);
  const vec = (v: number[]) => '(' + v.join(', ') + ')';
  const label = (i: number) => (lesson === 'cycles' ? String(i) : 'ABCD'[i]);
  return (
    <section className="lab" aria-label="Explore vertex values">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 8,
          justifyContent: 'center',
        }}
      >
        {options.map(([name], i) => (
          <button
            type="button"
            key={name}
            aria-pressed={choice === i}
            style={{
              padding: '6px 10px',
              margin: 0,
              border: '1px solid currentColor',
              borderRadius: 8,
              cursor: 'pointer',
              background: i === choice ? '#1d4ed8' : 'transparent',
              color: i === choice ? 'white' : 'inherit',
            }}
            onClick={() => setChoice(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <svg
        role="img"
        aria-label={
          (n === 4 ? 'Cycle ' : 'Path ') +
          x.map((v, i) => label(i) + ' has value ' + v).join(', ')
        }
        viewBox={'0 0 320 ' + (n === 4 ? 255 : 112)}
        style={{
          background: '#fff',
          width: '100%',
          maxWidth: 390,
          display: 'block',
          margin: '16px auto',
          borderRadius: 12,
        }}
      >
        {edges.map(([a, b]) => (
          <line
            key={a}
            x1={points[a][0]}
            y1={points[a][1]}
            x2={points[b][0]}
            y2={points[b][1]}
            stroke="#2563eb"
            strokeWidth={4}
          />
        ))}
        {points.map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={23} fill="#475569" />
            <text
              x={cx}
              y={cy + 7}
              textAnchor="middle"
              fill="white"
              fontSize="22"
            >
              {label(i)}
            </text>
            <text
              x={cx}
              y={n === 4 && i < 2 ? 19 : cy + 48}
              fill="#1e40af"
              textAnchor="middle"
              fontWeight="bold"
              fontSize="18"
            >
              {x[i]}
            </text>
          </g>
        ))}
      </svg>
      <div aria-live="polite" style={{ textAlign: 'center' }}>
        <strong>Input x = {vec(x)}</strong>
        <br />
        {lesson === 'positive' ? (
          <>
            Edge energies = {energy.join(' + ')} ={' '}
            {energy.reduce((a, b) => a + b, 0)}
          </>
        ) : (
          <>
            Neighbour sums{' '}
            {lesson === 'adjacency' || lesson === 'walks' ? 'Mx' : 'Ax'} ={' '}
            {vec(y)}
            <br />
            {lesson === 'walks'
              ? 'Two steps M²x = ' + vec(apply(y))
              : lesson === 'adjacency'
                ? 'Middle value after one step = ' +
                  x[0] +
                  ' + ' +
                  x[2] +
                  ' = ' +
                  y[1]
                : lesson === 'decomposition' && choice === 0
                  ? 'Two steps restore ' + vec(apply(y))
                  : 'Eigenvalue = ' +
                    (y.findIndex((v) => v !== 0) < 0 ? 0 : y[0] / x[0])}
          </>
        )}
      </div>
    </section>
  );
}

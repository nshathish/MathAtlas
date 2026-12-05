import { useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import MathFormula from '../MathFormula.tsx';

export function BipartiteDiagram({ m = 2, n = 3, omitLastEdge = false }) {
  const positions = (count: number) =>
    Array.from({ length: count }, (_, i) =>
      count === 1 ? 105 : 38 + (i * 134) / (count - 1),
    );
  const left = positions(m),
    right = positions(n);
  return (
    <svg
      viewBox="0 0 320 210"
      role="img"
      aria-label={`${omitLastEdge ? 'Incomplete bipartite' : 'Complete bipartite'} graph with parts of ${m} and ${n} vertices`}
      style={{
        display: 'block',
        width: '100%',
        maxWidth: 420,
        margin: '0 auto',
      }}
    >
      <text x="65" y="17" fill="currentColor" textAnchor="middle" fontSize="13">
        Part U ({m})
      </text>
      <text
        x="255"
        y="17"
        fill="currentColor"
        textAnchor="middle"
        fontSize="13"
      >
        Part W ({n})
      </text>
      {left.flatMap((y, i) =>
        right.map((z, j) =>
          omitLastEdge && i === m - 1 && j === n - 1 ? null : (
            <line
              key={`${i}-${j}`}
              x1="65"
              y1={y}
              x2="255"
              y2={z}
              stroke="currentColor"
              strokeOpacity=".65"
              strokeWidth="1.5"
            />
          ),
        ),
      )}
      {([
        [left, 65, '#2563eb', 'u'],
        [right, 255, '#087b73', 'w'],
      ] satisfies [number[], number, string, string][]).map(([ys, x, color, label]) =>
        ys.map((y, i) => (
          <g key={`${label}${i}`}>
            <circle cx={x} cy={y} r="11" fill={color} />
            <text
              x={x}
              y={y + 3.5}
              textAnchor="middle"
              fill="white"
              fontSize="10"
            >
              {label}
              {i + 1}
            </text>
          </g>
        )),
      )}
    </svg>
  );
}
export function BipartiteExamples({ comparison = false }) {
  const cases: [number, number, boolean, string][] = comparison
    ? [
        [2, 3, false, 'Complete: all six cross-edges'],
        [2, 3, true, 'Bipartite but not complete: one edge missing'],
      ]
    : [
        [1, 4, false, 'Star graph'],
        [2, 2, false, 'Four-cycle'],
        [2, 3, false, 'Five vertices, six edges'],
        [3, 3, false, 'Nonplanar graph'],
      ];
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))',
        gap: '1rem',
      }}
    >
      {cases.map(([m, n, omit, caption]) => (
        <figure
          key={caption}
          style={{
            margin: 0,
            padding: '.75rem',
            border: '1px solid var(--sl-color-gray-5)',
            borderRadius: '.7rem',
            textAlign: 'center',
          }}
        >
          <BipartiteDiagram m={m} n={n} omitLastEdge={omit} />
          <figcaption style={{ margin: 0 }}>
            {!omit && (
              <>
                <MathFormula tex={`K_{${m},${n}}`} /> —{' '}
              </>
            )}
            {caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
export default function BipartiteExplorer() {
  const [m, setM] = useState(2),
    [n, setN] = useState(3);
  return (
    <section className="lab">
      <h3>Interactive complete bipartite graph explorer</h3>
      <div style={{ display: 'grid', gap: '.75rem' }}>
        {([
          [m, setM, 'm'],
          [n, setN, 'n'],
        ] satisfies [number, Dispatch<SetStateAction<number>>, string][]).map(([value, setValue, label]) => (
          <label
            key={label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '.75rem',
              flexWrap: 'wrap',
              margin: 0,
            }}
          >
            <span>
              Part {label}: {value}
            </span>
            <input
              type="range"
              min="1"
              max="6"
              step="1"
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
            />
          </label>
        ))}
      </div>
      <BipartiteDiagram m={m} n={n} />
      <div
        className="controls"
        aria-live="polite"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '.75rem',
        }}
      >
        {[
          <MathFormula tex={`K_{${m},${n}}`} />,
          `Vertices: ${m + n}`,
          `Edges: ${m * n}`,
          `Diameter: ${m + n === 2 ? 1 : 2}`,
          `Girth: ${m > 1 && n > 1 ? 4 : '∞'}`,
          m === n ? 'Regular' : 'Not regular',
          m < 3 || n < 3 ? 'Planar' : 'Nonplanar',
        ].map((item, i) => (
          <span key={i} style={{ margin: 0 }}>
            {item}
          </span>
        ))}
      </div>
      <MathFormula
        display
        tex={`${m}\\cdot ${n}+${n}\\cdot ${m}=2\\cdot ${m * n}`}
      />
      <p>
        Blue vertices each have degree {n}; teal vertices each have degree {m}.
        Crossings in this drawing do not by themselves prove nonplanarity.
      </p>
    </section>
  );
}

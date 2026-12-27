import { useState } from 'react';
import {
  path,
  cycle,
  star,
  complete,
  matrices,
  cutData,
  cofactor,
  determinant,
  differences,
  type Edge,
} from '../lib/laplacian.ts';
import './laplacian.css';
const choices = {
  incidence: ['A → B → C', 'Reverse BC', 'Reverse both', 'Unsigned'],
  lapmatrix: ['Adjacency A', 'Degrees D', 'L = D − A', 'BBᵀ'],
  energy: ['Original', 'Shift by 10', 'Double', 'Constant'],
  components: ['Path', 'Remove BC', 'Keep only AB', 'No edges'],
  trees: ['Delete row A', 'Delete row B', 'Delete row C', 'Delete row D'],
  connectivity: ['Leaf trial', 'Improved trial', 'Minimum', 'Star'],
  fiedler: ['Path', 'Reverse sign', 'Square split 1', 'Square split 2'],
  families: ['Path', 'Star', 'Cycle', 'Complete'],
  updates: ['Original', 'Add AC', 'Add BD', 'Add AD'],
  drawing: [
    'Adjacent pair',
    'Opposite pair',
    'Isolate A',
    'Eigenvector layout',
  ],
};
type Topic = keyof typeof choices;
const titles: Record<Topic, string> = {
  incidence: 'Follow each edge column',
  lapmatrix: 'Read each row in vertex order',
  energy: 'Compare squared differences',
  components: 'Count independent constants',
  trees: 'Does the choice of deleted row matter?',
  connectivity: 'Compare zero-sum trials',
  fiedler: 'Which edges cross zero?',
  families: 'Compare spectra at fixed order',
  updates: 'Which edge helps most?',
  drawing: 'Compare cut size and volume',
};
const names = 'ABCD';
const sq = [
  [58, 49],
  [242, 49],
  [242, 204],
  [58, 204],
];
const line = [
  [36, 63],
  [150, 63],
  [264, 63],
];
const hub = [
  [150, 122],
  [150, 32],
  [50, 196],
  [250, 196],
];
const fmt = (n: number) => Number(n.toFixed(3));
function Graph({
  edges,
  points = sq,
  labels = [],
  arrows = false,
  green = [],
}: {
  edges: Edge[];
  points?: number[][];
  labels?: string[];
  arrows?: boolean;
  green?: number[];
}) {
  const description = edges
    .map(([u, v]) => names[u] + (arrows ? ' to ' : '') + names[v])
    .join(', ');
  return (
    <svg
      viewBox={points.length === 3 ? '0 0 300 130' : '0 0 300 260'}
      role="img"
      aria-label={
        'Vertices ' +
        points.map((_, j) => names[j] + ' ' + (labels[j] ?? '')).join(', ') +
        '. Edges ' +
        (description || 'none')
      }
    >
      {edges.map(([u, v], j) => {
        const [a, b] = points[u],
          [c, d] = points[v];
        return (
          <g key={j}>
            <line
              x1={a}
              y1={b}
              x2={c}
              y2={d}
              strokeWidth="5"
              stroke={green.includes(j) ? '#12834f' : '#2563eb'}
            />
            {arrows && (
              <path
                d="M-9 -9 L10 0 L-9 9Z"
                fill="#2563eb"
                transform={
                  'translate(' +
                  (a + c) / 2 +
                  ' ' +
                  (b + d) / 2 +
                  ') rotate(' +
                  (Math.atan2(d - b, c - a) * 180) / Math.PI +
                  ')'
                }
              />
            )}
          </g>
        );
      })}
      {points.map(([x, y], j) => (
        <g key={j}>
          <circle cx={x} cy={y} r="23" fill="#475569" />
          <text
            x={x}
            y={y}
            fill="white"
            dominantBaseline="central"
            textAnchor="middle"
            fontWeight="700"
            fontSize="23"
          >
            {names[j]}
          </text>
          {labels[j] && (
            <text
              x={x}
              y={y + 43}
              fontSize="16"
              fontWeight="700"
              textAnchor="middle"
              stroke="white"
              strokeWidth="5"
              paintOrder="stroke"
              fill="#134e4a"
            >
              {labels[j]}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
function Matrix({
  M,
  rows,
  cols,
  title,
}: {
  M: number[][];
  rows: string;
  cols: string[];
  title: string;
}) {
  return (
    <table>
      <caption>{title}</caption>
      <thead>
        <tr>
          <th></th>
          {cols.map((c) => (
            <th key={c}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {M.map((row, i) => (
          <tr key={i}>
            <th>{rows[i]}</th>
            {row.map((v, j) => (
              <td key={j}>{v}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
function Demo({ topic, i }: { topic: Topic; i: number }) {
  const three = path.slice(0, 2);
  if (topic === 'incidence') {
    const edges: Edge[] = three.map(([a, b], j) =>
      i === 2 || (i === 1 && j === 1) ? [b, a] : [a, b],
    );
    const { B, N } = matrices(3, edges);
    return (
      <>
        <Graph points={line} edges={edges} arrows={i !== 3} />
        <Matrix
          M={i === 3 ? N : B}
          title={i === 3 ? 'Unsigned N' : 'Signed B'}
          rows="ABC"
          cols={['AB', 'BC']}
        />
        <p>
          {i === 3
            ? 'Two positive entries per column.'
            : 'Column sums are zero. Differences for (2, 5, 4) are ' +
              differences(edges, [2, 5, 4]).join(', ') +
              '.'}
        </p>
      </>
    );
  }
  if (topic === 'lapmatrix') {
    const { A, D, L } = matrices(3, three);
    return (
      <>
        <Graph points={line} edges={three} />
        <Matrix
          M={[A, D, L, L][i]}
          title={choices.lapmatrix[i]}
          rows="ABC"
          cols={[...'ABC']}
        />
        <p>
          {
            [
              'Read the 1s as neighbours.',
              'Each diagonal entry counts incident edges.',
              'Check that every row sums to zero.',
              'The dot product of the first two incidence rows is −1.',
            ][i]
          }
        </p>
      </>
    );
  }
  if (topic === 'energy') {
    const x = [
      [2, 5, 4],
      [12, 15, 14],
      [4, 10, 8],
      [3, 3, 3],
    ][i];
    const e = differences(three, x).map((d) => d * d);
    return (
      <>
        <Graph edges={three} points={line} labels={x.map(String)} />
        <p>
          AB and BC contribute {e[0]} + {e[1]} = <strong>{e[0] + e[1]}</strong>
        </p>
      </>
    );
  }
  if (topic === 'components') {
    const edges = [path, [path[0], path[2]], [path[0]], []][i];
    return (
      <>
        <Graph
          edges={edges}
          labels={[...['1111', '1122', '1123', '1234'][i]].map(
            (v) => 'Set ' + v,
          )}
        />
        <p>
          Components = nullity = {i + 1}
          <br />
          Rank = 4 − {i + 1} = {3 - i}
        </p>
      </>
    );
  }
  if (topic === 'trees') {
    const M = cofactor(matrices(4, cycle).L, i);
    const keep = names.replace(names[i], '');
    return (
      <>
        <Graph
          edges={cycle}
          labels={[...names].map((_, j) => (i === j ? 'Root' : ''))}
        />
        <Matrix
          M={M}
          title={'Minor at ' + names[i]}
          rows={keep}
          cols={[...keep]}
        />
        <p>
          Remove the matching column too. The graph stays fixed. Determinant ={' '}
          {determinant(M)}.
        </p>
      </>
    );
  }
  const r = Math.SQRT2 - 1;
  if (topic === 'connectivity' || topic === 'fiedler') {
    const trial = topic === 'connectivity';
    const x = trial
      ? [
          [1, 0, 0, -1],
          [2, 1, -1, -2],
          [1, r, -r, -1],
          [0, 1, -1, 0],
        ][i]
      : [
          [1, r, -r, -1],
          [-1, -r, r, 1],
          [1, 1, -1, -1],
          [1, -1, -1, 1],
        ][i];
    const edges = trial && i === 3 ? star : !trial && i > 1 ? cycle : path;
    const E = differences(edges, x).reduce((s, d) => s + d * d, 0);
    const len = x.reduce((s, v) => s + v * v, 0);
    const crosses = edges
      .filter(([a, b]) => x[a] * x[b] < 0)
      .map(([a, b]) => names[a] + names[b]);
    return (
      <>
        <Graph
          edges={edges}
          points={edges === star ? hub : sq}
          labels={x.map((v) => String(fmt(v)))}
        />
        <div>
          Energy / squared length
          <br />
          {fmt(E)} / {fmt(len)} ≈ {fmt(E / len)}
          <p>
            {trial
              ? i < 2
                ? 'An upper bound. Can you lower it?'
                : 'This vector attains the minimum.'
              : 'Crossing edges · ' + crosses.join(', ')}
          </p>
        </div>
      </>
    );
  }
  if (topic === 'families' || topic === 'updates') {
    const families = topic === 'families';
    const edges: Edge[] = families
      ? [path, star, cycle, complete][i]
      : i === 0
        ? path
        : [
            ...path,
            (
              [
                [0, 2],
                [1, 3],
                [0, 3],
              ] as Edge[]
            )[i - 1],
          ];
    const spectrum =
      i === 0
        ? [0, 2 - Math.SQRT2, 2, 2 + Math.SQRT2]
        : families
          ? [[0], [0, 1, 1, 4], [0, 2, 2, 4], [0, 4, 4, 4]][i]
          : i === 3
            ? [0, 2, 2, 4]
            : [0, 1, 3, 4];
    return (
      <>
        <Graph
          edges={edges}
          points={edges === star ? hub : sq}
          green={families ? [] : [3]}
        />
        <div>
          Edges · {edges.length}
          <br />
          Spectrum · {spectrum.map(fmt).join(', ')}
          <br />
          <strong>λ₂ ≈ {fmt(spectrum[1])}</strong>
          {!families && (
            <p>Gain over path ≈ {fmt(spectrum[1] - 2 + Math.SQRT2)}</p>
          )}
        </div>
      </>
    );
  }
  if (i === 3)
    return (
      <>
        <Graph
          edges={cycle}
          points={[
            [227, 204],
            [227, 50],
            [73, 50],
            [73, 204],
          ]}
        />
        <p>
          Coordinates from the two eigenvectors place A at the lower right. The
          edge set stays fixed.
        </p>
      </>
    );
  const x = [
    [1, 1, 0, 0],
    [1, 0, 1, 0],
    [1, 0, 0, 0],
  ][i];
  const { cut, volume, other, conductance } = cutData(cycle, x);
  return (
    <>
      <Graph edges={cycle} labels={x.map((v) => (v ? 'S' : 'T'))} />
      <div>
        Crossing edges · {cut}
        <br />
        Volumes · {volume} and {other}
        <br />
        Conductance · {conductance}
      </div>
    </>
  );
}
export default function LaplacianLab({ topic }: { topic: Topic }) {
  const [i, set] = useState(0);
  return (
    <section className="lab lap-demo not-content">
      <strong>{titles[topic]}</strong>
      <div className="controls">
        {choices[topic].map((v, j) => (
          <button
            key={v}
            type="button"
            onClick={() => set(j)}
            aria-pressed={i === j}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="lap-result" aria-live="polite">
        <Demo topic={topic} i={i} />
      </div>
    </section>
  );
}

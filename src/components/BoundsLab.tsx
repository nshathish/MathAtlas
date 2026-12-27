import { useState } from 'react';
import './bounds.css';
const choices = {
  deletion: ['Keep ABCD', 'Delete D', 'Delete B and D', 'Delete C and D'],
  rayleigh: ['−√2', '0', '1', '√2', '2'],
  minmax: ['0°', '30°', '45°', '60°', '90°'],
  interlace: ['Delete D', 'Delete B and D', 'Delete C and D'],
  tight: ['Top and bottom', 'Middle only', 'Top two', 'Bottom two'],
  equitable: ['Opposite pairs', 'A alone', 'Adjacent pairs'],
  quotient: ['Positive root', 'Negative root', 'Leaf difference'],
  average: ['Path', 'Square', 'Star', 'Triangle + isolate'],
};
type Topic = keyof typeof choices;
const square = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
];
const names = 'ABCD';
const points = [
  [48, 42],
  [232, 42],
  [232, 186],
  [48, 186],
];
const star = [
  [140, 114],
  [140, 32],
  [48, 183],
  [232, 183],
];
function Graph({
  edges,
  coords = points,
  keep = 'ABCD',
  tags = [],
}: {
  edges: number[][];
  coords?: number[][];
  keep?: string;
  tags?: string[];
}) {
  return (
    <svg
      viewBox="0 0 280 230"
      role="img"
      aria-label={
        'Vertices ' +
        keep +
        ' with edges ' +
        edges.map(([i, j]) => names[i] + names[j]).join(', ') +
        ' ' +
        tags.join(', ')
      }
    >
      {edges.map(([i, j]) => (
        <line
          key={i + '-' + j}
          x1={coords[i][0]}
          x2={coords[j][0]}
          y1={coords[i][1]}
          y2={coords[j][1]}
          stroke="#2563eb"
          strokeWidth="5"
        />
      ))}
      {coords.map(
        ([x, y], i) =>
          keep.includes(names[i]) && (
            <g key={i}>
              <circle cx={x} cy={y} r="23" fill="#475569" />
              <text
                x={x}
                y={y + 1}
                fontWeight="700"
                fontSize="23"
                fill="white"
                textAnchor="middle"
                dominantBaseline="middle"
              >
                {names[i]}
              </text>
              {tags[i] && (
                <text
                  x={x}
                  y={y + 39}
                  fontSize="15"
                  fontWeight="700"
                  textAnchor="middle"
                  fill="#134e4a"
                  stroke="white"
                  strokeWidth="4"
                  paintOrder="stroke"
                >
                  {tags[i]}
                </text>
              )}
            </g>
          ),
      )}
    </svg>
  );
}
function Interval({
  lo,
  hi,
  value,
}: {
  lo: number;
  hi: number;
  value: number;
}) {
  const pos = (x: number) => 20 + x * 40;
  return (
    <svg
      style={{ display: 'block', maxWidth: '100%' }}
      viewBox="0 0 280 64"
      role="img"
      aria-label={
        'Interval ' +
        lo.toFixed(2) +
        ' to ' +
        hi.toFixed(2) +
        ' with marker at ' +
        value.toFixed(2)
      }
    >
      <line x1="20" x2="260" y1="24" y2="24" stroke="#cbd5e1" strokeWidth="3" />
      <line
        x1={pos(lo)}
        x2={pos(hi)}
        y1="24"
        y2="24"
        stroke="#2563eb"
        strokeWidth="6"
      />
      {[0, 1, 2, 3, 4, 5, 6].map((n) => (
        <g key={n}>
          <line x1={pos(n)} x2={pos(n)} y1="32" y2="37" stroke="#475569" />
          <text
            x={pos(n)}
            y="53"
            textAnchor="middle"
            fill="#334155"
            fontSize="13"
          >
            {n}
          </text>
        </g>
      ))}
      <circle
        cx={pos(value)}
        cy="24"
        r="7"
        fill="#087b53"
        stroke="white"
        strokeWidth="2"
      />
    </svg>
  );
}
function Experiment({ topic, i }: { topic: Topic; i: number }) {
  if (topic === 'deletion' || topic === 'interlace') {
    const k = i + Number(topic === 'interlace');
    const keep = ['ABCD', 'ABC', 'AC', 'AB'][k];
    const edges = square.filter((e) => e.every((j) => keep.includes(names[j])));
    const mu = [
      ['2', '0', '0', '−2'],
      ['√2', '0', '−√2'],
      ['0', '0'],
      ['1', '−1'],
    ][k];
    const theta = [2, 0, 0, -2];
    return (
      <>
        <Graph edges={edges} keep={keep} />
        <div>
          <strong>Keep {[...keep].join(', ')}</strong>
          {topic === 'deletion' ? (
            <table>
              <thead>
                <tr>
                  <th></th>
                  {[...keep].map((x) => (
                    <th key={x}>{x}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[...keep].map((x) => (
                  <tr key={x}>
                    <th>{x}</th>
                    {[...keep].map((y) => (
                      <td key={y}>
                        {Number(
                          x !== y &&
                            edges.some((e) =>
                              [x, y].every((v) => e.includes(names.indexOf(v))),
                            ),
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <>
              <p>Index shift = {4 - keep.length}</p>
              {mu.map((v, j) => (
                <p key={j}>
                  {theta[j]} ≥ {v} ≥ {theta[j + 4 - keep.length]}
                </p>
              ))}
            </>
          )}
        </div>
      </>
    );
  }
  if (topic === 'rayleigh') {
    const t = [-Math.SQRT2, 0, 1, Math.SQRT2, 2][i];
    return (
      <>
        <Graph
          coords={[
            [38, 105],
            [140, 105],
            [242, 105],
          ]}
          keep="ABC"
          edges={square.slice(0, 2)}
          tags={['1', choices.rayleigh[i], '1']}
        />
        <div>
          Numerator · {(4 * t).toFixed(3)}
          <br />
          Squared length · {(2 + t * t).toFixed(3)}
          <br />
          <strong>Quotient · {((4 * t) / (2 + t * t)).toFixed(4)}</strong>
          <p>
            {
              [
                'Minimum',
                'Zero quotient, nonzero output',
                'All ones',
                'Maximum',
                'Same quotient as t = 1',
              ][i]
            }
          </p>
        </div>
      </>
    );
  }
  if (topic === 'minmax') {
    const v =
      1 + 5 * Math.cos((parseFloat(choices.minmax[i]) * Math.PI) / 180) ** 2;
    return (
      <div>
        <p>
          Keep the second axis. Tilt the first towards the third by angle α. Its
          new unit direction is (cos α, 0, sin α). The two directions have no
          cross term.
        </p>
        <p>Scores · 3 and 6 cos² α + sin² α = {v.toFixed(2)}</p>
        <p>
          Blue shows the full range of scores on this plane. Green marks the
          minimum.
        </p>
        <Interval
          lo={Math.min(3, v)}
          hi={Math.max(3, v)}
          value={Math.min(3, v)}
        />
        <p>
          Plane minimum · {Math.min(3, v).toFixed(2)}　Maximum ·{' '}
          {Math.max(3, v).toFixed(2)}
        </p>
      </div>
    );
  }
  if (topic === 'tight') {
    const values = [[6, 1], [3], [6, 3], [3, 1]][i];
    const full = [6, 3, 1],
      r = 3 - values.length;
    const k = Array.from({ length: values.length + 1 }, (_, j) => j).find((j) =>
      values.every((v, p) => v === full[p + (p < j ? 0 : r)]),
    );
    return (
      <div>
        Original · 6, 3, 1
        <p>
          Blue shows the allowed interval. Green marks the compressed value.
        </p>
        {values.map((v, j) => (
          <div key={j}>
            <Interval lo={full[j + r]} hi={full[j]} value={v} />
            {full[j]} ≥ <strong>{v}</strong> ≥ {full[j + r]}
          </div>
        ))}
        <strong>
          {k === undefined
            ? 'No split works. The middle axis is still invariant.'
            : 'Tight with k = ' + k}
        </strong>
      </div>
    );
  }
  if (topic === 'equitable') {
    const cells = ['1212', '1222', '1122'][i];
    const counts = [...cells].map((_, j) =>
      ['1', '2']
        .map(
          (g) =>
            square.filter(
              (e) => e.includes(j) && e.some((v) => v !== j && cells[v] === g),
            ).length,
        )
        .join(', '),
    );
    const ok = counts.every((v, j) => v === counts[cells.indexOf(cells[j])]);
    return (
      <>
        <Graph edges={square} tags={[...cells].map((g) => 'Cell ' + g)} />
        <div>
          {counts.map((v, j) => (
            <p key={j}>
              {names[j]} → ({v})
            </p>
          ))}
          <strong>{ok ? 'Equitable' : 'B and C disagree'}</strong>
        </div>
      </>
    );
  }
  if (topic === 'quotient') {
    const a = i ? '−√3' : '√3';
    return (
      <>
        <Graph
          coords={star}
          edges={[
            [0, 1],
            [0, 2],
            [0, 3],
          ]}
          tags={i === 2 ? ['0', '1', '−1', '0'] : [a, '1', '1', '1']}
        />
        <div>
          {i === 2 ? (
            'Output (0, 0, 0, 0). The leaves disagree, so no cell vector lifts to this input.'
          ) : (
            <>
              Cell input ({a}, 1)
              <br />
              Neighbour sums (3, {a}, {a}, {a})<br />
              Multiplier {a}
            </>
          )}
        </div>
      </>
    );
  }
  const edges = [
    square.slice(0, 3),
    square,
    [
      [0, 1],
      [0, 2],
      [0, 3],
    ],
    [
      [0, 1],
      [1, 2],
      [2, 0],
    ],
  ][i];
  const d = points.map((_, j) => edges.filter((e) => e.includes(j)).length);
  return (
    <>
      <Graph
        edges={edges}
        coords={i === 2 ? star : points}
        tags={d.map((v) => 'd = ' + v)}
      />
      <div>
        Average ≤ radius ≤ maximum
        <p>
          <strong>
            {edges.length / 2} ≤ {['1.618…', '2', '√3', '2'][i]} ≤{' '}
            {Math.max(...d)}
          </strong>
        </p>
        {
          [
            'Both bounds strict',
            'Regular, both bounds attained',
            'Same average as the path, larger radius',
            'Irregular, upper bound attained',
          ][i]
        }
      </div>
    </>
  );
}
export default function BoundsLab({ topic }: { topic: Topic }) {
  const [i, set] = useState(0);
  return (
    <section className="lab bounds-demo not-content">
      <strong>
        {
          {
            deletion: 'Predict the remaining rows',
            rayleigh: 'Change the middle value t',
            minmax: 'Can the minimum exceed 3?',
            interlace: 'Compare the spectral gaps',
            tight: 'Find the split point',
            equitable: 'Compare the two cell counts',
            quotient: 'Which vectors lift?',
            average: 'When is each bound sharp?',
          }[topic]
        }
      </strong>
      <div className="controls">
        {choices[topic].map((v, j) => (
          <button
            type="button"
            key={v}
            aria-pressed={j === i}
            onClick={() => set(j)}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="bounds-result" aria-live="polite">
        <Experiment topic={topic} i={i} />
      </div>
    </section>
  );
}

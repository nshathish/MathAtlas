import { useState, useMemo, useId } from 'react';
import type { ReactNode, Dispatch, SetStateAction } from 'react';
import Graph, { palette } from './Graph.tsx';
import MathFormula from './MathFormula.tsx';
import {
  pairs,
  cycle,
  circle,
  degrees,
  lineEdges,
  intersection,
  johnsonBfs,
  planarBound,
  dot,
} from '../lib/graph.ts';
const M = ({ tex }: { tex: string }) => <MathFormula tex={tex} display />;
const setTex = (a: (string | number)[]) => '\\{' + a.join(',') + '\\}';
const square = [
  [55, 35],
  [245, 35],
  [245, 175],
  [55, 175],
];
function Lab({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="lab">
      <h3>{title}</h3>
      {children}
    </section>
  );
}
function Range({ label, value, onChange, min, max }: { label: string; value: number; onChange: (value: number) => void; min: number; max: number }) {
  return (
    <label>
      {label}: {value}{' '}
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(+e.target.value)}
      />
    </label>
  );
}
export function ComplementLab() {
  const [chosen, setChosen] = useState([0, 3, 5]);
  const p = pairs(4);
  const [n, setN] = useState(8);
  return (
    <>
      <Lab title="Complement laboratory">
        <p>Toggle an edge. It appears in exactly one of the two graphs.</p>
        <div className="two">
          <div>
            <Graph
              n={4}
              points={square}
              edges={p.filter((_, i) => chosen.includes(i))}
              title="Original graph"
            />
            <M tex={`|E(X)|=${chosen.length}`} />
          </div>
          <div>
            <Graph
              n={4}
              points={square}
              edges={p.filter((_, i) => !chosen.includes(i))}
              title="Complement"
            />
            <M tex={`|E(\\overline X)|=${6 - chosen.length}`} />
          </div>
        </div>
        <div className="controls">
          {p.map(([a, b], i) => (
            <button
              key={i}
              aria-pressed={chosen.includes(i)}
              onClick={() =>
                setChosen((old) =>
                  old.includes(i) ? old.filter((x) => x !== i) : [...old, i],
                )
              }
            >
              {a + 1}–{b + 1}
            </button>
          ))}
          <button onClick={() => setChosen([0, 3, 5])}>Reset</button>
        </div>
      </Lab>
      <Lab title="Self-complementarity edge-count explorer">
        <Range label="Order n" min={2} max={24} value={n} onChange={setN} />
        <M tex={`m=\\frac{${n}(${n}-1)}4=${(n * (n - 1)) / 4}`} />
        <p
          className={
            Number.isInteger((n * (n - 1)) / 4) ? 'correct' : 'incorrect'
          }
        >
          {Number.isInteger((n * (n - 1)) / 4)
            ? 'Necessary integrality condition holds. This alone does not prove a particular graph is self-complementary.'
            : 'Impossible: the required number of edges is not an integer.'}
        </p>
      </Lab>
    </>
  );
}
export function JohnsonIntersection() {
  const choices = ['12', '13', '14', '23', '24', '34'];
  const [a, A] = useState('12'),
    [b, B] = useState('13'),
    [i, I] = useState(1);
  const c = intersection([...a], [...b]);
  return (
    <Lab title="Johnson adjacency explorer">
      <div className="controls">
        {([
          [a, A, 'A'],
          [b, B, 'B'],
        ] satisfies [string, Dispatch<SetStateAction<string>>, string][]).map(([val, set, label]) => (
          <label key={label}>
            {label}
            <select value={val} onChange={(e) => set(e.target.value)}>
              {choices.map((x) => (
                <option key={x} value={x}>
                  {'{' + [...x].join(', ') + '}'}
                </option>
              ))}
            </select>
          </label>
        ))}
        <label>
          i{' '}
          <select value={i} onChange={(e) => I(+e.target.value)}>
            <option>0</option>
            <option>1</option>
          </select>
        </label>
      </div>
      <M
        tex={`A\\cap B=${c.length ? setTex(c) : '\\varnothing'},\\quad |A\\cap B|=${c.length}`}
      />
      <Graph
        n={2}
        points={[
          [70, 105],
          [230, 105],
        ]}
        edges={a !== b && c.length === i ? [[0, 1]] : []}
        labels={[a, b]}
        title="Adjacency of selected subsets"
      />
      <p className={a !== b && c.length === i ? 'correct' : 'incorrect'}>
        {a !== b && c.length === i ? 'Adjacent' : 'Not adjacent'}
      </p>
    </Lab>
  );
}
export function JohnsonPath() {
  const path = [
    [1, 2, 3, 4],
    [2, 3, 4, 5],
    [3, 4, 5, 6],
    [4, 5, 6, 7],
    [5, 6, 7, 8],
  ];
  const [step, S] = useState(0);
  return (
    <Lab title="Ordinary Johnson graph: one replacement per edge">
      <M tex={`A_${step}=${setTex(path[step])}`} />
      <progress value={step} max={4} />
      <p>{step} of 4 target elements acquired</p>
      <div className="controls">
        <button disabled={!step} onClick={() => S(step - 1)}>
          Previous
        </button>
        <button disabled={step === 4} onClick={() => S(step + 1)}>
          Next step
        </button>
        <button onClick={() => S(0)}>Reset</button>
      </div>
    </Lab>
  );
}
export function JohnsonLab() {
  const [k, K] = useState(4),
    [r, R] = useState(0);
  const data = useMemo(() => johnsonBfs(k), [k]);
  const result = data.results[r];
  return (
    <Lab title="Exact shortest paths by breadth-first search">
      <div className="controls">
        <label>
          k{' '}
          <select
            value={k}
            onChange={(e) => {
              K(+e.target.value);
              R(0);
            }}
          >
            {[2, 3, 4, 5, 6].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <Range
          label="Intersection size"
          value={r}
          min={0}
          max={k}
          onChange={R}
        />
      </div>
      <M tex={`J(${data.v},${k},${k - 2}),\\quad |V|=${data.order}`} />
      <M
        tex={`d(A,B)=${result.distance},\\quad \\operatorname{diam}(X)=${data.diameter}`}
      />
      <div className="set-path">
        {result.path.map((s, i) => (
          <span key={i}>
            <MathFormula tex={setTex(s)} />
          </span>
        ))}
      </div>
      <table>
        <thead>
          <tr>
            <th>Intersection</th>
            <th>Replacements</th>
            <th>Distance</th>
          </tr>
        </thead>
        <tbody>
          {data.results.map((x) => (
            <tr key={x.r}>
              <td>{x.r}</td>
              <td>{k - x.r}</td>
              <td>{x.distance}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="muted">
        Finite experiments suggest a conjecture, not a proof. Each consecutive
        displayed pair is adjacent. Permutations of the underlying set act
        transitively, so one BFS determines the diameter.
      </p>
    </Lab>
  );
}
const ie = [
    [0, 1],
    [0, 2],
    [1, 2],
    [1, 3],
    [2, 4],
    [3, 4],
    [3, 5],
    [4, 5],
  ],
  ip = [
    [150, 25],
    [60, 75],
    [240, 75],
    [60, 145],
    [240, 145],
    [150, 190],
  ];
export function IndependentLab() {
  const [selected, S] = useState<number[]>([]);
  const conflicts = ie.filter((e) => e.every((i) => selected.includes(i)));
  return (
    <Lab title="Find a maximum independent set">
      <Graph
        n={6}
        points={ip}
        edges={ie}
        nodeColors={ip.map((_, i) =>
          selected.includes(i)
            ? conflicts.some((e) => e.includes(i))
              ? '#dc2626'
              : '#16834b'
            : '#64748b',
        )}
        edgeColors={ie.map((e) =>
          e.every((i) => selected.includes(i)) ? '#dc2626' : undefined,
        )}
      />
      <div className="controls">
        {ip.map((_, i) => (
          <button
            key={i}
            aria-pressed={selected.includes(i)}
            onClick={() =>
              S((old) =>
                old.includes(i) ? old.filter((x) => x !== i) : [...old, i],
              )
            }
          >
            {i + 1}
          </button>
        ))}
        <button onClick={() => S([])}>Reset</button>
      </div>
      <p
        aria-live="polite"
        className={conflicts.length ? 'incorrect' : 'correct'}
      >
        {conflicts.length
          ? 'Not independent: selected vertices share an edge.'
          : `Independent set of size ${selected.length}${selected.length === 2 ? ' — maximum size.' : ''}`}
      </p>
    </Lab>
  );
}
export function VectorLab() {
  const [a, A] = useState([1, 2, 2, -1]);
  const [x, y, u, v] = a,
    d = dot([x, y], [u, v]),
    id = useId().replace(/:/g, '');
  return (
    <Lab title="Dot product and orthogonality laboratory">
      <svg
        className="diagram"
        viewBox="0 0 300 210"
        aria-label="Two vectors in the plane"
        role="img"
      >
        <defs>
          {['#2563eb', '#d97706'].map((c, i) => (
            <marker
              key={i}
              id={id + i}
              markerWidth="7"
              markerHeight="7"
              refX="5"
              refY="3"
              orient="auto"
            >
              <path d="M0 0 L6 3 L0 6Z" fill={c} />
            </marker>
          ))}
        </defs>
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i} stroke="currentColor" opacity=".1">
            <path
              d={`M${150 + (i - 4) * 20} 15V195 M60 ${105 + (i - 4) * 20}H240`}
            />
          </g>
        ))}
        <path d="M30 105H270 M150 10V200" stroke="currentColor" opacity=".5" />
        <line
          x1="150"
          y1="105"
          x2={150 + 20 * x}
          y2={105 - 20 * y}
          stroke="#2563eb"
          strokeWidth="3"
          markerEnd={`url(#${id}0)`}
        />
        <line
          x1="150"
          y1="105"
          x2={150 + 20 * u}
          y2={105 - 20 * v}
          stroke="#d97706"
          strokeWidth="3"
          markerEnd={`url(#${id}1)`}
        />
        <text x={155 + 20 * x} y={100 - 20 * y} fill="#2563eb">
          x
        </text>
        <text x={155 + 20 * u} y={100 - 20 * v} fill="#d97706">
          y
        </text>
      </svg>
      <div className="two">
        {a.map((n, i) => (
          <Range
            key={i}
            label={['x₁', 'x₂', 'y₁', 'y₂'][i]}
            min={-4}
            max={4}
            value={n}
            onChange={(val) =>
              A((old) => old.map((z, j) => (i === j ? val : z)))
            }
          />
        ))}
      </div>
      <M tex={`\\mathbf x\\cdot\\mathbf y=(${x})(${u})+(${y})(${v})=${d}`} />
      <p>
        {(!x && !y) || (!u && !v)
          ? 'A zero vector is present; its dot product with every vector is zero.'
          : d === 0
            ? 'Orthogonal: perpendicular non-zero vectors.'
            : 'Not orthogonal.'}
      </p>
      <button onClick={() => A([1, 2, 2, -1])}>Reset</button>
    </Lab>
  );
}
const examples = [
  {
    name: 'Path P₄',
    p: [
      [30, 105],
      [110, 105],
      [190, 105],
      [270, 105],
    ],
    e: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
  },
  {
    name: 'Star K₁,₄',
    p: [
      [150, 105],
      [150, 25],
      [260, 105],
      [150, 185],
      [40, 105],
    ],
    e: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
    ],
  },
  { name: 'Cycle C₄', p: circle(4), e: cycle(4) },
  {
    name: 'Triangle with tail',
    p: [
      [60, 165],
      [60, 35],
      [190, 35],
      [265, 165],
    ],
    e: [
      [0, 1],
      [1, 2],
      [2, 0],
      [2, 3],
    ],
  },
  { name: 'Complete K₄', p: circle(4), e: pairs(4) },
];
export function LineLab() {
  const [i, I] = useState(0);
  const g = examples[i],
    e = lineEdges(g.e);
  return (
    <Lab title="Line graph laboratory">
      <label>
        Original graph{' '}
        <select value={i} onChange={(e) => I(+e.target.value)}>
          {examples.map((x, j) => (
            <option key={j} value={j}>
              {x.name}
            </option>
          ))}
        </select>
      </label>
      <div className="two">
        <div>
          <Graph
            n={g.p.length}
            points={g.p}
            edges={g.e}
            edgeColors={palette}
            title="Original graph"
          />
          <M tex={`X:\\quad v=${g.p.length},e=${g.e.length}`} />
        </div>
        <div>
          <Graph
            n={g.e.length}
            edges={e}
            nodeColors={palette}
            labels={g.e.map((_, j) => 'e' + (j + 1))}
            title="Line graph"
          />
          <M tex={`L(X):\\quad v=${g.e.length},e=${e.length}`} />
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Property</th>
            <th>Original</th>
            <th>Line graph</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Degree sequence</td>
            <td>
              {degrees(g.p.length, g.e)
                .sort((a, b) => b - a)
                .join(', ')}
            </td>
            <td>
              {degrees(g.e.length, e)
                .sort((a, b) => b - a)
                .join(', ')}
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        {i === 2
          ? 'Isomorphic cycles.'
          : i === 3
            ? 'Equal orders and sizes, but different degree sequences.'
            : 'Different orders imply non-isomorphism.'}
      </p>
    </Lab>
  );
}
export function EulerLab() {
  const [s, S] = useState(0);
  const edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [0, 2],
  ].slice(0, 3 + s);
  return (
    <Lab title="Euler invariant explorer">
      <div className="controls">
        {['Tree', 'Add edge', 'Add diagonal'].map((x, i) => (
          <button key={i} aria-pressed={i === s} onClick={() => S(i)}>
            {x}
          </button>
        ))}
      </div>
      <Graph
        n={4}
        points={square}
        edges={edges}
        edgeColors={edges.map((_, i) => (i >= 3 ? '#16834b' : undefined))}
      />
      <M tex={`v=4,\\quad e=${3 + s},\\quad f=${1 + s}`} />
      <M tex={`v-e+f=4-${3 + s}+${1 + s}=2`} />
      <p>
        {
          [
            'A tree has one face, the exterior.',
            'The new edge creates one bounded face.',
            'The diagonal splits a bounded face into two.',
          ][s]
        }
      </p>
    </Lab>
  );
}
export function PlanarLab() {
  const [v, V] = useState(10),
    [g, G] = useState(5);
  return (
    <Lab title="Planarity bound explorer">
      <div className="controls">
        <Range
          label="Vertices"
          min={5}
          max={30}
          value={v}
          onChange={(n) => {
            V(n);
            G((old) => Math.min(old, n));
          }}
        />
        <Range
          label="Girth"
          min={3}
          max={Math.min(v, 10)}
          value={g}
          onChange={G}
        />
      </div>
      <M
        tex={`e\\leq\\frac{(${v}-2)${g}}{${g}-2}\\approx ${planarBound(v, g).toFixed(2)}`}
      />
      <p>Integer upper bound: {Math.floor(planarBound(v, g))} edges.</p>
      {Array.from({ length: Math.min(v, 10) - 2 }, (_, i) => i + 3).map((x) => (
        <div
          key={x}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            margin: '.4rem 0',
          }}
        >
          <span>g={x}</span>
          <div
            style={{
              height: 13,
              width: `${((100 * planarBound(v, x)) / (3 * v - 6)) * 0.65}%`,
              background: x === g ? '#2563eb' : '#94a3b8',
              borderRadius: 4,
            }}
          />
          <span>{Math.floor(planarBound(v, x))}</span>
        </div>
      ))}
      <p className="muted">
        Necessary bounds only; satisfying one does not prove planarity.
      </p>
    </Lab>
  );
}
export function NonPlanarComparison() {
  const [show, S] = useState(false);
  return (
    <Lab title="Compare the three assigned graphs">
      <table>
        <thead>
          <tr>
            <th>Graph</th>
            <th>v</th>
            <th>e</th>
            <th>g</th>
            {show && <th>Upper bound</th>}
          </tr>
        </thead>
        <tbody>
          {([
            ['K_5', 5, 10, 3],
            ['K_{3,3}', 6, 9, 4],
            ['\\text{Petersen}', 10, 15, 5],
          ] satisfies [string, number, number, number][]).map(([name, v, e, g]) => (
            <tr key={name}>
              <td>
                <MathFormula tex={name} />
              </td>
              <td>{v}</td>
              <td>{e}</td>
              <td>{g}</td>
              {show && (
                <td>
                  <MathFormula
                    tex={g === 5 ? '40/3' : String(planarBound(v, g))}
                  />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={() => S(!show)}>
        {show ? 'Hide comparison' : 'Reveal bounds'}
      </button>
      {show && <p>All three violate the necessary inequality.</p>}
    </Lab>
  );
}
export function HandshakeLab() {
  const [n, N] = useState(10),
    [k, K] = useState(3);
  return (
    <Lab title="Regular graph edge calculator">
      <div className="controls">
        <Range
          label="n"
          min={2}
          max={30}
          value={n}
          onChange={(x) => {
            N(x);
            K((old) => Math.min(old, x - 1));
          }}
        />
        <Range label="k" min={0} max={n - 1} value={k} onChange={K} />
      </div>
      <M tex={`|E(X)|=\\frac{${n}\\times ${k}}2=${(n * k) / 2}`} />
      <p>
        {(n * k) % 2
          ? 'Impossible: the degree sum is odd.'
          : 'The parameters satisfy the parity and degree conditions for a simple regular graph.'}
      </p>
    </Lab>
  );
}
export function DiagramGallery({ kind }: { kind: 'planarity' | 'nonplanar' | 'vectorgraph' }) {
  let list: [string, number[][], number[][], string][] = [];
  if (kind === 'planarity')
    list = [
      ['K_4', square, pairs(4), 'Drawing with a crossing'],
      [
        'K_4',
        [
          [150, 20],
          [35, 185],
          [265, 185],
          [150, 125],
        ],
        pairs(4),
        'Plane drawing',
      ],
    ];
  if (kind === 'nonplanar')
    list = [
      ['K_5', circle(5), pairs(5), '5 vertices, 10 edges, girth 3'],
      [
        'K_{3,3}',
        [
          [65, 30],
          [65, 105],
          [65, 180],
          [235, 30],
          [235, 105],
          [235, 180],
        ],
        Array.from({ length: 3 }, (_, i) =>
          [3, 4, 5].map((j) => [i, j]),
        ).flat(),
        '6 vertices, 9 edges, girth 4',
      ],
      [
        '\\text{Petersen}',
        [...circle(5), ...circle(5, 40)],
        [
          ...cycle(5),
          ...Array.from({ length: 5 }, (_, i) => [i, i + 5]),
          ...Array.from({ length: 5 }, (_, i) => [i + 5, ((i + 2) % 5) + 5]),
        ],
        '10 vertices, 15 edges, girth 5',
      ],
    ];
  if (kind === 'vectorgraph')
    list = [
      [
        'K_{2,2}',
        square,
        [
          [0, 2],
          [0, 3],
          [1, 2],
          [1, 3],
        ],
        'Graph of four vectors',
      ],
    ];
  return (
    <div className="lab two">
      {list.map(([name, p, e, caption], i) => (
        <div className="tile" key={i}>
          <Graph n={p.length} points={p} edges={e} title={caption} />
          <M tex={name} />
          <p>{caption}</p>
        </div>
      ))}
    </div>
  );
}

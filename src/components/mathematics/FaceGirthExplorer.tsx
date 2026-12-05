import { useState } from 'react';
import type { ReactNode } from 'react';
import MathFormula from '../MathFormula.tsx';

const palette = ['#2563eb', '#0d9488', '#9333ea'];
function Drawing({
  points,
  edges,
  highlighted = [],
  color = '#2563eb',
  children,
  label,
  labels = true,
}: {
  points: number[][]; edges: number[][]; highlighted?: number[];
  color?: string; children?: ReactNode; label: string; labels?: boolean;
}) {
  return (
    <svg
      className="diagram"
      viewBox="0 0 360 250"
      role="img"
      aria-label={label}
    >
      {children}
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={points[a][0]}
          y1={points[a][1]}
          x2={points[b][0]}
          y2={points[b][1]}
          stroke={highlighted.includes(i) ? color : 'currentColor'}
          strokeOpacity={highlighted.includes(i) ? 1 : 0.65}
          strokeWidth={highlighted.includes(i) ? 4 : 2.2}
        />
      ))}
      {points.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="12" fill="#475569" />
          {labels && (
            <text
              x={x}
              y={y + 4}
              fill="white"
              fontSize="12"
              textAnchor="middle"
            >
              {String.fromCharCode(97 + i)}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
const square = [
  [65, 45],
  [295, 45],
  [295, 210],
  [65, 210],
];
const squareEdges = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
  [0, 2],
];
const faces = [
  {
    name: 'Interior F1',
    path: 'M65 45 H295 V210 Z',
    edges: [0, 1, 4],
    walk: 'a\\to b\\to c\\to a',
  },
  {
    name: 'Interior F2',
    path: 'M65 45 L295 210 H65 Z',
    edges: [2, 3, 4],
    walk: 'a\\to c\\to d\\to a',
  },
  {
    name: 'Exterior F3',
    path: 'M0 0 H360 V250 H0 Z M65 45 H295 V210 H65 Z',
    edges: [0, 1, 2, 3],
    walk: 'a\\to b\\to c\\to d\\to a',
  },
];
export function FaceExplorer() {
  const [selected, setSelected] = useState(0);
  const face = faces[selected];
  return (
    <div className="lab">
      <h3>Explore the three face boundaries</h3>
      <div className="controls">
        {faces.map((f, i) => (
          <button
            key={i}
            type="button"
            style={{ margin: 0 }}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            {f.name}
          </button>
        ))}
      </div>
      <Drawing
        points={square}
        edges={squareEdges}
        highlighted={face.edges}
        color={palette[selected]}
        label="Square with a diagonal, selected face boundary highlighted"
      >
        <path
          d={faces[2].path}
          fillRule="evenodd"
          fill={palette[2]}
          fillOpacity={selected === 2 ? 0.22 : 0.06}
        />
        {faces.slice(0, 2).map((f, i) => (
          <path
            key={i}
            d={f.path}
            fill={palette[i]}
            fillOpacity={selected === i ? 0.25 : 0.08}
          />
        ))}
        <g fontSize="14" textAnchor="middle" fill="currentColor">
          <text x="235" y="100">
            F₁
          </text>
          <text x="125" y="165">
            F₂
          </text>
          <text x="180" y="23">
            F₃ (exterior)
          </text>
        </g>
      </Drawing>
      <MathFormula display tex={face.walk} />
      <MathFormula
        display
        tex={`\\deg(F_${selected + 1})=${face.edges.length}`}
      />
      <p className="muted">
        The highlighted edges form the selected face boundary. The exterior
        extends beyond the drawing.
      </p>
    </div>
  );
}
export function BridgeExplorer() {
  const [outside, setOutside] = useState(true);
  return (
    <div className="lab">
      <h3>A bridge contributes twice to one face</h3>
      <div className="controls">
        <button
          type="button"
          style={{ margin: 0 }}
          aria-pressed={!outside}
          onClick={() => setOutside(false)}
        >
          Interior face
        </button>
        <button
          type="button"
          style={{ margin: 0 }}
          aria-pressed={outside}
          onClick={() => setOutside(true)}
        >
          Exterior face
        </button>
      </div>
      <Drawing
        points={[
          [105, 40],
          [35, 190],
          [175, 190],
          [315, 190],
        ]}
        edges={[
          [0, 1],
          [1, 2],
          [2, 0],
          [2, 3],
        ]}
        highlighted={outside ? [0, 1, 2, 3] : [0, 1, 2]}
        color={outside ? '#9333ea' : '#2563eb'}
        label="Triangle with a pendant bridge"
      >
        <path
          d="M0 0 H360 V250 H0 Z M105 40 L35 190 H175 Z"
          fillRule="evenodd"
          fill="#9333ea"
          fillOpacity={outside ? 0.15 : 0.04}
        />
        <path
          d="M105 40 L35 190 H175 Z"
          fill="#2563eb"
          fillOpacity={outside ? 0.06 : 0.2}
        />
        <g fill="currentColor" fontSize="13">
          <text x="92" y="145">
            F₁
          </text>
          <text x="250" y="65">
            F₂
          </text>
          <text x="220" y="222">
            Bridge cd
          </text>
        </g>
        {outside && (
          <g stroke="#d97706" strokeWidth="2.5" fill="none">
            <path d="M190 176 H300 l-7 -5 m7 5 l-7 5" />
            <path d="M300 204 H190 l7 -5 m-7 5 l7 5" />
          </g>
        )}
      </Drawing>
      <MathFormula
        display
        tex={
          outside ? 'a\\to b\\to c\\to d\\to c\\to a' : 'a\\to b\\to c\\to a'
        }
      />
      <MathFormula display tex={outside ? '\\deg(F_2)=5' : '\\deg(F_1)=3'} />
      <p className="muted">
        {outside
          ? 'The orange arrows show the two traversals of cd, one on each side.'
          : 'The bridge does not belong to the interior boundary.'}
      </p>
    </div>
  );
}
export function CycleExamples() {
  return (
    <div className="lab">
      <div className="two">
        {[3, 4, 5, 6].map((n) => {
          const points = Array.from({ length: n }, (_, i) => [
            180 + 90 * Math.cos((2 * Math.PI * i) / n - Math.PI / 2),
            125 + 90 * Math.sin((2 * Math.PI * i) / n - Math.PI / 2),
          ]);
          return (
            <div className="tile" key={n} style={{ margin: 0 }}>
              <Drawing
                points={points}
                edges={points.map((_, i) => [i, (i + 1) % n])}
                highlighted={points.map((_, i) => i)}
                color="#0d9488"
                labels={false}
                label={`Cycle of length ${n}`}
              />
              <MathFormula display tex={`g(C_${n})=${n}`} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
const cyclePoints = [
  [35, 125],
  [135, 40],
  [135, 210],
  [315, 40],
  [315, 210],
];
const cycleEdges = [
  [0, 1],
  [1, 2],
  [2, 0],
  [1, 3],
  [3, 4],
  [4, 2],
];
const cycleData = [
  { length: 3, edges: [0, 1, 2], walk: 'a\\to b\\to c\\to a' },
  { length: 4, edges: [1, 3, 4, 5], walk: 'b\\to d\\to e\\to c\\to b' },
  {
    length: 5,
    edges: [0, 2, 3, 4, 5],
    walk: 'a\\to b\\to d\\to e\\to c\\to a',
  },
];
export function GirthExplorer() {
  const [index, setIndex] = useState(0);
  const c = cycleData[index];
  return (
    <div className="lab">
      <h3>Find the shortest cycle</h3>
      <div className="controls">
        {cycleData.map((d, i) => (
          <button
            type="button"
            key={i}
            style={{ margin: 0 }}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {d.length}-cycle
          </button>
        ))}
      </div>
      <Drawing
        points={cyclePoints}
        edges={cycleEdges}
        highlighted={c.edges}
        color="#0d9488"
        label={`Graph containing a highlighted cycle of length ${c.length}`}
      />
      <MathFormula display tex={c.walk} />
      <p>
        Selected cycle length: <strong>{c.length}</strong>
      </p>
      <MathFormula display tex="g(X)=\\min\\{3,4,5\\}=3" />
      <p className="muted">
        Selecting a longer cycle does not change the graph or its girth.
      </p>
    </div>
  );
}
export function TreeExample() {
  return (
    <div className="lab">
      <Drawing
        points={[
          [180, 25],
          [90, 105],
          [270, 105],
          [35, 205],
          [145, 205],
          [215, 205],
          [325, 205],
        ]}
        edges={[
          [0, 1],
          [0, 2],
          [1, 3],
          [1, 4],
          [2, 5],
          [2, 6],
        ]}
        labels={false}
        label="Branching tree with seven vertices and no cycles"
      />
      <MathFormula display tex="g(T)=\\infty" />
      <p className="muted">
        There is no cycle in this tree. Infinity is a convention, not the length
        of an existing cycle.
      </p>
    </div>
  );
}

import { useState, useId } from 'react';
import './linear.css';

const prompts = {
  matrix: [
    'Neighbour sums',
    'Predict the new centre value. What happens at the endpoints when only A changes?',
  ],
  kernel: [
    'Move along the kernel',
    'Change t. Which input entries change while the output stays fixed?',
  ],
  vectors: [
    'Find a perpendicular direction',
    'The blue vector is (2, 1). Adjust the green vector until the dot product is zero.',
  ],
  eigen: [
    'Test an eigenvector',
    'The green arrow swaps the coordinates of the blue arrow. Try (2, 2), then (2, −2) and finally (0, 0).',
  ],
  polynomial: [
    'Explore the roots',
    'Move t to each zero of the polynomial. Look at what happens to the kernel.',
  ],
  orthogonal: [
    'Raise M to a power',
    'Predict the output at power 4. Then see what happens to the difference between its two entries.',
  ],
};
type Topic = keyof typeof prompts;
function Slider({
  name,
  value,
  set,
  min = -3,
  max = 3,
}: {
  name: string;
  value: number;
  set: (v: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <label>
      <span>
        {name} = {value}
      </span>
      <input
        aria-label={name}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => set(Number(e.target.value))}
      />
    </label>
  );
}
function Path({ values }: { values: number[] }) {
  return (
    <svg
      viewBox="0 0 336 122"
      role="img"
      aria-label={'Path A B C with values ' + values.join(', ')}
    >
      <line x1="52" y1="47" x2="284" y2="47" stroke="#2563eb" strokeWidth="5" />
      {values.map((v, i) => (
        <g key={i} transform={'translate(' + (52 + 116 * i) + ' 47)'}>
          <circle r="26" fill="#475569" />
          <text
            y="1"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="white"
            fontSize="23"
            fontWeight="700"
          >
            {'ABC'[i]}
          </text>
          <text textAnchor="middle" y="55" fill="#182d49" fontSize="21">
            {v}
          </text>
        </g>
      ))}
    </svg>
  );
}
function Arrows({ u, v }: { u: number[]; v: number[] }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg
      viewBox="-112 -112 224 224"
      role="img"
      aria-label={'Blue (' + u + '), green (' + v + ')'}
    >
      {Array.from({ length: 7 }, (_, i) => (
        <path
          key={i}
          stroke={i === 3 ? '#64748b' : '#e2e8f0'}
          d={'M-96 ' + (i - 3) * 28 + ' h192 M' + (i - 3) * 28 + ' -96 v192'}
        />
      ))}
      {[u, v].map(([x, y], i) =>
        x || y ? (
          <g key={i} color={i ? '#087b53' : '#2563eb'}>
            <defs>
              <marker
                id={id + i}
                markerWidth="5"
                markerHeight="5"
                refX="4"
                refY="2.5"
                orient="auto"
              >
                <path fill="currentColor" d="M0 0 L5 2.5 L0 5Z" />
              </marker>
            </defs>
            <line
              x1={0}
              y1={0}
              x2={28 * x}
              y2={-28 * y}
              stroke="currentColor"
              strokeWidth={i ? 2 : 4}
              markerEnd={'url(#' + id + i + ')'}
            />
          </g>
        ) : null,
      )}
      <circle r="3" fill="#172138" />
    </svg>
  );
}
export default function LinearLab({ topic }: { topic: Topic }) {
  const initial = {
    matrix: 2,
    kernel: 2,
    vectors: 1,
    eigen: 1,
    polynomial: 2,
    orthogonal: 1,
  }[topic];
  const [x, X] = useState(initial),
    [y, Y] = useState(2),
    [z, Z] = useState(5);
  const [middle, B] = useState(3);
  const fixed = topic === 'kernel',
    a = x,
    b = fixed ? 3 : middle,
    c = fixed ? 7 - x : z;
  const vectors = topic === 'vectors',
    dot = 2 * x + y,
    root = (x - 1) * (x - 3),
    n = 3 ** x;
  return (
    <section className="lab lin not-content">
      <h3>{prompts[topic][0]}</h3>
      <p>{prompts[topic][1]}</p>
      {fixed || topic === 'matrix' ? (
        <>
          <Path values={[a, b, c]} />
          <Slider name={fixed ? 't' : 'A'} min={0} max={7} value={x} set={X} />
          {!fixed && (
            <>
              <Slider name="B" min={0} max={7} value={middle} set={B} />
              <Slider name="C" min={0} max={7} value={z} set={Z} />
            </>
          )}
          <div className="readout" aria-live="polite">
            Input ({a}, {b}, {c})<br />
            One update · ({b}, {a} + {c}, {b}) = ({b}, {a + c}, {b})<br />
            {fixed
              ? 'Every unit step adds (1, 0, −1) to the input. Its neighbour sums are all zero.'
              : 'Two updates · (' +
                (a + c) +
                ', ' +
                2 * b +
                ', ' +
                (a + c) +
                ')'}
          </div>
        </>
      ) : topic === 'eigen' || vectors ? (
        <>
          <Arrows u={vectors ? [2, 1] : [x, y]} v={vectors ? [x, y] : [y, x]} />
          <Slider name="x" value={x} set={X} />
          <Slider name="y" value={y} set={Y} />
          <div className="readout" aria-live="polite">
            {vectors ? (
              <>
                Blue (2, 1) · Green ({x}, {y})<br />
                Dot product = 2 × ({x}) + ({y}) = {dot}
                <br />
                {!x && !y
                  ? 'Zero is orthogonal to every vector but has no direction.'
                  : dot === 0
                    ? 'Perpendicular directions'
                    : dot > 0
                      ? 'Positive alignment'
                      : 'Negative alignment'}
              </>
            ) : (
              <>
                Input ({x}, {y}) · Output ({y}, {x})<br />
                {!x && !y
                  ? 'Zero is excluded.'
                  : x === y
                    ? 'The arrows coincide. Eigenvalue +1.'
                    : x === -y
                      ? 'The direction reverses. Eigenvalue −1.'
                      : 'No common multiplier. Try equal or opposite coordinates.'}
              </>
            )}
          </div>
        </>
      ) : topic === 'polynomial' ? (
        <>
          <svg
            viewBox="-26 -118 268 176"
            role="img"
            aria-label="Upward parabola crossing the axis at one and three"
          >
            <path d="M0 -108 V42 M-14 0 H235" stroke="#475569" fill="none" />
            <path
              d="M0 -96 Q110 160 220 -96"
              fill="none"
              stroke="#2563eb"
              strokeWidth="3"
            />
            {[0, 1, 2, 3, 4].map((i) => (
              <text
                key={i}
                x={55 * i}
                y="52"
                fill="#334155"
                textAnchor="middle"
                fontSize="13"
              >
                {i}
              </text>
            ))}
            <line
              x1={55 * x}
              x2={55 * x}
              y1="0"
              y2={-32 * root}
              stroke="#087b53"
              strokeWidth="2"
            />
            <circle cx={55 * x} cy={-32 * root} r="6" fill="#087b53" />
          </svg>
          <Slider name="t" value={x} set={X} min={0} max={4} />
          <div className="readout" aria-live="polite">
            φ({x}) = ({x} − 1)({x} − 3) = {root}
            <br />
            {root !== 0
              ? 'Invertible shift. Only the zero vector solves the system.'
              : x === 1
                ? 'Singular shift. The kernel is spanned by (1, −1).'
                : 'Singular shift. The kernel is spanned by (1, 1).'}
          </div>
        </>
      ) : (
        <>
          <Slider name="Power" value={x} set={X} min={0} max={8} />
          <div className="readout" aria-live="polite">
            Start · (3, 1) = 2(1, 1) + (1, −1)
            <br />
            Scale · 2 × 3<sup>{x}</sup> = {2 * n}, while 1<sup>{x}</sup> = 1
            <br />
            Recombine · ({2 * n + 1}, {2 * n - 1})<br />
            Difference · {2 * n + 1} − {2 * n - 1} = 2
          </div>
        </>
      )}
      <button
        type="button"
        onClick={() => {
          X(initial);
          Y(2);
          Z(5);
          B(3);
        }}
      >
        Reset experiment
      </button>
    </section>
  );
}

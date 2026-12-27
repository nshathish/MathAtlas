import { useMemo, useState } from 'react';
import {
  analyse,
  additions,
  csv,
  families,
  name,
  label,
  power,
  preset,
  python,
  remove,
  toggle,
  tolerance,
  type Graph,
  type Family,
} from '../lib/spectralLab.ts';
import './spectralLab.css';
const initial = preset(6, 'Path');
const fmt = (v: number) => String(Number(v.toFixed(6)));
const delta = (v: number) => (v > 0.0000005 ? '+' : '') + fmt(v);
const views = ['Edge trials', 'Matrices', 'Eigenvectors'] as const;
const matrixNames = ['A', 'D', 'B', 'N', 'L', 'BBᵀ', 'Aᵏ'] as const;
function download(file: string, text: string) {
  const url = URL.createObjectURL(
    new Blob([text], {
      type: file.endsWith('csv') ? 'text/csv' : 'text/plain',
    }),
  );
  const a = document.createElement('a');
  a.href = url;
  a.download = file;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function Diagram({
  g,
  base,
  selected,
  pick,
}: {
  g: Graph;
  base: Graph;
  selected?: number;
  pick?: (i: number) => void;
}) {
  const points = Array.from({ length: g.n }, (_, i) => {
    const a =
      (2 * Math.PI * i) / g.n +
      (g.n === 2 ? Math.PI : -Math.PI / 2 - Math.PI / g.n);
    return [200 + 151 * Math.cos(a), 190 + 151 * Math.sin(a)];
  });
  const existing = new Set(base.edges.map(label));
  return (
    <svg
      className="graph-paper"
      viewBox="0 0 400 380"
      role={pick ? 'group' : 'img'}
      aria-label={
        g.n + ' vertices. Edges ' + (g.edges.map(label).join(', ') || 'none')
      }
    >
      {g.edges.map((e) => {
        const [a, b] = e;
        return (
          <line
            key={label(e)}
            x1={points[a][0]}
            y1={points[a][1]}
            x2={points[b][0]}
            y2={points[b][1]}
            stroke={existing.has(label(e)) ? '#2563eb' : '#128653'}
            strokeWidth={g.n > 8 ? 3 : 4.5}
          />
        );
      })}
      {points.map(([x, y], i) => (
        <g
          key={i}
          transform={'translate(' + x + ' ' + y + ')'}
          role={pick ? 'button' : undefined}
          tabIndex={pick ? 0 : undefined}
          aria-label={pick ? 'Vertex ' + name(i) : undefined}
          aria-pressed={pick ? selected === i : undefined}
          onClick={() => pick?.(i)}
          onKeyDown={(e) => {
            if (pick && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              pick(i);
            }
          }}
        >
          <circle
            className="ring"
            r="29"
            fill="white"
            stroke={selected === i ? '#0d9488' : 'transparent'}
            strokeWidth="4"
          />
          <circle r="24" fill="#475569" />
          <text
            y="1"
            textAnchor="middle"
            dominantBaseline="central"
            fontWeight="700"
            fontSize="24"
            fill="white"
          >
            {name(i)}
          </text>
        </g>
      ))}
    </svg>
  );
}
export default function SpectralLab() {
  const [g, G] = useState(initial),
    [base, save] = useState(initial),
    [undo, U] = useState<Graph[]>([]),
    [selected, S] = useState<number>(),
    [order, O] = useState(6),
    [kind, K] = useState<Family>('Path');
  const [tab, T] = useState<(typeof views)[number]>('Edge trials'),
    [matrix, M] = useState<(typeof matrixNames)[number]>('A'),
    [k, P] = useState(2);
  const [adj, J] = useState(false),
    [idx, I] = useState(1);
  const data = useMemo(() => analyse(g), [g]),
    before = useMemo(() => analyse(base), [base]);
  const trials = useMemo(() => additions(g), [g]);
  const best = trials.filter((t) => trials[0].value - t.value <= tolerance);
  const nodes = data.A.map((_, i) => i);
  const edit = (next: Graph) => {
    U((old) => [...old.slice(-49), g]);
    G(next);
    S(undefined);
    I(1);
  };
  function pick(i: number) {
    if (selected === undefined) S(i);
    else if (selected === i) S(undefined);
    else edit(toggle(g, selected, i));
  }
  const modes = adj ? data.adj : data.lap;
  const current = modes[idx];
  const inc = matrix === 'B' || matrix === 'N';
  const values =
    matrix === 'Aᵏ'
      ? power(data.A, k)
      : matrix === 'BBᵀ'
        ? data.L
        : data[matrix];
  const columns = inc ? g.edges.map(label) : nodes.map(name);
  const connected = data.components === 1;
  const repeated =
    modes.filter((m) => Math.abs(m.value - current.value) < tolerance).length >
    1;
  return (
    <div className="spectral-work not-content">
      <div className="toolbar">
        <label>
          Family
          <select value={kind} onChange={(e) => {
            K(e.target.value as Family);
            if (e.target.value === 'Cycle' && order === 2) O(3);
          }}>
            {families.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Order
          <select value={order} onChange={(e) => O(+e.target.value)}>
            {Array.from({ length: 11 }, (_, i) => (
              <option key={i} disabled={kind === 'Cycle' && i === 0}>{i + 2}</option>
            ))}
          </select>
        </label>
        <button className="primary" onClick={() => edit(preset(order, kind))}>
          Load graph
        </button>
        <button
          disabled={!undo.length}
          onClick={() => {
            G(undo[undo.length - 1]);
            U(undo.slice(0, -1));
            S(undefined);
            I(1);
          }}
        >
          Undo
        </button>
        <button
          onClick={() => {
            edit(initial);
            O(6);
            K('Path');
            save(initial);
            T('Edge trials');
            J(false);
            P(2);
            M('A');
          }}
        >
          Reset
        </button>
      </div>
      <div className="editor">
        <section>
          <h2>Current graph</h2>
          <Diagram g={g} base={base} pick={pick} selected={selected} />
          <p aria-live="polite">
            {selected === undefined
              ? 'Choose two vertices to add or remove their edge.'
              : name(selected) +
                ' selected. Choose another vertex or select it again to cancel.'}
          </p>
          <div className="tools">
            <button
              disabled={g.n === 12}
              onClick={() => edit({ ...g, n: g.n + 1 })}
            >
              + Vertex
            </button>
            <button
              disabled={selected === undefined || g.n <= 2}
              onClick={() =>
                selected !== undefined && edit(remove(g, selected))
              }
            >
              Remove {selected === undefined ? 'vertex' : name(selected)}
            </button>
            <button onClick={() => edit({ ...g, edges: [] })}>
              Clear edges
            </button>
          </div>
        </section>
        <section>
          <h2>Baseline</h2>
          <Diagram g={base} base={base} />
          <p>
            {base.n} vertices · {base.edges.length} edges · λ₂ ={' '}
            {fmt(before.alpha)}
          </p>
          <div className="tools">
            <button onClick={() => save(g)}>Set current as baseline</button>
            <button onClick={() => edit(base)}>Restore</button>
          </div>
          <p>
            Green edges are new relative to the baseline labels. Removing a
            vertex relabels the remaining vertices in order.
          </p>
        </section>
      </div>
      <div className="stats" aria-live="polite">
        {[
          ['Vertices', g.n],
          ['Edges', g.edges.length],
          ['Components', data.components],
          ['Spectral radius', fmt(data.radius)],
          ['λ₂', fmt(data.alpha)],
          ['Δ λ₂ vs baseline', delta(data.alpha - before.alpha)],
        ].map(([title, value]) => (
          <div key={title}>
            <span>{title}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <section>
        <h2>Graph spectra</h2>
        <p>
          Adjacency · descending
          <br />
          <b>{data.adj.map((e) => fmt(e.value)).join(' · ')}</b>
        </p>
        <p>
          Laplacian · ascending
          <br />
          <b>{data.lap.map((e) => fmt(e.value)).join(' · ')}</b>
        </p>
        <p>
          Rank / nullity · A {data.adj.filter((e) => e.value !== 0).length} /{' '}
          {data.adj.filter((e) => !e.value).length}　 L {g.n - data.components}{' '}
          / {data.components}
        </p>
      </section>
      <div className="tools tabs">
        {views.map((v) => (
          <button key={v} aria-pressed={v === tab} onClick={() => T(v)}>
            {v}
          </button>
        ))}
      </div>
      {tab === 'Edge trials' ? (
        <section>
          <h2>Which missing edge helps most?</h2>
          {!trials.length ? (
            <p>
              Every pair is joined. Remove an edge to start a new comparison.
            </p>
          ) : (
            <>
              <p>
                Each trial adds one edge to the current graph.{' '}
                {best.length === trials.length ? (
                  'All additions tie.'
                ) : (
                  <strong>
                    Best · {best.map((t) => label(t.edge)).join(', ')}
                  </strong>
                )}{' '}
                Gain · {delta(best[0].gain)}
              </p>
              {data.components > 2 && (
                <p>
                  One edge cannot connect more than two components. Every trial
                  leaves λ₂ at zero.
                </p>
              )}
              <div className="scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Pair</th>
                      <th>New λ₂</th>
                      <th>Gain</th>
                      <th>Apply</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trials.map((t) => (
                      <tr
                        key={label(t.edge)}
                        className={best.includes(t) ? 'best' : ''}
                      >
                        <th>{label(t.edge)}</th>
                        <td>{fmt(t.value)}</td>
                        <td>{delta(t.gain)}</td>
                        <td>
                          <button
                            aria-label={'Add ' + label(t.edge)}
                            onClick={() => edit(toggle(g, ...t.edge))}
                          >
                            Add
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      ) : tab === 'Matrices' ? (
        <section>
          <h2>Matrix inspector</h2>
          <div className="tools">
            {matrixNames.map((v) => (
              <button key={v} aria-pressed={v === matrix} onClick={() => M(v)}>
                {v}
              </button>
            ))}
          </div>
          <p>
            {
              {
                A: 'Adjacency · 1 for a neighbour',
                D: 'Degree · vertex degrees on the diagonal',
                B: 'Signed incidence · each edge points from the first letter to the second',
                N: 'Unsigned incidence · both endpoints receive 1',
                L: 'Laplacian · degree minus adjacency',
                BBᵀ: 'Signed incidence times its transpose · identical to L',
                Aᵏ: 'Walk counts · row is the start and column the destination',
              }[matrix]
            }
          </p>
          {matrix === 'Aᵏ' && (
            <label>
              Walk length
              <select value={k} onChange={(e) => P(+e.target.value)}>
                {Array.from({ length: 9 }, (_, i) => (
                  <option key={i}>{i}</option>
                ))}
              </select>
            </label>
          )}
          {!columns.length ? (
            <p>
              {g.n} rows and no columns. Add an edge to form the first column.
            </p>
          ) : (
            <div className="scroll" tabIndex={0}>
              <table aria-label={matrix}>
                <thead>
                  <tr>
                    <th>{matrix}</th>
                    {columns.map((c) => (
                      <th key={c}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {values.map((row, i) => (
                    <tr key={i}>
                      <th>{name(i)}</th>
                      {row.map((v, j) => (
                        <td className={v ? 'nonzero' : ''} key={j}>
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ) : (
        <section>
          <h2>Eigenvector explorer</h2>
          <div className="tools">
            <button
              aria-pressed={!adj}
              onClick={() => {
                J(false);
                I(1);
              }}
            >
              Laplacian
            </button>
            <button
              aria-pressed={adj}
              onClick={() => {
                J(true);
                I(0);
              }}
            >
              Adjacency
            </button>
            <label>
              Mode
              <select value={idx} onChange={(e) => I(+e.target.value)}>
                {modes.map((m, j) => (
                  <option key={j} value={j}>
                    {j + 1} · {fmt(m.value)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p>
            {!adj && idx === 1
              ? connected
                ? 'Fiedler vector · the second Laplacian mode.'
                : 'Disconnected graph · a zero mode, with no unique Fiedler split.'
              : 'Unit eigenvector.'}{' '}
            {repeated
              ? 'Repeated eigenvalue. Different bases can give different vectors.'
              : ''}
          </p>
          {current.vector.map((v, i) => (
            <div className="coordinate" key={i}>
              <strong>{name(i)}</strong>
              <div>
                <span
                  style={{
                    left: (v < 0 ? 50 + 50 * v : 50) + '%',
                    width: Math.abs(v) * 50 + '%',
                    background: v < 0 ? '#d97706' : '#16998b',
                  }}
                />
              </div>
              <span>{fmt(v)}</span>
            </div>
          ))}
          <p>
            Negative values extend left, positive values right. Reversing every
            sign gives an equally valid eigenvector.
          </p>
        </section>
      )}
      <div className="tools">
        <button
          className="primary"
          onClick={() => download('edge-trials.csv', csv(g, base))}
        >
          Export CSV
        </button>
        <button onClick={() => download('graph.py', python(g, base, k))}>
          Download Python
        </button>
      </div>
      <p>
        Results are rounded to six decimal places. Zero and tie tolerance is
        10⁻⁹. Edits last until you leave this page. Export your results before
        navigating away.
      </p>
    </div>
  );
}

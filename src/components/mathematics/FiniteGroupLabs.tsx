import { useId, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import MathFormula from '../MathFormula';
import { additiveOrder, cosets, mod, powerSequence, rotateTuple } from '../../lib/finite-groups';

const colours = ['#2563eb', '#087b73', '#b45309', '#9333ea', '#be185d', '#475569'] as const;
const colour = (i: number): string => colours[mod(i, colours.length)] ?? '#475569';
const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i);
const texSet = (xs: readonly number[]): string => `\\{${xs.join(',')}\\}`;
const buttons: CSSProperties = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '.65rem' };
const reset: CSSProperties = { margin: 0 };
const raw = String.raw;

function Lab({ title, children }: { title: string; children: ReactNode }) {
  return <section className="lab"><h3>{title}</h3>{children}</section>;
}
function Formula({ tex }: { tex: string }) { return <MathFormula tex={tex} display={true} />; }
function Choice({ values, value, onChange, prefix = '' }: { values: readonly number[]; value: number; onChange: (v: number) => void; prefix?: string }) {
  return <div className="controls" style={buttons}>{values.map(v => <button type="button" key={v} style={reset} aria-pressed={v === value} onClick={() => onChange(v)}>{prefix}{v}</button>)}</div>;
}
function Slider({ label, value, max, onChange }: { label: string; value: number; max: number; onChange: (v: number) => void }) {
  const id = useId();
  return <div><label htmlFor={id}>{label}: <strong>{value}</strong></label><input id={id} type="range" min={0} max={max} step={1} value={value} onChange={e => onChange(Number(e.currentTarget.value))} style={{ width: '100%', display: 'block' }} /></div>;
}
function Tokens({ values, highlight = -1 }: { values: readonly (number | string)[]; highlight?: number }) {
  return <div style={buttons}>{values.map((v, i) => <span key={i} style={{ margin: 0, background: colour(typeof v === 'string' ? v.charCodeAt(v.length - 1) : v), color: '#fff', borderRadius: '.4rem', padding: '.35rem .65rem', outline: i === highlight ? '2px solid currentColor' : undefined }}>{v}</span>)}</div>;
}
const corners = [[40, 24], [160, 24], [160, 144], [40, 144]] as const;
function Square({ labels = [1, 2, 3, 4], caption }: { labels?: readonly number[]; caption?: string }) {
  return <figure style={{ margin: 0 }}><svg viewBox="0 0 200 168" className="diagram" role="img" aria-label={`Square with clockwise labels ${labels.join(', ')}`}>
    <rect x="40" y="24" width="120" height="120" fill="#6366f1" fillOpacity=".06" stroke="currentColor" strokeWidth="2" />
    {corners.map(([x, y], i) => { const label = labels[i] ?? 1; return <g key={i}><circle cx={x} cy={y} r="15" fill={colour(label - 1)} /><text x={x} y={y + 5} textAnchor="middle" fontSize="13" fill="white">{label}</text></g>; })}
  </svg>{caption && <figcaption className="muted">{caption}</figcaption>}</figure>;
}
export function RotationExplorer() {
  const [turns, setTurns] = useState(0);
  const labels = rotateTuple([1, 2, 3, 4], -turns);
  return <Lab title="Square rotation explorer"><Square labels={labels} caption={`${turns * 90}° clockwise`} /><Choice values={[0, 90, 180, 270]} value={turns * 90} onChange={v => setTurns(v / 90)} /><Formula tex={range(4).map(i => `${i + 1}\\mapsto${mod(i + turns, 4) + 1}`).join(',\\quad')} /><p>Every rotation preserves adjacency. Only the positions change.</p></Lab>;
}
export function RotationPowers() {
  return <Lab title="Four applications of a quarter-turn"><div className="two" style={{ alignItems: 'start' }}>{range(5).map(i => <div className="tile" key={i} style={reset}><Square labels={rotateTuple([1, 2, 3, 4], -i)} caption={`${i * 90}°${i === 4 ? ' — identity again' : ''}`} /><Formula tex={`r^{${i}}${i === 4 || i === 0 ? '=e' : ''}`} /></div>)}</div></Lab>;
}
function Clock({ n, visited, current, start, step }: { n: number; visited: readonly number[]; current: number; start?: number; step?: number }) {
  const point = (i: number): [number, number] => [170 + 100 * Math.sin(2 * Math.PI * i / n), 130 - 100 * Math.cos(2 * Math.PI * i / n)];
  const arrowId = useId().replace(/:/g, '');
  return <svg viewBox="0 0 340 260" className="diagram" role="img" aria-label={`Modulo ${n} clock, current value ${current}; visited ${visited.join(', ')}`}>
    <defs><marker id={arrowId} markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#6366f1" /></marker></defs>
    <circle cx="170" cy="130" r="100" fill="none" stroke="currentColor" strokeOpacity=".35" strokeDasharray="5 4" />
    {visited.slice(0, -1).map((x, i) => { const next = visited[i + 1]; if (next === undefined || x === next) return null; const [x1, y1] = point(x); const [x2, y2] = point(next); const len = Math.hypot(x2 - x1, y2 - y1); return <line key={i} x1={x1 + 18 * (x2 - x1) / len} y1={y1 + 18 * (y2 - y1) / len} x2={x2 - 20 * (x2 - x1) / len} y2={y2 - 20 * (y2 - y1) / len} stroke="#6366f1" strokeWidth="2" markerEnd={`url(#${arrowId})`} />; })}
    {range(n).map(i => { const [x, y] = point(i); return <g key={i}><circle cx={x} cy={y} r="17" fill={i === current ? '#16804a' : i === start ? '#b45309' : visited.includes(i) ? '#4f46e5' : '#64748b'} /><text x={x} y={y + 5} textAnchor="middle" fill="white" fontSize="13">{i}</text></g>; })}
    <text x="170" y="134" fill="currentColor" fontSize="14" textAnchor="middle">{step === undefined ? `mod ${n}` : `Add ${step}`}</text>
  </svg>;
}
export function ModularAdditionExplorer() {
  const [n, setN] = useState(6), [a, setA] = useState(2), [b, setB] = useState(3);
  const result = mod(a + b, n);
  return <Lab title="Modular arithmetic clock"><Choice values={[4, 5, 6, 8]} value={n} onChange={v => { setN(v); setA(mod(a, v)); setB(mod(b, v)); }} /><Slider label="First element a" value={a} max={n - 1} onChange={setA} /><Slider label="Second element b" value={b} max={n - 1} onChange={setB} /><Clock n={n} visited={range(b + 1).map(i => mod(a + i, n))} start={a} current={result} /><Formula tex={raw`\boxed{${a}+${b}\equiv${result}\pmod{${n}}}`} /><p className="muted">Orange marks the start; green marks the result. Each step advances one residue.</p></Lab>;
}
export function CayleyTableExplorer() {
  const [n, setN] = useState(4), [cell, setCell] = useState<[number, number]>([1, 2]);
  return <Lab title="Interactive Cayley table"><Choice values={[3, 4, 5, 6]} value={n} onChange={v => { setN(v); setCell([1, 2]); }} prefix="ℤ" /><div style={{ overflowX: 'auto' }}><table><caption>Addition modulo {n}</caption><thead><tr><th scope="col">+</th>{range(n).map(j => <th scope="col" key={j}>{j}</th>)}</tr></thead><tbody>{range(n).map(i => <tr key={i}><th scope="row">{i}</th>{range(n).map(j => <td key={j} style={{ padding: '.2rem' }}><button type="button" aria-label={`${i} plus ${j} modulo ${n}`} aria-pressed={cell[0] === i && cell[1] === j} style={{ margin: 0, minWidth: '2rem', color: mod(i + j, n) === 0 ? 'var(--sl-color-green-high, currentColor)' : undefined, fontWeight: mod(i + j, n) === 0 ? 700 : 400 }} onClick={() => setCell([i, j])}>{mod(i + j, n)}</button></td>)}</tr>)}</tbody></table></div><Formula tex={raw`${cell[0]}+${cell[1]}\equiv${mod(cell[0] + cell[1], n)}\pmod{${n}}`} /><p>Bold zero entries produce the identity. Each row and column contains every residue once.</p></Lab>;
}
export function ElementOrderExplorer() {
  const [n, setN] = useState(8), [a, setA] = useState(2), [step, setStep] = useState(0);
  const seq = powerSequence(a, n), order = additiveOrder(a, n), current = Math.min(step, order);
  return <Lab title="Element order explorer"><Choice values={[4, 6, 8, 10]} value={n} onChange={v => { setN(v); setA(mod(a, v)); setStep(0); }} prefix="ℤ" /><Slider label="Element a" value={a} max={n - 1} onChange={v => { setA(v); setStep(0); }} /><Clock n={n} visited={seq.slice(0, current + 1)} current={mod(current * a, n)} step={a} /><Formula tex={seq.slice(0, current + 1).join('\\to')} /><Formula tex={raw`${current}\times${a}\equiv${mod(current * a, n)}\pmod{${n}}`} /><div className="controls" style={buttons}><button type="button" style={reset} disabled={current === order} onClick={() => setStep(current + 1)}>Add {a}</button><button type="button" style={reset} onClick={() => setStep(0)}>Reset</button><button type="button" style={reset} onClick={() => setStep(order)}>Complete cycle</button></div><div aria-live="polite">{current === order ? <><Formula tex={raw`\boxed{\operatorname{ord}(${a})=${order}}`} /><p className="correct">First positive return to the identity after {order} applications.</p></> : <p>Keep applying the operation until you return to zero.</p>}</div></Lab>;
}
export function GeneratorGallery() {
  return <Lab title="Comparing generators of ℤ₆"><div className="two">{[1, 2, 3, 5].map(a => { const seq = powerSequence(a, 6), generated = [...new Set(seq)].sort((x, y) => x - y); return <div className="tile" key={a} style={reset}><Formula tex={raw`\langle${a}\rangle`} /><Clock n={6} visited={seq} current={0} step={a} /><Formula tex={texSet(generated)} /><p>{generated.length === 6 ? 'Generates the entire group.' : 'Generates a proper subgroup.'}</p></div>; })}</div></Lab>;
}
export function SymmetryComparison() {
  const sequences = [[[1,2,3,4],[4,1,2,3],[1,4,3,2]], [[1,2,3,4],[2,1,4,3],[3,2,1,4]]];
  return <Lab title="Composition need not commute"><div className="two">{sequences.map((seq, i) => <div className="tile" key={i} style={reset}><h4>{i === 0 ? 'Rotate, then reflect' : 'Reflect, then rotate'}</h4>{seq.map((labels, j) => <Square key={j} labels={labels} caption={j === 0 ? 'Start' : (j === 1) === (i === 0) ? 'Clockwise quarter-turn' : 'Vertical reflection'} />)}<Formula tex={i === 0 ? raw`s\circ r` : raw`r\circ s`} /></div>)}</div><Formula tex={raw`s\circ r\ne r\circ s`} /></Lab>;
}
export function CosetExplorer() {
  const [h, setH] = useState(3); const blocks = cosets(12, h);
  return <Lab title="Coset explorer in ℤ₁₂"><Choice values={[2, 3, 4, 6]} value={h} onChange={setH} /><Formula tex={`H=${texSet(blocks[0] ?? [])}`} /><div className="two">{blocks.map((block, i) => <div className="tile" key={i} style={{ margin: 0, borderColor: colour(i) }}><Formula tex={`${i}+H=${texSet(block)}`} /><div style={buttons}>{block.map(x => <span key={x} style={{ margin: 0, background: colour(i), color: 'white', padding: '.25rem .6rem', borderRadius: '.5rem' }}>{x}</span>)}</div></div>)}</div><Formula tex={raw`\boxed{12=${blocks.length}\times${h}}`} /><p>{blocks.length} disjoint cosets, each of size {h}.</p></Lab>;
}
export function TupleShiftExplorer() {
  const [step, setStep] = useState(0), [constant, setConstant] = useState(false);
  const tuple = constant ? ['a','a','a','a','a'] : ['x₁','x₂','x₃','x₄','x₅'];
  return <Lab title="Cyclic shifts of a five-tuple"><div className="controls" style={buttons}><button type="button" style={reset} aria-pressed={!constant} onClick={() => { setConstant(false); setStep(0); }}>Non-constant</button><button type="button" style={reset} aria-pressed={constant} onClick={() => { setConstant(true); setStep(0); }}>Constant</button></div><Tokens values={rotateTuple(tuple, step)} /><Formula tex={constant ? raw`T^{${step}}(a,a,a,a,a)` : raw`T^{${step}}(x_1,\ldots,x_5)`} /><div className="controls" style={buttons}><button type="button" style={reset} onClick={() => setStep(s => s + 1)}>Cyclic shift</button><button type="button" style={reset} onClick={() => setStep(0)}>Reset</button></div><p aria-live="polite">{constant ? 'The constant tuple never changes: class size 1.' : `Shift ${step}; ${step > 0 && step % 5 === 0 ? 'returned to the starting tuple.' : 'class size 5.'}`}</p><p className="muted">These are symbolic tuples: membership in the counting set additionally requires their product to equal the identity.</p></Lab>;
}
export function ProofFlow() {
  const steps: readonly [string, string][] = [ ['Construct tuples', raw`x_1\cdots x_p=e`], ['Count tuples', raw`|S|=|G|^{p-1}`], ['Cyclic shifts', raw`T^p=\mathrm{id}`], ['Prime class sizes', raw`1\text{ or }p`], ['Count singleton classes', raw`|S|=r+kp`], ['Divisibility', raw`p\mid r`], ['Identity ensures a positive count', raw`r\ge p`], ['Exclude identity', raw`\text{At least }p-1\text{ elements of order }p`] ];
  return <Lab title="Proof in one diagram">{steps.map(([title, formula], i) => <div key={title} style={{ margin: 0 }}><div className="tile" style={{ margin: 0, textAlign: 'center' }}><strong>{title}</strong><Formula tex={formula} /></div>{i < steps.length - 1 && <div aria-hidden="true" style={{ textAlign: 'center', margin: 0 }}>↓</div>}</div>)}</Lab>;
}

export function RotationGallery() {
  return <Lab title="The four elements of the rotation group"><div className="two">{range(4).map(i => <div className="tile" key={i} style={reset}><Square labels={rotateTuple([1, 2, 3, 4], -i)} caption={`${90 * i}°`} /></div>)}</div></Lab>;
}
export function InverseGallery() {
  const examples: readonly [string, string, string][] = [
    ['Addition', raw`5+(-5)=0`, 'Inverse of 5 is −5.'],
    ['Multiplication', raw`5\times\frac15=1`, 'Inverse of 5 is one fifth in the nonzero real numbers.'],
    ['Rotation', raw`90^\circ+270^\circ\equiv0^\circ\pmod{360^\circ}`, 'The second rotation reverses the first.'],
    ['Matrices', raw`AA^{-1}=I`, 'The inverse reverses the transformation.'],
  ];
  return <Lab title="Inverse operations"><div className="two">{examples.map(([name, formula, note]) => <div className="tile" key={name} style={reset}><strong>{name}</strong><Formula tex={formula} /><p className="muted">{note}</p></div>)}</div></Lab>;
}
export function OrderDivisibilityFlow() {
  const steps = [raw`a\in G`, raw`\langle a\rangle\leq G`, raw`|\langle a\rangle|=\operatorname{ord}(a)`, raw`\operatorname{ord}(a)\mid |G|`];
  return <Lab title="From element order to Lagrange’s theorem">{steps.map((tex, i) => <div key={i} style={{ margin: 0 }}><div className="tile" style={{margin:0}}><Formula tex={tex} /></div>{i < steps.length - 1 && <div style={{textAlign:'center',margin:0}} aria-hidden="true">↓</div>}</div>)}</Lab>;
}
export function TupleClassExample() {
  const classes: number[][][] = [[[0,0,0]], [[1,1,1]], [[2,2,2]], [[0,1,2],[1,2,0],[2,0,1]], [[0,2,1],[2,1,0],[1,0,2]]];
  return <Lab title="Concrete example: p = 3, G = ℤ₃"><p>All nine ordered triples whose sum is zero modulo three, partitioned by cyclic shifts.</p><div className="two">{classes.map((group, i) => <div className="tile" key={i} style={{margin:0,borderColor:group.length === 1 ? '#087b73' : '#6366f1'}}><strong>{group.length === 1 ? 'Singleton class' : 'Class of size 3'}</strong>{group.map((tuple,j)=><div key={j}><Tokens values={tuple}/></div>)}</div>)}</div><Formula tex={raw`|S|=9=3+2\times3`} /><p>The constant triples correspond to 0, 1 and 2. Excluding the identity 0 leaves two elements of order three.</p></Lab>;
}

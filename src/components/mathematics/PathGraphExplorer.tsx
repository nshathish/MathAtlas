import {useState} from 'react';
import MathFormula from '../MathFormula.tsx';
export default function PathGraphExplorer(){
 const [n,setN]=useState(5);
 const xs=Array.from({length:n},(_,i)=>20+i*300/(n-1));
 return <section className="lab">
  <h3>Interactive path graph explorer</h3>
  <label style={{display:'flex',flexWrap:'wrap'}}>Number of vertices: <output>{n}</output><input type="range" min="2" max="10" step="1" value={n} onChange={e=>setN(Number(e.target.value))}/></label>
  <svg className="diagram" viewBox="0 0 340 86" role="img" aria-label={`Path graph with ${n} vertices and ${n-1} edges`}>
   <path d="M20 35 H320" stroke="currentColor" strokeWidth="2.5"/>
   {xs.map((x,i)=><g key={i}><circle cx={x} cy="35" r="12" fill={i===0||i===n-1?'#d97706':'#2563eb'}/><text x={x} y="39" textAnchor="middle" fill="white" fontSize="11">{i+1}</text><text x={x} y="65" textAnchor="middle" fill="currentColor" fontSize="10">{i===0||i===n-1?1:2}</text></g>)}
  </svg>
  <div className="controls" aria-live="polite"><span><MathFormula tex={`P_{${n}}`}/></span><span>Edges: {n-1}</span><span>Diameter: {n-1}</span></div>
  <MathFormula display tex={`\\sum_{v\\in V(P_{${n}})}\\deg(v)=1+2(${n}-2)+1=${2*(n-1)}`}/>
  <p className="muted">Each endpoint has degree one; each internal vertex has degree two. The sum of degrees is twice the edge count.</p>
 </section>;
}

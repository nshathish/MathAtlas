import { useState } from 'react';

const labels = ['a','b','c','d','e','f','g'];
const points = [[30,35],[30,140],[110,85],[190,85],[270,35],[270,140],[330,85]];
const colors = ['#2563eb','#087b73','#9333ea'];
const fixedEdges = [[0,1],[1,2],[2,0],[3,4],[4,5]];

export function ComponentDiagram({ bridge = true, tail = true, maximal = false }) {
  const groups = labels.map((_,i) => i < 3 ? 0 : i === 6 && !tail ? (bridge ? 1 : 2) : bridge ? 0 : 1);
  const edges = [...fixedEdges, ...(bridge ? [[2,3]] : []), ...(tail ? [[5,6]] : [])];
  return <svg className="diagram" viewBox="0 0 360 195" role="img" aria-label={maximal ? 'The connected subgraph a,b can be extended to the component a,b,c' : `Graph with ${1+Number(!bridge)+Number(!tail)} connected components`} style={{width:'100%',display:'block'}}>
    {!bridge && <rect x="5" y="8" width="130" height="165" rx="18" fill="#2563eb" fillOpacity=".06" stroke="#2563eb" strokeDasharray="5 4"/>}
    {!bridge && tail && <rect x="165" y="8" width="190" height="165" rx="18" fill="#087b73" fillOpacity=".06" stroke="#087b73" strokeDasharray="5 4"/>}
    {maximal && <rect x="12" y="16" width="42" height="145" rx="20" fill="#d97706" fillOpacity=".15" stroke="#d97706"/>}
    {edges.map(([a,b]) => <line key={`${a}-${b}`} x1={points[a][0]} y1={points[a][1]} x2={points[b][0]} y2={points[b][1]} stroke={maximal && a===0 && b===1 ? '#d97706' : colors[groups[a]]} strokeWidth="2.5"/>)}
    {!bridge && <g stroke="#dc2626" strokeWidth="2"><path d="M125 85 H175" strokeDasharray="4 4"/><path d="M143 78 L157 92 M157 78 L143 92"/></g>}
    {!tail && <g stroke="#dc2626" strokeWidth="2"><path d="M281 130 L319 95" strokeDasharray="4 4"/><path d="M294 106 L306 118 M306 106 L294 118"/></g>}
    {points.map(([x,y],i) => <g key={i}><circle cx={x} cy={y} r="14" fill={maximal && i<2 ? '#b45309' : colors[groups[i]]}/><text x={x} y={y+5} textAnchor="middle" fill="white" fontSize="14">{labels[i]}</text></g>)}
    <text x="180" y="188" textAnchor="middle" fill="currentColor" fontSize="12">{maximal ? 'Orange: connected but not maximal' : `${1+Number(!bridge)+Number(!tail)} connected component(s)`}</text>
  </svg>;
}

export function ComponentLineGraphDiagram() {
  return <svg className="diagram" viewBox="0 0 360 320" role="img" aria-label="Triangle, three-vertex path and isolated vertex transform into a triangle and two-vertex path" style={{width:'100%',display:'block'}}>
    {[0,1].map(row => <g key={row} transform={`translate(0 ${row*170})`}>
      <text x="180" y="15" textAnchor="middle" fill="currentColor" fontSize="13">{row ? 'Line graph L(X)' : 'Original graph X'}</text>
      <path d="M55 40 L25 110 L85 110 Z" fill="none" stroke={colors[0]} strokeWidth="2.5"/>
      {[[55,40],[25,110],[85,110]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="10" fill={colors[0]}/>)}
      <path d="M145 75 H260" stroke={colors[1]} strokeWidth="2.5"/>
      {(row?[145,260]:[145,202.5,260]).map(x=><circle key={x} cx={x} cy="75" r="10" fill={colors[1]}/>)}
      {row?<text x="325" y="81" textAnchor="middle" fill="currentColor" fontSize="20">∅</text>:<circle cx="325" cy="75" r="10" fill={colors[2]}/>}
      <g fill="currentColor" textAnchor="middle" fontSize="12"><text x="55" y="135">C₃</text><text x="202" y="135">{row?'P₂':'P₃'}</text><text x="325" y="135">{row?'Gone':'K₁'}</text></g>
    </g>)}
    <path d="M180 145 V163 M174 157 L180 163 L186 157" stroke="currentColor" fill="none" strokeWidth="2"/>
  </svg>;
}

export default function ConnectedComponentsExplorer() {
  const [bridge,setBridge] = useState(true);
  const [tail,setTail] = useState(true);
  const groups = bridge ? [tail ? labels : labels.slice(0,6), ...(!tail ? [['g']] : [])] : [labels.slice(0,3), labels.slice(3,tail?7:6), ...(!tail ? [['g']] : [])];
  return <section className="lab">
    <h3>Disconnect the graph</h3>
    <ComponentDiagram bridge={bridge} tail={tail}/>
    <div className="controls" style={{display:'flex',flexWrap:'wrap',alignItems:'center',gap:'.65rem'}}>
      <button style={{margin:0}} type="button" onClick={()=>setBridge(!bridge)}>{bridge?'Remove':'Restore'} edge c–d</button>
      <button style={{margin:0}} type="button" onClick={()=>setTail(!tail)}>{tail?'Remove':'Restore'} edge f–g</button>
      <button style={{margin:0}} type="button" onClick={()=>{setBridge(true);setTail(true);}}>Reset</button>
    </div>
    <div aria-live="polite">
      <p><strong>{groups.length} connected component{groups.length===1?'':'s'}</strong> — {groups.length===1?'Connected':'Disconnected'}</p>
      {groups.map((g,i)=><p key={i}><span style={{color:colors[i],fontWeight:600}}>Component {i+1}:</span> {'{'+g.join(', ')+'}'}</p>)}
      {!tail && <p>Vertex g is isolated, but is still a connected component.</p>}
    </div>
  </section>;
}

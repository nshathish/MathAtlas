export type Matrix = number[][];
export type Edge = readonly [number, number];
export function entry(a: Matrix, i: number, j: number): number { const v=a[i]?.[j]; if(v===undefined) throw new RangeError('Invalid matrix index'); return v; }
export function adjacency(n:number, edges:readonly Edge[]):Matrix { const a=Array.from({length:n},()=>Array<number>(n).fill(0)); for(const [i,j] of edges){const r=a[i],s=a[j];if(!r||!s||i===j)throw new RangeError('Invalid edge');r[j]=1;s[i]=1;}return a; }
export function identity(n:number):Matrix{return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Number(i===j)));}
export function multiply(a:Matrix,b:Matrix):Matrix{return a.map(row=>Array.from({length:b[0]?.length??0},(_,j)=>row.reduce((s,x,k)=>s+x*entry(b,k,j),0)));}
export function power(a:Matrix,k:number):Matrix{if(!Number.isInteger(k)||k<0)throw new RangeError('Nonnegative integer required');let r=identity(a.length);for(let i=0;i<k;i++)r=multiply(r,a);return r;}
export function trace(a:Matrix):number{return a.reduce((s,_,i)=>s+entry(a,i,i),0);}
export function complement(a:Matrix):Matrix{return a.map((r,i)=>r.map((x,j)=>i===j?0:1-x));}
export function cycleEdges(n:number):Edge[]{return Array.from({length:n},(_,i)=>[i,(i+1)%n] as const);}
export function pathEdges(n:number):Edge[]{return Array.from({length:n-1},(_,i)=>[i,i+1] as const);}
export function cycleSpectrum(n:number):number[]{return Array.from({length:n},(_,j)=>2*Math.cos(2*Math.PI*j/n));}
export function distance(a:Matrix,start:number,end:number):number{const d=Array<number>(a.length).fill(Infinity);d[start]=0;const q=[start];for(let k=0;k<q.length;k++){const u=q[k];if(u===undefined)break;if(u===end)return d[u]??Infinity;for(let v=0;v<a.length;v++){if(entry(a,u,v)!==0&&d[v]===Infinity){d[v]=(d[u]??Infinity)+1;q.push(v);}}}return Infinity;}
export function evaluatePolynomial(a:Matrix,coefficients:readonly number[]):Matrix{let r=a.map(row=>row.map(()=>0));for(const c of coefficients){r=multiply(r,a).map((row,i)=>row.map((x,j)=>x+(i===j?c:0)));}return r;}

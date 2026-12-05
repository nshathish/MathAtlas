export type Edge = readonly [number, number];
export function hypercubeEdges(k: number): Edge[] {
  if (!Number.isInteger(k) || k < 1 || k > 10) throw new RangeError('Dimension must be 1–10');
  const edges: Edge[] = [];
  for (let x = 0; x < 2 ** k; x++) for (let i = 0; i < k; i++) {
    const y = x ^ (1 << i); if (x < y) edges.push([x,y]);
  }
  return edges;
}
export function grayCode(k: number): number[] {
  if (!Number.isInteger(k) || k < 1 || k > 10) throw new RangeError('Dimension must be 1–10');
  return Array.from({length:2 ** k}, (_, i) => i ^ (i >> 1));
}
export const bits = (x:number,k:number):string => x.toString(2).padStart(k,'0');
export const mod = (x:number,n:number):number => ((x%n)+n)%n;
export function cyclicGenerators(n:number,steps:readonly number[]):number[] {
  return [...new Set(steps.flatMap(s=>[mod(s,n),mod(-s,n)]))].filter(s=>s!==0).sort((a,b)=>a-b);
}
export function cyclicEdges(n:number,steps:readonly number[]):Edge[] {
  const c=cyclicGenerators(n,steps); const edges:Edge[]=[];
  for(let x=0;x<n;x++) for(const s of c){const y=mod(x+s,n);if(x<y)edges.push([x,y]);}return edges;
}
export function distances(n:number,edges:readonly Edge[],start:number):number[] {
  const d=Array<number>(n).fill(Infinity);d[start]=0;const q=[start];
  for(let i=0;i<q.length;i++){const u=q[i]!;for(const [a,b] of edges){const v=a===u?b:b===u?a:-1;if(v>=0&&d[v]===Infinity){d[v]=d[u]!+1;q.push(v);}}}return d;
}
export function cyclicBall(n:number,steps:readonly number[]):number[][] {
  const d=distances(n,cyclicEdges(n,steps),0);return [0,1,2].map(k=>d.flatMap((x,i)=>x===k?[i]:[]));
}
export function abelianBound(d:number,t:number=0):number {return 1+2*d+d*(d-1)/2-(d+t)/2;}

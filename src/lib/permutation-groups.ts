export type Permutation = readonly number[];
export const range = (n: number): number[] => Array.from({length:n}, (_,i)=>i);
export function image(p: Permutation, i: number): number { const v=p[i]; if(v===undefined) throw new RangeError('Invalid point'); return v; }
export const identity = (n:number): Permutation => range(n);
export const compose = (p:Permutation,q:Permutation): Permutation => q.map(i=>image(p,i));
export function inverse(p:Permutation): Permutation { return range(p.length).map(i=>p.indexOf(i)); }
export function permutations(n:number): Permutation[] { if(n===0)return [[]]; return permutations(n-1).flatMap(p=>range(n).map(i=>[...p.slice(0,i),n-1,...p.slice(i)])); }
export const rotations=(n:number):Permutation[]=>range(n).map(k=>range(n).map(i=>(i+k)%n));
export const dihedral=(n:number):Permutation[]=>[...rotations(n),...range(n).map(k=>range(n).map(i=>(k-i+n)%n))];
export const fixed=(p:Permutation):number[]=>range(p.length).filter(i=>image(p,i)===i);
export const orbit=(g:readonly Permutation[],i:number):number[]=>[...new Set(g.map(p=>image(p,i)))].sort((a,b)=>a-b);
export const stabiliser=(g:readonly Permutation[],i:number):Permutation[]=>g.filter(p=>image(p,i)===i);
export function cycles(p:Permutation):number[][] { const seen=new Set<number>(); const result:number[][]=[]; for(const i of range(p.length)){if(seen.has(i))continue; const c:number[]=[]; let j=i; while(!seen.has(j)){seen.add(j);c.push(j);j=image(p,j);}result.push(c);}return result; }
export const notation=(p:Permutation):string=>cycles(p).filter(c=>c.length>1).map(c=>`(${c.map(i=>i+1).join(' ')})`).join('')||'e';
export function isBlock(g:readonly Permutation[],b:readonly number[]):boolean { return b.length>0&&g.every(p=>{const t=b.map(i=>image(p,i));const k=t.filter(i=>b.includes(i)).length;return k===0||k===b.length;}); }
export function transposition(n:number,a:number,b:number):Permutation{return range(n).map(i=>i===a?b:i===b?a:i);}
export const conjugate=(g:Permutation,t:Permutation):Permutation=>compose(compose(g,t),inverse(g));
export function pairOrbits(g:readonly Permutation[],n:number):number[][] {const seen=new Set<number>();const result:number[][]=[];for(const a of range(n))for(const b of range(n)){const id=a*n+b;if(seen.has(id))continue;const o=[...new Set(g.map(p=>image(p,a)*n+image(p,b)))];o.forEach(x=>seen.add(x));result.push(o);}return result;}

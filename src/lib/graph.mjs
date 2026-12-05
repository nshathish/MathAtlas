export const pairs = n => Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat();
export const cycle = n => Array.from({length:n},(_,i)=>[i,(i+1)%n]);
export const circle = (n,r=80,cx=150,cy=105) => Array.from({length:n},(_,i)=>[cx+r*Math.cos(2*Math.PI*i/n-Math.PI/2),cy+r*Math.sin(2*Math.PI*i/n-Math.PI/2)]);
export const degrees = (n,edges) => Array.from({length:n},(_,i)=>edges.filter(e=>e.includes(i)).length);
export const lineEdges = edges => pairs(edges.length).filter(([i,j])=>edges[i].some(x=>edges[j].includes(x)));
export const intersection = (a,b) => a.filter(x=>b.includes(x));
export const choose = (n,k) => { if(k<0||k>n)return 0; let x=1; for(let i=1;i<=k;i++)x=x*(n-i+1)/i; return Math.round(x); };
export function subsets(v,k){const out=[]; function add(a,start){if(a.length===k){out.push(a);return;}for(let j=start;j<=v-k+a.length+1;j++)add([...a,j],j+1);}add([],1);return out;}
export function johnsonBfs(k){
  if(!Number.isInteger(k)||k<2||k>6)throw new RangeError('Explorer supports 2 ≤ k ≤ 6');
  const v=2*k+1,sets=subsets(v,k),mask=a=>a.reduce((m,x)=>m|(1<<(x-1)),0),masks=sets.map(mask);
  const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
  const dist=sets.map(()=>-1),prev=sets.map(()=>-1),queue=[0];dist[0]=0;
  for(let h=0;h<queue.length;h++){const a=queue[h];for(let b=0;b<sets.length;b++){if(dist[b]===-1&&pop(masks[a]&masks[b])===k-2){dist[b]=dist[a]+1;prev[b]=a;queue.push(b);}}}
  const results=Array.from({length:k+1},(_,r)=>{const target=[...Array.from({length:r},(_,i)=>i+1),...Array.from({length:k-r},(_,i)=>k+i+1)];let idx=masks.indexOf(mask(target));const distance=dist[idx],path=[];while(idx>=0){path.unshift(sets[idx]);idx=prev[idx];}return {r,distance,path};});
  // Permutations of the underlying set act transitively on vertices, so one BFS determines the diameter.
  return {k,v,order:sets.length,diameter:Math.max(...dist),results};
}
export const planarBound=(v,g)=>(v-2)*g/(g-2);
export const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);

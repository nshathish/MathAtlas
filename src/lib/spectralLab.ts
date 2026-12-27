import { matrices, type Edge } from './laplacian.ts';
export type Graph = { n: number; edges: Edge[] };
export const families = ['Path', 'Cycle', 'Star', 'Complete', 'Empty'] as const;
export type Family = (typeof families)[number];
export const name = (i: number) => String.fromCharCode(65 + i);
export const label = ([a, b]: Edge) => name(a) + name(b);
export const tolerance = 1e-9;
export function preset(n: number, kind: Family): Graph {
  const edges: Edge[] = [];
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) {
      if (
        kind === 'Complete' ||
        (kind === 'Star' && i === 0) ||
        ((kind === 'Path' || kind === 'Cycle') && j === i + 1) ||
        (kind === 'Cycle' && i === 0 && j === n - 1)
      )
        edges.push([i, j]);
    }
  return { n, edges };
}
export function toggle(g: Graph, a: number, b: number): Graph {
  if (a === b) return g;
  const e: Edge = [Math.min(a, b), Math.max(a, b)];
  const rest = g.edges.filter((x) => label(x) !== label(e));
  return {
    n: g.n,
    edges: rest.length === g.edges.length ? [...rest, e] : rest,
  };
}
export function remove(g: Graph, i: number): Graph {
  if (g.n <= 2) return g;
  return {
    n: g.n - 1,
    edges: g.edges
      .filter((e) => !e.includes(i))
      .map(([a, b]) => [a - Number(a > i), b - Number(b > i)]),
  };
}
// Cyclic Jacobi rotations for small real symmetric matrices.
// Apply each rotation to the basis as well as the matrix.
export function eigen(M: number[][]) {
  const n = M.length,
    a = M.map((row) => row.slice());
  const Q = a.map((row, i) => row.map((_, j) => Number(i === j)));
  for (let sweep = 0; sweep < 60; sweep++) {
    let changed = false;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        const v = a[p][q];
        if (Math.abs(v) < 1e-13) continue;
        changed = true;
        const tau = (a[q][q] - a[p][p]) / (2 * v);
        const t = (tau < 0 ? -1 : 1) / (Math.abs(tau) + Math.hypot(1, tau));
        const c = 1 / Math.hypot(1, t),
          s = t * c;
        a[p][p] -= t * v;
        a[q][q] += t * v;
        a[p][q] = a[q][p] = 0;
        for (let k = 0; k < n; k++) {
          if (k !== p && k !== q) {
            const x = a[k][p],
              y = a[k][q];
            a[k][p] = a[p][k] = c * x - s * y;
            a[k][q] = a[q][k] = s * x + c * y;
          }
          const x = Q[k][p],
            y = Q[k][q];
          Q[k][p] = c * x - s * y;
          Q[k][q] = s * x + c * y;
        }
      }
    if (!changed) {
      return a
        .map((row, i) => {
          const vector = Q.map((r) => r[i]);
          const sign =
            (vector.find((v) => Math.abs(v) > tolerance) ?? 1) < 0 ? -1 : 1;
          return {
            value: Math.abs(row[i]) < tolerance ? 0 : row[i],
            vector: vector.map((v) => v * sign),
          };
        })
        .sort((x, y) => x.value - y.value);
    }
  }
  throw new Error('The symmetric eigenvalue iteration did not converge.');
}
export function power(A: number[][], k: number) {
  let result = A.map((r, i) => r.map((_, j) => Number(i === j)));
  for (let i = 0; i < k; i++)
    result = result.map((r) =>
      A[0].map((_, j) => r.reduce((s, v, h) => s + v * A[h][j], 0)),
    );
  return result;
}
export function analyse(g: Graph) {
  const m = matrices(g.n, g.edges);
  const lap = eigen(m.L),
    adj = eigen(m.A).reverse();
  const components = lap.filter((x) => x.value === 0).length;
  const radius = Math.max(...adj.map((x) => Math.abs(x.value)));
  const alpha = lap[1].value;
  return { ...m, lap, adj, components, radius, alpha };
}
export function additions(g: Graph) {
  const { A, L, alpha } = analyse(g);
  return preset(g.n, 'Complete')
    .edges.filter(([i, j]) => !A[i][j])
    .map((edge) => {
      const [a, b] = edge;
      const next = L.map((row) => row.slice());
      next[a][a]++;
      next[b][b]++;
      next[a][b]--;
      next[b][a]--;
      const value = eigen(next)[1].value;
      return {
        edge,
        value,
        gain: Math.abs(value - alpha) < tolerance ? 0 : value - alpha,
      };
    })
    .sort((a, b) => b.value - a.value);
}
export function csv(g: Graph, baseline: Graph) {
  const rows = [
    [
      'case',
      'vertices',
      'edges',
      'added_edge',
      'lambda2',
      'gain_vs_current',
      'best_addition',
    ],
  ];
  for (const [key, data] of [
    ['baseline', baseline],
    ['current', g],
  ] as const)
    rows.push([
      key,
      String(data.n),
      data.edges.map(label).join(' '),
      '',
      String(analyse(data).alpha),
      '',
      '',
    ]);
  const trials = additions(g);
  for (const t of trials)
    rows.push([
      'trial',
      String(g.n),
      g.edges.map(label).join(' '),
      label(t.edge),
      String(t.value),
      String(t.gain),
      String(trials[0].value - t.value <= tolerance),
    ]);
  return rows.map((row) => row.join(',')).join('\r\n') + '\r\n';
}
export function python(g: Graph, base: Graph, k: number) {
  return `# MathAtlas | Python 3 and NumPy. Vertices A, B, ... have indices 0, 1, ...
from itertools import combinations
import numpy as np

def analyse(n, edges, k):
    I = np.eye(n)
    B = np.zeros((n, len(edges)))
    for j, (u, v) in enumerate(edges):
        B[:, j] = I[v] - I[u]
    L = B @ B.T
    D = np.diag(np.diag(L))
    A = D - L
    adjacency, U = np.linalg.eigh(A)
    laplacian, V = np.linalg.eigh(L)
    print("A, D, B, L", A, D, B, L, sep="\\n")
    print("Walk counts", np.linalg.matrix_power(A, k))
    print("Adjacency eigenpairs", adjacency[::-1], U[:, ::-1])
    print("Laplacian eigenpairs", laplacian, V)
    print("Radius", max(abs(adjacency)), "Connectivity", laplacian[1])
    for M in [A, L]:
        rank = np.linalg.matrix_rank(M, tol=1e-9)
        print("Rank and nullity", rank, n - rank)
    return L, laplacian[1]

print("Baseline")
analyse(${base.n}, ${JSON.stringify(base.edges)}, ${k})
print("Current")
n = ${g.n}
L, alpha = analyse(n, ${JSON.stringify(g.edges)}, ${k})
trials = []
for i, j in combinations(range(n), 2):
    if L[i, j] == 0:
        u = np.eye(n)[i] - np.eye(n)[j]
        score = np.linalg.eigvalsh(L + np.outer(u, u))[1]
        trials.append((score, chr(65+i) + chr(65+j)))
for score, pair in sorted(trials, reverse=True):
    print(pair, score, score - alpha, "best" if max(trials)[0]-score <= 1e-9 else "")
`;
}

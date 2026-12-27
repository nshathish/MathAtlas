export type Edge = [number, number];
export const path: Edge[] = [
  [0, 1],
  [1, 2],
  [2, 3],
];
export const cycle: Edge[] = [...path, [0, 3]];
export const star: Edge[] = [
  [0, 1],
  [0, 2],
  [0, 3],
];
export const complete: Edge[] = [...cycle, [0, 2], [1, 3]];
export function matrices(n: number, edges: Edge[]) {
  const vertices = Array.from({ length: n }, (_, i) => i);
  const B = vertices.map((i) =>
    edges.map(([a, b]) => Number(i === b) - Number(i === a)),
  );
  const L = B.map((row) =>
    B.map((col) => row.reduce((s, v, j) => s + v * col[j], 0)),
  );
  const D = L.map((row, i) => row.map((v, j) => (i === j ? v : 0)));
  const A = D.map((row, i) => row.map((v, j) => v - L[i][j]));
  const N = B.map((row) => row.map(Math.abs));
  return { A, B, D, L, N };
}
export function differences(edges: Edge[], x: number[]) {
  return edges.map(([u, v]) => x[v] - x[u]);
}
export function cutData(edges: Edge[], x: number[]) {
  const cut = differences(edges, x).reduce((s, d) => s + d * d, 0);
  const volume = edges.reduce((s, [i, j]) => s + x[i] + x[j], 0);
  const other = edges.length * 2 - volume;
  return { cut, volume, other, conductance: cut / Math.min(volume, other) };
}
export function cofactor(L: number[][], r: number) {
  return L.filter((_, i) => i !== r).map((row) =>
    row.filter((_, j) => j !== r),
  );
}
// Small teaching examples only. Expand the first row recursively.
export function determinant(M: number[][]): number {
  return M.length === 0
    ? 1
    : M[0].reduce(
        (s, v, j) =>
          s +
          (-1) ** j *
            v *
            determinant(M.slice(1).map((row) => row.filter((_, k) => k !== j))),
        0,
      );
}

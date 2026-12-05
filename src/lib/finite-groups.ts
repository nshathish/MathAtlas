/** Arithmetic for the additive group of integers modulo n. */
export function mod(a: number, n: number): number {
  if (!Number.isSafeInteger(n) || n < 1 || !Number.isSafeInteger(a)) {
    throw new RangeError('Expected an integer and a positive integer modulus.');
  }
  return ((a % n) + n) % n;
}
export function gcd(a: number, b: number): number {
  let x = Math.abs(a), y = Math.abs(b);
  while (y !== 0) { const next = x % y; x = y; y = next; }
  return x;
}
export function additiveOrder(a: number, n: number): number {
  return n / gcd(mod(a, n), n);
}
/** Includes the final return to the identity. */
export function powerSequence(a: number, n: number): number[] {
  const step = mod(a, n);
  const order = additiveOrder(step, n);
  return Array.from({ length: order + 1 }, (_, i) => mod(i * step, n));
}
export function cosets(n: number, subgroupOrder: number): number[][] {
  if (!Number.isSafeInteger(n) || n < 1 || !Number.isSafeInteger(subgroupOrder) || subgroupOrder < 1 || n % subgroupOrder !== 0) {
    throw new RangeError('Subgroup order must divide the group order.');
  }
  const index = n / subgroupOrder;
  return Array.from({ length: index }, (_, r) => Array.from({ length: subgroupOrder }, (_, i) => r + i * index));
}
export function rotateTuple<T>(tuple: readonly T[], steps: number): T[] {
  if (tuple.length === 0) return [];
  const shift = mod(steps, tuple.length);
  return [...tuple.slice(shift), ...tuple.slice(0, shift)];
}

import type { QuizQuestion } from '../types.ts';
export const laplacian = {
  trees: [
    [
      'Which vector always belongs to the Laplacian kernel?',
      ['All ones', 'Every unit vector', 'Only the first coordinate vector'],
      0,
      'Every row sums to zero.',
    ],
  ],
  energy: [
    [
      'How many zero Laplacian eigenvalues occur for two disjoint edges?',
      ['1', '2', '4'],
      1,
      'Each component contributes an independent constant vector.',
    ],
  ],
  connectivity: [
    [
      'What happens to algebraic connectivity after an edge is added on a fixed vertex set?',
      ['Always doubles', 'Always decreases', 'Cannot decrease'],
      2,
      'Every admissible vector gains a nonnegative energy term.',
    ],
  ],
  drawing: [
    [
      'Which split of the square has lower indicator energy?',
      ['Adjacent pairs', 'Alternating pairs'],
      0,
      'Only two edges cross between adjacent pairs.',
    ],
  ],
} satisfies Record<string, QuizQuestion[]>;

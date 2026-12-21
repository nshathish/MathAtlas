import type { QuizQuestion } from '../types.ts';
export const bounds = {
  interlace: [
    [
      'Must the inequalities be strict?',
      ['Yes', 'No'],
      1,
      'The middle values in the square example coincide.',
    ],
  ],
  quotient: [
    [
      'Does an equitable quotient have to be symmetric?',
      ['No', 'Yes'],
      0,
      'The centre and the leaves give unequal counts in opposite directions.',
    ],
  ],
  average: [
    [
      'Which graph attains equality?',
      ['Three-leaf star', 'Four-vertex path', 'Square'],
      2,
      'All square vertices have the same degree.',
    ],
  ],
} satisfies Record<string, QuizQuestion[]>;

import type { QuizQuestion } from '../types.ts';
export const graphs = {
  first: [
    [
      'How many edges does a graph with degrees 1, 2, 2, 1 have?',
      ['2', '3', '6'],
      1,
      'The degree sum is six. Each edge contributes twice.',
    ],
  ],
  paths: [
    [
      'What is the girth of a square without diagonals?',
      ['4', '2', '3'],
      0,
      'Girth is the length of the shortest cycle.',
    ],
  ],
  symmetry: [
    [
      'Can a symmetry of the path send A to B?',
      ['Yes', 'Only by reflection', 'No'],
      2,
      'A has degree one and B has degree two. A symmetry preserves degree.',
    ],
  ],
} satisfies Record<string, QuizQuestion[]>;

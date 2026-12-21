import type { QuizQuestion } from '../types.ts';
export const research = {
  proofs: [
    [
      'Which evidence disproves a universal statement?',
      ['Many supporting examples', 'One valid counterexample'],
      1,
      'A universal statement must cover every allowed case.',
    ],
  ],
  proposal: [
    [
      'What justifies extending a pattern to all orders?',
      ['A proof covering every order', 'More decimal places'],
      0,
      'Numerical precision does not extend the range of a claim.',
    ],
  ],
  review: [
    [
      'Which is the most useful final numerical check?',
      ['Round every value to an integer', 'Reproduce a small case exactly'],
      1,
      'An exact small example can expose ordering and indexing errors.',
    ],
  ],
} satisfies Record<string, QuizQuestion[]>;

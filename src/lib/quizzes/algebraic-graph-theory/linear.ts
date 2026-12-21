import type { QuizQuestion } from '../types.ts';
export const linear = {
  matrix: [
    [
      'What is the top left entry of M squared?',
      ['4', '5', '9'],
      1,
      'The first row dotted with the first column gives four plus one.',
    ],
  ],
  vectors: [
    [
      'Which vector is perpendicular to (2,1)?',
      ['(1,-2)', '(1,2)', '(2,1)'],
      0,
      'Two minus two equals zero.',
    ],
  ],
  kernel: [
    [
      'What is the original nullity?',
      ['0', '2', '1'],
      2,
      'There is one free parameter.',
    ],
  ],
  eigen: [
    [
      'Is the zero vector an eigenvector?',
      ['Yes', 'No'],
      1,
      'The definition requires a nonzero vector.',
    ],
  ],
  polynomial: [
    [
      'How many distinct eigenvalues does the identity matrix of order three have?',
      ['3', '0', '1'],
      2,
      'One is its only eigenvalue and has multiplicity three.',
    ],
  ],
  orthogonal: [
    [
      'What is the inverse of an orthogonal matrix Q?',
      ['Its transpose', 'Its negative', 'Its square'],
      0,
      'Orthonormal columns give the identity under transpose multiplication.',
    ],
  ],
} satisfies Record<string, QuizQuestion[]>;

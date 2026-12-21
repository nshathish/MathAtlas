import type { QuizQuestion } from '../types.ts';
export const spectra = {
  adjacency: [
    [
      'How many adjacency entries change when adding AD?',
      ['1', '2', '4'],
      1,
      'Both symmetric positions change.',
    ],
  ],
  cycles: [
    [
      'Which eigenvalue occurs twice on the square?',
      ['2', '−2', '0'],
      2,
      'The roots i and −i both give zero.',
    ],
  ],
  walks: [
    [
      'How many closed walks of length three does a triangle have?',
      ['6', '3', '1'],
      0,
      'Choose one of three starts and either direction.',
    ],
  ],
  positive: [
    [
      'Can a positive semidefinite matrix be singular?',
      ['No', 'Yes'],
      1,
      'A zero eigenvalue is allowed.',
    ],
  ],
  radius: [
    [
      'What is the adjacency spectral radius of a square?',
      ['4', '1', '2'],
      2,
      'The extreme eigenvalues are two and negative two.',
    ],
  ],
  decomposition: [
    [
      'For a regular graph and a vector perpendicular to all ones, how does the complement change eigenvalue t?',
      ['−1−t', '1+t', 't'],
      0,
      'The complement is J minus I minus A. J kills this vector.',
    ],
  ],
} satisfies Record<string, QuizQuestion[]>;

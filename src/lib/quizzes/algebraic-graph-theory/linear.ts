import type { QuizQuestion } from '../types.ts';
export const linear = {
  matrix: [
    [
      'A is 2 × 3 and B is 3 × 4. What is the size of AB?',
      ['3 × 3', '2 × 4', '4 × 2'],
      1,
      'The inner dimensions match. Each of two rows is paired with four columns.',
    ],
    [
      'A row is (2, −1, 3) and a column is (1, 4, 2). What entry do they produce?',
      ['4', '8', '12'],
      0,
      'The three products give 2 − 4 + 6 = 4. Keep the negative sign.',
    ],
    [
      'For the path A–B–C, how many walks of length two go from B to C?',
      ['2', '1', '0'],
      2,
      'After the first step you are at an endpoint. Both endpoints force the next step back to B.',
    ],
    [
      'A matrix has rows (3, 6) and (1, 2). Can it be inverted?',
      [
        'Yes, since every entry is nonzero',
        'No, the rows are proportional',
        'Yes, since it is square',
      ],
      1,
      'Its determinant is 6 − 6 = 0. The first output is always three times the second.',
    ],
    [
      'A transformation doubles the first coordinate, then adds the second to the first. What happens to (1, 3)?',
      ['(5, 3)', '(8, 3)', '(2, 4)'],
      0,
      'First obtain (2, 3), then (5, 3). The answer (8, 3) reverses the operations.',
    ],
    [
      'A simple graph has degrees 2, 3, 1, 2. What is the sum of the diagonal entries of its squared adjacency matrix?',
      ['4', '16', '8'],
      2,
      'Each neighbour gives exactly one walk out and back. Add the degrees, counting each edge twice.',
    ],
  ],
  vectors: [
    [
      'Which nonzero vector is orthogonal to (3, −2)?',
      ['(3, 2)', '(2, 3)', '(−3, 2)'],
      1,
      'The dot product is 6 − 6 = 0. Negating a vector reverses it without turning it perpendicular.',
    ],
    [
      'Which vector has unit length and points in the direction of (3, 4)?',
      ['(3/7, 4/7)', '(4/5, 3/5)', '(3/5, 4/5)'],
      2,
      'The length is 5. Divide each coordinate by the same length.',
    ],
    [
      'What are the coefficients of (7, 3) in the ordered basis (1, 1), (1, −1)?',
      ['(5, 2)', '(2, 5)', '(7, 3)'],
      0,
      'Add the coordinate equations to get 2a = 10. Subtraction gives 2b = 4.',
    ],
    [
      'What is the projection of (4, 2) onto the line through (1, 1)?',
      ['(6, 6)', '(3, 3)', '(1, −1)'],
      1,
      'Divide the dot product 6 by the squared length 2. The remainder (1, −1) is perpendicular.',
    ],
    [
      'Two independent vectors span a plane. Add their sum to the family. What changes?',
      [
        'The dimension becomes three',
        'The span shrinks',
        'The span stays the same but the family becomes dependent',
      ],
      2,
      'The sum is already in the span. Subtract it from the two original vectors added together to obtain a nontrivial zero combination.',
    ],
    [
      'A graph joins nonzero vectors in real four-dimensional space when their dot product is nonzero. What is the largest possible independent set over all such graphs?',
      ['4', '5', 'Unlimited'],
      0,
      'Pairwise orthogonal nonzero vectors are linearly independent. The four coordinate unit vectors attain the bound.',
    ],
  ],
  kernel: [
    [
      'A matrix with five columns has three pivots. What is its nullity?',
      ['3', '2', '5'],
      1,
      'There are two nonpivot columns. Rank plus nullity counts the five input coordinates.',
    ],
    [
      'Which vector spans the kernel of the adjacency matrix of A–B–C in that order?',
      ['(1, 0, 1)', '(0, 1, 0)', '(1, 0, −1)'],
      2,
      'Both endpoints must receive zero, so the centre is zero. The endpoint values must cancel.',
    ],
    [
      'Which output is impossible for the path neighbour-sum map?',
      ['(2, 4, 3)', '(0, 4, 0)', '(−1, 0, −1)'],
      0,
      'The endpoints receive the same middle entry. Unequal first and last entries cannot occur.',
    ],
    [
      'After row reduction, a system has the equation 0 = 5. How many solutions exist?',
      ['One', 'None', 'Infinitely many'],
      1,
      'No assignment satisfies the contradiction, even when the coefficient matrix has free columns.',
    ],
    [
      'Two inputs u and v give the same output under A. What must be in the kernel?',
      ['Their sum', 'Their common output', 'Their difference'],
      2,
      'By linearity A(u − v) = Au − Av = 0.',
    ],
    [
      'A matrix has pivots in columns one and three after reduction. Which columns form a basis of its original image?',
      [
        'Original columns one and three',
        'Reduced columns one and three in every case',
        'Original column two alone',
      ],
      0,
      'Row operations preserve dependence relations among columns but may move the column space. Use pivot positions in the original matrix.',
    ],
  ],
  eigen: [
    [
      'A transformation sends (2, −1) to (−6, 3). What is the eigenvalue for this vector?',
      ['3', '−3', 'No eigenvalue'],
      1,
      'Multiplying both entries by −3 gives the stated output.',
    ],
    [
      'Which statement is correct?',
      [
        'Zero can be an eigenvalue for a nonzero vector',
        'Zero is an eigenvector for every matrix',
        'A negative eigenvalue is impossible',
      ],
      0,
      'A nonzero kernel vector has eigenvalue zero. The zero vector cannot specify a direction.',
    ],
    [
      'A matrix swaps the two coordinates. Which input is not an eigenvector?',
      ['(−2, 2)', '(3, 3)', '(1, 3)'],
      2,
      'The first entry would need a multiplier of 3 and the second a multiplier of 1/3.',
    ],
    [
      'A simple graph sends the all-ones vector to four times itself under adjacency. What follows?',
      [
        'The graph has four vertices',
        'Every vertex has degree four',
        'Every vertex has degree one',
      ],
      1,
      "Each output entry is a row sum and therefore that vertex's degree.",
    ],
    [
      'For a path on three vertices, an eigenvector has both ends equal to one. What can its centre be?',
      ['Positive or negative square root of two', 'Only zero', 'Only one'],
      0,
      'Writing the centre as b gives b = λ and 2 = λb. Thus b squared is two.',
    ],
    [
      'If Ax = −2x for a nonzero x, what is A cubed applied to x?',
      ['6x', '8x', '−8x'],
      2,
      'Each application multiplies by −2. Three factors give −8.',
    ],
  ],
  polynomial: [
    [
      'For a matrix with diagonal entries 4 and both off-diagonal entries 1, which polynomial is correct?',
      ['(t − 4)² + 1', '(t − 4)² − 1', 't² − 4'],
      1,
      'The off-diagonal product is positive one, which is subtracted. The roots are three and five.',
    ],
    [
      'The characteristic polynomial is t(t − 2)². How many distinct eigenvalues are there?',
      ['2', '3', '1'],
      0,
      'The roots are zero and two. Counting repetitions would give three.',
    ],
    [
      'A shifted matrix of order five has rank three at an eigenvalue. What is the eigenspace dimension?',
      ['5', '3', '2'],
      2,
      'The eigenspace is the kernel of the shift, with dimension 5 − 3.',
    ],
    [
      'A triangle has eigenvalue 2 and a repeated eigenvalue r. What is r?',
      ['−2', '−1', '1'],
      1,
      'Its adjacency diagonal is zero. The trace gives 2 + 2r = 0.',
    ],
    [
      'Which object contains zero?',
      ['Every eigenspace', 'The set of eigenvectors', 'Neither'],
      0,
      'An eigenspace is a subspace. Its nonzero vectors are the eigenvectors for that root.',
    ],
    [
      'A 3 × 3 matrix has only one eigenvalue and its eigenspace has dimension two. Can it be diagonalised?',
      [
        'Yes, the root repeats',
        'Yes, any two vectors suffice',
        'No, it lacks a third independent eigenvector',
      ],
      2,
      'A basis must have three independent eigenvectors. Multiplicity in the polynomial cannot supply a missing direction.',
    ],
  ],
  orthogonal: [
    [
      'The columns of a real square Q are orthonormal. What is its inverse?',
      ['Q squared', 'Q transposed', 'The negative of Q'],
      1,
      'The entries of the transpose times Q are column dot products. They give the identity.',
    ],
    [
      'Two real eigenvectors of a symmetric matrix correspond to different eigenvalues. What must their dot product be?',
      ['Zero', 'One', 'The product of the eigenvalues'],
      0,
      'Symmetry gives two expressions for the same scalar. Their difference is the eigenvalue gap times the dot product.',
    ],
    [
      'What if the two eigenvalues are equal?',
      [
        'All such eigenvectors are perpendicular',
        'No such eigenvectors can be perpendicular',
        'Orthogonality is not guaranteed',
      ],
      2,
      'The proof now gives zero equals zero. An orthonormal basis can still be chosen within the eigenspace.',
    ],
    [
      'You swap two columns of Q in an orthogonal diagonalisation. How do you preserve the original matrix?',
      [
        'Keep D fixed for all spectra',
        'Swap the matching diagonal entries of D',
        'Negate D',
      ],
      1,
      'Each eigenvalue has to multiply the correct eigenvector.',
    ],
    [
      'For M with rows (2, 1) and (1, 2), what is the top right entry of M cubed?',
      ['13', '14', '27'],
      0,
      'The off-diagonal entry is (3 cubed − 1)/2 = 13. The diagonal entry is 14.',
    ],
    [
      'How many walks of length eight go from A to C in A–B–C?',
      ['4', '16', '8'],
      2,
      'Steps two, four and six each give two endpoint choices. The final endpoint is fixed. The spectral formula gives (16 + 16)/4 too.',
    ],
  ],
} satisfies Record<string, QuizQuestion[]>;

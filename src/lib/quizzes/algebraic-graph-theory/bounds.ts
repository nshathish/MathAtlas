import type { QuizQuestion } from '../types.ts';
export const bounds = {
  deletion: [
    [
      'Removing vertex C from a five-vertex graph removes which entries?',
      ['Row and column C', 'Only the diagonal entry', 'Row C only'],
      0,
      'Both indices describe vertices. Removing both gives a square matrix of order four.',
    ],
    [
      'Keep A and C in the square ABCDA. What remains?',
      ['A triangle', 'Two isolated vertices', 'An edge'],
      1,
      'AC is a missing diagonal. Deleting vertices cannot introduce it.',
    ],
    [
      'Delete B from A–B–C–D. What is the degree of A now?',
      ['2', '1', '0'],
      2,
      'Its only neighbour disappeared.',
    ],
    [
      'How many adjacency entries change when one undirected edge is removed?',
      ['4', '1', '2'],
      2,
      'The two symmetric entries become zero. The dimensions stay fixed.',
    ],
    [
      'A selection matrix keeps three of five vertices. What is its shape?',
      ['5 × 3', '3 × 5', '3 × 3'],
      0,
      'Each retained vertex contributes one column of length five.',
    ],
    [
      'Which product is the identity on retained coordinates?',
      ['SSᵀ', 'Both products', 'SᵀS'],
      2,
      'The three orthonormal columns have identity Gram matrix. The reverse product projects in the larger space.',
    ],
  ],
  rayleigh: [
    [
      'Which input is forbidden in a Rayleigh quotient?',
      ['A unit vector', 'A negative vector', 'The zero vector'],
      2,
      'Only the zero vector makes squared length zero.',
    ],
    [
      'Replace a nonzero x by −2x. What happens to the quotient?',
      ['It stays fixed', 'It doubles', 'It changes sign'],
      0,
      'Both quadratic expressions acquire the same factor of four.',
    ],
    [
      'On one edge the input is (1,−1). What is the quotient?',
      ['1', '0', '−1'],
      2,
      'The output is the negative of the input.',
    ],
    [
      'A trial quotient is 3.2. What follows about the largest eigenvalue?',
      ['It is at least 3.2', 'It is at most 3.2', 'It equals 3.2'],
      0,
      'The largest eigenvalue is the maximum over all trial directions.',
    ],
    [
      'A unit vector attains the largest quotient. Where does it lie?',
      [
        'Always in the kernel',
        'Perpendicular to all top eigenvectors',
        'In the top eigenspace',
      ],
      2,
      'Any squared weight on a smaller value would reduce the average.',
    ],
    [
      'On A–B–C take (1,0,1). Which statement holds?',
      [
        'The quotient is undefined',
        'The quotient is zero but the output is nonzero',
        'The output is zero',
      ],
      1,
      'The output is (0,2,0), perpendicular to the input.',
    ],
  ],
  minmax: [
    [
      'Eigenvalues descend. Which dimension does max–min use for the third eigenvalue?',
      ['3', '4', '2'],
      0,
      'The outer maximum ranges over subspaces of dimension k.',
    ],
    [
      'For n = 8 and k = 3 what dimension does min–max use?',
      ['3', '6', '5'],
      1,
      'Compute 8 − 3 + 1 = 6.',
    ],
    [
      'Why must two planes through the origin in three dimensions meet beyond zero?',
      [
        'Their dimensions sum to more than three',
        'All planes coincide',
        'They share a coordinate axis',
      ],
      0,
      'The dimension identity forces intersection dimension at least one.',
    ],
    [
      'On the first two axes of diag(6,3,1), what is the minimum quotient?',
      ['3', '6', '1'],
      0,
      'Only 6 and 3 contribute, and the second axis attains 3.',
    ],
    [
      'A top eigenvalue occurs twice. Remove one unit top direction by orthogonality. What is the new maximum?',
      ['The original maximum', 'Zero', 'Strictly smaller'],
      0,
      'Another independent orthogonal top direction remains.',
    ],
    [
      'For k = 1 what does the maximum of line minima recover?',
      ['The mean', 'The smallest value', 'The largest eigenvalue'],
      2,
      'Each line has constant quotient. Choose the direction giving the largest value.',
    ],
  ],
  interlace: [
    [
      'After deleting two vertices from order seven, which original value bounds μ₂ from below?',
      ['θ₅', 'θ₃', 'θ₄'],
      2,
      'The shift is 7 − 5 = 2. Add it to index two.',
    ],
    [
      'After one deletion the first two original values are both 5. What is μ₁?',
      ['5', 'At most 4', 'Undetermined'],
      0,
      'The upper and lower bounds coincide at 5.',
    ],
    [
      'A triple eigenvalue faces one vertex deletion. How many copies are guaranteed to remain at minimum?',
      ['0', '1', '2'],
      2,
      'Three equal consecutive values create two zero-width gaps.',
    ],
    [
      'What condition on S makes the compression preserve vector lengths?',
      ['Square shape alone', 'All entries positive', 'Orthonormal columns'],
      2,
      'The identity SᵀS = I preserves squared lengths.',
    ],
    [
      'Can a graph with largest adjacency eigenvalue 1.9 contain an induced triangle?',
      ['Only if disconnected', 'No', 'Yes'],
      1,
      'A triangle has largest eigenvalue 2, exceeding the permitted upper bound.',
    ],
    [
      'Why can deleting a vertex give a different Laplacian from the surviving principal block?',
      [
        'Neighbour degrees change',
        'Off-diagonal signs always reverse',
        'The matrix stops being symmetric',
      ],
      0,
      'Old diagonal entries still count the removed neighbour in the principal block.',
    ],
  ],
  tight: [
    [
      'For 6,3,1 compressed to 6,1 which split works?',
      ['2', '0', '1'],
      2,
      'One upper match is followed by one lower match.',
    ],
    [
      'For 6,3,1 compressed to 3 alone, is interlacing tight?',
      ['Yes', 'Only if the matrix is diagonal', 'No'],
      2,
      'A single value would need to be 6 or 1.',
    ],
    [
      'A compression takes the two largest values of four. Which split always works?',
      ['1', '2', '0'],
      1,
      'All entries match the upper endpoints.',
    ],
    [
      'What does AS = SB say about the columns of S?',
      [
        'Their span is invariant under A',
        'They must be individual eigenvectors',
        'They are all zero',
      ],
      0,
      'Every output ASy is another vector in the same span, namely SBy.',
    ],
    [
      'A residual AS − SB is nonzero. What can you conclude?',
      ['S must be square', 'Tightness is impossible', 'All bounds are strict'],
      1,
      'Tightness implies a zero residual. Individual equalities can still occur.',
    ],
    [
      'Why does the square-to-path example fail tightness?',
      [
        'Its leading value lies strictly between 2 and 0',
        'The middle entry is zero',
        'The path is smaller',
      ],
      0,
      'Every entry must match the endpoint required by the same split.',
    ],
  ],
  equitable: [
    [
      'Which lists must match?',
      [
        'Only lists in different cells',
        'All vertex lists',
        'Lists within each cell',
      ],
      2,
      'Cells may have different profiles. Every member of a cell needs the same destination counts.',
    ],
    [
      'When is a one-cell partition equitable?',
      ['Exactly for a tree', 'Always', 'Exactly for a regular graph'],
      2,
      'The unique list entry is the total degree.',
    ],
    [
      'How many ones are in each row of a cell indicator matrix?',
      ['Zero', 'The number of cells', 'One'],
      2,
      'Each vertex belongs to exactly one cell.',
    ],
    [
      'Split A–B–C–D into endpoints and interiors in that order. What is the row for B?',
      ['(0,2)', '(1,1)', '(2,0)'],
      1,
      'B sees endpoint A and interior C.',
    ],
    [
      'Two cells have sizes 2 and 6. Each vertex in the first sees three in the second. How many in the first does each second-cell vertex see in an equitable partition?',
      ['2', '3', '1'],
      2,
      'There are six crossing edges shared equally among six vertices.',
    ],
    [
      'Why can equal degrees fail the test?',
      [
        'Own-cell neighbours are ignored',
        'Totals can hide different destinations',
        'Degrees must differ',
      ],
      1,
      'The square split into one vertex and three gives counts (1,1) and (0,2) in the same cell.',
    ],
  ],
  quotient: [
    [
      'Which equation expresses equitability for indicator P and quotient B?',
      ['AP = PB', 'A = B', 'PA = BP'],
      0,
      'The left counts neighbours by cell. The right repeats the corresponding quotient row.',
    ],
    [
      'A three-leaf star groups the centre first. What is the upper right quotient entry?',
      ['1', '0', '3'],
      2,
      'The single centre sees three leaves.',
    ],
    [
      'A cell vector is (2,−1) for the same partition. What is its lift?',
      ['(2,−1,−1,−1)', '(2,−3)', '(2,2,2,−1)'],
      0,
      'Repeat the value at every vertex of its cell.',
    ],
    [
      'How should an indicator column for four vertices be normalised?',
      ['Divide by two', 'No change', 'Divide by four'],
      0,
      'Its squared length is four, so its length is two.',
    ],
    [
      'Which star eigenvalue is absent from the two-cell quotient?',
      ['−√3', '0', '√3'],
      1,
      'Leaf differences belong to the zero eigenspace and are not cell-constant.',
    ],
    [
      'What remains guaranteed for the average quotient of a non-equitable partition?',
      ['Exact lifting for every vector', 'Tightness', 'Interlacing'],
      2,
      'The normalised compression is symmetric and similar to the average quotient.',
    ],
  ],
  average: [
    [
      'A graph has eight vertices and twelve edges. What is the average degree?',
      ['1.5', '3', '6'],
      1,
      'Each edge contributes twice, so divide 24 by eight.',
    ],
    [
      'Which graph attains the average-degree lower bound?',
      ['A three-leaf star', 'A four-vertex path', 'A cycle'],
      2,
      'Equality requires equal degrees at every vertex.',
    ],
    [
      'Why select the largest absolute eigenvector coordinate for the upper bound?',
      [
        'It must be positive',
        'It equals the degree',
        'It bounds every neighbour magnitude',
      ],
      2,
      'The triangle inequality then gives degree times the chosen absolute coordinate.',
    ],
    [
      'Which graph attains the maximum-degree bound despite irregularity?',
      [
        'The three-leaf star',
        'The four-vertex path',
        'A triangle plus an isolated vertex',
      ],
      2,
      'The triangle block supplies eigenvalue two even though the isolate has degree zero.',
    ],
    [
      'Why is lifting alone insufficient for the radius equality proof?',
      [
        'A larger original eigenvalue might be missing',
        'A lift always vanishes',
        'Quotient eigenvalues are never real',
      ],
      0,
      'Lifting shows inclusion in one direction. Projecting a top vector supplies the reverse inequality.',
    ],
    [
      'Why is projecting a nonnegative nonzero top vector by Pᵀ safe?',
      [
        'The partition has one cell',
        'Some cell sum must be positive',
        'Every cell sum must be positive',
      ],
      1,
      'Nonnegative entries cannot cancel, and a positive entry belongs to some cell.',
    ],
  ],
} satisfies Record<string, QuizQuestion[]>;

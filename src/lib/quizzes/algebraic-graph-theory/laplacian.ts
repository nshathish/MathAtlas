import type { QuizQuestion } from '../types.ts';
export const laplacian = {
  incidence: [
    [
      'A graph has seven vertices and nine edges. What size is B?',
      ['7 × 7', '9 × 7', '7 × 9'],
      2,
      'Each vertex supplies a row and each edge supplies a column.',
    ],
    [
      'With row order A, B, C, which column records C → A?',
      ['(−1,0,1)', '(1,0,−1)', '(1,0,1)'],
      1,
      'The tail C gets minus one and the head A gets plus one.',
    ],
    [
      'An arrow runs from a vertex valued 6 to one valued 2. What is its entry in Bᵀx?',
      ['8', '4', '−4'],
      2,
      'Subtract the tail value from the head value.',
    ],
    [
      'What does a new isolated vertex add to B?',
      ['A zero row', 'Two nonzero entries', 'A zero column'],
      0,
      'No edge is incident to that vertex. The edge list stays fixed.',
    ],
    [
      'What survives reversing a single reference arrow?',
      ['BBᵀ', 'Every signed difference', 'Every entry of B'],
      0,
      'Both copies of the reversed column change sign in the outer product.',
    ],
    [
      'What does Bf record for an edge flow f?',
      [
        'Degree at each vertex',
        'A value for each edge',
        'Net inflow at each vertex',
      ],
      2,
      'Incoming flow adds and outgoing flow subtracts.',
    ],
  ],
  lapmatrix: [
    [
      'For a vertex of degree five, what is its diagonal Laplacian entry?',
      ['5', '−5', '0'],
      0,
      'A simple graph has zero adjacency diagonal, so the degree remains.',
    ],
    [
      'For adjacent distinct vertices, what is the corresponding L entry?',
      ['−1', 'The degree difference', '1'],
      0,
      'Subtract adjacency from the diagonal degree matrix.',
    ],
    [
      'The centre of a path has value 7 and its neighbours 2 and 4. What is its Laplacian output?',
      ['1', '6', '8'],
      2,
      'Add the two differences 7 − 2 and 7 − 4.',
    ],
    [
      'What is the Laplacian trace for nine edges?',
      ['18', '9', '0'],
      0,
      'The trace sums all degrees and counts each edge twice.',
    ],
    [
      'What product does unsigned incidence give for a simple graph?',
      ['D − A', 'D + A', 'A alone'],
      1,
      'Two endpoints share positive signs in the same column.',
    ],
    [
      'Why does the constant vector belong to the kernel?',
      [
        'Every degree is equal',
        'Every edge difference vanishes',
        'All adjacency row sums vanish',
      ],
      1,
      'Equal endpoint values cancel regardless of the degrees.',
    ],
  ],
  energy: [
    [
      'On A–B–C with values 1, 4, 2 what is the energy?',
      ['25', '5', '13'],
      2,
      'Square the jumps separately to get 9 + 4.',
    ],
    [
      'What happens to energy after adding five to every value?',
      ['It increases by five', 'It stays fixed', 'It becomes zero'],
      1,
      'The same shift cancels in every difference.',
    ],
    [
      'A vector has energy 2. What is the energy after multiplication by −3?',
      ['18', '−6', '6'],
      0,
      'Energy scales by the square of the multiplier.',
    ],
    [
      'Why is L positive semidefinite?',
      [
        'Its entries are all nonnegative',
        'Its quadratic form is a sum of squares',
        'Its determinant is positive',
      ],
      1,
      'Squared real differences cannot be negative.',
    ],
    [
      'Why is a nonempty graph Laplacian never positive definite?',
      [
        'A nonzero constant has zero energy',
        'It has a negative eigenvalue',
        'All vectors have zero energy',
      ],
      0,
      'Strict positivity fails in the constant direction.',
    ],
    [
      'An eigenvector has energy 12 and squared length 4. Find its eigenvalue.',
      ['8', '3', '48'],
      1,
      'For an eigenvector energy equals eigenvalue times squared length.',
    ],
  ],
  components: [
    [
      'A graph has nine vertices and four connected components. What is the Laplacian rank?',
      ['9', '4', '5'],
      2,
      'Subtract the four independent component indicators from nine dimensions.',
    ],
    [
      'Two disjoint edges and one isolated vertex give how many Laplacian zeros?',
      ['1', '3', '2'],
      1,
      'Each edge forms a component and the isolate adds another.',
    ],
    [
      'What must hold for a vector in the kernel of L?',
      [
        'It is constant on each component',
        'It sums to zero',
        'It has the same value everywhere even when disconnected',
      ],
      0,
      'Zero energy forces equality along edges but imposes no relation across components.',
    ],
    [
      'Which change raises the Laplacian rank by one on a fixed vertex set?',
      [
        'Reverse one reference arrow',
        'Add an edge within one component',
        'Join different components',
      ],
      2,
      'Joining components reduces their number by one.',
    ],
    [
      'A graph on six vertices has Laplacian rank five. What follows?',
      [
        'It must have five edges',
        'It is connected',
        'It is necessarily a tree',
      ],
      1,
      'Nullity one gives one component. Extra edges can leave the rank unchanged.',
    ],
    [
      'Which matrix shares the input kernel of BBᵀ?',
      [
        'The degree matrix in every graph',
        'Bᵀ',
        'The adjacency matrix in every graph',
      ],
      1,
      'The squared length of Bᵀx is zero exactly for zero Laplacian energy.',
    ],
  ],
  trees: [
    [
      'How many edges does a spanning tree on six vertices use?',
      ['5', '6', '4'],
      0,
      'A tree on n vertices has n minus one edges.',
    ],
    [
      'What should be deleted when counting spanning trees by a principal minor?',
      [
        'All edges touching a chosen vertex',
        'One row and its matching column',
        'Every diagonal entry',
      ],
      1,
      'The remaining block must keep the original degree entries.',
    ],
    [
      'How many spanning trees does a cycle of length five have?',
      ['5', '4', '10'],
      0,
      'Delete any one of its five edges. Each deletion leaves a spanning path.',
    ],
    [
      'A graph has Laplacian spectrum 0, 2, 2, 4. How many spanning trees does it have?',
      ['16', '4', '8'],
      1,
      'Divide the product 16 by the order four.',
    ],
    [
      'Why does a cycle among selected incidence columns force a zero determinant?',
      [
        'Each column is zero',
        'A signed sum of the columns vanishes',
        'The columns are orthogonal',
      ],
      1,
      'A consistent traversal cancels arrivals with departures.',
    ],
    [
      'What happens to the tree count when a graph is disconnected?',
      ['It is zero', 'It stays positive', 'It equals the number of components'],
      0,
      'No tree can span the components. A second zero remains in the spectral product.',
    ],
  ],
  connectivity: [
    [
      'Which eigenvalue defines algebraic connectivity in ascending order?',
      [
        'The second smallest',
        'The first strictly positive value even for disconnected graphs',
        'The largest',
      ],
      0,
      'The second entry can itself be zero.',
    ],
    [
      'Which vector is admissible for the connectivity minimum on three vertices?',
      ['(2,−1,−1)', '(0,0,0)', '(1,1,1)'],
      0,
      'The entries must sum to zero and the vector must be nonzero.',
    ],
    [
      'An admissible trial quotient is 0.8. What follows?',
      [
        'Connectivity is at least 0.8',
        'Connectivity equals 0.8',
        'Connectivity is at most 0.8',
      ],
      2,
      'The minimum cannot exceed a trial value.',
    ],
    [
      'Why does the two-leaf trial have energy two on a tree of order at least three?',
      [
        'Every edge contributes one',
        'Two distinct leaf edges contribute one each',
        'Only one edge contributes two',
      ],
      1,
      'All other endpoints carry zero.',
    ],
    [
      'Which trees of order at least three attain connectivity one?',
      ['All trees', 'Only paths of order four', 'Exactly stars'],
      2,
      'Equality forces the neighbours of opposite longest-path leaves to coincide.',
    ],
    [
      'What is the multiplicity of eigenvalue one for a six-vertex star?',
      ['4', '5', '1'],
      0,
      'The five leaf entries satisfy one sum constraint with centre fixed at zero.',
    ],
  ],
  fiedler: [
    [
      'Which eigenvector is a Fiedler vector for a connected graph?',
      [
        'The constant vector',
        'One for the second smallest Laplacian eigenvalue',
        'One for the adjacency spectral radius',
      ],
      1,
      'The second Laplacian mode minimises energy subject to zero sum and unit length.',
    ],
    [
      'What changes when a Fiedler vector is negated?',
      [
        'Its squared length changes',
        'Its eigenvalue changes sign',
        'Positive and negative groups swap names',
      ],
      2,
      'The same positive and negative pairs remain separated.',
    ],
    [
      'Which edge crosses zero for the four-vertex path vector (1, 0.414, −0.414, −1)?',
      ['BC', 'AB', 'CD'],
      0,
      'Only B and C have opposite signs across an edge.',
    ],
    [
      'Why can a square have more than one sign partition from Fiedler vectors?',
      [
        'The graph is disconnected',
        'The Laplacian is asymmetric',
        'Its second eigenvalue has multiplicity two',
      ],
      2,
      'Different directions in the same plane give different partitions.',
    ],
    [
      'For a unit Fiedler vector with eigenvalue 0.25, how large can an existing edge gap be at most from the energy bound?',
      ['0.25', '0.5', '0.0625'],
      1,
      'A single squared gap is at most 0.25, so its magnitude is at most 0.5.',
    ],
    [
      'Why must a zero coordinate be handled separately in a sign cut?',
      [
        'It forces a zero eigenvalue',
        'It belongs to neither strict sign group',
        'It makes the entire vector invalid',
      ],
      1,
      'A zero entry is allowed in a nonzero eigenvector. A partition needs an explicit assignment.',
    ],
  ],
  families: [
    [
      'What is the nonzero Laplacian eigenvalue of the complete graph on six vertices?',
      ['1', '5', '6'],
      2,
      'On zero-sum vectors the all-ones matrix vanishes, leaving six times the identity.',
    ],
    [
      'For a regular graph of degree three, an adjacency eigenvalue −2 gives which Laplacian eigenvalue?',
      ['−5', '5', '1'],
      1,
      'Subtract the adjacency value from the degree.',
    ],
    [
      'Which spectrum belongs to the square?',
      ['0, 1, 1, 4', '0, 2, 2, 4', '0, 4, 4, 4'],
      1,
      'The cycle formula gives two copies of two, plus zero and four.',
    ],
    [
      'What is the second eigenvalue of a path on four vertices?',
      ['2 + √2', '2 − √2', '1'],
      1,
      'Substitute mode index one into the path formula.',
    ],
    [
      'Why use the extra endpoint value x₀ = x₁ in the path derivation?',
      [
        'It closes the path into a cycle',
        'It converts the interior rule to the degree-one endpoint rule',
        'It forces the first coordinate to zero',
      ],
      1,
      'Twice the first value minus itself and the second gives the required difference.',
    ],
    [
      'Which tree has greater connectivity on four vertices?',
      ['The path', 'The star', 'They are equal'],
      1,
      'One exceeds 2 − √2 despite equal edge counts.',
    ],
  ],
  updates: [
    [
      'How many Laplacian entries change after inserting one missing edge?',
      ['2', '1', '4'],
      2,
      'Two diagonal degrees rise and two symmetric off-diagonal entries fall.',
    ],
    [
      'What is the added energy when endpoint values are 5 and 2?',
      ['7', '3', '9'],
      2,
      'The change is the squared gap.',
    ],
    [
      'How much does the Laplacian trace increase after adding one edge?',
      ['1', '2', 'It depends on the order'],
      1,
      'Both endpoint degrees rise by one.',
    ],
    [
      'Old eigenvalues begin 0, 0.4, 1.2. Which new second value is not ruled out by interlacing?',
      ['1.4', '0.3', '0.9'],
      2,
      'One edge places the new second value between 0.4 and 1.2.',
    ],
    [
      'An existing Fiedler vector has equal values at a missing pair. What happens to connectivity on adding that edge?',
      ['It decreases', 'It strictly increases', 'It stays fixed'],
      2,
      'The unchanged trial quotient supplies an upper bound equal to the old minimum. Monotonicity supplies the lower bound.',
    ],
    [
      'Why might the largest Fiedler gap fail to identify the best edge?',
      [
        'Adding an edge always lowers energy',
        'Every gap must be the same',
        'The minimising vector can change',
      ],
      2,
      'A fixed old vector supplies an upper bound on the gain.',
    ],
  ],
  drawing: [
    [
      'What is the cut size for opposite corners versus the other two corners of a square?',
      ['4', '2', '1'],
      0,
      'Every square edge connects the two sets.',
    ],
    [
      'How does an edge internal to S contribute to its volume?',
      ['Zero times', 'Once', 'Twice'],
      2,
      'Both endpoints contribute to the sum of degrees in S.',
    ],
    [
      'On the four-vertex path, what is conductance for AB versus CD?',
      ['1/2', '1', '1/3'],
      2,
      'One edge crosses and each side has total degree three.',
    ],
    [
      'What is the energy of a zero-one indicator?',
      [
        'The sum of all degrees',
        'The size of the smaller side',
        'The number of crossing edges',
      ],
      2,
      'A squared jump of one occurs exactly across the cut.',
    ],
    [
      'Why subtract the mean of the indicator?',
      [
        'To increase the cut size',
        'To force unit length',
        'To make the entries sum to zero without changing edge differences',
      ],
      2,
      'A constant shift preserves all differences and enables the connectivity bound.',
    ],
    [
      'Why avoid the constant eigenvector as a drawing axis?',
      [
        'It has negative energy',
        'It is too long to normalise',
        'It assigns every vertex the same coordinate',
      ],
      2,
      'Only varying coordinates separate vertices along that axis.',
    ],
  ],
} satisfies Record<string, QuizQuestion[]>;

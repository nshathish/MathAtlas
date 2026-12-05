import { hypercubesQuiz } from './quizzes/algebraic-graph-theory/graphs-and-groups/hypercubes';
import { cayleyGraphsQuiz } from './quizzes/algebraic-graph-theory/graphs-and-groups/cayley-graphs';
import { automorphismsQuiz } from './quizzes/algebraic-graph-theory/graphs-and-groups/automorphisms';
import { regularActionsQuiz } from './quizzes/algebraic-graph-theory/graphs-and-groups/regular-actions';
import { cayleyDiameterQuiz } from './quizzes/algebraic-graph-theory/graphs-and-groups/cayley-diameter';
import { adjacencyMatricesQuiz } from './quizzes/algebraic-graph-theory/spectral-theory/adjacency-matrices';
import { cycleSpectraQuiz } from './quizzes/algebraic-graph-theory/spectral-theory/cycle-spectra';
import { closedWalksQuiz } from './quizzes/algebraic-graph-theory/spectral-theory/closed-walks';
import { complementMatricesQuiz } from './quizzes/algebraic-graph-theory/spectral-theory/complement-matrices';
import { matrixPolynomialsQuiz } from './quizzes/algebraic-graph-theory/spectral-theory/matrix-polynomials';
import { eigenvaluesDiameterQuiz } from './quizzes/algebraic-graph-theory/spectral-theory/eigenvalues-diameter';
import { permutationGroupsQuiz } from './quizzes/algebraic-graph-theory/group-theory/permutation-groups';
import { groupActionsQuiz } from './quizzes/algebraic-graph-theory/group-theory/group-actions';
import { primitiveGroupsQuiz } from './quizzes/algebraic-graph-theory/group-theory/primitive-groups';
import { symmetricGroupsQuiz } from './quizzes/algebraic-graph-theory/group-theory/symmetric-groups';
import { complementsQuiz } from './quizzes/algebraic-graph-theory/foundations/complements';
import { johnsonGraphsQuiz } from './quizzes/algebraic-graph-theory/foundations/johnson-graphs';
import { independentSetsQuiz } from './quizzes/algebraic-graph-theory/foundations/independent-sets';
import { lineGraphsQuiz } from './quizzes/algebraic-graph-theory/foundations/line-graphs';
import { planarityQuiz } from './quizzes/algebraic-graph-theory/foundations/planarity';
import { finiteGroupsQuiz } from './quizzes/algebraic-graph-theory/group-theory/finite-groups';
import type { QuizQuestion } from './quizzes/types';

export type { QuizQuestion } from './quizzes/types';

export const quizzes = {
  a1: complementsQuiz,
  a2: johnsonGraphsQuiz,
  a3: independentSetsQuiz,
  a4: lineGraphsQuiz,
  a5: planarityQuiz,
  b1: finiteGroupsQuiz,
  b2: permutationGroupsQuiz,
  b3: groupActionsQuiz,
  b4: primitiveGroupsQuiz,
  b5: symmetricGroupsQuiz,
  c1: hypercubesQuiz,
  c2: cayleyGraphsQuiz,
  c3: automorphismsQuiz,
  c4: regularActionsQuiz,
  c5: cayleyDiameterQuiz,
  d1: adjacencyMatricesQuiz,
  d2: cycleSpectraQuiz,
  d3: closedWalksQuiz,
  d4: complementMatricesQuiz,
  d5: matrixPolynomialsQuiz,
  d6: eigenvaluesDiameterQuiz,
} satisfies Record<string, QuizQuestion[]>;

export type QuizId = keyof typeof quizzes;

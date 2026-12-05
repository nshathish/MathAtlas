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
} satisfies Record<string, QuizQuestion[]>;

export type QuizId = keyof typeof quizzes;

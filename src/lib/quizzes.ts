import { graphs } from './quizzes/algebraic-graph-theory/graphs.ts';
import { linear } from './quizzes/algebraic-graph-theory/linear.ts';
import { spectra } from './quizzes/algebraic-graph-theory/spectra.ts';
import { bounds } from './quizzes/algebraic-graph-theory/bounds.ts';
import { laplacian } from './quizzes/algebraic-graph-theory/laplacian.ts';
import { research } from './quizzes/algebraic-graph-theory/research.ts';
export type { QuizQuestion } from './quizzes/types.ts';
export const quizzes = {
  ...graphs,
  ...linear,
  ...spectra,
  ...bounds,
  ...laplacian,
  ...research,
};
export type QuizId = keyof typeof quizzes;

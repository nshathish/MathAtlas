import type { QuizQuestion } from '../../types';
const t = String.raw;
export const complementMatricesQuiz = [
  [t`What is $\overline A$?`, [t`$J-I-A$`, t`$I-A$`, t`$J+A$`], 0, "Complement flips off-diagonal entries."],
  ["What is the complement degree of a 3-regular graph of order 8?", ["3", "4", "5"], 1, "8−1−3=4."],
  [t`What is $Jx$ if the coordinates of $x$ sum to zero?`, ["x", "0", "nx"], 1, "Each row of J sums the coordinates."],
  [t`If $Ax=2x$ and $x\perp\mathbf1$, what is the complement eigenvalue?`, ["2", "−2", "−3"], 2, "The transformation is −1−2."],
  ["Which direction is treated specially for a regular graph?", ["All-ones direction", "Every eigenvector of eigenvalue zero", "Every direction"], 0, "J acts by n in this direction."],
  ["If k has multiplicity two, how many occurrences use n−1−k?", ["One", "Two", "Zero"], 0, "Only the all-ones direction is exceptional."],
  [t`Complement spectrum of $C_4$?`, ["2, 0, 0, −2", "1, 1, −1, −1", "0, 0, 0, 0"], 1, "The complement is two disjoint edges."],
  [t`What is the complement characteristic polynomial of $K_3$?`, [t`$t^3$`, t`$(t-2)(t+1)^2$`, t`$t^2-1$`], 0, "Its complement has three isolated vertices."],
  ["Why can the denominator in the polynomial identity be cancelled?", ["The original transformed polynomial contains the factor", "It is never zero", "It is always one"], 0, "The regular eigenvalue supplies that factor."],
  ["Does the eigenvalue transformation for a sum-zero eigenvector require regularity?", ["Yes", "No"], 1, "It follows directly from Jx=0."],
] satisfies QuizQuestion[];

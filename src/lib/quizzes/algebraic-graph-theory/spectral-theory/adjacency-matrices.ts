import type { QuizQuestion } from '../../types';
const t = String.raw;
export const adjacencyMatricesQuiz = [
  ["What is the diagonal of a simple graph adjacency matrix?", ["All zeros", "All ones", "Vertex degrees"], 0, "No loops are permitted."],
  ["What does the row sum represent?", ["Order", "Vertex degree", "Number of faces"], 1, "Each one indicates a neighbour."],
  ["Why is an undirected adjacency matrix symmetric?", ["Every edge has two orientations of incidence", "All degrees are equal", "All entries are one"], 0, "Adjacency is symmetric."],
  ["Which vector cannot be an eigenvector?", ["(1,0)", "(1,1)", "(0,0)"], 2, "Eigenvectors must be nonzero."],
  [t`What is the spectrum of $K_2$?`, ["1, 1", "1, −1", "0, 0"], 1, t`$\phi(t)=t^2-1$.`],
  [t`What is $\phi_X(t)$?`, [t`$\det(tI-A)$`, t`$\operatorname{tr}(tI-A)$`, t`$\det(A)$`], 0, "The characteristic polynomial is defined by the determinant."],
  ["Does an eigenspace contain zero?", ["Yes", "No"], 0, "An eigenspace is a vector subspace."],
  [t`What is the multiplicity of $-1$ in $K_5$?`, ["1", "4", "5"], 1, "The coordinate-sum-zero space has dimension four."],
  ["What is the image of the all-ones vector under A?", ["Always zero", "Degree vector", "Always the all-ones vector"], 1, "Each coordinate is a row sum."],
  ["What does relabelling vertices do to eigenvalues?", ["Changes them", "Leaves them unchanged", "Negates them"], 1, "Permutation similarity preserves the characteristic polynomial."],
] satisfies QuizQuestion[];

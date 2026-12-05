import type { QuizQuestion } from '../../types';
const t = String.raw;
export const matrixPolynomialsQuiz = [
  ["Which matrices admit a real orthonormal eigenbasis by the spectral theorem?", ["All real matrices", "Real symmetric matrices", "Only diagonal matrices"], 1, "Real symmetry guarantees orthogonal diagonalisation."],
  [t`If $Q$ is orthogonal, what is $Q^{-1}$?`, [t`$Q^T$`, t`$Q$`, t`$-Q$`], 0, "By definition Q transpose times Q is I."],
  ["Eigenvectors of a symmetric matrix for distinct eigenvalues are what?", ["Parallel", "Orthogonal", "Always identical"], 1, "Symmetry gives (λ−μ)x transpose y=0."],
  [t`What is $p(A)$ when $p(t)=t^2-3$?`, [t`$A^2-3I$`, t`$A^2-3J$`, t`$A^2$`], 0, "Constants multiply the identity."],
  [t`If $Ax=2x$ and $p(t)=t^2+1$, what is $p(A)x$?`, ["2x", "4x", "5x"], 2, "Evaluate the polynomial at the eigenvalue."],
  ["Distinct eigenvalues are 0 and 3. Which polynomial annihilates a symmetric matrix?", [t`$t(t-3)$`, t`$t+3$`, t`$t-3$`], 0, "Both distinct eigenvalues must be roots."],
  ["What is the degree of the minimal polynomial of a symmetric matrix?", ["Number of distinct eigenvalues", "Always matrix order", "Always two"], 0, "Each distinct eigenvalue occurs once."],
  [t`For $K_2$, what is $A^2$?`, ["A", "I", "0"], 1, "Swapping coordinates twice returns them."],
  [t`What is the minimal polynomial of $C_4$?`, [t`$t^2-4$`, t`$t^3-4t$`, t`$t^4$`], 1, "Its distinct eigenvalues are 0 and ±2."],
  ["Why is symmetry relevant to the distinct-root annihilator?", ["It guarantees a complete eigenbasis", "It means all eigenvalues equal zero", "It ensures all matrices commute"], 0, "A map vanishing on a basis is zero."],
] satisfies QuizQuestion[];

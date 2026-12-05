import type { QuizQuestion } from '../../types';
const t = String.raw;
export const cycleSpectraQuiz = [
  [t`How many distinct complex roots satisfy $z^6=1$?`, ["3", "6", "12"], 1, "Six equally spaced roots lie on the unit circle."],
  [t`What is the eigenvalue formula for $C_n$?`, [t`$2\cos(2\pi j/n)$`, t`$\cos(\pi j/n)$`, t`$n-j$`], 0, "The two neighbours contribute conjugate factors."],
  [t`Which eigenvalue belongs to mode $j=0$?`, ["0", "1", "2"], 2, "The cosine of zero is one."],
  [t`What is the spectrum of $C_4$?`, ["2, 2, −2, −2", "2, 0, 0, −2", "1, 1, −1, −1"], 1, "Evaluate the four cosine modes."],
  [t`When does $C_n$ have eigenvalue $-2$?`, ["Only for odd n", "Only for even n", "Always"], 1, "The mode n/2 must be integral."],
  [t`How many distinct eigenvalues does $C_7$ have?`, ["3", "4", "7"], 1, t`$\lfloor7/2\rfloor+1=4$.`],
  ["Why are the Fourier eigenvectors independent?", ["They are nonzero and mutually orthogonal", "They have equal entries", "Their eigenvalues are all distinct"], 0, "Orthogonality follows from the geometric series."],
  ["Which modes have the same eigenvalue?", ["j and n−j", "j and j+1 always", "All modes"], 0, "Cosine is even and periodic."],
  ["What spans a nonexceptional real cycle eigenspace?", ["The all-ones vector only", "Cosine and sine modes", "The zero vector"], 1, "Real and imaginary parts of conjugate Fourier modes span it."],
  [t`What is the multiplicity of zero in $C_8$?`, ["0", "1", "2"], 2, "Modes 2 and 6 give zero."],
] satisfies QuizQuestion[];

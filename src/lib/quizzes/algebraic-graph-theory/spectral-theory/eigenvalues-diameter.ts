import type { QuizQuestion } from '../../types';
const t = String.raw;
export const eigenvaluesDiameterQuiz = [
  ["What is the diameter of a connected graph?", ["Maximum vertex degree", "Maximum shortest-path distance", "Longest walk"], 1, "Diameter measures the largest distance."],
  ["Vertices are distance 4 apart. How many length-3 walks join them?", ["0", "1", "4"], 0, "A walk shorter than the distance is impossible."],
  ["Vertices are distance 4 apart. What can be said about length-4 walks?", ["None exist", "At least one exists", "Exactly four exist"], 1, "A shortest path is such a walk."],
  [t`Which powers are independent for diameter $d$?`, [t`$I,A,\ldots,A^d$`, t`$A^d$ only`, "All powers forever"], 0, "Entries at appropriate distances isolate leading coefficients."],
  ["How many distinct eigenvalues must a diameter-5 graph have at least?", ["4", "5", "6"], 2, "The lower bound is d+1."],
  ["A connected graph has three distinct eigenvalues. What is its maximum possible diameter?", ["2", "3", "4"], 0, "Diameter is at most s−1."],
  [t`What is the diameter of $C_8$?`, ["3", "4", "8"], 1, "The farthest vertex lies halfway around."],
  [t`How many distinct eigenvalues does $C_8$ have?`, ["4", "5", "8"], 1, "Floor(8/2)+1=5."],
  ["Why choose the largest nonzero coefficient in the proof?", ["Higher terms vanish by coefficient and lower terms by distance", "It is always negative", "It equals the diameter"], 0, "This isolates a nonzero matrix entry."],
  ["Does the spectral diameter bound always give equality?", ["Yes", "No"], 1, "A triangle with a pendant vertex has diameter two and four distinct eigenvalues."],
] satisfies QuizQuestion[];

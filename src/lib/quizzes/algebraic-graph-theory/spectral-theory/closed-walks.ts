import type { QuizQuestion } from '../../types';
const t = String.raw;
export const closedWalksQuiz = [
  ["Can a walk repeat vertices?", ["Yes", "No"], 0, "Unlike a path, a walk may repeat vertices."],
  [t`What does $(A^3)_{ij}$ count?`, ["Paths only", "Walks of length three", "Cycles only"], 1, "Matrix powers count walks, including repeats."],
  [t`What is $A^0$?`, ["Zero matrix", "Identity matrix", "A"], 1, "It counts empty walks."],
  [t`What does $\operatorname{tr}(A^2)$ equal?`, ["Number of edges", "Twice the number of edges", "Number of triangles"], 1, "Each edge supplies two out-and-back walks."],
  [t`If $\operatorname{tr}(A^3)=18$, how many triangles exist?`, ["3", "6", "18"], 0, "Each triangle yields six rooted directed closed walks."],
  ["What is required for cospectrality?", ["Equal distinct eigenvalues only", "Equal spectra including multiplicity", "Equal vertex labels"], 1, "Multiplicity is part of the spectrum."],
  ["Must cospectral graphs be isomorphic?", ["Yes", "No"], 1, "The star K1,4 and C4 plus an isolated vertex are counterexamples."],
  ["What does an odd closed walk contain?", ["An odd cycle", "An even cycle necessarily", "A bridge necessarily"], 0, "Repeated vertices allow reduction to a shorter odd closed walk."],
  ["First positive odd trace occurs at power 7. What is odd girth?", ["3", "5", "7"], 2, "The least odd closed walk length equals odd girth."],
  ["All positive odd traces vanish. What follows?", ["Graph is bipartite", "Graph is complete", "Graph is connected"], 0, "There is no odd cycle."],
] satisfies QuizQuestion[];

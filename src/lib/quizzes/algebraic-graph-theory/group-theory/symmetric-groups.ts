import type { QuizQuestion } from '../../types';

export const symmetricGroupsQuiz = [
  ["What is the order of a transposition?", ["1", "2", "Depends on degree"], 1, "Applying the same swap twice is the identity."],
  ["How many transpositions are in $S_5$?", ["5", "10", "20"], 1, "$\\binom52=10$."],
  ["Which is $(1\\ 2\\ 3)$ under rightmost-first composition?", ["$(1\\ 3)(1\\ 2)$", "$(1\\ 2)(1\\ 3)$", "$(1\\ 2)(1\\ 2)$"], 0, "The rightmost swap is applied first."],
  ["What is $g(a\\ b)g^{-1}$?", ["$(g^{-1}a\\ g^{-1}b)$", "$(ga\\ gb)$", "$(a\\ b)$ always"], 1, "Conjugation transports the swapped points."],
  ["If $g=(1\\ 2\\ 3)$, what is $g(1\\ 4)g^{-1}$?", ["$(1\\ 4)$", "$(3\\ 4)$", "$(2\\ 4)$"], 2, "The images of 1 and 4 are 2 and 4."],
  ["When do edge swaps generate the full symmetric group on a nonempty set?", ["Exactly when their graph is connected", "Exactly when their graph is a tree", "Only when their graph is complete"], 0, "A path of swaps generates swaps between its endpoints."],
  ["Can $(1\\ 2)$ and $(3\\ 4)$ generate $S_4$?", ["Yes", "No"], 1, "They preserve the two disjoint pairs."],
  ["A primitive group on six points contains a transposition. Its order?", ["6", "36", "720"], 2, "It must be the full symmetric group, of order 6 factorial."],
  ["Why is transitivity alone insufficient in the classification theorem?", ["Square symmetries are transitive and contain a swap but are imprimitive", "Transitive groups have no swaps", "Symmetric groups are intransitive"], 0, "The square symmetry group has order eight, not 24."],
  ["A simple graph on at least two vertices has the full symmetric group as its automorphism group. What can it be?", ["Only a cycle", "Complete or edgeless", "Any regular graph"], 1, "All unordered pairs have the same adjacency status."],
] satisfies QuizQuestion[];

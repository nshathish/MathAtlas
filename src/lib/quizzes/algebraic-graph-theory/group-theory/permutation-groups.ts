import type { QuizQuestion } from '../../types';

export const permutationGroupsQuiz = [
  ["What is a permutation of a set?", ["Any function", "A bijection to itself", "An injection into a larger set"], 1, "Every point has a unique image and preimage."],
  ["What is the order of $S_4$?", ["4", "8", "24", "16"], 2, "$4!=24$."],
  ["What is the inverse of $(1\\ 2\\ 3)$?", ["$(1\\ 3\\ 2)$", "$(1\\ 2)$", "$(1\\ 2\\ 3)$"], 0, "Reverse the cycle."],
  ["With rightmost-first composition, what is $(1\\ 2)(2\\ 3)$?", ["$(1\\ 3\\ 2)$", "$(1\\ 2\\ 3)$", "$(1\\ 3)$"], 1, "1 maps to 2, 2 to 3, and 3 to 1."],
  ["Order of $(1\\ 2\\ 3)(4\\ 5)$?", ["2", "3", "5", "6"], 3, "$\\operatorname{lcm}(3,2)=6$."],
  ["What does transitivity mean?", ["Every group element fixes every point", "Any point can be sent to any other by some group element", "All permutations are present"], 1, "The group element may depend on the two points."],
  ["How many points does $(1\\ 2)$ fix on four points?", ["0", "1", "2", "4"], 2, "Points 3 and 4 are unchanged."],
  ["What is a derangement?", ["A permutation with no fixed points", "The identity", "Any transposition"], 0, "No point maps to itself."],
  ["Average fixed-point count of a finite transitive action?", ["0", "1", "Number of points"], 1, "Double counting gives a sum equal to the group order."],
  ["Why must a transitive group on at least two points contain a derangement?", ["Every element fixes one point", "The identity fixes more than the average of one", "All elements have prime order"], 1, "Some other element must fix fewer than one point."],
] satisfies QuizQuestion[];

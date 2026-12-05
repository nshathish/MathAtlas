import type { QuizQuestion } from '../../types';

export const groupActionsQuiz = [
  ["Which describes a group action?", ["A map respecting identity and composition", "An arbitrary function", "A subgroup of the point set"], 0, "The action must respect the group operation."],
  ["What are the elements of an orbit?", ["Group elements", "Points", "Subgroups"], 1, "An orbit contains all reachable points."],
  ["What are the elements of a stabiliser?", ["Points", "Edges", "Group elements fixing a point"], 2, "A stabiliser is a subgroup."],
  ["A group of order 48 has a point orbit of size 8. Stabiliser order?", ["4", "6", "8"], 1, "48 divided by 8 equals 6."],
  ["A finite action has 3 orbits and group order 10. Sum of fixed-point counts?", ["10", "13", "30"], 2, "Burnside gives three times the group order."],
  ["An element fixes 4 points. How many ordered pairs does it fix?", ["4", "8", "16"], 2, "Both coordinates must be fixed, giving 4 squared."],
  ["Which ordered pairs are included in the Cartesian product?", ["Only distinct points", "All pairs including diagonal pairs", "Only adjacent points"], 1, "The full Cartesian product contains every ordered pair."],
  ["How many ordered-pair orbits does $S_3$ have?", ["1", "2", "3"], 1, "Equal and unequal coordinates form the two orbits."],
  ["How many ordered-pair orbits do the four square rotations have?", ["1", "3", "4"], 2, "The identity fixes 16 pairs and the other rotations fix none."],
  ["Why do orbits partition the point set?", ["Reachability is an equivalence relation", "Every stabiliser is trivial", "The group must be cyclic"], 0, "Identity, inverses and composition give the three equivalence properties."],
] satisfies QuizQuestion[];

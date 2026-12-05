import type { QuizQuestion } from '../../types';

export const primitiveGroupsQuiz = [
  ["What is a block?", ["Any nonempty subset", "A subset whose translates are equal or disjoint from it", "A point stabiliser"], 1, "A partial overlap is forbidden."],
  ["Which subsets are always blocks?", ["Singletons and the whole set", "All pairs", "All proper subsets"], 0, "These cannot have a partial overlap."],
  ["A transitive group acts on 7 points. Possible nontrivial block sizes?", ["2", "3", "None"], 2, "Block size divides 7."],
  ["Which pair is a block for square rotations?", ["Adjacent vertices", "Opposite vertices", "Every pair"], 1, "Rotations send opposite pairs to opposite pairs."],
  ["A transitive group on 12 points has a block of size 3. How many translates are distinct?", ["3", "4", "12"], 1, "12 divided by 3 equals 4."],
  ["What is a primitive action?", ["Any transitive action", "A transitive action with only trivial blocks", "Any intransitive action"], 1, "Primitivity requires transitivity and no nontrivial blocks."],
  ["Which implication is always true?", ["Primitive implies 2-transitive", "2-transitive implies primitive", "Transitive implies primitive"], 1, "A nontrivial block contradicts transitivity of a point stabiliser on remaining points."],
  ["Why is the cyclic action on five points primitive?", ["It contains every swap", "It has prime degree and is transitive", "Its stabilisers have order five"], 1, "The degree has no nontrivial divisors."],
  ["Why are components of the transposition graph blocks?", ["Conjugation preserves graph adjacency", "The graph must be complete initially", "Each component is a singleton"], 0, "Automorphisms permute connected components."],
  ["A primitive group contains (x y). What is true of the stabiliser of x?", ["It fixes every remaining point", "It is transitive on the remaining points", "It contains (x y)"], 1, "The connected transposition graph generates all swaps, including swaps avoiding x."],
] satisfies QuizQuestion[];

import type { QuizQuestion } from '../../types';

export const finiteGroupsQuiz = [
  ['Which property is not required in every group?', ['Closure', 'Associativity', 'Commutativity', 'Existence of inverses'], 2, 'Commutativity is an additional requirement for Abelian groups.'],
  ['What is the order of $\\mathbb Z_{12}$?', ['1','6','11','12'], 3, 'The group contains twelve residues from 0 to 11.'],
  ['What is the order of 4 in the additive group $\\mathbb Z_{12}$?', ['2','3','4','12'], 1, '$4+4+4=12\\equiv0\\pmod{12}$.'],
  ['Which element generates $\\mathbb Z_6$?', ['0','2','3','5'], 3, 'Repeatedly adding 5 visits every residue.'],
  ['A group has order 24. Which subgroup order is impossible?', ['4','6','8','10'], 3, 'Ten does not divide 24.'],
  ['An element has order 7. What is the order of its generated subgroup?', ['1','6','7','14'], 2, 'Its first seven powers, starting at the identity, are distinct and exhaust the subgroup.'],
  ['A finite group has order 35. How many elements of order 7 are guaranteed at minimum?', ['1','5','6','7'], 2, 'Frobenius’s lemma gives at least $7-1=6$.'],
  ['Why are the possible rotation-class sizes in the tuple proof 1 or p?', ['The group is Abelian','Each class size divides the prime p','Every element has order p','All tuples are constant'], 1, 'The shift returns after p applications, so the smallest positive return divides p.'],
  ['If a non-identity element satisfies $a^5=e$, what is its order?', ['1','2','4','5'], 3, 'Its order divides the prime 5 and is not one.'],
  ['What must a group of prime order be?', ['Without an identity','Cyclic','Non-Abelian','Have a subgroup of order p − 1'], 1, 'Any non-identity element has order p and generates the entire group.'],
] satisfies QuizQuestion[];

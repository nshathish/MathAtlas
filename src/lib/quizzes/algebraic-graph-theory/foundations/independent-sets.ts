import type { QuizQuestion } from '../../types';

const t = String.raw;

export const independentSetsQuiz = [
[t`Dot product of $(2,3,1)$ and $(1,-1,4)$?`,['0','3','5','7'],1,t`$2-3+4=3$.`],
[t`Which vector is orthogonal to $(3,4)$?`,['(4,3)','(3,−4)','(4,−3)','(6,8)'],2,t`$3(4)+4(-3)=0$.`],
[t`Maximum independent vectors in $\mathbb R^5$?`,['4','5','6','Unlimited'],1,'At most the dimension.'],
['Which statement always holds?',['Independent vectors are orthogonal','Non-zero pairwise orthogonal vectors are linearly independent','A non-zero vector is orthogonal to itself'],1,'The converse of the second statement is false.'],
['Non-adjacency in a graph defined by non-zero dot products means what?',['Parallel vectors','Orthogonal vectors','Equal vectors'],1,'Their dot product is zero.'],
['Why require non-zero vectors?',['Zero is not real','Zero has no coordinates','A set containing the zero vector is linearly dependent'],2,'Give the zero vector coefficient one and all other vectors coefficient zero.']] satisfies QuizQuestion[];

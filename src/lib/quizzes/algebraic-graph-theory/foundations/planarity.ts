import type { QuizQuestion } from '../../types';

const t = String.raw;

export const planarityQuiz = [
['A graph is drawn with crossing edges. What follows?',['Non-planar','Planar','Drawing alone is inconclusive'],2,'Another drawing may remove the crossings.'],
[t`A connected plane graph has $v=8,e=12$. Find $f$.`,['4','6','8'],1,t`$f=2-8+12=6$.`],
['How many faces does a plane tree have?',['0','1','2'],1,'Only the exterior face.'],
['A plane graph has 20 edges. Sum of face degrees?',['10','20','30','40'],3,'Each edge contributes two sides.'],
[t`Girth of $K_{4,5}$?`,['3','4','5'],1,'It is bipartite and contains a four-cycle.'],
['Girth 5 and 8 faces: minimum edge count from face counting?',['8','13','20','40'],2,t`$40\leq2e$.`],
['A simple graph has 7 vertices and 17 edges. What follows?',['Planar','Non-planar','Tree'],1,t`$17>3(7)-6$.`],
['Does satisfying the ordinary planar edge inequality prove planarity?',['Yes','No'],1,'Necessary, not sufficient.'],
['Why include the exterior face?',['Extra vertex','It is a region of the plane embedding','It has degree zero'],1,'The exterior counts as a face.'],
['How many times does a bridge contribute to its incident face degree?',['0','1','2','4'],2,'Both sides are counted.']] satisfies QuizQuestion[];

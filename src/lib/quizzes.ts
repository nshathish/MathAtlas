// String.raw preserves all LaTeX commands in questions and feedback.
const t=String.raw;
export type QuizQuestion = [question: string, options: string[], answer: number, explanation: string];
export const quizzes={
a1:[
[t`How many edges does $K_8$ have?`,['16','28','56'],1,t`$8\times7/2=28$.`],
[t`What is the complement valency of a 3-regular graph of order 12?`,['8','9','11'],0,t`$12-1-3=8$.`],
['Can a 3-regular graph have seven vertices?',['Yes','No'],1,'Its degree sum would be 21, which is odd.'],
['What must an isomorphism preserve?',['Vertex labels','Adjacency and non-adjacency','Drawing coordinates'],1,'An isomorphism is a bijection preserving adjacency in both directions.'],
[t`A self-complementary graph of order $n$ must have how many edges?`,[t`$n(n-1)/2$`,t`$n(n-1)/4$`,t`$n/2$`],1,'The edges and non-edges occur in equal numbers.'],
[t`Which graph is self-complementary?`,[t`$P_4$`,t`$K_4$`,t`$C_4$`],0,t`The complement of $P_4$ is another four-vertex path.`]],
a2:[
[t`How many vertices does $J(7,3,1)$ have?`,['7','21','35'],2,t`$\binom73=35$.`],
[t`What does $v$ represent in $J(v,k,i)$?`,['Number of graph vertices','Underlying set size','Valency'],1,t`The actual graph order is $\binom vk$.`],
[t`Are $\{1,2,3,4\}$ and $\{2,3,5,6\}$ adjacent in $J(9,4,2)$?`,['Yes','No'],0,'Their intersection contains exactly two elements.'],
[t`In $J(v,4,2)$, are 1234 and 1235 adjacent?`,['Yes','No'],1,'Their intersection has size 3, not 2.'],
[t`Distance between disjoint vertices in $J(10,5,4)$?`,['2','3','5'],2,'Each step replaces one element.'],
['Seven required replacements give what lower bound for two-replacement moves?',['3','4','7'],1,t`$\lceil7/2\rceil=4$.`]],
a3:[
[t`Dot product of $(2,3,1)$ and $(1,-1,4)$?`,['0','3','5','7'],1,t`$2-3+4=3$.`],
[t`Which vector is orthogonal to $(3,4)$?`,['(4,3)','(3,−4)','(4,−3)','(6,8)'],2,t`$3(4)+4(-3)=0$.`],
[t`Maximum independent vectors in $\mathbb R^5$?`,['4','5','6','Unlimited'],1,'At most the dimension.'],
['Which statement always holds?',['Independent vectors are orthogonal','Non-zero pairwise orthogonal vectors are linearly independent','A non-zero vector is orthogonal to itself'],1,'The converse of the second statement is false.'],
['Non-adjacency in a graph defined by non-zero dot products means what?',['Parallel vectors','Orthogonal vectors','Equal vectors'],1,'Their dot product is zero.'],
['Why require non-zero vectors?',['Zero is not real','Zero has no coordinates','A set containing the zero vector is linearly dependent'],2,'Give the zero vector coefficient one and all other vectors coefficient zero.']],
a4:[
[t`A graph has 8 vertices and 12 edges. Order of $L(X)$?`,['8','12','20'],1,'Each edge becomes a vertex.'],
[t`What is $L(K_{1,5})$?`,[t`$P_5$`,t`$C_5$`,t`$K_5$`],2,'Every pair of original edges shares the centre.'],
['If X is 4-regular, what is its line graph valency?',['2','4','6','8'],2,t`$2(4)-2=6$.`],
['Edge endpoints have degrees 3 and 5. Its line graph degree?',['6','8','10'],0,t`$3+5-2=6$.`],
['A tree has 15 vertices. Line graph order?',['13','14','15','16'],1,t`A tree has $n-1$ edges.`],
[t`A connected graph has $n$ vertices and $n$ edges. What is it?`,['Tree','Always a cycle','Unicyclic'],2,'A spanning tree plus one edge creates exactly one cycle.'],
['What is a finite simple 2-regular graph?',['A tree','Always connected','Disjoint union of cycles'],2,'Each component is a cycle.'],
['A sum of squared real numbers vanishes. What follows?',['Every term vanishes','Only one term vanishes','Terms cancel'],0,'All squared terms are non-negative.']],
a5:[
['A graph is drawn with crossing edges. What follows?',['Non-planar','Planar','Drawing alone is inconclusive'],2,'Another drawing may remove the crossings.'],
[t`A connected plane graph has $v=8,e=12$. Find $f$.`,['4','6','8'],1,t`$f=2-8+12=6$.`],
['How many faces does a plane tree have?',['0','1','2'],1,'Only the exterior face.'],
['A plane graph has 20 edges. Sum of face degrees?',['10','20','30','40'],3,'Each edge contributes two sides.'],
[t`Girth of $K_{4,5}$?`,['3','4','5'],1,'It is bipartite and contains a four-cycle.'],
['Girth 5 and 8 faces: minimum edge count from face counting?',['8','13','20','40'],2,t`$40\leq2e$.`],
['A simple graph has 7 vertices and 17 edges. What follows?',['Planar','Non-planar','Tree'],1,t`$17>3(7)-6$.`],
['Does satisfying the ordinary planar edge inequality prove planarity?',['Yes','No'],1,'Necessary, not sufficient.'],
['Why include the exterior face?',['Extra vertex','It is a region of the plane embedding','It has degree zero'],1,'The exterior counts as a face.'],
['How many times does a bridge contribute to its incident face degree?',['0','1','2','4'],2,'Both sides are counted.']]
} satisfies Record<string, QuizQuestion[]>;
export type QuizId = keyof typeof quizzes;

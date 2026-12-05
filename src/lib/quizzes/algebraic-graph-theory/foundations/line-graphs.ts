import type { QuizQuestion } from '../../types';

const t = String.raw;

export const lineGraphsQuiz = [
[t`A graph has 8 vertices and 12 edges. Order of $L(X)$?`,['8','12','20'],1,'Each edge becomes a vertex.'],
[t`What is $L(K_{1,5})$?`,[t`$P_5$`,t`$C_5$`,t`$K_5$`],2,'Every pair of original edges shares the centre.'],
['If X is 4-regular, what is its line graph valency?',['2','4','6','8'],2,t`$2(4)-2=6$.`],
['Edge endpoints have degrees 3 and 5. Its line graph degree?',['6','8','10'],0,t`$3+5-2=6$.`],
['A tree has 15 vertices. Line graph order?',['13','14','15','16'],1,t`A tree has $n-1$ edges.`],
[t`A connected graph has $n$ vertices and $n$ edges. What is it?`,['Tree','Always a cycle','Unicyclic'],2,'A spanning tree plus one edge creates exactly one cycle.'],
['What is a finite simple 2-regular graph?',['A tree','Always connected','Disjoint union of cycles'],2,'Each component is a cycle.'],
['A sum of squared real numbers vanishes. What follows?',['Every term vanishes','Only one term vanishes','Terms cancel'],0,'All squared terms are non-negative.']] satisfies QuizQuestion[];

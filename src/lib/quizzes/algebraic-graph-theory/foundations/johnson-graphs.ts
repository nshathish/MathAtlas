import type { QuizQuestion } from '../../types';

const t = String.raw;

export const johnsonGraphsQuiz = [
[t`How many vertices does $J(7,3,1)$ have?`,['7','21','35'],2,t`$\binom73=35$.`],
[t`What does $v$ represent in $J(v,k,i)$?`,['Number of graph vertices','Underlying set size','Valency'],1,t`The actual graph order is $\binom vk$.`],
[t`Are $\{1,2,3,4\}$ and $\{2,3,5,6\}$ adjacent in $J(9,4,2)$?`,['Yes','No'],0,'Their intersection contains exactly two elements.'],
[t`In $J(v,4,2)$, are 1234 and 1235 adjacent?`,['Yes','No'],1,'Their intersection has size 3, not 2.'],
[t`Distance between disjoint vertices in $J(10,5,4)$?`,['2','3','5'],2,'Each step replaces one element.'],
['Seven required replacements give what lower bound for two-replacement moves?',['3','4','7'],1,t`$\lceil7/2\rceil=4$.`]] satisfies QuizQuestion[];

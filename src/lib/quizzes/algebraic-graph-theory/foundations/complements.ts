import type { QuizQuestion } from '../../types';

const t = String.raw;

export const complementsQuiz = [
[t`How many edges does $K_8$ have?`,['16','28','56'],1,t`$8\times7/2=28$.`],
[t`What is the complement valency of a 3-regular graph of order 12?`,['8','9','11'],0,t`$12-1-3=8$.`],
['Can a 3-regular graph have seven vertices?',['Yes','No'],1,'Its degree sum would be 21, which is odd.'],
['What must an isomorphism preserve?',['Vertex labels','Adjacency and non-adjacency','Drawing coordinates'],1,'An isomorphism is a bijection preserving adjacency in both directions.'],
[t`A self-complementary graph of order $n$ must have how many edges?`,[t`$n(n-1)/2$`,t`$n(n-1)/4$`,t`$n/2$`],1,'The edges and non-edges occur in equal numbers.'],
[t`Which graph is self-complementary?`,[t`$P_4$`,t`$K_4$`,t`$C_4$`],0,t`The complement of $P_4$ is another four-vertex path.`]] satisfies QuizQuestion[];

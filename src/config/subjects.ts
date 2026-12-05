import type { QuizId } from '../lib/quizzes.ts';

export interface Lesson {
  title: string;
  path?: string;
  quiz?: QuizId;
}

export interface Subject {
  id: string;
  title: string;
  icon: string;
  description: string;
  introduction: string;
  level: string;
  color?: string;
  notes?: { title: string; path: string }[];
  chapters: { id: string; title: string; lessons: Lesson[] }[];
}

// Central catalogue: register a subject and its chapters here. Each lesson path
// is relative to that subject. Planned entries have no path until published.
export const subjects: Subject[] = [
  {
    id: 'algebraic-graph-theory',
    title: 'Algebraic Graph Theory',
    icon: 'network',
    description: 'Graphs, symmetry, groups and spectra.',
    introduction:
      'Discover the connections between graphs, algebraic structures, symmetry and linear algebra through rigorous notes, worked examples and interactive laboratories.',
    level: 'Advanced',
    color: 'indigo',
    notes: [
      { title: 'Path graphs', path: 'notes/path-graphs' },
      {
        title: 'Complete bipartite graphs',
        path: 'notes/complete-bipartite-graphs',
      },
      { title: 'Connected components', path: 'notes/connected-components' },
    ],
    chapters: [
      {
        id: 'foundations',
        title: 'Graph Theory Foundations',
        lessons: [
          {
            title: 'Complements, isomorphism and regularity',
            path: 'foundations/complements',
            quiz: 'a1',
          },
          {
            title: 'Johnson graphs and diameter',
            path: 'foundations/johnson-graphs',
            quiz: 'a2',
          },
          {
            title: 'Independent sets and orthogonality',
            path: 'foundations/independent-sets',
            quiz: 'a3',
          },
          {
            title: 'Line graphs, trees and cycles',
            path: 'foundations/line-graphs',
            quiz: 'a4',
          },
          {
            title: 'Planarity and girth',
            path: 'foundations/planarity',
            quiz: 'a5',
          },
        ],
      },
      {
        id: 'group-theory',
        title: 'Group Theory',
        lessons: [
          {
            title: 'Finite groups, element orders and Frobenius lemma',
            path: 'group-theory/finite-groups',
            quiz: 'b1',
          },
          {
            title: 'Permutations, transitivity and fixed points',
            path: 'group-theory/permutation-groups',
            quiz: 'b2',
          },
          {
            title: 'Actions, orbits, stabilisers and Burnside’s lemma',
            path: 'group-theory/group-actions',
            quiz: 'b3',
          },
          {
            title: 'Blocks and primitive groups',
            path: 'group-theory/primitive-groups',
            quiz: 'b4',
          },
          {
            title: 'Transpositions, conjugation and symmetric groups',
            path: 'group-theory/symmetric-groups',
            quiz: 'b5',
          },
        ],
      },
      {
        id: 'graphs-and-groups',
        title: 'Graphs and Groups',
        lessons: [
          {
            title: 'Hypercubes, Hamiltonian cycles and induction',
            path: 'graphs-and-groups/hypercubes',
            quiz: 'c1'
          },
          {
            title: 'Cayley graphs and generating sets',
            path: 'graphs-and-groups/cayley-graphs',
            quiz: 'c2'
          },
          {
            title: 'Automorphisms and transitivity',
            path: 'graphs-and-groups/automorphisms',
            quiz: 'c3'
          },
          {
            title: 'Abelian groups and regular actions',
            path: 'graphs-and-groups/regular-actions',
            quiz: 'c4'
          },
          {
            title: 'Cayley diameter and counting',
            path: 'graphs-and-groups/cayley-diameter',
            quiz: 'c5'
          },
        ],
      },
      {
        id: 'spectral-theory',
        title: 'Spectral Graph Theory',
        lessons: [
          {
            title: 'Adjacency matrices, eigenvalues and eigenspaces',
            path: 'spectral-theory/adjacency-matrices',
            quiz: 'd1',
          },
          {
            title: 'Roots of unity and cycle spectra',
            path: 'spectral-theory/cycle-spectra',
            quiz: 'd2',
          },
          {
            title: 'Matrix powers, closed walks and cospectrality',
            path: 'spectral-theory/closed-walks',
            quiz: 'd3',
          },
          {
            title: 'Complement matrices and characteristic polynomials',
            path: 'spectral-theory/complement-matrices',
            quiz: 'd4',
          },
          {
            title: 'Spectral theorem and matrix polynomials',
            path: 'spectral-theory/matrix-polynomials',
            quiz: 'd5',
          },
          {
            title: 'Distinct eigenvalues and diameter',
            path: 'spectral-theory/eigenvalues-diameter',
            quiz: 'd6',
          },
        ],
      },
    ],
  },
];

export const subjectUrl = (id: string) => `/subjects/${id}/`;

export const getSubject = (id: string) => subjects.find((s) => s.id === id);

export const availableLessons = (subject: Subject) =>
  subject.chapters.flatMap((c) =>
    c.lessons.filter((l): l is Lesson & { path: string } => Boolean(l.path)),
  );

export const plannedCount = (subject: Subject) =>
  subject.chapters.reduce((n, c) => n + c.lessons.length, 0);

export const sidebarFor = (subject: Subject) => ({
  label: subject.title,
  items: [
    { label: 'Subject overview', slug: `subjects/${subject.id}` },
    ...subject.chapters
      .filter((c) => c.lessons.some((l) => l.path))
      .map((c) => ({
        label: c.title,
        items: c.lessons
          .filter((l) => l.path)
          .map((l) => ({
            label: l.title,
            slug: `subjects/${subject.id}/${l.path}`,
          })),
      })),
    ...(subject.notes?.length
      ? [
          {
            label: 'Supplementary notes',
            collapsed: false,
            items: subject.notes.map((n) => ({
              label: n.title,
              slug: `subjects/${subject.id}/${n.path}`,
            })),
          },
        ]
      : []),
  ],
});

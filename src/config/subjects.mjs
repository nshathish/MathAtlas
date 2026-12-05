// Central catalogue: register a subject and its chapters here. Each lesson path
// is relative to that subject. Planned entries have no path until published.
export const subjects = [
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
          { title: 'Finite groups, element orders and Frobenius lemma' },
          { title: 'Permutations, transitivity and fixed points' },
          { title: 'Actions, orbits, stabilisers and Burnside’s lemma' },
          { title: 'Blocks and primitive groups' },
          { title: 'Transpositions, conjugation and symmetric groups' },
        ],
      },
      {
        id: 'graphs-and-groups',
        title: 'Graphs and Groups',
        lessons: [
          { title: 'Hypercubes, Hamiltonian cycles and induction' },
          { title: 'Cayley graphs and generating sets' },
          { title: 'Automorphisms and transitivity' },
          { title: 'Abelian groups and regular actions' },
          { title: 'Cayley diameter and counting' },
        ],
      },
      {
        id: 'spectral-theory',
        title: 'Spectral Graph Theory',
        lessons: [
          { title: 'Adjacency matrices, eigenvalues and eigenspaces' },
          { title: 'Roots of unity and cycle spectra' },
          { title: 'Matrix powers, closed walks and cospectrality' },
          { title: 'Complement matrices and characteristic polynomials' },
          { title: 'Spectral theorem and matrix polynomials' },
          { title: 'Distinct eigenvalues and diameter' },
        ],
      },
    ],
  },
];

export const subjectUrl = (id) => `/subjects/${id}/`;

export const getSubject = (id) => subjects.find((s) => s.id === id);

export const availableLessons = (subject) =>
  subject.chapters.flatMap((c) => c.lessons.filter((l) => l.path));

export const plannedCount = (subject) =>
  subject.chapters.reduce((n, c) => n + c.lessons.length, 0);

export const sidebarFor = (subject) => ({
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

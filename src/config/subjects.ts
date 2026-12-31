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
  chapters: { id: string; title: string; dates?: string; lessons: Lesson[] }[];
}

// Central catalogue: register a subject and its chapters here. Each lesson path
// is relative to that subject. Planned entries have no path until published.
const catalogue: Subject[] = [
  {
    id: 'algebraic-graph-theory',
    notes: [{ title: 'Spectral Graph Laboratory', path: 'laboratory' }],
    title: 'Algebraic Graph Theory',
    icon: 'network',
    description: 'From the first edge to spectral graph theory.',
    introduction: 'Spectral graph theory',
    level: 'Advanced',
    color: 'indigo',
    chapters: [
      {
        id: 'graphs',
        title: 'Graph foundations',
        dates: '21–23 Dec',
        lessons: [
          {
            title: 'Vertices, edges and degrees',
            path: 'graphs/first',
            quiz: 'first',
          },
          {
            title: 'Walks, distances and trees',
            path: 'graphs/paths',
            quiz: 'paths',
          },
          {
            title: 'Complements and symmetry',
            path: 'graphs/symmetry',
            quiz: 'symmetry',
          },
          { title: 'Workout Exercises', path: 'graphs/workout' },
        ],
      },
      {
        id: 'linear',
        title: 'Linear algebra',
        dates: '24–30 Dec',
        lessons: [
          {
            title: 'Matrix multiplication and determinants',
            path: 'linear/matrix',
            quiz: 'matrix',
          },
          {
            title: 'Dot products, basis and dimension',
            path: 'linear/vectors',
            quiz: 'vectors',
          },
          {
            title: 'Rank and the null space',
            path: 'linear/kernel',
            quiz: 'kernel',
          },
          {
            title: 'Eigenvalues and eigenvectors',
            path: 'linear/eigen',
            quiz: 'eigen',
          },
          {
            title: 'Characteristic polynomials and eigenspaces',
            path: 'linear/polynomial',
            quiz: 'polynomial',
          },
          {
            title: 'Orthogonal diagonalisation',
            path: 'linear/orthogonal',
            quiz: 'orthogonal',
          },
          { title: 'Workout Exercises', path: 'linear/workout' },
        ],
      },
      {
        id: 'spectra',
        title: 'Spectra of graphs',
        dates: '31 Dec – 6 Jan',
        lessons: [
          {
            title: 'Adjacency and incidence matrices',
            path: 'spectra/adjacency',
            quiz: 'adjacency',
          },
          {
            title: 'Cycles and roots of unity',
            path: 'spectra/cycles',
            quiz: 'cycles',
          },
          {
            title: 'Walk counts and cospectrality',
            path: 'spectra/walks',
            quiz: 'walks',
          },
          {
            title: 'Quadratic forms and positivity',
            path: 'spectra/positive',
            quiz: 'positive',
          },
          {
            title: 'Spectral radius and symmetry',
            path: 'spectra/radius',
            quiz: 'radius',
          },
          {
            title: 'Spectral decomposition and diameter',
            path: 'spectra/decomposition',
            quiz: 'decomposition',
          },
          { title: 'Workout Exercises', path: 'spectra/workout' },
        ],
      },
      {
        id: 'bounds',
        title: 'Interlacing and partitions',
        dates: '7–12 Jan',
        lessons: [
          {
            title: 'Principal submatrices and vertex deletion',
            path: 'bounds/deletion',
            quiz: 'deletion',
          },
          {
            title: 'Rayleigh quotient',
            path: 'bounds/rayleigh',
            quiz: 'rayleigh',
          },
          {
            title: 'Courant–Fischer theorem',
            path: 'bounds/minmax',
            quiz: 'minmax',
          },
          {
            title: 'Cauchy interlacing theorem',
            path: 'bounds/interlace',
            quiz: 'interlace',
          },
          { title: 'Tight interlacing', path: 'bounds/tight', quiz: 'tight' },
          {
            title: 'Equitable partitions',
            path: 'bounds/equitable',
            quiz: 'equitable',
          },
          {
            title: 'Quotient matrices and eigenvector lifting',
            path: 'bounds/quotient',
            quiz: 'quotient',
          },
          {
            title: 'Spectral radius and eigenvalue bounds',
            path: 'bounds/average',
            quiz: 'average',
          },
          { title: 'Workout Exercises', path: 'bounds/workout' },
        ],
      },
      {
        id: 'laplacian',
        title: 'The graph Laplacian',
        dates: '13–17 Jan',
        lessons: [
          {
            title: 'Incidence matrices and orientations',
            path: 'laplacian/incidence',
            quiz: 'incidence',
          },
          {
            title: 'Deriving the graph Laplacian',
            path: 'laplacian/lapmatrix',
            quiz: 'lapmatrix',
          },
          {
            title: 'Quadratic forms and positive semidefiniteness',
            path: 'laplacian/energy',
            quiz: 'energy',
          },
          {
            title: 'Kernel, rank and connected components',
            path: 'laplacian/components',
            quiz: 'components',
          },
          {
            title: 'The Matrix Tree Theorem',
            path: 'laplacian/trees',
            quiz: 'trees',
          },
          {
            title: 'Algebraic connectivity and trees',
            path: 'laplacian/connectivity',
            quiz: 'connectivity',
          },
          {
            title: 'Fiedler vectors and graph bottlenecks',
            path: 'laplacian/fiedler',
            quiz: 'fiedler',
          },
          {
            title: 'Laplacian spectra of standard graph families',
            path: 'laplacian/families',
            quiz: 'families',
          },
          {
            title: 'Edge addition and eigenvalue interlacing',
            path: 'laplacian/updates',
            quiz: 'updates',
          },
          {
            title: 'Conductance, cutsets and spectral drawing',
            path: 'laplacian/drawing',
            quiz: 'drawing',
          },
          { title: 'Workout Exercises', path: 'laplacian/workout' },
        ],
      },
      {
        id: 'research',
        title: 'Research and writing',
        dates: '18–27 Jan',
        lessons: [
          {
            title: 'Proof workshop',
            path: 'research/proofs',
            quiz: 'proofs',
          },
          {
            title: 'From experiment to proposal',
            path: 'research/proposal',
            quiz: 'proposal',
          },
          {
            title: 'Final review and submission',
            path: 'research/review',
            quiz: 'review',
          },
          { title: 'Workout Exercises', path: 'research/workout' },
        ],
      },
    ],
  },
];

// Derive display labels before filtering unpublished lessons. Paths remain stable.
export function numberSubject(subject: Subject): Subject {
  return {
    ...subject,
    chapters: subject.chapters.map((chapter, i) => ({
      ...chapter,
      title: `Chapter ${i + 1} — ${chapter.title}`,
      lessons: chapter.lessons.map((lesson, j) => ({
        ...lesson,
        title: `${i + 1}.${j + 1} ${lesson.title}`,
      })),
    })),
  };
}

export const subjects = catalogue.map(numberSubject);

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

# MathAtlas · v1.0.0

Navigate the world of mathematics. A multi-subject static learning library using Astro Starlight, MDX, React islands and KaTeX. The initial published subject is Algebraic Graph Theory (five lessons, 36 quiz questions and a 21-lesson pathway).

## Getting started (Windows / PowerShell)

1. Install a supported, patched Node.js release (Node 24 LTS recommended). Confirm `node -v` and `npm -v`.
2. Extract the archive, open the `mathatlas` directory containing `package.json`, and run:

```powershell
npm install
npm audit
npm test
npm run check
npm run dev
```

Visit http://localhost:4321/. Start at the subject catalogue, open Algebraic Graph Theory, and choose a lesson. Visit http://localhost:4321/math-test/ to check inline/display equations, matrices, aligned equations and dynamic KaTeX rendering in both themes.

```powershell
npm run build
npm run preview
```

Search is indexed during the production build. Check it in production preview. Commit the generated `package-lock.json` and use `npm ci` for reproducible installations. Do not blindly apply forced dependency upgrades.

Source modules use TypeScript (`.ts`) and React components use TSX. Astro pages remain `.astro`; the Node.js tests remain `.mjs` and load the TypeScript modules using Node's built-in type stripping. Run `npm run check` to check Astro and TypeScript diagnostics.

## Design and architecture

- Custom responsive portal homepage using Starlight's splash template and native global header, search and theme controls.
- Subject catalogue and ordered learning pathways driven by `src/config/subjects.ts`.
- A Starlight route middleware filters sidebar and pagination to the current subject.
- Subject overview pages, chapter groups and individual MDX lessons have independent URLs.
- Reusable semantic mathematics callouts, interactive graph labs, quizzes and subject-scoped browser progress.
- Locally bundled KaTeX fonts, SVG brand mark and favicon. No external font CDN or backend needed.
- Planned lessons have no broken links; only published subjects appear on the homepage.

```text
src/
  assets/logo.svg
  config/subjects.ts
  routeData.ts
  content/docs/
    index.mdx
    math-test.mdx
    subjects/algebraic-graph-theory/
      index.mdx
      foundations/
        complements.mdx
        johnson-graphs.mdx
        independent-sets.mdx
        line-graphs.mdx
        planarity.mdx
  components/
    portal/
    mathematics/MathBlock.astro
    Labs.tsx
    Graph.tsx
    MathFormula.tsx
    Progress.tsx
    Quiz.tsx
  lib/
  styles/custom.css
public/favicon.svg
public/logo.svg
tests/
```

## Add a new subject

1. Add a subject object to the `subjects` array in `src/config/subjects.ts`. IDs must be unique. Example:

```js
{
  id: 'linear-algebra', title: 'Linear Algebra', icon: 'matrix', color: 'teal',
  description: 'Vector spaces, matrices and linear maps.',
  introduction: 'Study the algebra and geometry of vector spaces.',
  level: 'Undergraduate',
  chapters: [{ id: 'foundations', title: 'Foundations', lessons: [
    { title: 'Vector spaces', path: 'foundations/vector-spaces' },
    { title: 'Linear maps' }, // planned, no path until published
  ] }]
}
```

2. Create `src/content/docs/subjects/linear-algebra/index.mdx`:

```mdx
---
title: Linear Algebra
---
import SubjectOverview from '../../../../components/portal/SubjectOverview.astro';

<SubjectOverview id="linear-algebra" />
```

3. Create `src/content/docs/subjects/linear-algebra/foundations/vector-spaces.mdx`:

```mdx
---
title: Vector spaces
---
import MathBlock from '../../../../../components/mathematics/MathBlock.astro';
import Progress from '../../../../../components/Progress.tsx';

<MathBlock kind="definition" title="Vector spaces">

A real vector space $V$ is a set with vector addition and scalar multiplication satisfying the vector space axioms.

$$
a(u+v)=au+av
$$

</MathBlock>

<Progress subject="linear-algebra" lesson="foundations/vector-spaces" client:visible />
```

The portal, subject pathway, sidebar and progress totals derive from the registry. No layout or routing changes are needed. Add quiz keys to `src/lib/quizzes.ts` and set the optional registry `quiz` field if you add a quiz. Use unique quiz keys for new subjects. To publish the next lesson in an existing chapter, add its MDX file and set its `path` in the registry. All registered lesson paths must correspond to actual MDX files; run `npm test` to check this. Restart the dev server if changing the catalogue does not immediately refresh the configuration.

## Mathematics

Use `$...$` for inline math and `$$` on separate lines for display math. Static MDX is processed by unified, remark-math, a KaTeX validation plugin and rehype-katex. Dynamic equations use `MathFormula.tsx`. Use `MathBlock` with `kind="definition"`, `theorem`, `proof`, `example`, `exercise` or `result` for consistent semantic styling. Avoid raw untrusted HTML. Wide equations scroll horizontally. Check the mathematics showcase after framework changes.

## Cloudflare Pages

Use static hosting (no adapter or Workers required). Create a Pages project named `mathatlas` or your chosen available name, connect your Git repository, select the Astro preset, use `npm run build`, output directory `dist`, and repository root as the build root. Set `NODE_VERSION` to a supported patched Node 24 version if required. For direct uploads, build locally and upload `dist`. No actual deployment is included.

## Verification and limits

Source and mathematical algorithm checks are included. The authoring environment could not access npm, so dependency resolution, the full Astro build, browser appearance and a live security audit must be verified locally. Framework versions are preserved from the previous project rather than independently upgraded. Progress is stored in the current browser, not synchronised across devices. On the same origin, the previous graph theory progress key is read as a fallback. New routes replace the old course-specific paths. The five lessons are retained from the preceding consolidated project, not verbatim transcripts of the original conversation.

# MathAtlas · Spectral graph theory

Fresh study path based on MathAtlas e0838b7. Use Node 24 and npm. Extract into a new folder. Do not merge by copying over the old source tree, as that would retain obsolete lessons.

    npm ci
    npm run dev

Open http://localhost:4321/subjects/algebraic-graph-theory/ . Use the same browser and origin each session. To verify run npm test, npm run check and npm run build. Cloudflare Pages output is dist. No deployment or account required for local study.

## Plan
25 short companion lessons, one multiple-choice check per lesson and a research diary. Read the indicated textbook sections alongside each lesson. Schedule from 21 Dec 2026 through 27 Jan 2027. Rest 25 Dec, review 1 Jan. Research runs in parallel. Progress is manual and browser-local. The reset button clears only the new lesson checklist. Quiz selections are temporary. Copy important diary entries elsewhere before clearing browser data.

## Editing
Edit src/config/subjects.ts for sequence, src/content/docs/subjects/algebraic-graph-theory for MDX, src/lib/quizzes/algebraic-graph-theory for questions and src/components/Study.tsx for milestones. EdgeLab.tsx compares two fixed graphs with known connectivity values. It is not a general solver.

## Applying to the original repository
The companion patch is optional. From a clean checkout at e0838b7, create a fresh branch, then run git apply --check followed by git apply with the patch path. The patch replaces old lessons and quizzes. Keep the previous branch to recover the old material. The standalone ZIP already includes the changes.

import test from 'node:test';
import assert from 'node:assert/strict';
import { subjects, numberSubject, sidebarFor } from '../src/config/subjects.ts';

test('numbering follows order without changing stored paths or source titles', () => {
  const source = {
    chapters: [
      { title: 'First', lessons: [{ title: 'Planned' }] },
      {
        title: 'Next',
        lessons: [
          { title: 'Pending' },
          { title: 'Example', path: 'old/link', quiz: 'eigen' },
        ],
      },
    ],
  };
  const chapter = numberSubject(source).chapters[1];
  assert.equal(chapter.title, 'Chapter 2 — Next');
  assert.deepEqual(chapter.lessons[1], {
    title: '2.2 Example',
    path: 'old/link',
    quiz: 'eigen',
  });
  assert.equal(source.chapters[1].lessons[1].title, 'Example');
});

test('sidebar uses chapter and lesson numbers and preserves original slugs', () => {
  const s = subjects.find((s) => s.id === 'algebraic-graph-theory');
  const sidebar = sidebarFor(s).items;
  s.chapters.forEach((chapter, i) => {
    const group = sidebar[i + 1];
    assert.ok(group.label.startsWith('Chapter ' + (i + 1) + ' — '));
    chapter.lessons.forEach((lesson, j) => {
      if (!lesson.path) return;
      const link = group.items.find(
        (item) => item.slug === 'subjects/' + s.id + '/' + lesson.path,
      );
      assert.ok(link.label.startsWith(i + 1 + '.' + (j + 1) + ' '));
    });
  });
});

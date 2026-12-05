import { useEffect, useState } from 'react';
import {
  getSubject,
  availableLessons,
  subjectUrl,
} from '../config/subjects.ts';

export default function Progress({ subject, lesson }: { subject: string; lesson?: string }) {
  const s = getSubject(subject);
  if (!s) throw new Error(`Unknown subject: ${subject}`);
  const items = availableLessons(s);
  const key = `mathatlas:progress:${subject}:v1`;
  const [done, D] = useState<string[]>([]),
    [ready, R] = useState(false),
    [error, E] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      let values = JSON.parse(raw || '[]');
      if (raw === null && subject === 'algebraic-graph-theory') {
        const legacy = JSON.parse(
          localStorage.getItem('mathatlas-progress-v1') || '[]',
        );
        if (Array.isArray(legacy))
          values = items
            .filter((l) => legacy.includes(l.quiz))
            .map((l) => l.path);
      }
      if (Array.isArray(values))
        D(values.filter((x) => items.some((i) => i.path === x)));
    } catch {
      E(true);
    }
    R(true);
  }, [key]);
  function toggle() {
    if (!lesson) return;
    const next = done.includes(lesson)
      ? done.filter((x) => x !== lesson)
      : [...done, lesson];
    D(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      E(true);
    }
  }
  return (
    <section className="lab progress-lab">
      <h3>{lesson ? 'Your lesson progress' : 'Your learning progress'}</h3>
      <progress value={done.length} max={items.length || 1} />
      <p>
        {done.length}/{items.length} available lessons marked complete ·{' '}
        {items.length ? Math.round((100 * done.length) / items.length) : 0}%
      </p>
      {lesson ? (
        <button
          disabled={!ready}
          aria-pressed={done.includes(lesson)}
          onClick={toggle}
        >
          {done.includes(lesson)
            ? '✓ Completed — undo'
            : 'Mark this lesson complete'}
        </button>
      ) : (
        <ul>
          {items.map((l) => (
            <li key={l.path}>
              {done.includes(l.path) ? '✓' : '○'}{' '}
              <a href={subjectUrl(subject) + l.path + '/'}>{l.title}</a>
            </li>
          ))}
        </ul>
      )}
      {error && (
        <p>
          Browser storage is unavailable; progress may not survive a reload.
        </p>
      )}
    </section>
  );
}

import { useState, useEffect } from 'react';
import {
  getSubject,
  availableLessons,
  subjectUrl,
} from '../config/subjects.ts';
import './study.css';
const subject = getSubject('algebraic-graph-theory')!;
const items = availableLessons(subject),
  base = subjectUrl(subject.id),
  key = 'mathatlas:progress:' + subject.id + ':spectral-1';
const goals = [
  'Sketch two research questions by 3 Jan.',
  '5 Jan · Proposal tutorial, 20:00–21:30 UK time.',
  'Agree a direction and initial references by 10 Jan.',
  'Run a pilot and draft 300–500 words by 17 Jan.',
  'Finish four proofs by 21 Jan.',
  '24 Jan · Proposal 600–1,000 words (maximum 1,200) and reflection 100–400 words.',
  '26 Jan · Submit and check receipt. Deadline 27 Jan.',
];
export default function Study() {
  const [done, D] = useState<string[]>([]),
    [notes, N] = useState(''),
    [error, E] = useState(false),
    [ready, R] = useState(false);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || '[]');
      if (Array.isArray(saved))
        D(items.filter((l) => saved.includes(l.path)).map((l) => l.path));
      N(localStorage.getItem(key + ':notes') || '');
    } catch {
      E(true);
    }
    R(true);
  }, []);
  const next = items.find((l) => !done.includes(l.path));
  return (
    <div className="atlas">
      <section className="deck">
        <small>21 DEC 2026　/　27 JAN 2027</small>
        <h2>Spectral graph theory</h2>
        <p>
          Start with four vertices. Learn how a matrix captures their
          connections, then investigate how a single edge changes the spectrum.
        </p>
        <progress
          aria-label="Study progress"
          max={items.length}
          value={done.length}
        />
        <p>
          {done.length} of {items.length} lessons complete
        </p>
        {next ? (
          <a href={base + next.path + '/'}>
            {done.length ? 'Continue' : 'Begin'} · {next.title} →
          </a>
        ) : (
          <strong>Path complete. Revisit any lesson below.</strong>
        )}
      </section>
      <section className="schedule not-content" aria-label="Dated checklist">
        <h2>Study checklist</h2>
        <p>
          Tick a topic to complete all its lessons. Untick to clear that topic.
        </p>
        {subject.chapters.map((c) => {
          const paths = c.lessons.flatMap((l) => (l.path ? [l.path] : []));
          const count = paths.filter((path) => done.includes(path)).length;
          return (
            <label key={c.id}>
              <input
                type="checkbox"
                disabled={!ready || !paths.length}
                checked={count === paths.length && count > 0}
                ref={(box) => {
                  if (box)
                    box.indeterminate = count > 0 && count < paths.length;
                }}
                onChange={(e) => {
                  const updated = e.target.checked
                    ? [...new Set([...done, ...paths])]
                    : done.filter((path) => !paths.includes(path));
                  D(updated);
                  try {
                    localStorage.setItem(key, JSON.stringify(updated));
                  } catch {
                    E(true);
                  }
                }}
              />
              <span>{c.title}</span>
              <span className="dates">{c.dates}</span>
              <span className="tally">
                {count}/{paths.length}
              </span>
            </label>
          );
        })}
      </section>
      <section className="plan not-content" aria-label="Study plan">
        <h2>Study plan</h2>
        {subject.chapters.map((c, i) => {
          return (
            <details
              key={c.id}
              open={c.lessons.some((l) => l.path === next?.path)}
            >
              <summary>
                <span className="unit">{String(i + 1).padStart(2, '0')}</span>
                <strong>{c.title}</strong>
              </summary>
              {c.lessons.map((l) => {
                const complete = Boolean(l.path && done.includes(l.path));
                return (
                  <a
                    key={l.path}
                    href={base + l.path + '/'}
                    aria-current={l.path === next?.path ? 'step' : undefined}
                  >
                    <span
                      className="mark"
                      data-complete={complete}
                      aria-hidden="true"
                    >
                      {complete ? '✓' : ''}
                    </span>
                    <span>
                      {l.title}
                      {complete && (
                        <span className="sr-only"> (completed)</span>
                      )}
                    </span>
                    <span aria-hidden="true">→</span>
                  </a>
                );
              })}
            </details>
          );
        })}
      </section>
      <h2>Research diary</h2>
      <ul>
        {goals.map((g) => (
          <li key={g}>{g}</li>
        ))}
      </ul>
      <label>
        Question, sources and observations
        <textarea
          disabled={!ready}
          rows={6}
          value={notes}
          onChange={(e) => {
            N(e.target.value);
            try {
              localStorage.setItem(key + ':notes', e.target.value);
            } catch {
              E(true);
            }
          }}
        />
      </label>
      <p>
        {error
          ? 'Storage unavailable. Copy your notes before leaving.'
          : 'Progress and diary are stored in this browser only.'}
      </p>
      <button
        disabled={!ready}
        onClick={() => {
          if (
            confirm(
              'Clear lesson completion on this browser? Your diary will stay.',
            )
          )
            try {
              localStorage.removeItem(key);
              D([]);
            } catch {
              E(true);
            }
        }}
      >
        Reset lesson progress
      </button>
    </div>
  );
}

import { useState, useId } from 'react';
import { MathText } from './MathFormula.tsx';
import { quizzes } from '../lib/quizzes.ts';
import type { QuizId } from '../lib/quizzes.ts';
export default function Quiz({ lesson }: { lesson: QuizId }) {
  const questions = quizzes[lesson];
  const [answers, A] = useState<Record<number, number>>({}),
    [marked, M] = useState(false);
  const id = useId();
  return (
    <section className="lab">
      <h3>Knowledge check</h3>
      <p>
        {Object.keys(answers).length}/{questions.length} answered
      </p>
      {questions.map(([q, opts, a, why], i) => (
        <fieldset key={i}>
          <legend>
            {i + 1}. <MathText text={q} />
          </legend>
          {opts.map((opt, j) => (
            <label key={j}>
              <input
                type="radio"
                name={id + '-' + i}
                checked={answers[i] === j}
                onChange={() => {
                  A((old) => ({ ...old, [i]: j }));
                  M(false);
                }}
              />
              <span>
                <MathText text={opt} />
                {marked && j === a
                  ? ' ✓'
                  : marked && answers[i] === j
                    ? ' ✗'
                    : ''}
              </span>
            </label>
          ))}
          {marked && (
            <p className={answers[i] === a ? 'correct' : 'incorrect'}>
              <MathText text={why} />
            </p>
          )}
        </fieldset>
      ))}
      <div className="controls">
        <button
          className="primary"
          disabled={Object.keys(answers).length !== questions.length}
          onClick={() => M(true)}
        >
          Check answers
        </button>
        <button
          onClick={() => {
            A({});
            M(false);
          }}
        >
          Reset quiz
        </button>
      </div>
      {marked && (
        <p aria-live="polite">
          <strong>
            {questions.filter((q, i) => answers[i] === q[2]).length}/
            {questions.length} correct
          </strong>
        </p>
      )}
    </section>
  );
}

import { useState } from 'react';

const clean = (s) => String(s).trim().toLowerCase().replace(/[.!?]+$/, '');

/** Multiple choice when `options` exists (answer = index), otherwise fill in the blank. */
export default function QuestionList({ questions, onScore }) {
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);

  const isRight = (q, i) => answers[i] !== undefined && (q.options ? answers[i] === q.answer : clean(answers[i]) === clean(q.answer));
  const score = questions.filter(isRight).length;
  const set = (i, v) => { setAnswers((a) => ({ ...a, [i]: v })); setChecked(false); };

  return (
    <form onSubmit={(e) => { e.preventDefault(); setChecked(true); onScore(score, questions.length); }}>
      <ol className="stack">
        {questions.map((q, i) => (
          <li key={q.q} className="card">
            <p id={`q-${i}-${q.q}`} className="question">{i + 1}. {q.q}</p>
            {q.options ? (
              <div role="radiogroup" aria-labelledby={`q-${i}-${q.q}`} className="options">
                {q.options.map((o, n) => (
                  <label key={o} className="option">
                    <input type="radio" name={q.q} checked={answers[i] === n} onChange={() => set(i, n)} />
                    {o}
                  </label>
                ))}
              </div>
            ) : (
              <input type="text" aria-labelledby={`q-${i}-${q.q}`} value={answers[i] ?? ''} onChange={(e) => set(i, e.target.value)}
                autoComplete="off" autoCapitalize="none" className="field" />
            )}
            {checked && (
              <p className={isRight(q, i) ? 'right' : 'wrong'}>
                {isRight(q, i) ? '✓ Correct' : `✗ Answer: ${q.options ? q.options[q.answer] : q.answer}`}
              </p>
            )}
          </li>
        ))}
      </ol>
      <div className="actions">
        <button type="submit" className="btn-solid">Check answers</button>
        <button type="button" className="btn-light" onClick={() => { setAnswers({}); setChecked(false); }}>Try again</button>
        <p role="status">{checked && `${score} / ${questions.length} correct`}</p>
      </div>
    </form>
  );
}

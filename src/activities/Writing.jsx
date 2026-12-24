import { useEffect, useState } from 'react';

const KEY = 'lesson-writing-draft';
const load = () => { try { return localStorage.getItem(KEY) ?? ''; } catch { return ''; } };

export default function Writing({ title, task, include, starters, min, max }) {
  const [text, setText] = useState(load);
  useEffect(() => { try { localStorage.setItem(KEY, text); } catch { /* storage unavailable */ } }, [text]);

  const count = text.trim() ? text.trim().split(/\s+/).length : 0;
  const good = count >= min && count <= max;
  const [sent, setSent] = useState(false);

  return (
    <section>
      <h2>{title}</h2>
      <p className="task">{task}</p>
      <div className="columns writing">
        <div className="card">
          <div>
            <h3>Include</h3>
            <ul>{include.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
          <div>
            <h3>Useful expressions</h3>
            <div className="actions">
              {starters.map((s) => (
                <button key={s} type="button" className="btn-light small"
                  onClick={() => setText((t) => `${t}${t && !/\s$/.test(t) ? ' ' : ''}${s.replace('…', ' ')}`)}>{s}</button>
              ))}
            </div>
          </div>
        </div>
        <div className="card">
          <p className="student"><strong>You</strong><small>Student</small></p>
          <label htmlFor="email">Your email ({min}–{max} words)</label>
          <textarea id="email" value={text} onChange={(e) => { setText(e.target.value); setSent(false); }} rows={10} className="email" />
          <p role="status">{count} words {count > 0 && (good ? '✓ Good length' : count < min ? `(${min - count} more)` : `(${count - max} too many)`)}</p>
          <button type="button" className="btn-solid submit" disabled={!good} onClick={() => setSent(true)}>Submit Answer</button>
          {sent && <p role="status" className="right">✓ Well done! Read your email aloud to your teacher.</p>}
        </div>
      </div>
    </section>
  );
}

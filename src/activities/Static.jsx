import { useState } from 'react';
import { meta } from '../data/lesson.js';
import LessonInfo from '../components/LessonInfo.jsx';
import SpeakButton from '../components/SpeakButton.jsx';

export function Cover({ goTo }) {
  return (
    <section className="cover">
      <div className="cover-head">
        <span className="pill">{meta.lesson}</span>
        <h2>{meta.title}</h2>
      </div>
      <img src="/img/video1.webp" alt="A customer speaking to a waiter in a restaurant" />
      <button type="button" className="btn-start" onClick={() => goTo(1)}>Start Session →</button>
      <aside className="promo">
        <div>
          <h3>Want to practice English with a real teacher?</h3>
          <p>Join a live online class and use what you learned in this lesson.</p>
        </div>
        <a className="school" href="https://bostonenglishcenter.com" target="_blank" rel="noreferrer">Book your free trial class →</a>
      </aside>
      <LessonInfo />
    </section>
  );
}

export function Objectives({ title, intro, items }) {
  return (
    <section className="objectives">
      <h2>{title}</h2>
      <p className="instruction">{intro}</p>
      <ol>
        {items.map((item, i) => (
          <li key={item.text} className="card">
            <span className="number">0{i + 1}</span>
            <div><small>{item.label}</small><p>{item.text}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Discussion({ title, questions }) {
  const [done, setDone] = useState({});
  return (
    <section>
      <h2>{title}</h2>
      <p>Discuss each question, then tick it.</p>
      <ul className="stack">
        {questions.map((q) => (
          <li key={q}>
            <label className="card check">
              <input type="checkbox" checked={!!done[q]} onChange={() => setDone({ ...done, [q]: !done[q] })} />
              {q}
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Vocabulary({ title, words }) {
  const [testing, setTesting] = useState(false);
  const [shown, setShown] = useState([]); // words whose meaning was revealed

  return (
    <section>
      <h2>{title}</h2>
      <div className="actions">
        <button type="button" className="btn-light" aria-pressed={testing} onClick={() => { setTesting(!testing); setShown([]); }}>
          {testing ? 'Show all meanings' : 'Test yourself'}
        </button>
      </div>
      <ul className="words">
        {words.map(([word, meaning]) => (
          <li key={word} className="card">
            <div className="word-head"><h3>{word}</h3><SpeakButton text={word} /></div>
            {testing && !shown.includes(word)
              ? <button type="button" className="btn-light small" onClick={() => setShown([...shown, word])}>Show meaning</button>
              : <p>{meaning}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Bill({ rows }) {
  const done = rows.filter((r) => r.score);
  const correct = done.reduce((sum, r) => sum + r.score.correct, 0);
  const total = done.reduce((sum, r) => sum + r.score.total, 0);

  return (
    <div className="bill">
      <h3>Your bill</h3>
      <ul>
        {rows.map((r) => (
          <li key={r.title}>
            <span>{r.title}</span>
            <span>{r.score ? `${r.score.correct}/${r.score.total}` : 'not tried'}</span>
          </li>
        ))}
      </ul>
      <p><span>Total</span><span>{correct}/{total}</span></p>
    </div>
  );
}

export function Language({ title, columns, poster }) {
  return (
    <section>
      <h2>{title}</h2>
      <div className="language">
        {columns.map((c) => (
          <article key={c.heading} className="column">
            <header style={{ background: c.color }}>
              <h3>{c.heading}</h3>
              <p>{c.note}</p>
            </header>
            <img src={c.image} alt={`Illustration: ${c.heading.toLowerCase()}`} width="321" height="344" />
            <ul>
              {c.phrases.map((p) => <li key={p} className="with-button"><SpeakButton text={p} />{p}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <a className="btn-light poster" href={poster} target="_blank" rel="noreferrer">Open the full poster (scenarios and service tips)</a>
    </section>
  );
}

export function Reflection({ bill, goTo }) {
  const [word, setWord] = useState('');
  return (
    <section className="reflection">
      <img src="/img/accept.webp" alt="A customer thanking a waitress" />
      <div>
        <h2>What new <em>word or expression</em> did you learn today?</h2>
        <p>Share your favourite takeaway from today’s lesson.</p>
        <input type="text" value={word} onChange={(e) => setWord(e.target.value)} aria-label="New word or expression" placeholder="Type it here" className="field" />
        {word.trim() && <p>Great! Now say a sentence with “{word.trim()}”.</p>}
        <button type="button" className="btn-solid" onClick={() => goTo(0)}>Back to the start</button>
      </div>
      <Bill rows={bill} />
    </section>
  );
}

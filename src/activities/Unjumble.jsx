import { useState } from 'react';
import { shuffle } from './shuffle.js';

function scramble(sentence) {
  const words = sentence.split(' ');
  let mixed = shuffle(words);
  while (mixed.join(' ') === sentence) mixed = shuffle(words);
  return mixed;
}

export default function Unjumble({ title, instruction, sentences, onScore }) {
  const [index, setIndex] = useState(0);
  const [words, setWords] = useState(() => scramble(sentences[0]));
  const [picked, setPicked] = useState([]); // positions in `words`, in chosen order

  const [solved, setSolved] = useState([]); // numbers of the sentences already solved

  const pick = (i) => {
    const next = [...picked, i];
    setPicked(next);
    const right = next.map((n) => words[n]).join(' ') === sentences[index];
    if (right && !solved.includes(index)) {
      setSolved([...solved, index]);
      onScore(solved.length + 1, sentences.length);
    }
  };

  const answer = picked.map((i) => words[i]).join(' ');
  const done = picked.length === words.length;
  const correct = done && answer === sentences[index];

  const go = (n) => { setIndex(n); setWords(scramble(sentences[n])); setPicked([]); };

  return (
    <section>
      <h2>{title}</h2>
      <p className="instruction">{instruction}</p>
      <p className="hint">Sentence {index + 1} of {sentences.length}</p>

      <div aria-label="Your sentence" className="card tiles answer">
        {picked.map((i) => (
          <button key={i} type="button" className="tile picked" onClick={() => setPicked(picked.filter((p) => p !== i))}>{words[i]}</button>
        ))}
        {!picked.length && <p>Tap the words below in order.</p>}
      </div>
      <div className="tiles">
        {words.map((w, i) => !picked.includes(i) && (
          <button key={i} type="button" className="tile" onClick={() => pick(i)}>{w}</button>
        ))}
      </div>

      <p role="status" className="result">
        {done && (correct ? '✓ Well done!' : '✗ Not quite. Tap a word to move it.')}
      </p>
      <div className="actions">
        <button type="button" className="btn-light" disabled={index === 0} onClick={() => go(index - 1)}>Back</button>
        <button type="button" className="btn-light" onClick={() => go(index)}>Shuffle again</button>
        <button type="button" className="btn-solid" disabled={index === sentences.length - 1} onClick={() => go(index + 1)}>Next sentence</button>
      </div>
    </section>
  );
}

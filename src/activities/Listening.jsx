import { useState } from 'react';
import Dialogue from '../components/Dialogue.jsx';
import { canSpeak, speak, stopSpeaking } from '../components/speech.js';
import QuestionList from './QuestionList.jsx';

export default function Listening({ title, instruction, dialogue, questions, onScore }) {
  const [playing, setPlaying] = useState(false);
  const [script, setScript] = useState(!canSpeak);

  const toggle = () => {
    if (playing) stopSpeaking();
    else speak(dialogue, () => setPlaying(false));
    setPlaying(!playing);
  };

  return (
    <section>
      <h2>{title}</h2>
      <p className="instruction">{instruction}</p>
      <div className="actions">
        {canSpeak && <button type="button" className="btn-solid" onClick={toggle}>{playing ? '■ Stop' : '▶ Play conversation'}</button>}
        <button type="button" className="btn-light" aria-expanded={script} onClick={() => setScript(!script)}>{script ? 'Hide' : 'Show'} transcript</button>
      </div>
      <div className={script ? 'columns' : undefined}>
        {script && <div><Dialogue lines={dialogue} /></div>}
        <QuestionList questions={questions} onScore={onScore} />
      </div>
    </section>
  );
}

import { useState } from 'react';
import { meta, slides } from '../data/lesson.js';

const SITE = 'https://bostonenglishcenter.com';
const objectives = slides.find((s) => s.type === 'objectives').items;

export default function LessonInfo() {
  const [open, setOpen] = useState(true);

  return (
    <>
      <aside className="schools">
        <small>For schools and teachers</small>
        <h3>Teach this course to your own students</h3>
        <p>Talk to an advisor about using this course in your school.</p>
        <a href={SITE} target="_blank" rel="noreferrer">Book a meeting with an advisor →</a>
      </aside>

      <article className="summary">
        <header>
          <h3>Lesson summary</h3>
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? 'Show less' : 'Show more'}
          </button>
        </header>
        <p>{meta.summary}</p>
        {open && (
          <>
            <h4>What you will learn</h4>
            <ul>
              {objectives.map((item) => <li key={item.text}>{item.text}</li>)}
            </ul>
            <h4>Homework: write your complaint email</h4>
            <p>Finish your email in 40–60 words and practise saying your complaint aloud.</p>
            <h4>Using this lesson in class</h4>
            <p>Use full screen on a projector. Arrow keys change slides, and every activity can be reset.</p>
          </>
        )}
      </article>

      <p className="disclaimer">Technical assessment submission. Not an official Boston English Center page.</p>
    </>
  );
}

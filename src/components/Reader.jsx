import { useEffect, useRef, useState } from 'react';
import { registry } from '../activities/index.js';
import { meta } from '../data/lesson.js';
import Header from './Header.jsx';
import Sidebar from './Sidebar.jsx';
import { useReader } from './useReader.js';

const TYPING = 'input, textarea, select';
const SCORED = ['sort', 'quiz', 'listening', 'unjumble'];
const isSmall = () => window.matchMedia('(max-width: 1023px)').matches;

export default function Reader({ slides }) {
  const { index, visited, goTo } = useReader(slides.length);
  const [full, setFull] = useState(false);
  const [list, setList] = useState(() => !isSmall()); // slide list open?
  const [prompt, setPrompt] = useState(true);
  const [scores, setScores] = useState({}); // slide number -> { correct, total }
  const root = useRef(null);
  const touch = useRef(null);

  const saveScore = (i, correct, total) => setScores((s) => ({ ...s, [i]: { correct, total } }));
  const bill = slides
    .map((s, i) => ({ title: s.title, type: s.type, score: scores[i] }))
    .filter((row) => SCORED.includes(row.type));

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setFull(false);
      if (e.target.closest?.(TYPING)) return;
      if (e.key === 'ArrowRight') goTo(index + 1);
      if (e.key === 'ArrowLeft') goTo(index - 1);
    };
    const onFull = () => { if (!document.fullscreenElement) setFull(false); };
    window.addEventListener('keydown', onKey);
    document.addEventListener('fullscreenchange', onFull);
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('fullscreenchange', onFull); };
  }, [index, goTo]);

  // CSS covers browsers without the Fullscreen API (iPhone Safari).
  const toggleFull = () => {
    if (full) { if (document.fullscreenElement) document.exitFullscreen(); }
    else root.current.requestFullscreen?.().catch(() => {});
    setFull(!full);
    setPrompt(false);
  };

  // On small screens the list covers the slide, so close it after a choice.
  const choose = (n) => { goTo(n); if (isSmall()) setList(false); };

  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2) goTo(index + (dx < 0 ? 1 : -1));
    touch.current = null;
  };

  return (
    <div ref={root} className={full ? 'reader full' : 'reader'}>
      <Header index={index} total={slides.length} goTo={goTo} full={full} toggleFull={toggleFull} />

      <div className="workspace">
        <div className="main-column">
          <div className="titlebar">
            <p className="breadcrumb"><a href="#slide-1">Home</a> › Free English Materials › {meta.unit}</p>
            <h1>{meta.title}</h1>
          </div>
          <div className="progress" role="progressbar" aria-label="Lesson progress" aria-valuemin={1} aria-valuemax={slides.length} aria-valuenow={index + 1}>
            <div style={{ width: `${((index + 1) / slides.length) * 100}%` }} />
          </div>

          <div className="stage"
            onTouchStart={(e) => { touch.current = e.target.closest(`${TYPING}, button`) ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
            onTouchEnd={onTouchEnd}>
            {/* Opened slides stay mounted, so answers are not lost when you move around. */}
            {slides.map((s, i) => {
              if (!visited.has(i) && i !== index) return null;
              const Slide = registry[s.type];
              return (
                <div key={i} hidden={i !== index} className="slide">
                  <div className="slide-body">
                    <Slide {...s} bill={bill} goTo={goTo} onScore={(correct, total) => saveScore(i, correct, total)} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <Sidebar slides={slides} index={index} goTo={choose} open={list} toggle={() => setList(!list)} />
      </div>

      {prompt && !full && (
        <div className="prompt" role="dialog" aria-label="Full screen">
          <p>Switch to fullscreen for a cleaner reading view?</p>
          <button type="button" className="btn-solid" onClick={toggleFull}>Enter full screen</button>
          <button type="button" className="btn-light" onClick={() => setPrompt(false)}>Stay in this view</button>
        </div>
      )}
    </div>
  );
}

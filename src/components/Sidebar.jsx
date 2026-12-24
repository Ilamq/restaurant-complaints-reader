import { useEffect, useRef } from 'react';
import { meta } from '../data/lesson.js';
import Icon from './Icon.jsx';

const pad = (n) => String(n).padStart(2, '0');

export default function Sidebar({ slides, index, goTo, open, toggle }) {
  const active = useRef(null);

  // Keep the current slide visible inside the list.
  useEffect(() => { active.current?.scrollIntoView({ block: 'nearest' }); }, [index, open]);

  return (
    <aside className={open ? 'sidebar open' : 'sidebar'}>
      <div className="sidebar-head">
        <button type="button" className="toggle" aria-expanded={open} aria-label="Slide list" onClick={toggle}><Icon name="list" /></button>
        <div className="sidebar-title">
          <p className="level">{meta.level}</p>
          <p>Slide Navigation</p>
        </div>
      </div>
      <ol>
        {slides.map((s, i) => (
          <li key={i}>
            <button type="button" ref={i === index ? active : null} aria-current={i === index ? 'step' : undefined} onClick={() => goTo(i)}>
              <span className="number">{pad(i + 1)}</span>
              <span><small>Slide {i + 1}</small>{s.title}</span>
            </button>
          </li>
        ))}
      </ol>
    </aside>
  );
}

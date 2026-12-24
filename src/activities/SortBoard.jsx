import { useState } from 'react';
import { shuffle } from './shuffle.js';

const build = (groups) => shuffle(groups.flatMap(([, items], g) => items.map((text) => ({ text, answer: g }))));

/**
 * Matching and group sorting in one component: matching is a sort with one item per group.
 * Works with drag and drop, and with tap/keyboard (select a card, then a group).
 */
export default function SortBoard({ title, instruction, groups, onScore }) {
  const [cards, setCards] = useState(() => build(groups));
  const [placed, setPlaced] = useState({}); // card index -> group index
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);

  const move = (card, group) => {
    if (card === null) return;
    setPlaced((p) => {
      const next = { ...p };
      if (group === null) delete next[card];
      else next[card] = group;
      return next;
    });
    setSelected(null);
    setChecked(false);
  };
  const reset = () => { setCards(build(groups)); setPlaced({}); setSelected(null); setChecked(false); };

  const score = cards.filter((c, i) => placed[i] === c.answer).length;
  const bank = cards.map((_, i) => i).filter((i) => placed[i] === undefined);

  const card = (i) => {
    const mark = checked && placed[i] !== undefined ? (placed[i] === cards[i].answer ? 'ok' : 'no') : null;
    const state = mark ?? (selected === i ? 'selected' : '');
    return (
      <button key={i} type="button" draggable aria-pressed={selected === i}
        onDragStart={(e) => e.dataTransfer.setData('text/plain', String(i))}
        onClick={(e) => { e.stopPropagation(); if (selected === null && placed[i] !== undefined) move(i, null); else setSelected(selected === i ? null : i); }}
        className={`chip ${state}`}>
        {mark && <span aria-label={mark === 'ok' ? 'correct' : 'wrong'}>{mark === 'ok' ? '✓ ' : '✗ '}</span>}
        {cards[i].text}
      </button>
    );
  };

  const dropProps = (group) => ({
    onDragOver: (e) => e.preventDefault(),
    onDrop: (e) => { e.preventDefault(); const v = e.dataTransfer.getData('text/plain'); if (v !== '') move(Number(v), group); },
  });

  return (
    <section>
      <h2>{title}</h2>
      <p className="instruction">{instruction}</p>
      <p className="hint">Tap a card, then tap where it belongs (or drag it). Tap a placed card to take it back.</p>

      <div {...dropProps(null)} className="bank">
        {bank.map(card)}
        {bank.length === 0 && <p className="bank-empty">All cards placed. Check your answers.</p>}
      </div>

      <div className="groups">
        {groups.map(([label], g) => (
          <div key={label} {...dropProps(g)} onClick={() => move(selected, g)} className="card group">
            <button type="button" className="group-title"
              onClick={(e) => { e.stopPropagation(); move(selected, g); }}>{label}</button>
            {cards.map((_, i) => i).filter((i) => placed[i] === g).map(card)}
            <div className="drop-space" />
          </div>
        ))}
      </div>

      <div className="actions">
        <button type="button" className="btn-solid" disabled={!Object.keys(placed).length} onClick={() => { setChecked(true); onScore(score, cards.length); }}>Check answers</button>
        <button type="button" className="btn-light" onClick={reset}>Try again</button>
        <p role="status">{checked && `${score} / ${cards.length} correct`}</p>
      </div>
    </section>
  );
}

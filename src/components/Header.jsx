import Icon from './Icon.jsx';

const pad = (n) => String(n).padStart(2, '0');

export default function Header({ index, total, goTo, full, toggleFull }) {
  return (
    <header className="topbar">
      <p className="brand"><span className="logo"><Icon name="logo" /></span><span className="brand-name">Boston English Center</span></p>
      <nav className="pager" aria-label="Slide navigation">
        <button type="button" className="pager-btn" disabled={index === 0} onClick={() => goTo(index - 1)}>
          <Icon name="left" /><span className="wide">Previous</span>
        </button>
        <span className="counter" aria-live="polite">{pad(index + 1)} / {pad(total)}</span>
        <button type="button" className="pager-btn next" disabled={index === total - 1} onClick={() => goTo(index + 1)}>
          <span className="wide">Next Slide</span><Icon name="right" />
        </button>
      </nav>
      <div className="top-actions">
        <a className="school" href="https://bostonenglishcenter.com" target="_blank" rel="noreferrer">Start Your School</a>
        <button type="button" className="square" onClick={toggleFull} aria-label={full ? 'Exit full screen' : 'Enter full screen'}>
          <Icon name={full ? 'close' : 'full'} />
        </button>
      </div>
    </header>
  );
}

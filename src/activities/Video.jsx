import { useState } from 'react';
import Dialogue from '../components/Dialogue.jsx';

function Player({ title, videoId, poster, search, portrait }) {
  const [playing, setPlaying] = useState(false);
  const frame = portrait ? 'player portrait' : 'player';

  if (videoId && playing) {
    return <iframe className={frame} title={title} allow="autoplay; encrypted-media; fullscreen" allowFullScreen
      src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`} />;
  }
  const content = (
    <>
      <img src={poster} alt="" />
      <span>
        {videoId ? '▶ Play video' : '▶ Find this video on YouTube'}
      </span>
    </>
  );
  return videoId
    ? <button type="button" className={frame} onClick={() => setPlaying(true)}>{content}</button>
    : <a className={frame} target="_blank" rel="noreferrer" href={`https://www.youtube.com/results?search_query=${encodeURIComponent(search)}`}>{content}</a>;
}

export default function Video(slide) {
  const [hidden, setHidden] = useState(null);
  const [transcript, setTranscript] = useState(Boolean(slide.rolePlay));
  return (
    <section>
      <h2>{slide.title}</h2>
      {slide.instruction && <p className="instruction">{slide.instruction}</p>}
      <div className="video-box">
        <Player {...slide} />
        <div className="video-bar">
          <button type="button" className="btn-teal" aria-expanded={transcript} onClick={() => setTranscript(!transcript)}>
            {transcript ? 'Hide' : 'Show'} Transcript
          </button>
          {slide.rolePlay && [null, 'Customer', 'Waiter'].map((role) => (
            <button key={role} type="button" aria-pressed={hidden === role} onClick={() => { setHidden(role); setTranscript(true); }}
              className={hidden === role ? 'btn-solid small' : 'btn-light small'}>{role ? `I’m the ${role.toLowerCase()}` : 'Read all'}</button>
          ))}
        </div>
      </div>
      {transcript && <div className="transcript"><Dialogue lines={slide.dialogue} hiddenRole={hidden} /></div>}
    </section>
  );
}

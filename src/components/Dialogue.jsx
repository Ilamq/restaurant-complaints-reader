import SpeakButton from './SpeakButton.jsx';

/** `hiddenRole` blurs one speaker's lines so a student can role-play them from memory. */
export default function Dialogue({ lines, hiddenRole }) {
  return (
    <ul className="stack">
      {lines.map(({ speaker, text }, i) => (
        <li key={i} className={`card line ${speaker.toLowerCase()}`}>
          <p>
            <strong>{speaker}: </strong>
            <span className={speaker === hiddenRole ? 'blurred' : undefined}>{text}</span>
          </p>
          <SpeakButton text={text} />
        </li>
      ))}
    </ul>
  );
}

import Icon from './Icon.jsx';
import { canSpeak, speak } from './speech.js';

export default function SpeakButton({ text }) {
  if (!canSpeak) return null;
  return (
    <button type="button" onClick={() => speak([{ text }])} aria-label={`Listen: ${text}`} className="speak">
      <Icon name="sound" />
    </button>
  );
}

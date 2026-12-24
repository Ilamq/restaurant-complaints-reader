// Thin wrapper around the browser's speech synthesis (no audio files needed).
export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

export function stopSpeaking() {
  if (canSpeak) window.speechSynthesis.cancel();
}

/** Speak a list of { text, speaker } lines; the two speakers get different pitches. */
export function speak(lines, onEnd) {
  if (!canSpeak) return;
  stopSpeaking();
  lines.forEach(({ text, speaker }, i) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.9;
    u.pitch = speaker === 'Waiter' ? 0.8 : 1.15;
    if (i === lines.length - 1 && onEnd) u.onend = onEnd;
    window.speechSynthesis.speak(u);
  });
}

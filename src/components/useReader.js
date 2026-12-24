import { useCallback, useEffect, useState } from "react";
import { stopSpeaking } from "./speech.js";

const fromHash = (total) => {
  const n = Number(window.location.hash.replace("#slide-", ""));
  return Number.isInteger(n) && n >= 1 && n <= total ? n - 1 : 0;
};

/** Slide position (kept in the URL) plus the list of slides already opened. */
export function useReader(total) {
  const [index, setIndex] = useState(() => fromHash(total));
  const [visited, setVisited] = useState(() => new Set([fromHash(total)]));

  const goTo = useCallback(
    (n) => setIndex(Math.min(Math.max(n, 0), total - 1)),
    [total],
  );
  if (!visited.has(index)) setVisited(new Set(visited).add(index));
  useEffect(() => {
    stopSpeaking();
    window.history.replaceState(null, "", `#slide-${index + 1}`);
  }, [index]);

  useEffect(() => {
    const onHash = () => goTo(fromHash(total));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [goTo, total]);

  return { index, visited, goTo };
}

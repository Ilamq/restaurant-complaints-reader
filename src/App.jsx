import { useState } from "react";
import { lesson, slides } from "./data/lesson.js";

function App() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  return (
    <main>
      <h1>{lesson.title}</h1>
      <p>
        {lesson.level} · {lesson.unit}
      </p>

      <h2>{slide.title}</h2>

      <button disabled={index === 0} onClick={() => setIndex(index - 1)}>
        Previous
      </button>
      <span>
        {index + 1} / {slides.length}
      </span>
      <button
        disabled={index === slides.length - 1}
        onClick={() => setIndex(index + 1)}
      >
        Next
      </button>
    </main>
  );
}

export default App;

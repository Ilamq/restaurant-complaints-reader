import { useState } from "react";
import { lesson, slides } from "./data/lesson.js";
import Cover from "./activities/Cover.jsx";
import Objectives from "./activities/Objectives.jsx";
import Discussion from "./activities/Discussion.jsx";

const components = {
  cover: Cover,
  objectives: Objectives,
  discussion: Discussion,
};

function App() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const Slide = components[slide.type];

  return (
    <main>
      <h1>{lesson.title}</h1>
      <p>
        {lesson.level} · {lesson.unit}
      </p>

      <Slide {...slide} />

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

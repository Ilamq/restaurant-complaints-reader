const lesson = {
  title: "Restaurant Complaints",
  level: "A2 Advanced",
  unit: "Unit 4: Common Complaints",
};

function App() {
  return (
    <main>
      <h1>{lesson.title}</h1>
      <p>
        {lesson.level} · {lesson.unit}
      </p>
    </main>
  );
}

export default App;

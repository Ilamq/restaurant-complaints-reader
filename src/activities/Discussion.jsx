function Discussion({ title, questions }) {
  return (
    <>
      <h2>{title}</h2>
      <ol>
        {questions.map((question) => (
          <li key={question}>{question}</li>
        ))}
      </ol>
    </>
  );
}

export default Discussion;
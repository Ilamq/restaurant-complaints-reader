import QuestionList from './QuestionList.jsx';

export default function Quiz({ title, questions, onScore }) {
  return (
    <section>
      <h2 className="spaced">{title}</h2>
      <QuestionList questions={questions} onScore={onScore} />
    </section>
  );
}

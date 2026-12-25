import { QUESTIONS } from '../content/questions.js';

const Questions = () => (
  <section className="questions" id="questions">
    <h2>Before you start</h2>
    <div>
      {QUESTIONS.map(({ question, answer }) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  </section>
);

export default Questions;

import { QUESTIONS } from '../content/questions.js';
import { useIsPhone } from '../hooks/useMediaQuery.js';

const Questions = () => {
  const isPhone = useIsPhone();
  const questions = QUESTIONS.filter(({ computerOnly }) => !(computerOnly && isPhone));

  return (
    <section className="questions" id="questions">
      <h2>Before you start</h2>
      <div>
        {questions.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
};

export default Questions;

import { useQuiz } from "../context/useQuiz";
import QuizBtn from "../quizBtn/QuizBtn";
import Timer from "../timer/Timer";
import "./questions.css";

function Questions() {
  const { state, dispatch } = useQuiz();
  const question = state.questions[state.index];
  const hasAnswered = state.answer !== null;

  return (
    <div className="questions">
      <h3>{question.question}</h3>
      <ul>
        {question.options.map((quiz, index) => (
          <li key={index}>
            <button
              disabled={hasAnswered}
              className={
                hasAnswered
                  ? `${index === state.answer ? "select" : ""} ${
                      index === question.correctOption ? "correct" : "wrong"
                    }  cursor`
                  : ""
              }
              onClick={() => dispatch({ type: "newAnswer", payload: index })}
            >
              {quiz}
            </button>
          </li>
        ))}
      </ul>
      <span className="quiz-footer">
        <Timer />
        {hasAnswered && <QuizBtn />}
      </span>
    </div>
  );
}

export default Questions;

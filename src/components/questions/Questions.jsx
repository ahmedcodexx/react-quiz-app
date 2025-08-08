import QuizBtn from '../quizBtn/QuizBtn'
import Timer from '../timer/Timer'
import './questions.css'

function Questions({ question, dispatch, answer, index, numQuestions, time}) {
  const hasAnswered = answer !== null
  return (
    <div className='questions'>
      <h3>{question.question}</h3>
      <ul>
        {question.options.map((quiz, index) => 
        <li key={index}>
          <button disabled={hasAnswered} className={hasAnswered ? `${index === answer ? 'select' : ''} ${index === question.correctOption ? "correct" : 'wrong'}  cursor` : ''}  onClick={() => dispatch({ type: "newAnswer", payload: index })}>{quiz}</button>
        </li>
        )}
      </ul>
      <span style={{maxWidth:'400px', height: "50px", margin:'10px auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <Timer dispatch={dispatch} time={time} />
      {hasAnswered && <QuizBtn dispatch={dispatch} index={index} numQuestions={numQuestions} />}
      </span>
    </div>
  )
}

export default Questions
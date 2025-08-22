import { useQuiz } from "../context/useQuiz"
import "./startScreen.css"

const StartScreen = () => {
  const {numQuestions, dispatch} = useQuiz()

  return (
    <div className="start-screen">
        <h1>Welcome To React QuiZ</h1>
        <p> <span>{numQuestions}</span> Question to test your React mastery</p>
        <button onClick={()=>dispatch({type: "start" })}>Let's Start</button>
    </div>
  )
}

export default StartScreen
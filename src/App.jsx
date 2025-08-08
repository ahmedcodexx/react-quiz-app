import { useEffect, useReducer } from "react"
import { Header, Main, StartScreen, Error, Questions, FinishQuiz } from './components/filesExport'
import { RingLoader } from "react-spinners"
import Progress from "./components/progress/Progress";
import Timer from "./components/timer/Timer";




const initialState = {
  questions: [],
  status: 'loading',
  error: null,
  index: 0,
  answer: null,
  points: 0,
  time: null,
}
const second = 30;

const reducer = (state, action) => {
  switch (action.type) {
    case "SUCCESS":
      return {
        ...state, questions: action.payload, status: "ready"
      };
    case "FILED":
      return {
        ...state, error: action.error, status: "error", 
      };
    case "start":
      return {
        ...state, status: "active", time: state.questions.length * second
      };
    case "newAnswer":
      {
        const quiz = state.questions[state.index]
        const points = action.payload === quiz.correctOption ? state.points + quiz.points : state.points
        return {
          ...state, answer: action.payload, points: points,
        };
      }
      case "nextQuiz":
        return {
          ...state, index: state.index + 1, answer: null
        };
        case "finishQuiz":
          return {
            ...state, status: 'finish'
          };
          case 'time':
            return {
              ...state, time: state.time - 1, status: state.time === 0 ? 'finish': state.status
            };
    case "restartQuiz":
      return {
        ...initialState, questions: state.questions, status: "ready"
      };
    default:
      throw new Error('Action Unknown')
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const numQuestions = state.questions.length;
  const maxPoints = state.questions.reduce((acc, curr) => acc + curr.points, 0)

  useEffect(function () {
    async function fetchData() {
      try {
        // const res = await fetch("http://localhost:3000/questions");
        const res = await fetch("/data/questions.json");
        const data = await res.json();
        dispatch({ type: "SUCCESS", payload: data.questions })
      }
      catch (error) {
        dispatch({ type: "FILED", error: error })
      }
    }
    fetchData();
  }, [])
  return (
    <>
      <Header />
      <Main>
        {state.status === "loading" && <span style={{ width: '100%', height: '60vh', display: "flex", justifyContent: 'center', alignItems: 'center' }}><RingLoader color="#36BCF7" /></span>}
        {state.status === 'error' && <Error  error={state.error}/>}
        {state.status === 'ready' && <StartScreen numQuestions={numQuestions} dispatch={dispatch} />}
        {state.status === 'active' &&
          <>
            <Progress index={state.index} numQuestions={numQuestions} points={state.points} maxPoints={maxPoints} answer={state.answer}/>
            <Questions question={state.questions[state.index]} dispatch={dispatch} answer={state.answer} index={state.index}  numQuestions={numQuestions} time={state.time}/>
            
          </>
        }
        {state.status === 'finish' && <FinishQuiz points={state.points} maxPoints={maxPoints} dispatch={dispatch} />}
      </Main>
    </>
  )
}

export default App

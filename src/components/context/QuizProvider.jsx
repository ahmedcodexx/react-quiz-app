import { useEffect, useReducer } from "react"
import { QuizContext } from "./useQuiz"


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

const QuizProvider = ({children}) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const numQuestions = state.questions.length;
  const maxPoints = state.questions.reduce((acc, curr) => acc + curr.points, 0);

    useEffect(function () {
    async function fetchData() {
      try {
        const res = await fetch("/data/questions.json");
        const data = await res.json();
        dispatch({ type: "SUCCESS", payload: data.questions })
      }
      catch (error) {
        dispatch({ type: "FILED", error: error })
      }
    }
    fetchData();
  }, []);

  return (
    <QuizContext.Provider value={{state, dispatch, numQuestions, maxPoints}}>{children}</QuizContext.Provider>
  )
}

export default QuizProvider
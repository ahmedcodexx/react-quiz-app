import { useQuiz } from "../context/useQuiz"
import CustomBtn from "../customBtn/CustomBtn"

const QuizBtn = () => {
    const {state, numQuestions} = useQuiz();

    if (state.index < numQuestions - 1) return (<CustomBtn dispatchType={"nextQuiz"} btnName={"Next"}/>)
    if (state.index === numQuestions - 1) return (<CustomBtn dispatchType={"finishQuiz"} btnName={"Finish"}/>)
}

export default QuizBtn
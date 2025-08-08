import CustomBtn from "../customBtn/CustomBtn"

const QuizBtn = ({dispatch, index, numQuestions}) => {
    if (index < numQuestions - 1) return (<CustomBtn dispatch={dispatch} dispatchType={"nextQuiz"} btnName={"Next"}/>)
    if (index === numQuestions - 1) return (<CustomBtn dispatch={dispatch} dispatchType={"finishQuiz"} btnName={"Finish"}/>)
}

export default QuizBtn
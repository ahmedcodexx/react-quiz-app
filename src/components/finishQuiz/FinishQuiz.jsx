import { useQuiz } from "../context/useQuiz";
import CustomBtn from "../customBtn/CustomBtn";

const finishStyle = {
  padding: '200px ',
}
const styleBtn = {
  position: 'relative',
  bottom: '180px',
}

const FinishQuiz = () => {
  const {state, maxPoints} = useQuiz()
  const percentage = (state.points / maxPoints) * 100;

  return (
    <>
      <h2 style={finishStyle}>Your scored <strong style={{ color: '#36BCF7' }}>{state.points}</strong> out of {maxPoints} (<span style={{ color: '#36BCF7' }}>{Math.round(percentage)}%</span>)</h2>
      <span style={styleBtn}><CustomBtn dispatchType={'restartQuiz'} btnName={"Restart Quiz"} /></span>
    </>
  )
}

export default FinishQuiz
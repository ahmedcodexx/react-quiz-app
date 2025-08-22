import { useQuiz } from "../context/useQuiz"

const styleBtn = {
    position: 'relative',
    fontSize: '14px',
}

function CustomBtn({dispatchType, btnName }) {
    const {dispatch} = useQuiz();
    return (
        <><button style={styleBtn} onClick={() => dispatch({ type:`${dispatchType}`})}>{btnName}</button></>
    )
}

export default CustomBtn
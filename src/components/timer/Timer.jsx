import { useEffect } from "react"
import { useQuiz } from "../context/useQuiz";


const Timer = () => {
    const {state, dispatch} = useQuiz();
    const mins = Math.floor(state.time / 60);
    const seconds = Math.floor(state.time % 60);

    useEffect(()=> {
        const id = setInterval(() => {
            dispatch({ type: 'time' })
        }, 1000)
        if(state.time >=0 )return () => clearInterval(id)
    }, [dispatch, state.time])
    return (
        <>
            <h3 style={{color: '#36BCF7', padding:'0'}}>{mins < 10 && "0"}{mins}:{seconds < 10 && "0"}{seconds}</h3>
        </>
    )
}

export default Timer
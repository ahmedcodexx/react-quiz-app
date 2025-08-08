import { useEffect } from "react"


const Timer = ({ dispatch, time }) => {
    const mins = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    useEffect(()=> {
        const id = setInterval(() => {
            dispatch({ type: 'time' })
        }, 1000)
        if(time >=0 )return () => clearInterval(id)
    }, [dispatch, time])
    return (
        <>
            <h3 style={{color: '#36BCF7', padding:'0'}}>{mins < 10 && "0"}{mins}:{seconds < 10 && "0"}{seconds}</h3>
        </>
    )
}

export default Timer
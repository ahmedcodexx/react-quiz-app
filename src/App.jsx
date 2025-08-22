import { Header, Main, StartScreen, Error, Questions, FinishQuiz } from './components/filesExport'
import { RingLoader } from "react-spinners"
import Progress from "./components/progress/Progress";
import { useQuiz } from "./components/context/useQuiz";


function App() {
  const {state} = useQuiz();

  return (
    <>
      <Header />
      <Main>
        {state.status === "loading" && <span style={{ width: '100%', height: '60vh', display: "flex", justifyContent: 'center', alignItems: 'center' }}><RingLoader color="#36BCF7" /></span>}
        {state.status === 'error' && <Error />}
        {state.status === 'ready' && <StartScreen />}
        {state.status === 'active' &&
          <>
            <Progress />
            <Questions />
            
          </>
        }
        {state.status === 'finish' && <FinishQuiz />}
      </Main>
    </>
  )
}

export default App

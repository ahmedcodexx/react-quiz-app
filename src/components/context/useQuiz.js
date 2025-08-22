import { createContext, useContext } from "react";

export const QuizContext = createContext()

function useQuiz() {
    const context = useContext(QuizContext);
    return context;
}

export {useQuiz}
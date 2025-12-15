import { createContext, useReducer } from "react";
import { ThemeReducer, themeValues } from "./ThemeReducer";

const ThemeContext = createContext()

export const ThemeProvider = ({ children }) => {

    let localTheme = JSON.parse(localStorage.getItem('theme'))



    const initialState = {
        theme: localTheme
    }

    const [state, dispatch] = useReducer(ThemeReducer, initialState)


    return (
        <ThemeContext.Provider value={{ ...state, dispatch }}>
            {children}
        </ThemeContext.Provider>
    )
}


export default ThemeContext
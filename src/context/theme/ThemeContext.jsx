import { createContext, useReducer } from "react";
import { ThemeReducer, themeValues } from "./ThemeReducer";

const ThemeContext = createContext({
  theme: themeValues,
  dispatch: () => {}
})

export const ThemeProvider = ({ children }) => {

   let localTheme
try {
  localTheme = JSON.parse(localStorage.getItem('theme'))
} catch {
  localTheme = null
}



const initialState = {
  theme: localTheme || themeValues
}


    const [state, dispatch] = useReducer(ThemeReducer, initialState)


    return (
        <ThemeContext.Provider value={{ ...state, dispatch }}>
            {children}
        </ThemeContext.Provider>
    )
}


export default ThemeContext
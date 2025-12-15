
export let themeValues = {
    modernTheme: {
        font: 'Poppins',
        bgColor: 'bg-slate-800',
        color: 'text-white'
    },
    classicTheme: {
        font: 'Roboto Slab',
        bgColor: 'bg-sky-700'
    },
    neonTheme: {
        font: 'Space Grotesk',
        bgColor: 'bg-lime-400',
        color: 'text-black'
    },
}


export const ThemeReducer = (state, action) => {
    switch (action.type) {

        case "MODERN_THEME":
            return {
                ...state,
                theme: themeValues.modernTheme
            }
        case "CLASSIC_THEME":
            return {
                ...state,
                theme: themeValues.classicTheme
            }
        case "NEON_THEME":
            return {
                ...state,
                theme: themeValues.neonTheme
            }

        default:
            return state
    }
}
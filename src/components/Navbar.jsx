import React, { useContext } from 'react'
import ThemeContext from '../context/theme/ThemeContext'

const Navbar = () => {

    const { theme } = useContext(ThemeContext)

    return (
        <nav className={`${theme?.bgColor || ""} py-2 px-8 bg-[#FAAC68]  border-b-1 border-gray-300`}>
            <h1 className={`${theme.color} font-bold text-xl`}>Github-Finder</h1>
        </nav>

    )
}

export default Navbar

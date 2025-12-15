import React, { useContext } from 'react'
import UsersListGroup from '../components/UsersListGroup'
import ThemeContext from '../context/theme/ThemeContext'
import Form from '../components/Form'

const Home = () => {

    const { theme } = useContext(ThemeContext)


    return (
        <>
            <div className={`min-h-screen ${theme.bgColor} p-8 bg-[#9CC6DB]`}>
                <Form />
                <UsersListGroup />
            </div>
        </>
    )
}

export default Home

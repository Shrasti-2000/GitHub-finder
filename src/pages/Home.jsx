import { useContext } from 'react'
import Form from '../components/Form'
import UsersListGroup from '../components/UsersListGroup'
import ThemeContext from '../context/theme/ThemeContext'

const Home = () => {

    const { theme } = useContext(ThemeContext)


    return (
        <>
          <div
    className={`${theme?.bgColor || 'bg-slate-800'} ${
      theme?.color || 'text-white'
    }`}
  >
                <Form />
                <UsersListGroup />
            </div>
        </>
    )
}

export default Home

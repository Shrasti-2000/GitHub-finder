import { useContext } from 'react'
import ThemeContext from './context/theme/ThemeContext'
import Navbar from './components/Navbar'
import ThemeButton from './components/ThemeButton'
import { GithubProvider } from './context/github/GithubContext'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import UserDetail from './pages/UserDetail'

const App = () => {

  const { theme } = useContext(ThemeContext)

  let customStyle = {
    fontFamily: theme?.font
  }

  return (
    <BrowserRouter>
      <GithubProvider>
        <div style={customStyle}>
          <Navbar />
          <ThemeButton />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/user/:id' element={<UserDetail />} />
          </Routes>
        </div>
      </GithubProvider>
    </BrowserRouter>
  )
}

export default App



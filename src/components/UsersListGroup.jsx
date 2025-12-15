import React, { useContext } from 'react'
import ThemeContext from '../context/theme/ThemeContext'
import UserListItem from './UserListItem'
import GithubContext from '../context/github/GithubContext'

const UsersListGroup = () => {

    const { theme } = useContext(ThemeContext)
    const { users, isLoading } = useContext(GithubContext)

    if (isLoading) {
        return (
            <h1 className="text-gray-600 text-center font-bold my-10">Searching Users...</h1>
        )
    }


    return (
        <div className={`my-6 ${theme.color} bg-[#FCF6D9] rounded-xl grid grid-cols-1 md:grid-cols-3 gap-3`}>
            {
                users.map(user => <UserListItem key={user.id} user={user} />)
            }
        </div>
    )
}

export default UsersListGroup

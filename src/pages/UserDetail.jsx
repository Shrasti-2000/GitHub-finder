import React, { useContext, useEffect } from 'react'
import ThemeContext from '../context/theme/ThemeContext'
import { useParams } from 'react-router-dom'
import { fetchUser } from '../context/github/GithubService'
import GithubContext from '../context/github/GithubContext'

const UserDetail = () => {
    const { theme } = useContext(ThemeContext)
    const { dispatch, isLoading, user } = useContext(GithubContext)

    const { id } = useParams()

    const getUser = async (id) => {
        dispatch({ type: "LOADING_SCREEN" })
        const data = await fetchUser(id)
        dispatch({ type: "GET_USER", payload: data })
    }



    useEffect(() => {
        getUser(id)
    }, [id])

    return (
        <>
            <div className={`min-h-screen ${theme.bgColor} ${theme.color} p-8`}>
                <div className="border border gray-400 rounded-md p-8 flex flex-wrap items-center space-x-5">
                    <img className='h-48 rounded-full' src={user?.avatar_url} alt="" />
                    <div className="">
                        <h1 className='text-2xl font-bold my-2'>{user?.name}</h1>
                        <h1 className='text-xl font-bold my-2'>{user?.login}</h1>
                        <h1>{user?.bio}</h1>
                    </div>
                    <div className='w-full flex items-center justify-between my-10'>
                        <h1>Followers : {user?.followers}</h1>
                        <h1>Following : {user?.following}</h1>
                        <h1>Repos : {user?.public_repos}</h1>
                    </div>
                </div>
            </div>
        </>
    )
}

export default UserDetail

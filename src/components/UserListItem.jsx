import React from 'react'
import { Link } from 'react-router-dom'

const UserListItem = ({ user }) => {
    return (
        <div className='my-2 border border-gray-500 rounded-lg shadow-2xl p-4 flex justify-center items-center flex-wrap'>
            <img className='h-32 rounded-full' src={user?.avatar_url} alt="" />
            <div className='w-full text-center'>
                <p className='text-gray-600 text-sm'>#id : {user?.id}</p>
                <h1 className='text-xl font-bold my-2'>{user.login}</h1>
                <Link to={`/user/${user?.login}`} className='bg-blue-600 w-full rounded-lg p-2 text-white font-semibold cursor-pointer hover:bg-blue-700 text-sm mt-4'>View Profile</Link>
            </div>
        </div>
    )
}

export default UserListItem

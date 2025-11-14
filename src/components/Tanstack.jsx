import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React, { useState } from 'react'

const Tanstack = () => {
    const [userName, setUserName] = useState('')

    const getUserAge = async (user) => {
        const res = await axios.get(`https://api.agify.io?name=${user}`)
        return res.data.age
    }
    const { data: userAge, isLoading, isError, refetch } = useQuery({
        queryKey: ['users'],
        queryFn: () => getUserAge(userName)
    })
    if (isLoading) {
        return <p>loading...</p>
    }
    if (isError) {
        return <p>Error occured while loading page</p>
    }


    return (
        <>
            <div className="">
                <input type="text" onChange={(e) => setUserName(e.target.value)} />

                <button onClick={refetch}>enter</button>
            </div>



        </>
    )
}

export default Tanstack
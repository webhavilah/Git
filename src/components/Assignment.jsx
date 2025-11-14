import React from 'react'
import axios from 'axios'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'


const Assignment = () => {
    const [users, setUsers] = useState('')

    const handleUserData = async (users) =>{
        const res = await axios.get(`https://randomuser.me/api/?results=${users}`);
        console.log(res.data)
        return (res.data.results);
    }

    const {data: userData, isLoading, isError} = useQuery({
        queryKey :['users'],
        queryFn : ()=> handleUserData(users)
    })

    if(isLoading){
        return <p>loading...</p>
    }
    if(isError){
        return <p style={{color : "red"}}>Error occured while loading page</p>
    }

  return (
    <>
        <div>  
            <h1>Random Users</h1>
                <div>
                    <input type="text" placeholder="Enter a name" onChange={(e) => setUsers(e.target.value)}/>
                    <button type="submit" onClick={()=>handleUserData(users)}>Search</button>
                </div>
        </div>

        <div>
            {
              userData &&  userData.map((user, idx)=>{
                    return(
                        <div key={idx}>
                            <img src={user.picture.large} alt="" />
                            <p>{user.name.title} {user.name.first} {user.name.last}</p>
                        </div>
                    )

                    
                })
            }
        </div>

        <div>
            <input type="text" placeholder='Enter name'/>
        </div>

    </>
  )
}

export default Assignment
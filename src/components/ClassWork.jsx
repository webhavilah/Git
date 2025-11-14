import React from 'react'
import axios from 'axios'
import { useQuery } from '@tanstack/react-query'


const ClassWork = () => {
    const fetchCatFact = async() =>{
        const res = await axios.get('https://catfact.ninja/fact')
        return res.data.fact;
    }
    const {data: fact, isLoading, isError, refetch} =useQuery({
        queryKey: ['fact'],
        queryFn: ()=> fetchCatFact()
    })
    if(isLoading){
        return <p>loading...</p>
    }
    if(isError){
        return <p>Ooops! check your internet connection</p>
    }
  return (
    <>
        <button onClick={refetch}>click</button>
            {fact}
        
    </>
  )
}

export default ClassWork
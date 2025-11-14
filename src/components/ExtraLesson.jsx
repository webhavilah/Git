import React from 'react'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

const ExtraLesson = () => {
    const fetchCatFact = async() =>{
        const res = await axios.get('https://catfact.ninja/fact')
        return res.data.fact 
    }
    const {data : fact, isLoading, isError, refetch } = useQuery({
        queryKey : ['fact'],
        queryFn : ()=>fetchCatFact()
    })
    if(isLoading){
        return <p>loading...</p>
    }
    if(isError){
        return <p>Ooops! check your internet connection</p>
    }
  return (
    <>
        <div>
             <button onClick={refetch}>Click</button> 
             <p>{fact}</p>
        </div>
    </>
  )
}

export default ExtraLesson
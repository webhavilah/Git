import axios from 'axios';
import React, { useEffect, useState } from 'react'

const LoadingState = () => {
    const [facts, setFact] = useState ([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false)

    const fetchCatFacts = async () =>{
        try {
                setLoading(true);
                const response = await axios.get('https://catfact.ninja/facts');
                setFact(response.data.data);
                setLoading(false)
            } 
        catch (error) {
            setError(true)
            setLoading(false)
        }
    }
    // console.log(facts)
        useEffect(()=>{
            fetchCatFacts();
        },[])
  return (
    <>
        <div>
            {
                error && (
                    <p style={{color : "red"}}>Error loading from endpoint...</p>
                )
            }
            {loading ? (
                <p>loading...</p>
            ) :(
                <div>
                    {
                        facts.map((fact, id)=>{
                            return(
                                <div key={id}>
                                    <p>{fact.fact}</p>
                                </div>
                            )
                        })
                    }
                </div>
            )
            }
        </div>
    </>
  )
}

export default LoadingState
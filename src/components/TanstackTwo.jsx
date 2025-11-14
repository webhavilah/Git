import axios, { formToJSON } from "axios"
import { useQueries } from "@tanstack/react-query"
import { useState } from "react";

const TanstackTwo = () => {
    const [name, setName] = useState('');
    const [nameTwo, setNameTwo] = useState('');

    const handleUserGender = (name) => {
        const res = axios.get(`https://api.genderize.io?name=${name}`)
        return res.data.gender;
    }

    const handleNationality = (name) => {
        const res = axios.get(`https://api.nationalize.io?name=${name}`)
        return (res.data.country[0]);
    }
  
    const results = useQueries ({
        queries : [
            {
                queryKey:['gender'],
                queryFn: ()=> handleUserGender(name)
            },
            {
                queryKey: ['nationality'],
                queryFn: ()=> handleNationality(nameTwo)
            }
        ]
    })

    console.log(results)

    const [genderQuery, nationalityQuery] = results
  return (
    <>
    <h1>Genderize</h1>
        <div>
            <input type="text" placeholder="Enter a name" onChange={(e) => setName(e.target.value)}/>
            <button onClick={genderQuery.refetch} type="submit">Search</button>
        </div>      
{
    genderQuery.data && <h1>{name} is a {genderQuery.data}</h1>
}
        <h1>Nationalise</h1>
        <div>
            <input type="text" placeholder="Enter a name" onChange={(e) => setNameTwo(e.target.value)}/>
            <button onClick={nationalityQuery.refetch} type="submit">Search</button>
        </div>
    </>
  )
}
export default TanstackTwo
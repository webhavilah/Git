import React, { useState } from 'react'
import localData from '../consumables/birthDay'

const BirthdayTwo = () => {
    const [men, setMen] = useState(localData)

    const clearAll = () => { 
        setMen([])
    }
    const refetch = () => {
        setMen(localData)
    }
    const remove = (id) =>{
        const response = men.filter((man)=> man.id !== id)
        setMen(response)
    }
  return (
    <>
        {
            men.map((man, id)=>{
                return(
                    <div key={id}>
                        <img src={man.imgUrl} alt={`${man.name}'s name `} style={{ width: "200px" }} />
                        <h2>{man.name}</h2>
                        <p>Age: {man.age}</p>
                        <button onClick={()=> remove(man.id )}>remove</button>
                    </div>                    
                )
            })
        }

        <div>
            <button onClick={clearAll}>
                Clear All
            </button>
            <button onClick={refetch}>
                Fetch All
            </button>
        </div>
    </>
  )
}

export default BirthdayTwo
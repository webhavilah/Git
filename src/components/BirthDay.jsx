import React, { useState } from 'react'
import data from '../consumables/birthDay'
const BirthDay = () => {
    const [people, setPeople] = useState(data)
    console.log(data)

    const clearAll = () => {
        setPeople([])
        // const hideButton = document.getElementsByClassName("close")[0]
        // console.log(hideButton) 
    }     
    // if(clearAll){
        // hideButton = false
    // }
    const refetch = () => {
        setPeople(data)
    }
    const remove = (id) =>{
        const response = people.filter((person)=> person.id !== id)
        setPeople(response)
    }
    return (
        <>
            <div>
                {
                    people.map((person, idx) => {
                        return (
                            <div key={idx}>
                                <img src={person.imgUrl} alt={person.name + "'s image"} style={{ width: "200px" }} />
                                <h2>{person.name}</h2>
                                <p> {person.age}</p> 
                                <button style={{backgroundColor: "#d13131", borderRadius: "5px", padding: "5px 10px", border: "none", color: "white", fontSize: "10px", fontWeight: "bold"}} onClick={()=> remove(person.id)}>
                                    Remove
                                </button>
                            </div>
                        )
                    })
                }

                <div style={{marginTop: "25px"}}>
                    <button style={{ backgroundColor: "#f85454", borderRadius: "5px", padding: "8px 20px", border: "none", color: "white", fontSize: "12px", fontWeight: "bold", marginRight: "10px" }} onClick={clearAll} > 
                        Clear All
                    </button>

                    <button className='close' style={{ backgroundColor: "#4dabf7", borderRadius: "5px", padding: "8px 20px", border: "none", color: "white", fontSize: "12px", fontWeight: "bold" }} onClick={refetch} >
                        Fetch All
                    </button>   
                </div>

            </div>

        </>
    )
}

export default BirthDay
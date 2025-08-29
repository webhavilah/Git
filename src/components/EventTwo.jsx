import React from 'react'

const EventTwo = () => {
    const handleClick = (data)=>{
        alert (data)
    }
  return (
    <>
        <h2>My favourite footballer is Ronaldo</h2>
        <button onClick={()=>handleClick("suiii")} >Click</button>
    </>
  )
}

export default EventTwo
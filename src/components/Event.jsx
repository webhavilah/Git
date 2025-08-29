import React from 'react'

export const Event = () => {
    const handleClick = ()=>{
        alert("button has been clicked")
    }
  return (
    <>
        <div>
            <h1>This is a button that displays an alert</h1>
            <button className='Alert-button' onClick={handleClick}>Alert</button>
        </div>
    </>
  )
}

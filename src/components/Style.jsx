import "../css/style.css"
import React from 'react'

const Style = () => {
    const myStyle = {
        color: "white",
        fontSize: "20px",
        background: "linear-gradient(to right top, rgb(0, 0, 255), rgb(100, 100, 255))",
        padding: "50px"
    }
  return (
    
    <>

        <div>
            <h1 style={{background: "linear-gradient(to right top, rgb(0, 0, 255), rgb(100, 100, 255))", padding: "50px", color: "white"}}>My name is HAVILAH</h1>

            <p style={myStyle}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit, tempora?</p>
        </div>

        <div className='main'>
            <div className="first-child">
                1st Block
            </div>
            <div className="second-child">
                2nd Block
            </div>
        </div>
    </>



  )
}

export default Style
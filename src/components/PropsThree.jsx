import React from 'react'

const PropsThree = (props) => {
    const {name, address, school} = props
    // const {age, number} = props
  return (
    <div style={{backgroundColor:"purple"}}>
        <h3> My name is {name}, i live in {address}</h3>
        <p>I attend {school}</p>

        {/* <h3> I am {age} years old and my number is {number} </h3> */}
    </div>
  )
}

export default PropsThree
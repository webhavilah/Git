import React from 'react'
import PropsThree from './PropsThree'

const PropsTwo = (props) => {
    const {name, number, age,} = props
  return (

    <>

    <div style={{backgroundColor:"orange"}}>

        <h1 style={{fontStyle:"italic"}}> my name is {name}, my number is {number} and i am {age} years old </h1>

        

        <PropsThree address="lagos" name="Joy" school="Premier Fountain"/>
    </div>
    </>
  )

}

export default PropsTwo
import React from 'react'
import PropsTwo from './PropsTwo'

const Props = (props) => {

  return (

    <div style={{ backgroundColor: "dodgerblue" }}>
      <div>my name is {props.name} and i am {props.age} years old</div>

      {/* <div>my email is {props.email} and  my number is {props.number}</div> */}


      <PropsTwo name="havilah" number="09122193201" age="13" school="Premier Fountain" />

    </div>



  )
}

export default Props
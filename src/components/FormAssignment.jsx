import React from 'react'
const FormAssignment = () => {

    const object = {
        one : "bolu",
        two : "adeboye",
        three : "david",
        four : "mamud",
        five : "divine",
        six : "micheal",
    }

    const one =  object.one;
    const two =  object.two;
    const three =  object.three;
    const four=  object.four;
    const five =  object.five;
    const six =  object.six;

    const groupOne = {one, two}
    
    const groupTwo = {three, four}

    const groupThree = {five, six}

    const payload = {groupOne, groupTwo, groupThree}
    console.log(payload)

  return (
    <>
        
    </>
  )
}

export default FormAssignment
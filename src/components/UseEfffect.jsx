import React, { useEffect, useState } from 'react'

const UseEfffect = () => {
    const [count, setCount] = useState(0) 

    const [timer, setTimer] = useState(new Date())
    const [countdown, setCountdown] = useState(10)
    // const [minute, setMinute] = useState(0)
    // const [seconds, setSeconds] = useState(0)


    useEffect(()=>{
        const interval = setInterval(()=>{
          setTimer(new Date)
        }, 1000);
        
        return()=> clearInterval (interval)
        
    }, [])

    // Assignment One

      // useEffect(()=>{
      //   const timeout = setTimeout(()=>{
      //     alert("hello world")
      //   }, 5000);
      //     return()=> clearTimeout (timeout)
      // }, [])


      // Assignment Two
      useEffect(()=>{
        const interval = setInterval(()=>{
          setCountdown((prev) => {
            if (prev > 0){
              return prev - 1
            }
            else{
              clearInterval(interval);
              return 0
            }
          })
        }, 1000);

        return ()=> clearInterval (interval) //clean-up function

    }, [])


  return (
    <>
        <p>{count} counts</p>

        <p>{countdown}</p>
        <p>{timer.toISOString()}</p>



    </>
  )
}

export default UseEfffect
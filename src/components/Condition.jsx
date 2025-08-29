import React from 'react'
import { Event } from './Event'
import EventTwo from './EventTwo'

export const Condition = () => {
    
    const name = "david"
  return (
    <>
        {
            name === "david" && <Event/>
        }

       
    </>
  )
}

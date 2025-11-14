import React from 'react'
import image from '../images/img1.jpg'

const About = () => {
  return (
    <div>
         <section className='bg-blue-400 h-[100vh] flex justify-center items-center space-x-20'> 
          <img className='border border-blue-500' src={image} alt="" />
          <div className="text-center">
            <h2 className='text-5xl font-semibold '>Web development</h2>
            <p className='max-w-xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum, quos soluta nam repellendus reprehenderit laborum excepturi est ullam eos voluptas nesciunt odit assumenda laboriosam repellat dicta non suscipit atque totam? Ipsa architecto fugiat laborum ullam corrupti, omnis illum sit iure?</p>
          </div>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam nobis eveniet saepe iste beatae minima.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam nobis eveniet saepe iste beatae minima.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam nobis eveniet saepe iste beatae minima.</p>  
          
      </section>
    </div>
  )
}

export default About
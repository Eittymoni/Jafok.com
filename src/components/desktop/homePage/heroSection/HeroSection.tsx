
import React from 'react'

const HeroSection : React.FC = () => {
  return (
    <div className='Hero-bg py-10 bg-primary/16 rounded-lg'>
        <div className="container mx-auto ">
          <div className=" py-20 flex justify-center items-center font-belanosima">
             <h1 className="text-6xl  text-white ">
            <span className='text-secondary'>Wander</span> Freely
            <br />
             Explore <span className="text-secondary">Endlessly</span>
          </h1>
          </div>
        </div> 
    </div>
  )
}

export default HeroSection

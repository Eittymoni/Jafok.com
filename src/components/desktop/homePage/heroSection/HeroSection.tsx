
import React from 'react'

const HeroSection: React.FC = () => {
  return (
    <div className='Hero-bg py-10 bg-primary/16 rounded-lg container mx-auto mt-5'>
      <div className="container mx-auto ">
        <div className="py-20 flex flex-col justify-center items-center font-semibold space-y-4">
          <h1 className="text-6xl text-white">
            <span className='text-secondary'>Wander</span> Freely
          </h1>
          <h1 className="text-6xl  text-white">Explore <span className="text-secondary">Endlessly</span></h1>
        </div>
      </div>
    </div>
  )
}

export default HeroSection

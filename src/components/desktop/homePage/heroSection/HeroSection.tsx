
import React from 'react'

const HeroSection: React.FC = () => {
  return (
    // <div className='Hero-bg py-10 bg-primary/16 rounded-3xl mx-10 mt-5'>
    //   <div className="container mx-auto ">
    //     <div className="py-20 flex flex-col justify-center items-center font-semibold space-y-4">
    //       <h1 className="text-6xl text-white">
    //         <span className='text-secondary'>Wander</span> Freely
    //       </h1>
    //       <h1 className="text-6xl  text-white">Explore <span className="text-secondary">Endlessly</span></h1>
    //     </div>
    //   </div>
    // </div>

    <div className='mx-10 mt-5'>
      <div className="relative w-full h-[320px] rounded-3xl overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
          src="https://res.cloudinary.com/dahsxrq4l/video/upload/v1758715571/7668_Waves_Wave_1920x1080_1_wbiu85.mp4"
        />
        <div className="absolute inset-0 bg-black/85 flex flex-col items-center justify-center text-white">
          <h1 className="text-4xl font-semibold">Explore the World with <span className='font-bold'>Jafok</span></h1>
          <p className='text-sm w-1/3 text-center mt-5'>Discover new destinations and create unforgettable memories. From flights to hotels and experiences, everything is just a click away.</p>
        </div>
      </div>
    </div>
  )
}

export default HeroSection

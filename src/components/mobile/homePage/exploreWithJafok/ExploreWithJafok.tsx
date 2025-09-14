import ExploreCarousel from '@/components/desktop/homePage/explore/exploreCarosal/ExploreCarosal'
import Button from '@/components/ui/button/Button'
import Image from 'next/image'
import React from 'react'

const ExploreWithJafok :React.FC = () => {
  return (
        <div className="relative pt-5 px-2 z-20 bg-linear-to-b from-white to-primary">
      <div className="explore-bg">
        <div className="flex justify-center items-center w-xs mx-auto">
          <Image src="/ExploreWithJafok.svg" alt="Explore with Jafok" 
          width={200}
          height={38}
          />
        </div>
      </div>

      {/* Explore Carousel */}
      <div className=" absolute w-full top-30 px-4">
       <ExploreCarousel/>
      </div>

      {/* Content */}
      <div className="pt-[350px] pb-10 px-10 relative z-10">
        <h2 className= "text-white font-montserrat">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ducimus
          reprehenderit sunt dolorum in minima .
        </h2>

        <div className="flex justify-center items-center pt-4">
          <Button className="px-10 py-2 text-black bg-white">More</Button>
        </div>

        <div className="flex justify-center items-center absolute -bottom-5 left-0 right-0">
          <Image src="/Flights.svg" alt="Flight Icon" height={40} width={40}/>
        </div>
      </div>
    </div>
  )
}

export default ExploreWithJafok


import Image from 'next/image';
import React from 'react';
import PopularDestinationCarousel from './popularDestinationCarousel/PopularDestinationCarousel';

const PopularDestination: React.FC = () => {
  return (
    <div className='py-10 relative bg-gradient-to-b from-white to-primary  '>
      <div className=" flex justify-center items-center ">
        <Image src="/PopularDestination.svg" alt="Popular Destination" width={600} height={95} />
      </div>
      <div className=" ">
      
        <div className="container mx-auto">
          <PopularDestinationCarousel />
        </div>
      </div>

    </div>
  );
}

export default PopularDestination;

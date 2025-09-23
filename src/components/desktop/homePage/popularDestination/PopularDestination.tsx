import Image from 'next/image';
import React from 'react';
import PopularDestinationCarousel from './popularDestinationCarousel/PopularDestinationCarousel';
import Button from '@/components/ui/button/Button';

const PopularDestination: React.FC = () => {
  return (
    <div className='py-36 relative bg-gradient-to-b from-white to-primary'>
      <div className=" flex justify-center items-center ">
        <Image
          src="/PopularDestination.svg"
          alt="Popular Destination"
          draggable={false}
          width={600}
          height={95}
          className="w-60 md:w-[600px] md:h-[95px] h-[45px]"
        />

      </div>
      <div className="">

        <div className="container mx-auto px-4">
          <PopularDestinationCarousel />

          <div className="flex justify-center items-center md:hidden ">
            <Button className='px-10 py-2 text-black bg-white'>See More</Button>
          </div>
        </div>

      </div>

    </div>
  );
}

export default PopularDestination;

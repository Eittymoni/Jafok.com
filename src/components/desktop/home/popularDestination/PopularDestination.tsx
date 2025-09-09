import Image from 'next/image';
import React from 'react';
import PopularDestinationCarousel, { PopularDestinationCarouselItem } from './popularDestinationCarousel/PopularDestinationCarousel';
import SubscribeNewsletters from '@/components/layout/desktop/shared/footer/subscribeNewsletters/SubscribeNewsletters';

const destinations: PopularDestinationCarouselItem[] = [
  { id: 1, name: 'NEW YORK',image:'/destination3.svg' },
  { id: 2, name: 'PARIS', image: '/destination1.svg' },
  { id: 3, name: 'TOKYO', image: '/destination2.svg' },
  { id: 4, name: 'LONDON',image: '/destination3.svg' },
  { id: 5, name: 'DUBAI', image: '/destination2.svg' },
];

const PopularDestination : React.FC = () => {
  return (
    <div className='py-10 relative pb-25 bg-gradient-to-b from-white via-white to-primary '>
        <div className="container mx-auto">
        <div className=" flex justify-center items-center">
            <Image src="/PopularDestination.svg" alt="Popular Destination" width={600} height={95} />
        </div>
<div className="">
    <PopularDestinationCarousel items={destinations} />
</div>

        </div>
        <div className="absolute w-full z-10  transform -translate-y-1/2 -bottom-[10rem] md:-bottom-[10rem]">
          <SubscribeNewsletters />
        </div>
    </div>
  );
}

export default PopularDestination;

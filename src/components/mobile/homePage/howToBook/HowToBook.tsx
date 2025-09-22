
import Image from 'next/image';
import React from 'react';
import { FaPlay } from 'react-icons/fa';

export interface HowToCardData {
  title: string;
  imageUrl: string;
}

export const howToCards: HowToCardData[] = [
  {
    title: 'How To Book Flight',
        imageUrl: '/flight2.svg',
  },
  {
    title: 'How To Book Hotel',
        imageUrl: '/flight2.svg',
  },
  {
    title: 'How To Check Bookings',
         imageUrl: '/flight2.svg',
  },
];

const HowToBook = () => {
  return (
 
        <div className="flex gap-2 justify-center py-10 px-2 ">
      {howToCards.map((card, index) => (
        <div
          key={index}
          className="flex items-center gap-1 border border-primary rounded-xl shadow hover:shadow-md transition-all bg-white"
        >
          <div className="relative w-16 h-16 min-w-[64px]">
            <Image
              src={card.imageUrl}
              alt={card.title}
              height={45}
              width={45}
              className="w-full h-full rounded-lg object-cover"
            />
            <FaPlay
              size={12}
              className="absolute bottom-2 left-1 text-yellow-500 bg-white rounded-full p-[2px]"
            />
          </div>
          {/* Apply Poppins font here */}
          <div className="text-xs font-semibold text-gray-800">
            {card.title}
          </div>
        </div>
      ))}
    </div>
   
  );
}

export default HowToBook;

'use client';

import React, { useState } from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import { FaArrowUp, FaHeart, FaRegHeart } from 'react-icons/fa';
import { IoIosStar } from 'react-icons/io';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Button from '@/components/ui/button/Button';
import { BiChevronLeft, BiChevronRight } from 'react-icons/bi';
import { resorts } from './topHotel.data';




function Arrow({
  onClick,
  dir = 'prev',
}: {
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  dir?: 'prev' | 'next';
}) {
  const Icon = dir === 'prev' ? BiChevronLeft : BiChevronRight;
  return (
    <Button
      aria-label={dir === 'prev' ? 'Previous' : 'Next'}
      onClick={onClick}
      className={`absolute top-1/2 -translate-y-1/2 z-20 
        ${dir === 'prev' ? 'left-1' : 'right-1'}
        bg-white hover:bg-gray-100 shadow-md rounded-full p-2
        border border-gray-200`}
    >
      <Icon className="h-5 w-5" />
    </Button>
  );
}

const TopHotel:React.FC = () => {
  const settings: import('react-slick').Settings = {
    dots: false,
    infinite: true,
    speed: 450,
    slidesToShow: 2,
    slidesToScroll: 1,
    swipeToSlide: true,
    arrows: true,
    prevArrow: <Arrow dir="prev" />,
    nextArrow: <Arrow dir="next" />,
    responsive: [
    
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };


  return (
    <div className="py-10 bg-[#F3F3F3] rounded-lg px-2">
      <h2 className="text-center text-2xl text-secondary font-montserrat">
        <span className="text-primary font-bold">Hotel</span> Top Picks
      </h2>

      <div className="pt-5 relative">
        <Slider {...settings}>
          {resorts.map((resort) => (
            <div key={resort.id} className="px-2 pb-5 gap-2 ">
              <ResortCard resort={resort} />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

function ResortCard({ resort }: { resort: any }) {
  const [isFavorite, setIsFavorite] = useState(resort.isFavorite || false);

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 relative">
      <div className="relative h-40 w-full">
        <Image
          src={resort.image}
          alt={resort.name}
          fill
          className="object-cover rounded-xl"
        />
        <div
          className="absolute bottom-1 right-2 cursor-pointer text-xl text-white drop-shadow"
          onClick={() => setIsFavorite(!isFavorite)}
        >
          {isFavorite ? <FaHeart className="text-red-600" /> : <FaRegHeart />}
        </div>
        <div className="absolute top-0 left-0 bg-blue-900 text-white text-xs font-semibold px-2 py-1 rounded-tl-xl rounded-br-xl">
          {resort.name}
        </div>
      </div>

      <div className="p-4">
        <p className="text-sm text-gray-700 mb-1">{resort.address}</p>

        <div className="flex items-center space-x-1 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={`text-yellow-400 ${
                i < resort.rating ? 'opacity-100' : 'opacity-30'
              }`}
            >
              <IoIosStar />
            </span>
          ))}
          <span className="text-sm text-gray-500">({resort.reviews})</span>
        </div>

        <div className="mb-2">
          <h3 className="line-through text-gray-400 text-sm mr-2">
            {resort.originalPrice} BDT
          </h3>
          <span className="text-red-600 font-bold text-lg">
            {resort.discountedPrice} BDT
          </span>
          <span className="text-sm text-gray-600"> /Night</span>
        </div>
      </div>

      {/*  Button*/}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-50">
        <Button className='bg-[#FFBA00] text-black px-2 py-1 rounded-md text-[10px] font-semibold flex items-center gap-1 hover:bg-yellow-500 transition'>
          <FaArrowUp className="rotate-45" />
          Book Now
        </Button>
      </div>
    </div>
  );
}

export default TopHotel;

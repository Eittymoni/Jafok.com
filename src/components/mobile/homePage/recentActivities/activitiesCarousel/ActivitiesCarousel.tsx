'use client';

import React, { useState, useRef } from 'react';
import Slider from 'react-slick';
import { FaArrowUp } from 'react-icons/fa';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import Image from 'next/image';
import Button from '@/components/ui/button/Button';

const cards = [
  {
    id: 1,
    image:
      '/nature-2.jpg',
    title: 'Get Complimentary Hotel Stay with Flight Booking.',
    description: 'Stopover opportunity in Paris with Turkish Airlines',
  },
  {
    id: 2,
    image:
   '/nature-3.jpg',
    title: 'Get Complimentary Hotel Stay with Flight Booking.',
    description: 'Stopover opportunity in Paris with Turkish Airlines',
  },
  {
    id: 3,
    image:
       '/nature-4.jpg',
    title: 'Get Complimentary Hotel Stay with Flight Booking.',
    description: 'Stopover opportunity in Paris with Turkish Airlines',
  },
];

const ActivitiesCarousel: React.FC = () => {
  const [sliderState, setSliderState] = useState({
    activeSlide: 0,
    clicked: false
  });
  const sliderRef = useRef<Slider>(null);

  const PrevArrow = ({ onClick }: { onClick?: () => void }) => {
    const showArrow = sliderState.clicked || sliderState.activeSlide > 0;
    
    return (
      <div
        onClick={() => {
          onClick?.();
          setSliderState(prev => ({...prev, clicked: true}));
        }}
        className={`absolute z-10 left-3 top-1/2 -translate-y-1/2 border border-white text-white p-2 rounded-full shadow transition-opacity duration-300 ${
          showArrow ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <IoIosArrowBack size={14} />
      </div>
    );
  };

  const NextArrow = ({ onClick }: { onClick?: () => void }) => {
    return (
      <div
        onClick={() => {
          onClick?.();
          setSliderState(prev => ({...prev, clicked: true}));
        }}
        className="absolute z-10 right-3 top-1/2 -translate-y-1/2 border border-white text-white p-2 rounded-full shadow"
      >
        <IoIosArrowForward size={14} />
      </div>
    );
  };

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 2, 
    slidesToScroll: 1,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    beforeChange: (current: number, next: number) => {
      setSliderState(prev => ({...prev, activeSlide: next}));
    },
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
    <div className=" relative">
      <Slider ref={sliderRef} {...settings}>
        {cards.map((card) => (
          <div key={card.id} className="px-2 relative pb-2">
            <div className="bg-white rounded-lg border border-primary h-full">
              
              {/* Image section */}
              <div className="relative h-32 w-full rounded-t-lg overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover brightness-75"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 flex items-center justify-center px-2 bg-black/50 ">
                  <h2 className="text-base text-white leading-[123%] tracking-[-0.04em] bg-black/50 p-1 rounded-md text-center">
                    Get <span className="font-bold">Complimentary Hotel Stay</span> with Flight Booking.
                  </h2>
                </div>
              </div>

              <div className="pt-4 px-4 pb-6">
                <p className="text-sm text-secondary tracking-[-0.04em]">
                  Stopover opportunity in <span className="font-bold">Paris</span> with{' '}
                  <span className="font-bold">Turkish Airlines</span>
                </p>
              </div>
            </div>
            
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-50">
              <Button className='px-2 py-1 flex bg-[#FFBA00] gap-1 rounded-md text-[10px]'>
                <FaArrowUp className="rotate-45" />
                Learn More
              </Button>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ActivitiesCarousel;

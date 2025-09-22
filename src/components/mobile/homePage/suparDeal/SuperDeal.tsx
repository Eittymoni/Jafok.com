'use client';
import React, { useRef, useState } from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { FaAnglesDown } from 'react-icons/fa6';
import Button from '@/components/ui/button/Button';

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

const slides: Slide[] = [
  {
    id: 1,
    title: 'SUPER DEALS',
    subtitle: 'Qatar Air',
    image:'/flight1.svg',
  },
  {
    id: 2,
    title: 'SUPER DEALS',
    subtitle: 'Emirates',
    image:'/flight2.svg',
  },
  {
    id: 3,
    title: 'SUPER DEALS',
    subtitle: 'Turkish Airlines',
    image:'/flight3.svg',
  },
  {
    id: 4,
    title: 'SUPER DEALS',
    subtitle: 'Lufthansa',
    image:'/flight4.svg',
  },
];

const SuperDeal:React.FC = () => {
  const sliderRef = useRef<Slider | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    beforeChange: (_: number, next: number) => setCurrentSlide(next),
  };

  const nextSlideIndex = currentSlide === slides.length - 1 ? 0 : currentSlide + 1;

  return (
    <div className="relative w-full  ">
      {/* Full background - Next slide image */}
      <div className="absolute inset-0  top-0 -z-10">
        <Image
          src={slides[nextSlideIndex].image}
          alt="Background - Next slide"
          fill
          className="object-cover grayscale"
        />
        {/* <div className="absolute inset-0 bg-black/70" /> */}
      </div>

     

      {/* Centered foreground slider */}
      <div className="relative z-10 w-full flex justify-center">
        <div className="w-full max-w-sm px-6">
          <Slider {...settings} ref={sliderRef}>
            {slides.map((slide) => (
              <div key={slide.id}>
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-2xl">
                  <Image
                    src={slide.image}
                    alt={`${slide.title} - ${slide.subtitle}`}
                    fill
                    className="object-cover"
                  />

                  {/* Gradient overlay */}
                  {/* <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" /> */}

                  {/* Text overlay */}
                  <div className="absolute inset-0 text-center pt-10 text-white px-4">
                    <h1 className="text-xl font-extrabold ">
                      {slide.title}
                    </h1>
                    <h2 className="text-xl font-extrabold  text-secondary">
                      {slide.subtitle}
                    </h2>
                    <div className=" flex flex-col justify-center items-center mt-50 ">
                      <Button className='bg-primary text-white px-2 py-1 rounded-md text-base flex items-center gap-1 hover:bg-primary/10 transition' >
                       See More
                       <FaAnglesDown />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default SuperDeal;

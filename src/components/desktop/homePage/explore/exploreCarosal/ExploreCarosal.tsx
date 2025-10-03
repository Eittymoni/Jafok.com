"use client";
import React, { useState, useRef } from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Slide } from './ExploreCarousel.interface';

// Slide data
const slides: Slide[] = [
  {
    id: 1,
    title: "PARIS",
    subtitle: "JAFOK",
    image: "/paris.jpg",
    number: "01"
  },
  {
    id: 2,
    title: "London",
    subtitle: "JAFOK",
    image: "/paris.jpg",
    number: "02"
  },
  {
    id: 3,
    title: "PARIS",
    subtitle: "JAFOK",
    image: "/paris.jpg",
    number: "03"
  },
  {
    id: 4,
    title: "USA",
    subtitle: "JAFOK",
    image: "/paris.jpg",
    number: "04"
  }
];

const ExploreCarousel: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef<Slider>(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    arrows: false,
    beforeChange: (current: number, next: number) => {
      setCurrentSlide(next);
    }
  };

  const nextSlideIndex = currentSlide === slides.length - 1 ? 0 : currentSlide + 1;

  return (
    <div className="relative w-full">
      {/* Background next slide */}
      <div className="absolute inset-0 md:h-[300px] h-[350px] md:top-16 top-10">
        <Image
          src={slides[nextSlideIndex].image}
          alt="Background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Buttons must be at top-level */}
      <div
        className="absolute md:-left-2 left-1 md:top-48 top-[200px] z-50  text-white p-2 transition-all duration-200"
        onClick={() => sliderRef.current?.slickPrev()}
      >
        <FaChevronLeft size={20} />
      </div>

      <div
        className="absolute md:-right-2 right-1 md:top-48 top-[200px] z-50  text-white p-2 transition-all duration-200"
        onClick={() => sliderRef.current?.slickNext()}
      >
        <FaChevronRight size={20} />
      </div>

      {/* Slider wrapper */}
      <div className="w-full max-w-sm mx-auto px-6 relative z-10">
        <Slider {...settings} ref={sliderRef}>
          {slides.map((slide) => (
            <div key={slide.id}>
              <div className="relative aspect-[3/4] rounded-lg shadow-2xl">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-center items-center text-white">
                  <h1 className="text-4xl md:text-5xl font-bold drop-shadow-lg">{slide.title}</h1>
                  <h2 className="text-lg md:text-xl font-light opacity-90">{slide.subtitle}</h2>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>

  );
};

export default ExploreCarousel;
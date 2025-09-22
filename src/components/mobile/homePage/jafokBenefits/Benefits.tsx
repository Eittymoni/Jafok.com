'use client';

import React, { useRef, useState } from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import Button from '@/components/ui/button/Button';


interface Slide {
  title: string;
  subtitle: string;
  footer: string;
  image: string;
}
// Example slide data
const slidesData: Slide[] = [
  {
    title: 'JAFOK Member Benefits',
    subtitle:
      'Saved List and Flight Price Alert allow you to keep track of favorite items and monitor airfare changes. No need to enter the same passenger details every time you book thanks to Passenger Quick Pick.',
    footer: 'Discover more JAFOK member benefits by joining us now!',
    image: "/benefit.svg",
  },
  {
    title: 'Special Offers',
    subtitle:
      'Get access to exclusive deals and discounts on flights and packages. Never miss a chance to save!',
    footer: 'Join JAFOK to enjoy these special offers!',
    image: "/benefit.svg",
  },
];


const Benefits :React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef<Slider>(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 4000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    beforeChange: (_: number, next: number) => setCurrentSlide(next),
  };

  return (
   <div className="py-10">
     <div className="bg-[#F0F0F0] w-full pb-6">
      <Slider ref={sliderRef} {...settings}>
        {slidesData.map((slide, index) => (
          <div key={index}>
            <div className="flex px-4 justify-between items-center gap-4">
              <div className="w-[40%]">
                <Image src={slide.image} alt={slide.title} height={150} width={150}  />
              </div>
              <div className="w-[5%] flex justify-center items-center">
                <div className="w-[1px] h-20 bg-secondary" />
              </div>
              <div className="w-[55%] p-4">
                <h2 className="text-xs text-secondary tracking-[0.66px]" >
                  <span className="text-primary uppercase">JAFOK</span> {slide.title}
                </h2>
                <p className="text-[10px] tracking-[0.3px] capitalize pt-2">{slide.subtitle}</p>
                <p className="text-[8px] tracking-[0.3px] capitalize pt-2 pb-5">
                  {slide.footer.includes('JAFOK') ? (
                    <>
                      Discover more <span className="text-primary">{slide.footer}</span>
                    </>
                  ) : (
                    slide.footer
                  )}
                </p>
                <div className="flex justify-center">
                  <Button className='bg-secondary text-white px-3 py-1 text-xs font-semibold flex items-center gap-1 hover:bg-secondary/90 transition'>Join Us</Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      {/* Custom Dots */}
      <div className="flex justify-center space-x-3 -mt-3">
        {slidesData.map((_, index) => (
          <Button
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-200 ${
              index === currentSlide ? 'bg-secondary' : 'bg-[#C8C8C8]'
            }`}
            onClick={() => sliderRef.current?.slickGoTo(index)}
          />
        ))}
      </div>
    </div>
   </div>
  );
};

export default Benefits;

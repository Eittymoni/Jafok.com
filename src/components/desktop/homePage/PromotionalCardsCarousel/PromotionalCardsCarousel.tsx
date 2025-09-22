'use client'
import React from 'react';
import { CardType } from './PromotionalCardsCarousel.inteface';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from 'next/image';

const cards: CardType[] = [
  { title: "Amex - 5% Off", image: "/AmexCard.svg" },
  { title: "Visa - 5% Off", image: "/Gpay.svg" },
  { title: "Gpay - 10% Off", image: "/Visa.svg" },
  { title: "Visa - 5% Off", image: "/AmexCard.svg" },
  { title: "Gpay - 5% Off", image: "/Gpay.svg" },
  { title: "Amex - 5% Off", image: "/AmexCard.svg" },

];


const PromotionalCardsCarousel: React.FC = () => {
  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="container mx-auto px-10 py-10">
      <Slider {...settings}>
        {cards.map((card) => (
          <div className="px-2" key={card.title}>
            <div className="group relative rounded-xl overflow-hidden text-white h-32 transform transition-transform duration-300">
              <Image
                src={card.image}
                alt={card.title}
                width={200}
                height={195}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-2"
                loading="lazy"
              />
              <div className="absolute bottom-1 bg-black opacity-50 left-0 right-0 text-white text-center text-2xl font-bold px-2 py-1 rounded-b-xl z-10 bg-opacity-50">
                {card.title}
              </div>
            </div>
          </div>

        ))}
      </Slider>
    </div>
  );
};

export default PromotionalCardsCarousel;

'use client'
import React from 'react';
import { IPromotionalCard } from './PromotionalCardsCarousel.inteface';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { promotionalSliderSettings } from '@/utils/sliderSettings/promotional.constant';
import PromotionalCard from '@/components/Card/PromotionalCard/PromotionalCard';

const cards: IPromotionalCard[] = [
  { title: "Amex - 5% Off", image: "/AmexCard.svg" },
  { title: "Visa - 5% Off", image: "/Gpay.svg" },
  { title: "Gpay - 10% Off", image: "/Visa.svg" },
  { title: "Visa - 5% Off", image: "/AmexCard.svg" },
  { title: "Gpay - 5% Off", image: "/Gpay.svg" },
  { title: "Amex - 5% Off", image: "/AmexCard.svg" },

];


const PromotionalCardsCarousel: React.FC = () => {

  return (
    <div className="container mx-auto px-10 py-10">

      <Slider {...promotionalSliderSettings}>

        {cards.map((card, idx: any) => (

          <PromotionalCard
            key={idx}
            card={card}
          />

        ))}

      </Slider>

    </div>
  );
};

export default PromotionalCardsCarousel;

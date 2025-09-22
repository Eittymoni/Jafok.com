import React from 'react';
import { IPromotionalCard } from './PromotionalCardsCarousel.inteface';
import { promotionalSliderSettings } from '@/utils/sliderSettings/promotional.constant';
import PromotionalCard from '@/components/Card/PromotionalCard/PromotionalCard';
import SlickSlider from '@/components/ui/SlickSlider/SlickSlider';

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
    <div className="container mx-auto px-10 py-10 mt-16">

      <SlickSlider
        settings={promotionalSliderSettings}
      >

        {cards.map((card, idx) => (

          <PromotionalCard
            key={idx}
            card={card}
          />

        ))}

      </SlickSlider>

    </div>
  );
};

export default PromotionalCardsCarousel;

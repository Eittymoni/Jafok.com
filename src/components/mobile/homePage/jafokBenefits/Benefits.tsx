import React from 'react';
import { IBenefits } from './benefits.interface';
import BenefitsCard from '@/components/Card/BenefitsCard/BenefitsCard';
import SlickSlider from '@/components/ui/SlickSlider/SlickSlider';
import { benefitsSliderSettings } from '@/utils/sliderSettings/benefits.constant';



// Example slide data
const slidesData: IBenefits[] = [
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


const Benefits: React.FC = () => {

  return (
    <div className="py-10">
      <div className="bg-[#F0F0F0] w-full pb-6">
        <SlickSlider settings={benefitsSliderSettings}>
          {slidesData.map((slide, index) => (
            <BenefitsCard
              key={index}
              data={slide}
            />
          ))}
        </SlickSlider>
      </div>
    </div>
  );
};

export default Benefits;

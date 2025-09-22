import React from 'react';
import RecentActivityCard from '@/components/Card/RecentActivityCard/RecentActivityCard';
import SlickSlider from '@/components/ui/SlickSlider/SlickSlider';
import { recentActivitySliderSettings } from '@/utils/sliderSettings/recentActivityCarousel.constant';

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

  return (
    <div className=" relative">
      <SlickSlider settings={recentActivitySliderSettings}>
        {
          cards.map((card, idx) => (
            <RecentActivityCard
              key={idx}
              data={card}
            />
          ))
        }
      </SlickSlider>
    </div>
  );
};

export default ActivitiesCarousel;

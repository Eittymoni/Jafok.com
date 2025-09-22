import React from 'react';
import { resorts } from './topHotel.data';
import TopHotelCard from '@/components/Card/TopHotelCard/TopHotelCard';
import SlickSlider from '@/components/ui/SlickSlider/SlickSlider';
import { tophotelSliderSettings } from '@/utils/sliderSettings/tophotel.constant';



const TopHotel: React.FC = () => {

  return (
    <div className="py-10 bg-[#F3F3F3] rounded-lg px-2">
      <h2 className="text-center text-2xl text-secondary font-montserrat">
        <span className="text-primary font-bold">Hotel</span> Top Picks
      </h2>

      <div className="pt-5 relative">
        <SlickSlider settings={tophotelSliderSettings}>
          {resorts.map((resort) => (
            <div key={resort.id} className="px-2 pb-5 gap-2 ">
              <TopHotelCard data={resort} />
            </div>
          ))}
        </SlickSlider>
      </div>
    </div>
  );
};



export default TopHotel;

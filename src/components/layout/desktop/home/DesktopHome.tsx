import React from 'react';
import Navbar from '../shared/navbar/Navbar';
import HeroSection from './heroSection/HeroSection';
import TravelTabs from './travelTabs/TravelTabs';
import PromotionalCardsCarousel from './PromotionalCardsCarousel/PromotionalCardsCarousel';
import Button from '@/components/ui/button/Button';
import Input from '@/components/ui/input/Input';

const DesktopHome:React.FC = () => {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <TravelTabs/>
      <PromotionalCardsCarousel/>

    <Input
      label="Search"
      name="search"
      placeholder="Type to search..."
      className=" mb-4"
      required ={true}
        >
    
    
    </Input>
    </div>
  );
}

export default DesktopHome;



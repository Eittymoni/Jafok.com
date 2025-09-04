import React from 'react';
import Navbar from '../shared/navbar/Navbar';
import HeroSection from './heroSection/HeroSection';
import TravelTabs from './travelTabs/TravelTabs';
import PromotionalCardsCarousel from './PromotionalCardsCarousel/PromotionalCardsCarousel';

const DesktopHome:React.FC = () => {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <TravelTabs/>
      <PromotionalCardsCarousel/>
    </div>
  );
}

export default DesktopHome;



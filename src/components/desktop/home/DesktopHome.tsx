import React from 'react';
import Navbar from '../../layout/desktop/shared/navbar/Navbar';
import HeroSection from './heroSection/HeroSection';
import TravelTabs from './travelTabs/TravelTabs';
import PromotionalCardsCarousel from './PromotionalCardsCarousel/PromotionalCardsCarousel';
import ExploreJafokComponent from './explore/ExploreJafokComponent';
import ExclusiveOffers from './exclusiveOffers/ExclusiveOffers';
import PopularDestination from './popularDestination/PopularDestination';
import Footer from '@/components/layout/desktop/shared/footer/Footer';



const DesktopHome:React.FC = () => {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <TravelTabs/>
      <PromotionalCardsCarousel/>
      <ExploreJafokComponent/>
      <ExclusiveOffers/>
      <PopularDestination/>
      <Footer/>
     
    </div>
  );
}
export default DesktopHome;



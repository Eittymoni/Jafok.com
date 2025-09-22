import React from 'react';
import Navbar from '../../../shared/desktop/navbar/Navbar';
import HeroSection from './heroSection/HeroSection';
import TravelTabs from './travelTabs/TravelTabs';
import PromotionalCardsCarousel from './PromotionalCardsCarousel/PromotionalCardsCarousel';
import ExploreJafokComponent from './explore/ExploreJafokComponent';
import ExclusiveOffers from './exclusiveOffers/ExclusiveOffers';
import PopularDestination from './popularDestination/PopularDestination';
import Footer from '@/shared/desktop/footer/Footer';
import TourPackages from './tourPackages/TourPackages';




const DesktopHome:React.FC = () => {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <TravelTabs/>
      <PromotionalCardsCarousel/>
      <ExploreJafokComponent/>
      <ExclusiveOffers/>
      <TourPackages/>
      <PopularDestination/>
      <Footer/>

    </div>
  );
}
export default DesktopHome;



import React from 'react';
import Navbar from '../shared/navbar/Navbar';
import HeroSection from './heroSection/HeroSection';
import TravelTabs from './travelTabs/TravelTabs';

const DesktopHome:React.FC = () => {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <TravelTabs/>
    </div>
  );
}

export default DesktopHome;



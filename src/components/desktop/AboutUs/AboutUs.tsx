import Navbar from '@/shared/desktop/navbar/Navbar'
import React from 'react'
import HeroSection from './HeroSection/AboutHeroSection'
import WhoWeAre from './WhoWeAre/WhoWeAre'


const AboutUs:React.FC = () => {
  return (
    <div>
<Navbar/>
<HeroSection/>
<WhoWeAre/>


    </div>
  )
}

export default AboutUs
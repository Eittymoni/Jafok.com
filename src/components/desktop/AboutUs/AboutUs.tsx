import Navbar from '@/shared/desktop/navbar/Navbar'
import React from 'react'
import HeroSection from './HeroSection/AboutHeroSection'
import WhoWeAre from './WhoWeAre/WhoWeAre'
import WhereWeAre from './WhoWeAre/WhereWeAre/WhereWeAre'


const AboutUs:React.FC = () => {
  return (
    <div>
<Navbar/>
<HeroSection/>
<WhoWeAre/>
<WhereWeAre/>


    </div>
  )
}

export default AboutUs
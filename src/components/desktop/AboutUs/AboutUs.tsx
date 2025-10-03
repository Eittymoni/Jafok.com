
import React from 'react'
import HeroSection from './HeroSection/AboutHeroSection'
import WhereWeAre from './WhereWeAre/WhereWeAre'
import HowWeDo from './HowWeDo/HowWeDo'
import OurStory from './OurStory/OurStory'
import OurVision from './OurVision/OurVision'
import Navbar from '@/shared/desktop/navbar/Navbar'
import AboutCompany from './AboutCompany/AboutCompany'





const AboutUs:React.FC = () => {
  return (
   <div>
<Navbar/>
<HeroSection/>
<AboutCompany/>
<WhereWeAre/>
<HowWeDo/>
<OurVision/>
 <OurStory/>

 </div>
  )
}

export default AboutUs
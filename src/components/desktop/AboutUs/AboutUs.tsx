import Navbar from '@/shared/desktop/navbar/Navbar'
import React from 'react'
import HeroSection from './HeroSection/AboutHeroSection'
import WhoWeAre from './WhoWeAre/WhoWeAre'
import WhereWeAre from './WhereWeAre/WhereWeAre'
import HowWeDo from './HowWeDo/HowWeDo'
import OurStory from './OurStory/OurStory'
import OurVision from './OurVision/OurVision'




const AboutUs:React.FC = () => {
  return (
   <div>
<Navbar/>
<HeroSection/>
<WhoWeAre/>
<WhereWeAre/>
<HowWeDo/>
<OurVision/>
<OurStory/>


 </div>
  )
}

export default AboutUs
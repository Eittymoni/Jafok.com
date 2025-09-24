import Navbar from '@/shared/desktop/navbar/Navbar'
import React from 'react'
import HeroSection from './HeroSection/AboutHeroSection'
import WhoWeAre from './WhoWeAre/WhoWeAre'
import WhereWeAre from './WhereWeAre/WhereWeAre'
import HowWeDo from './HowWeDo/HowWeDo'
import OurStory from './OurStory/OurStory'



const AboutUs:React.FC = () => {
  return (
   <div>
<Navbar/>
<HeroSection/>
<WhoWeAre/>
<WhereWeAre/>
<HowWeDo/>
<OurStory/>

 </div>
  )
}

export default AboutUs
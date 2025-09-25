import Navbar from '@/shared/desktop/navbar/Navbar'
import React from 'react'
import PrivacyHeroSection from './HeroSection/PrivacyHeroSection'
import CompanyPrivacyPolicy from './CompanyPrivacyPolicy.tsx/CompanyPrivacyPolicy'
import Footer from '@/shared/desktop/footer/Footer'

const PrivacyPolicy:React.FC = () => {
  return (
    <div>
      <Navbar/>
      <PrivacyHeroSection/>
      <CompanyPrivacyPolicy/>
      <Footer/>
    </div>
  )
}

export default PrivacyPolicy

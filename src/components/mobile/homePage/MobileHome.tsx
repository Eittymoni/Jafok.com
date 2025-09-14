import React from 'react'
import MobileNavbar from './mobileNavbar/MobileNavbar'
import HowToBook from './howToBook/HowToBook'

const MobileHome :React.FC  = () => {
  return (
    <div>
      <MobileNavbar/>
      <HowToBook/>
    </div>
  )
}

export default MobileHome

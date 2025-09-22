import React from 'react'
import HowToBook from './howToBook/HowToBook'
import RecentActivities from './recentActivities/RecentActivities'
import UpToDiscount from './upToDiscount/UpToDiscount'
import MobileNavbar from '@/shared/mobile/mobileNavbar/MobileNavbar'
import MobileFooterMenu from '@/shared/mobile/mobileFooter/mobileFooterMenu/MobileFooterMenu'
import ExploreWithJafok from './exploreWithJafok/ExploreWithJafok'
import TopHotel from './topHotel/TopHotel'
import PopularDestination from '@/components/desktop/homePage/popularDestination/PopularDestination'
import Benefits from './jafokBenefits/Benefits'
import SuperDeal from './suparDeal/SuperDeal'
import MobileFooter from '@/shared/mobile/mobileFooter/mobileFooterMenu/MobileFooter'

const MobileHome :React.FC  = () => {
  return (
    <div>
      <MobileNavbar/>
      <HowToBook/>
      <RecentActivities/>
      <TopHotel/>
      <PopularDestination/>
      <UpToDiscount/>
      <ExploreWithJafok/>
      <Benefits/>
      <SuperDeal/>
<MobileFooter/>
      <MobileFooterMenu/>

    </div>
  )
}

export default MobileHome

import React from 'react'
import ActivitiesCarousel from './activitiesCarousel/ActivitiesCarousel'


const RecentActivities:React.FC = () => {
  return (
    <div className=' bg-gradient-to-b from-white  to-primary px-2'>
      <h2
        className="text-2xl text-secondary text-center font-montserrat"
      >
        Recent  <span className='text-primary font-semibold'>Activities</span>
      </h2>
<div className="py-6">
    <ActivitiesCarousel/>

</div>

    </div>
  )
}

export default RecentActivities

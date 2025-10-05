import React from 'react'
import AllFlights from './AllFlights/AllFlights'
import FlightSearchCard from '@/components/Card/FlightSearchCard/FlightSearchCard'

const FlightSearchBody :React.FC = () => {
  return (
    <div className='container mx-auto'>
      <AllFlights/>
      <FlightSearchCard/>
    </div>
  )
}

export default FlightSearchBody

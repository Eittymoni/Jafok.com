import React from 'react'
import FlightSearchHeader from './FlightSearchHeader/FlightSearchHeader'
import FlightSearchBody from './FlightSearchBody/FlightSearchBody'


const FlightSearch:React.FC = () => {
  return (
    <div className='container mx-auto'>
      <FlightSearchHeader/>
      <FlightSearchBody/>
    </div>
  )
}

export default FlightSearch

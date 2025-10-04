import React from 'react'
import FlightSearchHeader from './FlightSearchHeader/FlightSearchHeader'
import FlightSearchBody from './FlightSearchBody/FlightSearchBody'


const FlightSearch:React.FC = () => {
  return (
    <div>
      <FlightSearchHeader/>
      <FlightSearchBody/>
    </div>
  )
}

export default FlightSearch

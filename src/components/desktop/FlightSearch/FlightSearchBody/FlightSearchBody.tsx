import React from 'react'
import AllFlights from './AllFlights/AllFlights'
import FlightSearchCard from '@/components/Card/FlightSearchCard/FlightSearchCard'
import SearchFilter from './FlightSearchFilter/FlightSearchFilter'

const FlightSearchBody :React.FC = () => {
  return (
    <div className='container mx-auto'>
      
      <div className="flex gap-10 pt-5">
        <div className="mt-17">
             <SearchFilter/>
        </div>
       <div className="w-full">
          <AllFlights/>
           <FlightSearchCard/>
       </div>
       
      
      </div>
   
    </div>
  )
}

export default FlightSearchBody

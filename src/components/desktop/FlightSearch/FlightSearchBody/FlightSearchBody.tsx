import React from 'react'
import AllFlights from './AllFlights/AllFlights'
import FlightSearchCard from '@/components/Card/FlightSearchCard/FlightSearchCard'
import SearchFilter from './FlightSearchFilter/FlightSearchFilter'

const FlightSearchBody :React.FC = () => {
  return (
    
      
      <div className="flex gap-10 pt-5 px-2">
        <div className="mt-17 md:block hidden">
             <SearchFilter/>
        </div>
       <div className="w-full">
          <AllFlights/>
           <FlightSearchCard/>
       </div>
       
      
      </div>
   
   
  )
}

export default FlightSearchBody

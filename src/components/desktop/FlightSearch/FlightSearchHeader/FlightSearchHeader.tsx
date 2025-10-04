
import { FaChevronLeft } from "react-icons/fa";
import FlightSearchTitle from "./FlightSearchTitle/FlightSearchTitle";
import SearchModify from "./SearchModify/SearchModify";
import DateSelector from "./DateSelector/DateSelector";



const FlightSearchHeader = () => {
  return (
       <div className="py-10 ">
      <div className="container md:max-w-5xl max-w-3xl mx-auto px-5  bg-secondary text-white py-5  rounded-t-2xl shadow-[6px_0_4px_-2px_#0000007A,-6px_0_4px_-2px_#0000007A,0_6px_4px_-2px_#0000007A] ">
        
        {/* Header top row */}
        <div className="flex  items-center  justify-between   mb-4 text-center  gap-3 ">
          {/* Back button */}
          <div className="">
            
              <button className="text-white">
                <FaChevronLeft className="h-6 w-6" />
              </button>
           
          </div>

          {/* Title */}
          <div className="">
           <FlightSearchTitle/>
          </div>

          {/* Modify Search */}
          <div>
          <SearchModify/>
          </div>
        </div>

        {/* Date Selector */}
        <div className="relative">
         <DateSelector/>
        </div>
      </div>
    </div>
  )
}

export default FlightSearchHeader


import FlightSearchTitle from "./FlightSearchTitle/FlightSearchTitle";
import SearchModify from "./SearchModify/SearchModify";
import DateSelector from "./DateSelector/DateSelector";
import { MdKeyboardArrowLeft } from "react-icons/md";



const FlightSearchHeader = () => {
  return (
       <div className="py-5 ">
      <div className="container  mx-auto px-5  bg-secondary text-white py-3  rounded-t-2xl shadow-[4px_0_3px_-2px_#0000007A,-4px_0_3px_-2px_#0000007A,0_4px_3px_-2px_#0000007A] ">
        
        {/* Header top row */}
        <div className="flex  items-center  justify-between   mb-4 text-center  gap-3 ">
          {/* Back button */}
          <div className="">
            
              <button className="text-white">
                <MdKeyboardArrowLeft className="h-6 w-6" />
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

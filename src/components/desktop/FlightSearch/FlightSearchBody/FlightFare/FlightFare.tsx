import React from 'react'

const FlightFare:React.FC = () => {
  return (
  <div className="flex flex-col items-center   ">
            <div className=" ">
                 
            <div className="text-sm text-[#0F862D] font-semibold pb-3">Lowest Fare</div>
         
                <div
            className="relative inline-block text-primary font-semibold text-md md:text-2xl mb-1">
           $600
            <span
              className="absolute top-6 -left-1 h-[2px] bg-red-500 w-[130%] -rotate-[15deg] origin-left" ></span>
          </div>
              <h2 className="text-primary text-3xl font-semibold">$500/Pax</h2>
              <p className="text-secondary text-sm">One Way</p>
            </div>
            {/* <button className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-6 rounded-lg text-base font-semibold">
              Choose
            </button> */}
          </div>
  )
}

export default FlightFare
